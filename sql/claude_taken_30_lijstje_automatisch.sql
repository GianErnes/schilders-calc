-- claude_taken_30_lijstje_automatisch.sql — 29-11-2026
-- Het standaardlijstje (plan_taak_sjablonen) automatisch aan elk NIEUW
-- project hangen. Besluit Gian 29-11-2026: het hele lijstje, automatisch.
-- Vervolg op claude_taken_29_projecttaken.sql. Geen wijziging in de apps.
--
-- Hoe het werkt:
--  1. plan_taak_auto_gezien: per Yoobi-projectcode één regel "dit project
--     heeft zijn beurt gehad". Bij het aanmaken gevuld met alle projecten
--     die al bestaan, zodat alleen wat er VANAF NU bij komt taken krijgt.
--  2. plan_taken_auto_nieuw(): loopt de laatste werkvoorraad na. Een code
--     die nog niet gezien is krijgt de taken van het lijstje (wat er op
--     naam al staat wordt overgeslagen) en wordt als gezien genoteerd.
--     Paraplu-projecten (zelfde naamregel als planning.html) en verborgen
--     projecten krijgen niets, maar worden wel als gezien genoteerd.
--  3. Trigger op fin_werkvoorraad: na elke nieuwe of bijgewerkte stand
--     (nachtelijke sync en knop Yoobi verversen). Vangt zijn eigen fouten
--     af: een fout hier mag de sync nooit blokkeren.
--
-- De datum van de taken zet de trigger taken_plan_zet uit taken_29.
-- Idempotent, geen DROP-statements.

-- Projectguard: stopt als dit niet schilders-calc is, of taken_29 ontbreekt.
do $$ begin
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'fin_werkvoorraad') then
    raise exception 'Verkeerd Supabase-project: dit is niet schilders-calc';
  end if;
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'plan_taak_sjablonen') then
    raise exception 'Draai eerst claude_taken_29_projecttaken.sql';
  end if;
end $$;

-- 1. Welke projecten hebben hun beurt gehad -----------------------------------
create table if not exists public.plan_taak_auto_gezien (
  yoobi_code    text primary key,
  gezien_op     timestamptz not null default now(),
  taken_gemaakt integer not null default 0,
  reden         text not null default 'nieuw'
);
alter table public.plan_taak_auto_gezien enable row level security;
comment on table public.plan_taak_auto_gezien is 'Per projectcode: het standaardlijstje is hier al (of bewust niet) automatisch aangehangen (taken_30). reden: start = bestond al bij invoering, nieuw = taken gemaakt, paraplu/verborgen = overgeslagen.';

do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'plan_taak_auto_gezien' and policyname = 'plan_taak_auto_gezien_lezen') then
    create policy plan_taak_auto_gezien_lezen on public.plan_taak_auto_gezien
      for select to authenticated using (taken_rol() = 'alles');
  end if;
end $$;
revoke all on public.plan_taak_auto_gezien from anon, authenticated;
grant select on public.plan_taak_auto_gezien to authenticated;

-- Beginstand: alles wat ooit in een werkvoorraad stond of al op het bord staat.
insert into public.plan_taak_auto_gezien (yoobi_code, reden)
select distinct code, 'start' from (
  select p ->> 'code' as code
    from public.fin_werkvoorraad w, jsonb_array_elements(w.data -> 'projecten') p
  union
  select yoobi_code from public.plan_projecten
  union
  select plan_code from public.taken where plan_code is not null
) alle
where coalesce(code, '') <> ''
on conflict (yoobi_code) do nothing;

-- 2. Nieuwe projecten krijgen het lijstje --------------------------------------
create or replace function public.plan_taken_auto_nieuw()
returns integer
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  r        record;
  v_reden  text;
  v_n      integer;
  v_totaal integer := 0;
begin
  for r in
    select p ->> 'code' as code, coalesce(p ->> 'naam', '') as naam
      from (select w.data from fin_werkvoorraad w order by w.peildatum desc limit 1) laatste,
           jsonb_array_elements(laatste.data -> 'projecten') p
     where coalesce(p ->> 'code', '') <> ''
       and not exists (select 1 from plan_taak_auto_gezien g where g.yoobi_code = p ->> 'code')
  loop
    v_n := 0;
    -- zelfde regel als PARAPLU_REGEL in planning.html
    if r.naam ~* 'onderhoud[^|]{0,30}?plan\D{0,5}(19|20)\d{2}\s*[-–—/]\s*(19|20)\d{2}' then
      v_reden := 'paraplu';
    elsif exists (select 1 from plan_projecten pp where pp.yoobi_code = r.code and pp.zichtbaar = false) then
      v_reden := 'verborgen';
    else
      v_reden := 'nieuw';
      insert into taken (onderwerp, bron, status, soort, toegewezen_aan, piep, categorie, plan_code, plan_dagen_voor)
      select sj.naam, 'eigen', 'actueel', 'eenmalig', sj.toegewezen_aan, true, 'Werkvoorbereiding', r.code, sj.dagen_voor
        from plan_taak_sjablonen sj
       where not exists (select 1 from taken t
                          where t.plan_code = r.code
                            and lower(btrim(t.onderwerp)) = lower(btrim(sj.naam)))
       order by sj.volgorde, sj.naam;
      get diagnostics v_n = row_count;
    end if;
    insert into plan_taak_auto_gezien (yoobi_code, taken_gemaakt, reden)
    values (r.code, v_n, v_reden)
    on conflict (yoobi_code) do nothing;
    v_totaal := v_totaal + v_n;
  end loop;
  return v_totaal;
end;
$function$;

-- 3. Trigger op de werkvoorraad --------------------------------------------------
create or replace function public.plan_taken_auto_trg()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $function$
begin
  begin
    perform plan_taken_auto_nieuw();
  exception when others then
    raise warning 'plan_taken_auto_trg: %', sqlerrm;
  end;
  return null;
end;
$function$;

create or replace trigger trg_fin_werkvoorraad_taken_auto
  after insert or update on public.fin_werkvoorraad
  for each statement execute function public.plan_taken_auto_trg();

revoke all on function public.plan_taken_auto_nieuw() from public, anon, authenticated;
revoke all on function public.plan_taken_auto_trg()   from public, anon, authenticated;
