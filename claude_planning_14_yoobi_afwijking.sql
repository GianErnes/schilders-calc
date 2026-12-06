-- claude_planning_14_yoobi_afwijking.sql — 06-12-2026
-- Yoobi-datums die afwijken van de planning: taak voor Maud per project, en
-- een functie waar de tegel in planning.html (v0.32.0) op leest.
--
-- Aanleiding (Gian 06-12-2026): "als de yoobi projectdata niet synchroon zijn
-- aan de plannings data moeten die door maud gecorrigeerd worden, punt."
--
-- Wat er al was (GEMETEN 06-12-2026 in de live database): sinds 03-11-2026
-- maken de triggers trg_plan_projecten_herplan en trg_plan_fasen_herplan via
-- herplan_taak_maak een taak voor Maud zodra een bestaande STARTdatum in de
-- planning verschuift (bron 'herplan', bron_kenmerk 'start:<code>'). Dat keek
-- naar de gebeurtenis, niet naar Yoobi: geen taak bij een eerste keer
-- inplannen, geen taak bij een verschoven einddatum, en geen controle of
-- Yoobi daarna klopt.
--
-- Wat dit bestand doet: dezelfde taken (zelfde bron, zelfde kenmerk, zelfde
-- unieke index taken_herplan_open_uidx), maar nu op de TOESTAND: wijkt start
-- of eind in de planning af van de laatste Yoobi-stand, dan staat er precies
-- één open taak. Klopt het weer, dan vervalt de taak. De twee oude triggers
-- gaan eraf; de oude functies blijven staan (ongebruikt) als terugweg.
--
-- Terugweg: zie onderaan.
-- Idempotent. Door Claude live gedraaid op 06-12-2026 via de Supabase-koppeling.

-- Projectguard: stopt als dit niet schilders-calc is.
do $$ begin
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'fin_werkvoorraad')
     or not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'plan_fasen') then
    raise exception 'Verkeerd Supabase-project: dit is niet schilders-calc';
  end if;
end $$;

-- 1. De lijst: welke projecten wijken af, en hoe staat het met de taak.
--    security invoker: de rijbeveiliging van fin_werkvoorraad en taken geldt
--    gewoon (alleen rol 'alles' ziet iets).
--    toestand: 'open'  = er staat een open taak bij Maud
--              'nieuw' = wijkt af, nog geen taak (herplan_sync maakt hem)
--              'wacht' = Maud vinkte af ná de laatste Yoobi-stand, voor precies
--                        deze datums; de volgende stand controleert het
create or replace function public.plan_yoobi_afwijkingen()
returns table (
  code text, naam text, klant text,
  yoobi_start date, yoobi_eind date, plan_start date, plan_eind date,
  toestand text, taak_id text, afgevinkt_op timestamptz, afgevinkt_door text,
  stand_op timestamptz
)
language sql
stable
security invoker
set search_path to 'public'
as $function$
  with w as (
    select data::jsonb as data, bijgewerkt_op
      from fin_werkvoorraad order by peildatum desc limit 1
  ),
  p as (
    select distinct on (x->>'code')
           x->>'code' as code,
           nullif(x->>'naam', '') as naam,
           nullif(x->>'klant', '') as klant,
           case when x->>'startdatum' ~ '^\d{2}-\d{2}-\d{4}$' then to_date(x->>'startdatum', 'DD-MM-YYYY') end as ys,
           case when x->>'einddatum'  ~ '^\d{2}-\d{2}-\d{4}$' then to_date(x->>'einddatum',  'DD-MM-YYYY') end as ye,
           w.bijgewerkt_op
      from w, jsonb_array_elements(w.data->'projecten') x
     where coalesce(x->>'code', '') <> ''
     order by x->>'code'
  ),
  f as (
    select yoobi_code, min(van) as van, max(tot) as tot from plan_fasen group by yoobi_code
  ),
  j as (
    select p.*,
           coalesce(f.van, pp.plan_start, p.ys) as ps,
           coalesce(f.tot, pp.plan_eind,  p.ye) as pe0
      from p
      left join plan_projecten pp on pp.yoobi_code = p.code
      left join f on f.yoobi_code = p.code
     where coalesce(pp.zichtbaar, true)
       and (f.van is not null or f.tot is not null or pp.plan_start is not null or pp.plan_eind is not null)
  ),
  a as (
    select j.*,
           case when j.ps is not null and (j.pe0 is null or j.pe0 < j.ps) then j.ps else j.pe0 end as pe
      from j
  ),
  b as (
    select a.*,
           to_char(a.ps, 'DD-MM-YYYY') || ' t/m ' || to_char(a.pe, 'DD-MM-YYYY') as doel
      from a
     where (a.ps is distinct from a.ys or a.pe is distinct from a.ye)
       and a.pe >= (now() at time zone 'Europe/Amsterdam')::date
  ),
  o as (
    select bron_kenmerk, crmtaskid from taken
     where bron = 'herplan' and voltooid_op is null and status is distinct from 'vervallen'
  ),
  k as (
    select distinct on (bron_kenmerk) bron_kenmerk, voltooid_op, voltooid_door, notitie
      from taken
     where bron = 'herplan' and voltooid_op is not null
     order by bron_kenmerk, voltooid_op desc
  )
  select b.code, b.naam, b.klant, b.ys, b.ye, b.ps, b.pe,
         case
           when o.crmtaskid is not null then 'open'
           when k.voltooid_op > b.bijgewerkt_op
                and (k.notitie like '%Volgens de planning: ' || b.doel || '.%'
                     or k.notitie like '%naar ' || to_char(b.ps, 'DD-MM-YYYY') || '.%') then 'wacht'
           else 'nieuw'
         end,
         o.crmtaskid,
         case when o.crmtaskid is null then k.voltooid_op end,
         case when o.crmtaskid is null then k.voltooid_door end,
         b.bijgewerkt_op
    from b
    left join o on o.bron_kenmerk = 'start:' || b.code
    left join k on k.bron_kenmerk = 'start:' || b.code
   order by b.ps nulls last, b.code;
