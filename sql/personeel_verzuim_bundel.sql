-- personeel_verzuim_bundel.sql
-- Takenbundel bij ziekmelding, herstel en gewijzigd percentage.
-- 18-12-2026. Idempotent: mag meerdere keren gedraaid worden.
--
-- Wat verandert:
--  1. Nieuwe tabel pers_verzuim_bundel: de taken die direct bij een gebeurtenis
--     klaargezet worden (moment start, herstel of wijziging), met uitleg en een
--     termijn in werkdagen.
--  2. Nieuwe functies pers_werkdag_plus en pers_verzuim_plan_bundel.
--  3. pers_verzuim_na_wijziging: zet bij een nieuwe ziekmelding de startbundel
--     klaar, bij herstel de hersteltaak, bij een ander percentage de wijzigtaak.
--     De trigger luistert daarvoor nu ook naar de kolom percentage (was: alleen tot).
--     Herstel terugdraaien pakt de keten op na de laatst afgevinkte mijlpaal.
--  4. pers_verzuim_plan_volgende: taken gaan altijd naar gian (besluit Gian
--     17-12-2026) en krijgen een regel over de poortwachtergarantie.
--  5. taken_verzuim_afgevinkt: plant alleen de volgende mijlpaal als de
--     afgevinkte taak een mijlpaal is (bron_kenmerk is een weeknummer).
--  6. Toelichting van mijlpaal week 6 en week 42 aangevuld.
--  7. Nieuwe trigger pers_verzuim_verwijderd: een verwijderde ziekmelding
--     neemt al haar taken mee.
--
-- Bronnen voor de teksten: polisblad aanhangsel 11 (17-12-2026), voorwaarden
-- QL-VOV 2027 en de welkomstmail van Amplio360 (15-12-2026).

begin;

-- 1. Tabel -------------------------------------------------------------------

