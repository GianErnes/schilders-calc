-- accord_06_reservering.sql — 06-12-2026 — hoort bij index.html v4.133.0
-- Periodereservering bij een offerte, stap 1 (de calculatie).
-- Ontwerp: claude/Ontwerp_Periodereservering_offerte.md. Stap 2 (het planbord) is
-- planning.html v0.33.0 met sql/claude_planning_15_reserveringen.sql.
--
-- Wat dit bestand doet
--   1. Kolom reservering (jsonb) op public.offerte_accorderingen. De calculatie zet
--      daar bij het maken van een accordeerlink de toegezegde periode in, precies
--      zoals die in de PDF van die link staat:
--        { "v":1, "soort":"week"|"maand", "van":"JJJJ-MM-DD", "tot":"JJJJ-MM-DD",
--          "uren": 91.2, "vervalt_op":"JJJJ-MM-DD", "door":"account" }
--      Leeg = bij deze offerte is geen periode gereserveerd.
--   2. Functie fn_reservering_bij_verzenden en trigger trg_reservering_bij_verzenden
--      (after insert or update op offerte_accorderingen). Krijgt een link voor het
--      eerst het verzendstempel (eerst_gemaild_op, gezet door trg_eerst_gemaild_op
--      zodra offerte-verzenden gemaild_op schrijft), dan komt er een rij in
--      public.plan_reserveringen. Zo staat de strook op het planbord vanaf het
--      moment dat de mail echt weg is, ook bij later versturen via de wachtrij,
--      waar de app niet bij open staat.
--
-- Regels in de trigger
--   * Alleen offertelinks: calculatie_id gevuld, onderhoudsplan_id en oplevering_id leeg.
--   * Alleen bij de EERSTE mail van die link.
--   * Eén reservering per calculatie, voor altijd: staat er voor deze calculatie al
--     een rij in plan_reserveringen (lopend, verlopen of weggehaald), dan komt er
--     niets bij. Een V2 of opnieuw mailen verandert de reservering dus niet
--     (besluit 2 van 03-12-2026).
--   * verzonden_op = de dag van de mail (onze tijd). vervalt_op komt van de link en
--     is de offertedatum plus 14 dagen (besluit Gian 06-12-2026; vervangt
--     "verzenddatum + 14" uit besluit 7, omdat de PDF met de datum gemaakt wordt
--     voordat de mail weg is).
--   * Is vervalt_op op de dag van de mail al voorbij, dan komt er geen rij.
--   * De trigger houdt het verzendstempel NOOIT tegen: elke fout wordt gevangen en
--     als waarschuwing in het Postgres-logboek gezet. De mail is dan al de deur uit.
--
-- Rechten: de kolom valt onder de bestaande rijbeveiliging van offerte_accorderingen.
-- De Edge Function offerte-accord noemt haar kolommen bij naam (gelezen in v43 op
-- 13-11-2026); reservering staat daar niet tussen en gaat dus niet naar de
-- klantpagina. Stap 3 (akkoordpagina) kan vervalt_op hier later uit lezen.
-- De functie draait met de rechten van de aanroeper (zoals fn_eerst_gemaild_op):
-- offerte-verzenden schrijft met de service-rol, een ingelogde gebruiker mag
-- plan_reserveringen ook schrijven (policy plan_reserveringen_authenticated_alles).
--
-- Idempotent: opnieuw draaien kan zonder risico. Bestaande links houden
-- reservering = null en doen niets.
--
-- Terugdraaien:
--   drop trigger if exists trg_reservering_bij_verzenden on public.offerte_accorderingen;
--   drop function if exists public.fn_reservering_bij_verzenden();
--   -- de kolom mag blijven staan; index.html v4.133.0 leest hem.

-- Projectguard: stopt als dit niet schilders-calc is.
do $$ begin
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'fin_werkvoorraad') then
    raise exception 'Verkeerd Supabase-project: dit is niet schilders-calc';
  end if;
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'plan_reserveringen') then
    raise exception 'Tabel plan_reserveringen ontbreekt: draai eerst claude_planning_15_reserveringen.sql';
  end if;
end $$;

alter table public.offerte_accorderingen
  add column if not exists reservering jsonb;

comment on column public.offerte_accorderingen.reservering is
  'v4.133.0 — periode die in de PDF van deze link voor de klant gereserveerd is (soort, van, tot, uren, vervalt_op, door). Leeg = geen reservering. Intern: uren niet uitleveren aan de klantpagina.';

create or replace function public.fn_reservering_bij_verzenden()
returns trigger
language plpgsql
set search_path to 'public', 'pg_temp'
as $function$
declare
  v_soort   text;
  v_van     date;
  v_tot     date;
  v_uren    numeric;
  v_vervalt date;
  v_verz    date;
  v_naam    text;
  v_klant   text;
  v_relnr   text;
