-- claude_planning_16_yoobi_verzameltaak.sql
-- 18-12-2026 · Besluit Gian: staan er projecten in de lijst "Yoobi wijkt af van
-- de planning", dan krijgt Maud daarnaast een verzameltaak met dat onderwerp op
-- de eerstvolgende maandag 15:30. De losse taken per project (planning_14)
-- blijven ongewijzigd bestaan.
--
-- Idempotent: mag vaker gedraaid worden.
-- Terug naar de oude werking: de opdrachten onderaan dit bestand.

-- 1. Hooguit een open verzameltaak tegelijk per maandag.
create unique index if not exists taken_yoobi_verzamel_open_uidx
  on public.taken (bron_kenmerk)
  where bron = 'eigen'
    and bron_kenmerk like 'yoobi-afwijking:%'
    and voltooid_op is null
    and status is distinct from 'vervallen';

-- 2. De functie. p_aantal is alleen voor testen; zonder waarde telt hij zelf.
create or replace function public.yoobi_verzameltaak_sync(p_aantal int default null)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_nu   timestamp := now() at time zone 'Europe/Amsterdam';
  v_ts   timestamp;
  v_n    int;
  v_std  int;
  v_ken  text;
  v_not  text;
  v_id   text;
  v_rc   int;
begin
  -- Eerstvolgende maandag 15:30 (vandaag als het maandag voor 15:30 is).
  v_ts := case
            when extract(isodow from v_nu) = 1 and v_nu::time < time '15:30'
              then v_nu::date + time '15:30'
            else v_nu::date + (((7 - extract(isodow from v_nu)::int) % 7) + 1) + time '15:30'
          end;
  v_ken := 'yoobi-afwijking:' || to_char(v_ts, 'YYYY-MM-DD');

  if p_aantal is null then
    -- Zelfde beveiliging als herplan_sync: een lege Yoobi-stand slaan we over.
    select coalesce(jsonb_array_length(w.data::jsonb -> 'projecten'), 0) into v_std
      from (select data from fin_werkvoorraad order by peildatum desc limit 1) w;
    if coalesce(v_std, 0) = 0 then
      return jsonb_build_object('overgeslagen', 'geen projecten in de Yoobi-stand');
    end if;
    -- 'wacht' telt niet mee: die heeft Maud al gedaan, de controle volgt.
    select count(*) into v_n from plan_yoobi_afwijkingen() where toestand <> 'wacht';
  else
    v_n := p_aantal;
  end if;

  -- Lijst leeg: een nog open verzameltaak vervalt.
  if v_n = 0 then
    update taken
       set status = 'vervallen'
     where bron = 'eigen'
       and bron_kenmerk like 'yoobi-afwijking:%'
       and voltooid_op is null
       and status is distinct from 'vervallen';
    get diagnostics v_rc = row_count;
    return jsonb_build_object('aantal', 0, 'vervallen', v_rc);
  end if;

  v_not := case when v_n = 1 then 'Er staat 1 project' else 'Er staan ' || v_n || ' projecten' end
           || ' in de lijst "Yoobi wijkt af van de planning" (knop ⚠ Yoobi in de kop van de planning).'
           || ' Per project staat er ook een eigen taak "Yoobi: project- en orderdata aanpassen" met de juiste datums.';

  -- Staat er al een open verzameltaak, dan alleen het aantal bijwerken.
  select crmtaskid into v_id
    from taken
   where bron = 'eigen'
     and bron_kenmerk like 'yoobi-afwijking:%'
     and voltooid_op is null
     and status is distinct from 'vervallen'
   order by gepland_op
   limit 1;

  if v_id is not null then
    update taken set notitie = v_not
     where crmtaskid = v_id and notitie is distinct from v_not;
    get diagnostics v_rc = row_count;
    return jsonb_build_object('aantal', v_n, 'bijgewerkt', v_rc, 'taak', v_id);
  end if;

  -- Voor deze maandag al afgevinkt: geen tweede voor dezelfde maandag.
  if exists (select 1 from taken
              where bron = 'eigen' and bron_kenmerk = v_ken and voltooid_op is not null) then
    return jsonb_build_object('aantal', v_n, 'overgeslagen', 'voor ' || v_ken || ' al afgevinkt');
  end if;

  begin
    insert into taken
      (onderwerp, notitie, gepland_op, piep, piep_op,
       soort, toegewezen_aan, vandaag, bron, bron_kenmerk, status)
    values
      ('Yoobi wijkt af van de planning', v_not, v_ts, true,
       v_ts at time zone 'Europe/Amsterdam',
       'eenmalig', 'maud', false, 'eigen', v_ken, 'actueel')
    returning crmtaskid into v_id;
  exception when unique_violation then
    return jsonb_build_object('aantal', v_n, 'overgeslagen', 'bestond al');
  end;

  return jsonb_build_object('aantal', v_n, 'nieuw', 1, 'taak', v_id, 'gepland_op', v_ts);
end;
$function$;

revoke all on function public.yoobi_verzameltaak_sync(int) from public, anon, authenticated;

-- 3. De bestaande trigger-functie roept na de losse taken ook de verzameltaak
--    aan. Elk in een eigen blok: een fout in het een raakt het ander niet en
--    het opslaan in de planning gaat altijd door.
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
  begin
    perform yoobi_verzameltaak_sync();
  exception when others then
    raise warning 'yoobi_verzameltaak_sync (%): %', tg_table_name, sqlerrm;
  end;
  return null;
end;
$function$;

-- 4. De taak die op 18-12-2026 met de hand voor maandag 21-12 is gezet, wordt
--    de verzameltaak van die maandag (anders komt er een tweede naast).
update public.taken
   set bron_kenmerk = 'yoobi-afwijking:2026-12-21'
 where crmtaskid = 'app-c3b499d5-16c1-40b0-99a2-dbcb79f3eaa5'
   and bron_kenmerk is null;

-- 5. Eerste run.
select public.yoobi_verzameltaak_sync();

-- ---------------------------------------------------------------------------
-- TERUG NAAR DE OUDE WERKING (alleen de losse taken per project):
--
-- create or replace function public.herplan_sync_trg() returns trigger
--   language plpgsql security definer set search_path to 'public' as $f$
-- begin
--   begin
--     perform herplan_sync(true);
--   exception when others then
--     raise warning 'herplan_sync_trg (%): %', tg_table_name, sqlerrm;
--   end;
--   return null;
-- end; $f$;
-- drop function if exists public.yoobi_verzameltaak_sync(int);
-- drop index if exists public.taken_yoobi_verzamel_open_uidx;
-- ---------------------------------------------------------------------------