create table if not exists public.pers_verzuim_bundel (
  code        text primary key,
  moment      text not null check (moment in ('start', 'herstel', 'wijziging')),
  volgorde    integer not null default 0,
  titel       text not null,
  toelichting text,
  werkdagen   integer not null default 0 check (werkdagen between 0 and 30),
  actief      boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

comment on table public.pers_verzuim_bundel is
  'Taken die direct klaargezet worden bij een ziekmelding (start), bij herstel of bij een gewijzigd percentage. werkdagen = uiterste termijn in werkdagen na de gebeurtenis; die datum komt in het onderwerp van de taak.';

alter table public.pers_verzuim_bundel enable row level security;

drop policy if exists pers_verzuim_bundel_directie on public.pers_verzuim_bundel;
create policy pers_verzuim_bundel_directie on public.pers_verzuim_bundel
  for all to authenticated
  using (public.pers_mag_zien())
  with check (public.pers_mag_zien());

grant select, insert, update, delete on public.pers_verzuim_bundel to authenticated, service_role;

drop trigger if exists pers_verzuim_bundel_set_updated_at on public.pers_verzuim_bundel;
create trigger pers_verzuim_bundel_set_updated_at
  before update on public.pers_verzuim_bundel
  for each row execute function public.set_updated_at();

insert into public.pers_verzuim_bundel (code, moment, volgorde, titel, werkdagen, toelichting) values
('melden', 'start', 10, 'Ziekmelding doorgeven via cvbverzuim.nl', 2,
 E'Meld de ziekmelding in Veilig Digitaal Dossier (cvbverzuim.nl). Eén melding is genoeg: hij gaat automatisch door naar Amplio (Bluevi Verzuim) en start de uitkering.\n'
 || E'Invullen: eerste ziektedag, percentage arbeidsongeschiktheid, of de medewerker recht heeft op een wettelijke uitkering (UWV), of het een ongeval is en of een ander aansprakelijk is.\n'
 || E'Termijn: uiterlijk binnen twee werkdagen (polisclausule en voorwaarden QL-VOV 2027 art. 10.1). Te laat: het recht op uitkering begint pas op de dag dat de melding binnen is (art. 10.4).\n'
 || E'Vragen: Verzuimregisseur Amplio, Petra Dam, 06-14 60 29 63. Is zij afwezig: werkvitaalspecialisten 078-2200015. Amplio360 algemeen: 0850-132 070.'),
('navragen', 'start', 20, 'Navragen bij de medewerker: ongeval, aansprakelijke derde, bereikbaarheid', 1,
 E'Vraag na en leg vast in het dossier, zonder medische inhoud:\n'
 || E'- Is het een ongeval? Is een ander aansprakelijk? Dan moet je dat bij de verzekeraar melden en de loonschade verhalen, anders vervalt de uitkering (QL-VOV 2027 art. 10.8).\n'
 || E'- Hoe en wanneer is de medewerker bereikbaar voor de arbodienst?\n'
 || E'- Vakantie tijdens ziekte kan alleen met akkoord van de bedrijfsarts (art. 7.4).'),
('planning', 'start', 30, 'Planning en klanten bijsturen', 1,
 E'Het werk van de zieke medewerker herverdelen in de planning. Klanten informeren als een startdatum schuift.'),
('herstel', 'herstel', 10, 'Herstelmelding doorgeven via cvbverzuim.nl', 2,
 E'Meld het herstel in Veilig Digitaal Dossier (cvbverzuim.nl). De melding gaat automatisch door naar Amplio.\n'
 || E'Termijn: uiterlijk binnen twee werkdagen nadat de medewerker weer aan het werk is (QL-VOV 2027 art. 10.1).'),
('percentage', 'wijziging', 10, 'Gewijzigd percentage doorgeven via cvbverzuim.nl', 2,
 E'Het percentage arbeidsongeschiktheid is in de personeels-app aangepast. Meld het nieuwe percentage (deelherstel of verslechtering) in Veilig Digitaal Dossier (cvbverzuim.nl).\n'
 || E'Termijn: uiterlijk binnen twee werkdagen na de wijziging (QL-VOV 2027 art. 10.1).')
on conflict (code) do nothing;

-- 2. Hulpfuncties ------------------------------------------------------------

create or replace function public.pers_werkdag_plus(p_datum date, p_werkdagen integer)
returns date
language plpgsql
immutable
set search_path to 'public', 'pg_temp'
as $function$
declare
  d date := p_datum;
  n integer := greatest(coalesce(p_werkdagen, 0), 0);
begin
  -- Telt maandag t/m vrijdag. Feestdagen tellen mee als werkdag: dat geeft
  -- hooguit een te vroege datum, nooit een te late.
  while n > 0 loop
    d := d + 1;
    if extract(isodow from d) < 6 then
      n := n - 1;
    end if;
  end loop;
  return d;
end;
$function$;

create or replace function public.pers_verzuim_plan_bundel(p_verzuim_id uuid, p_moment text)
returns integer
language plpgsql
security definer
set search_path to 'public', 'pg_temp'
as $function$
declare
  v         public.pers_verzuim%rowtype;
  b         public.pers_verzuim_bundel%rowtype;
  naam      text;
  maker     uuid;
  basis     date;
  uiterlijk date;
  aantal    integer := 0;
begin
  select * into v from public.pers_verzuim where id = p_verzuim_id;
  if not found then
    return 0;
  end if;
  if p_moment in ('start', 'wijziging') and v.tot is not null then
    return 0;                                 -- afgesloten: niets klaarzetten
  end if;
  if p_moment = 'herstel' and v.tot is null then
    return 0;
  end if;

  select pm.naam into naam from public.pers_medewerkers pm where pm.id = v.medewerker_id;
  select coalesce(v.aangemaakt_door, (select tr.user_id from public.taken_rollen tr where tr.persoon = 'gian' limit 1))
    into maker;

  basis := case p_moment
             when 'start'   then v.van
             when 'herstel' then v.tot
             else current_date
           end;

  for b in
    select * from public.pers_verzuim_bundel
    where actief and moment = p_moment
    order by volgorde, code
  loop
    -- staat deze taak al open bij deze ziekmelding? dan niet nog een keer
    if exists (
      select 1 from public.taken
      where bron = 'verzuim' and bron_ref = v.id
        and bron_kenmerk = p_moment || ':' || b.code
        and voltooid_op is null and status <> 'vervallen'
    ) then
      continue;
    end if;

    uiterlijk := public.pers_werkdag_plus(basis, b.werkdagen);

    insert into public.taken (
      onderwerp, notitie, gepland_op, toegewezen_aan, bron, bron_ref, bron_kenmerk,
      projectnaam, soort, status, aangemaakt_door
    ) values (
      coalesce(naam, 'Medewerker') || ': ' || b.titel || ' (uiterlijk ' || to_char(uiterlijk, 'DD-MM-YYYY') || ')',
      b.toelichting,
      greatest(basis, current_date)::timestamp + time '09:00',
      'gian',
      'verzuim', v.id, p_moment || ':' || b.code,
      'Personeel · ' || coalesce(naam, ''),
      'eenmalig', 'actueel', maker
    );
    aantal := aantal + 1;
  end loop;

  return aantal;
end;
$function$;

revoke all on function public.pers_verzuim_plan_bundel(uuid, text) from public, anon;

-- 3. Trigger op pers_verzuim -------------------------------------------------

create or replace function public.pers_verzuim_na_wijziging()
returns trigger
language plpgsql
security definer
set search_path to 'public', 'pg_temp'
as $function$
begin
  if tg_op = 'INSERT' then
    perform public.pers_verzuim_plan_volgende(new.id, 0);
    perform public.pers_verzuim_plan_bundel(new.id, 'start');
    return new;
  end if;

  if old.tot is null and new.tot is not null then
    -- hersteld: alles wat nog openstaat vervalt, daarna de hersteltaak
    update public.taken
       set status = 'vervallen'
     where bron = 'verzuim' and bron_ref = new.id and voltooid_op is null and status <> 'vervallen';
    perform public.pers_verzuim_plan_bundel(new.id, 'herstel');
  elsif old.tot is not null and new.tot is null then
    -- herstel teruggedraaid: hersteltaak weg, keten weer oppakken na de
    -- laatste mijlpaal die al is afgevinkt (die komt niet opnieuw)
    update public.taken
       set status = 'vervallen'
     where bron = 'verzuim' and bron_ref = new.id and bron_kenmerk like 'herstel:%'
       and voltooid_op is null and status <> 'vervallen';
    perform public.pers_verzuim_plan_volgende(new.id, coalesce((
      select max(bron_kenmerk::integer) from public.taken
      where bron = 'verzuim' and bron_ref = new.id
        and voltooid_op is not null and bron_kenmerk ~ '^[0-9]+$'
    ), 0));
  elsif new.tot is null and new.percentage is distinct from old.percentage then
    perform public.pers_verzuim_plan_bundel(new.id, 'wijziging');
  end if;
  return new;
end;
$function$;

-- De trigger stond alleen op de kolom tot. Een ander percentage moet hem ook
-- starten, anders komt de wijzigtaak er nooit.
drop trigger if exists pers_verzuim_na_wijziging on public.pers_verzuim;
create trigger pers_verzuim_na_wijziging
  after insert or update of tot, percentage on public.pers_verzuim
  for each row execute function public.pers_verzuim_na_wijziging();

-- Ziekmelding verwijderd (alleen voor foutieve invoer): alle taken die erbij
-- hoorden gaan weg, ook de vervallen en afgevinkte. Toegevoegd 18-12-2026 na
-- de test van Gian: de app zette ze alleen op vervallen en ze bleven staan.
create or replace function public.pers_verzuim_verwijderd()
returns trigger
language plpgsql
security definer
set search_path to 'public', 'pg_temp'
as $function$
begin
  -- Een ziekmelding verwijderen is alleen voor foutieve invoer. De taken die
  -- erbij hoorden, open, vervallen of afgevinkt, gaan dan ook weg.
  delete from public.taken where bron = 'verzuim' and bron_ref = old.id;
  return old;
end;
$function$;

drop trigger if exists pers_verzuim_verwijderd on public.pers_verzuim;
create trigger pers_verzuim_verwijderd
  after delete on public.pers_verzuim
  for each row execute function public.pers_verzuim_verwijderd();

-- 4. De mijlpalenketen: altijd naar gian, met de regel over de garantie ------

create or replace function public.pers_verzuim_plan_volgende(p_verzuim_id uuid, p_na_week integer)
returns integer
language plpgsql
security definer
set search_path to 'public', 'pg_temp'
as $function$
declare
  v      public.pers_verzuim%rowtype;
  m      public.pers_verzuim_mijlpalen%rowtype;
  naam   text;
  maker  uuid;
begin
  select * into v from public.pers_verzuim where id = p_verzuim_id;
  if not found or v.tot is not null then
    return null;                              -- afgesloten: niets plannen
  end if;

  select * into m
  from public.pers_verzuim_mijlpalen
  where actief and week > coalesce(p_na_week, 0)
    and (v.van + (week * 7)) >= current_date  -- mijlpalen die al voorbij zijn overslaan
  order by week
  limit 1;
  if not found then
    return null;
  end if;

  -- bestaat er al een open taak voor deze mijlpaal? dan niets doen
  if exists (
    select 1 from public.taken
    where bron = 'verzuim' and bron_ref = v.id and bron_kenmerk = m.week::text
      and voltooid_op is null and status <> 'vervallen'
  ) then
    return m.week;
  end if;

  select pm.naam into naam from public.pers_medewerkers pm where pm.id = v.medewerker_id;
  select coalesce(v.aangemaakt_door, (select tr.user_id from public.taken_rollen tr where tr.persoon = 'gian' limit 1))
    into maker;

  insert into public.taken (
    onderwerp, notitie, gepland_op, toegewezen_aan, bron, bron_ref, bron_kenmerk,
    projectnaam, soort, status, aangemaakt_door
  ) values (
    coalesce(naam, 'Medewerker') || ': week ' || m.week || ' — ' || m.titel,
    coalesce(m.toelichting, '')
      || E'\n\nAdviezen van bedrijfsarts en Amplio opvolgen en vastleggen in het dossier: daar hangt de poortwachtergarantie van de verzuimverzekering aan (QL-VOV 2027 art. 7.6).',
    (v.van + (m.week * 7))::timestamp + time '09:00',
    'gian',                                   -- besluit Gian 17-12-2026: altijd naar gian
    'verzuim', v.id, m.week::text,
    'Personeel · ' || coalesce(naam, ''),
    'eenmalig', 'actueel', maker
  );
  return m.week;
end;
$function$;

-- 5. Afvinken: alleen een mijlpaal plant de volgende mijlpaal -----------------

create or replace function public.taken_verzuim_afgevinkt()
returns trigger
language plpgsql
security definer
set search_path to 'public', 'pg_temp'
as $function$
begin
  if new.bron = 'verzuim' and new.bron_ref is not null
     and old.voltooid_op is null and new.voltooid_op is not null
     and coalesce(new.bron_kenmerk, '') ~ '^[0-9]+$' then
    perform public.pers_verzuim_plan_volgende(new.bron_ref, new.bron_kenmerk::integer);
  end if;
  return new;
end;
$function$;

-- 6. Mijlpalen aanvullen ------------------------------------------------------

update public.pers_verzuim_mijlpalen
   set toelichting = coalesce(toelichting, '')
       || E'\nVerzekering: na zes weken ben je verplicht passend werk aan te bieden als casemanager, arbeidsdeskundige of bedrijfsarts dat mogelijk acht. Weigeren kan de uitkering verlagen (QL-VOV 2027 art. 7.3).'
 where week = 6 and coalesce(toelichting, '') not like '%art. 7.3%';

update public.pers_verzuim_mijlpalen
   set toelichting = coalesce(toelichting, '')
       || E'\nVerzekering: is een ander aansprakelijk voor de uitval, meld dat uiterlijk nu bij de verzekeraar en verhaal de loonschade (QL-VOV 2027 art. 10.8).'
 where week = 42 and coalesce(toelichting, '') not like '%art. 10.8%';

commit;