$function$;

revoke all on function public.plan_yoobi_afwijkingen() from public, anon;
grant execute on function public.plan_yoobi_afwijkingen() to authenticated;

-- 2. De taken gelijk trekken met de lijst.
--    p_piep: of nieuwe taken een pieptoon krijgen op Mauds maandagmiddag.
--    Bij de eerste run (de achterstand) uit, daarna aan.
create or replace function public.herplan_sync(p_piep boolean default true)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  r        record;
  v_ts     timestamp := maud_maandag();
  v_n      int;
  v_doel   text;
  v_ydoel  text;
  v_kop    text;
  v_not    text;
  n_nieuw  int := 0;
  n_bij    int := 0;
  n_verv   int := 0;
  n_wacht  int := 0;
begin
  -- Vangnet: een lege of mislukte Yoobi-stand mag geen taken laten vervallen.
  select coalesce(jsonb_array_length(w.data::jsonb->'projecten'), 0) into v_n
    from (select data from fin_werkvoorraad order by peildatum desc limit 1) w;
  if coalesce(v_n, 0) = 0 then
    return jsonb_build_object('overgeslagen', 'geen projecten in de Yoobi-stand');
  end if;

  for r in select * from plan_yoobi_afwijkingen() loop
    if r.toestand = 'wacht' then
      n_wacht := n_wacht + 1;
      continue;
    end if;
    v_doel  := to_char(r.plan_start, 'DD-MM-YYYY') || ' t/m ' || to_char(r.plan_eind, 'DD-MM-YYYY');
    v_ydoel := coalesce(to_char(r.yoobi_start, 'DD-MM-YYYY'), 'geen start') || ' t/m ' || coalesce(to_char(r.yoobi_eind, 'DD-MM-YYYY'), 'geen eind');
    v_kop   := 'Yoobi: project- en orderdata aanpassen · ' || coalesce(r.naam, 'Yoobi ' || r.code) || ' (' || v_doel || ')';
    v_not   := 'In Yoobi staat: ' || v_ydoel || '. Volgens de planning: ' || v_doel
               || '. Pas de project- en orderdata in Yoobi aan (project ' || r.code || ').'
               || ' Na het afvinken controleert de planning dit bij de volgende Yoobi-stand; klopt het dan nog niet, dan komt de taak terug.';

    if r.toestand = 'open' then
      -- Alleen bijwerken als de feiten in de tekst niet meer kloppen; een
      -- eigen aanvulling van Maud blijft anders staan.
      update taken
         set onderwerp = v_kop, notitie = v_not
       where crmtaskid = r.taak_id
         and (coalesce(notitie, '') not like '%Volgens de planning: ' || v_doel || '.%'
              or coalesce(notitie, '') not like '%In Yoobi staat: ' || v_ydoel || '.%');
      if found then n_bij := n_bij + 1; end if;
    else
      insert into taken
        (onderwerp, notitie, klantnaam, projectnaam, gepland_op, piep, piep_op,
         soort, toegewezen_aan, vandaag, bron, bron_ref, bron_kenmerk, status)
      values
        (v_kop, v_not, coalesce(r.klant, ''), r.naam, v_ts, p_piep,
         case when p_piep then v_ts at time zone 'Europe/Amsterdam' end,
         'eenmalig', 'maud', false, 'herplan', null, 'start:' || r.code, 'actueel')
      on conflict (bron_kenmerk) where bron = 'herplan' and voltooid_op is null and status is distinct from 'vervallen'
      do update set onderwerp = excluded.onderwerp, notitie = excluded.notitie;
      n_nieuw := n_nieuw + 1;
    end if;
  end loop;

  -- Open taken waarvan het project niet meer afwijkt (of niet meer meedoet:
  -- gesloten in Yoobi, verborgen, voorbij) vervallen.
  update taken t
     set status = 'vervallen'
   where t.bron = 'herplan'
     and t.voltooid_op is null
     and t.status is distinct from 'vervallen'
     and t.bron_kenmerk like 'start:%'
     and not exists (select 1 from plan_yoobi_afwijkingen() a where 'start:' || a.code = t.bron_kenmerk);
  get diagnostics n_verv = row_count;

  return jsonb_build_object('nieuw', n_nieuw, 'bijgewerkt', n_bij, 'vervallen', n_verv, 'wacht', n_wacht);