begin
  -- Niets te doen: geen reservering op de link, geen offertelink, of nog niet gemaild.
  if new.reservering is null or jsonb_typeof(new.reservering) <> 'object' then return null; end if;
  if new.calculatie_id is null or new.onderhoudsplan_id is not null or new.oplevering_id is not null then return null; end if;
  if new.eerst_gemaild_op is null then return null; end if;
  -- Alleen de eerste mail van deze link.
  if tg_op = 'UPDATE' and old.eerst_gemaild_op is not null then return null; end if;

  begin
    v_soort   := new.reservering->>'soort';
    v_van     := (new.reservering->>'van')::date;
    v_tot     := (new.reservering->>'tot')::date;
    v_uren    := (new.reservering->>'uren')::numeric;
    v_vervalt := (new.reservering->>'vervalt_op')::date;
    v_verz    := (new.eerst_gemaild_op at time zone 'Europe/Amsterdam')::date;

    if v_soort is null or v_soort not in ('week', 'maand')
       or v_van is null or v_tot is null or v_tot < v_van
       or v_uren is null or v_uren <= 0 or v_vervalt is null then
      raise warning 'fn_reservering_bij_verzenden: reservering op link % is onvolledig, geen rij gezet (%)', new.id, new.reservering;
      return null;
    end if;

    -- Te laat gemaild: de datum in de offerte is al voorbij.
    if v_vervalt < v_verz then
      raise warning 'fn_reservering_bij_verzenden: link % gemaild op %, reservering liep tot en met %; geen rij gezet', new.id, v_verz, v_vervalt;
      return null;
    end if;

    -- Eén reservering per calculatie, voor altijd.
    if exists (select 1 from public.plan_reserveringen where calculatie_id = new.calculatie_id) then
      return null;
    end if;

    select c.naam, c.klant, c.yoobi_relatienummer
      into v_naam, v_klant, v_relnr
      from public.calculaties c
     where c.id = new.calculatie_id;

    insert into public.plan_reserveringen
      (calculatie_id, klant, omschrijving, yoobi_relatienummer, soort, van, tot, uren,
       verzonden_op, vervalt_op, aangemaakt_door)
    values
      (new.calculatie_id,
       coalesce(nullif(btrim(v_klant), ''), nullif(btrim(v_naam), ''), '(zonder klant)'),
       coalesce(v_naam, ''),
       nullif(btrim(coalesce(v_relnr, '')), ''),
       v_soort, v_van, v_tot, v_uren,
       v_verz, v_vervalt,
       coalesce(nullif(btrim(coalesce(new.reservering->>'door', '')), ''), 'calculatie'));
  exception when others then
    -- De mail is al weg; het verzendstempel mag hier nooit op stuklopen.
    raise warning 'fn_reservering_bij_verzenden: rij zetten mislukt voor link % (% %)', new.id, sqlstate, sqlerrm;
  end;

  return null;
end
$function$;

comment on function public.fn_reservering_bij_verzenden() is
  'v4.133.0 — zet bij de eerste mail van een offertelink met een reservering één rij in plan_reserveringen. Vangt elke fout; houdt het verzendstempel nooit tegen.';

drop trigger if exists trg_reservering_bij_verzenden on public.offerte_accorderingen;
create trigger trg_reservering_bij_verzenden
  after insert or update on public.offerte_accorderingen
  for each row execute function public.fn_reservering_bij_verzenden();

-- Controle
do $$
declare n int;
begin
  select count(*) into n from information_schema.columns
   where table_schema = 'public' and table_name = 'offerte_accorderingen'
     and column_name = 'reservering' and data_type = 'jsonb' and is_nullable = 'YES';
  if n <> 1 then raise exception 'Controle mislukt: kolom reservering (jsonb, leeg toegestaan) niet gevonden'; end if;
  raise notice 'GOED 1/4: offerte_accorderingen.reservering bestaat (jsonb, leeg toegestaan)';

  select count(*) into n from pg_trigger
   where tgrelid = 'public.offerte_accorderingen'::regclass
     and tgname = 'trg_reservering_bij_verzenden' and not tgisinternal and tgenabled = 'O';
  if n <> 1 then raise exception 'Controle mislukt: trigger trg_reservering_bij_verzenden staat niet aan'; end if;
  raise notice 'GOED 2/4: trigger trg_reservering_bij_verzenden staat aan';

  select count(*) into n from pg_trigger
   where tgrelid = 'public.offerte_accorderingen'::regclass
     and tgname = 'trg_eerst_gemaild_op' and not tgisinternal and tgenabled = 'O';
  if n <> 1 then raise exception 'Controle mislukt: trigger trg_eerst_gemaild_op ontbreekt; zonder die trigger weet de nieuwe niet wat de eerste mail is'; end if;
  raise notice 'GOED 3/4: trg_eerst_gemaild_op staat aan (levert het stempel van de eerste mail)';

  select count(*) into n from public.offerte_accorderingen where reservering is not null;
  raise notice 'GOED 4/4: % link(s) met een reservering', n;
end $$;