end;
$function$;

revoke all on function public.herplan_sync(boolean) from public, anon, authenticated;

-- 3. De trigger: een fout hier mag het opslaan in de planning nooit tegenhouden.
create or replace function public.herplan_sync_trg()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $function$
begin
  begin
    perform herplan_sync(true);
  exception when others then
    raise warning 'herplan_sync_trg (%): %', tg_table_name, sqlerrm;
  end;
  return null;
end;
$function$;

revoke all on function public.herplan_sync_trg() from public, anon, authenticated;

-- De twee oude triggers (gebeurtenis: start verschoven) eraf.
drop trigger if exists trg_plan_projecten_herplan on public.plan_projecten;
drop trigger if exists trg_plan_fasen_herplan on public.plan_fasen;

drop trigger if exists trg_plan_projecten_yoobi_sync on public.plan_projecten;
create trigger trg_plan_projecten_yoobi_sync
  after insert or delete or update of plan_start, plan_eind, zichtbaar on public.plan_projecten
  for each statement execute function public.herplan_sync_trg();

drop trigger if exists trg_plan_fasen_yoobi_sync on public.plan_fasen;
create trigger trg_plan_fasen_yoobi_sync
  after insert or delete or update of van, tot, yoobi_code on public.plan_fasen
  for each statement execute function public.herplan_sync_trg();

drop trigger if exists trg_fin_werkvoorraad_yoobi_sync on public.fin_werkvoorraad;
create trigger trg_fin_werkvoorraad_yoobi_sync
  after insert or update on public.fin_werkvoorraad
  for each statement execute function public.herplan_sync_trg();

-- Controle.
do $$
declare n int;
begin
  select count(*) into n from pg_trigger
   where not tgisinternal
     and tgname in ('trg_plan_projecten_yoobi_sync', 'trg_plan_fasen_yoobi_sync', 'trg_fin_werkvoorraad_yoobi_sync');
  if n <> 3 then raise exception 'Controle mislukt: % van 3 triggers staan er', n; end if;
  if exists (select 1 from pg_trigger where tgname in ('trg_plan_projecten_herplan', 'trg_plan_fasen_herplan')) then
    raise exception 'Controle mislukt: een oude herplan-trigger staat er nog';
  end if;
  raise notice 'GOED: 3 nieuwe triggers, 2 oude weg';
end $$;

-- Eerste run, de achterstand, zonder pieptoon (door Claude gedraaid 06-12-2026):
--   select herplan_sync(false);

-- Terugweg naar de oude werking (start verschoven = taak):
--   drop trigger trg_plan_projecten_yoobi_sync on public.plan_projecten;
--   drop trigger trg_plan_fasen_yoobi_sync on public.plan_fasen;
--   drop trigger trg_fin_werkvoorraad_yoobi_sync on public.fin_werkvoorraad;
--   create trigger trg_plan_projecten_herplan after update of plan_start on public.plan_projecten
--     for each row when (old.plan_start is not null and new.plan_start is distinct from old.plan_start)
--     execute function plan_projecten_herplan();
--   create trigger trg_plan_fasen_herplan after insert or update of van on public.plan_fasen
--     for each row execute function plan_fasen_herplan();
