-- tijd_03_meting.sql — 13-12-2026 — hoort bij index.html v4.137.0
-- Tijdregistratie per calculatie: alleen apptijd, zonder doortellen.
--
-- Aanleiding (Gian, 13-12-2026): "meet alleen hoelang ik met de app bezig ben, het
-- meest zuiver". Tot en met v4.136.0 eindigde elk tijdblok 10 minuten na de laatste
-- aanraking. GEMETEN op 13-12-2026 in calculatie_tijd (607 blokken sinds 19-10-2026):
-- 167,1 uur in de app-telling, waarvan 67,2 uur tussen eerste en laatste aanraking.
--
-- Wat dit bestand doet
--   1. Kolom meting (smallint, standaard 1, leeg toegestaan) op public.calculatie_tijd.
--        1 of leeg = oude meting (tot en met v4.136.0): einde = laatste aanraking + 10 minuten.
--        2         = nieuwe meting (vanaf v4.137.0): einde = laatste aanraking.
--      De app schrijft bij een nieuw blok meting = 2. Een apparaat dat nog een oude
--      versie in het geheugen heeft, noemt de kolom niet en krijgt dus vanzelf 1.
--   2. Regel calculatie_tijd_meting_check: alleen 1 of 2 (of leeg).
--
-- Wat dit bestand NIET doet
--   * Het wijzigt geen enkel bestaand blok. begin en einde van de oude blokken
--     blijven staan zoals ze gemeten zijn. De app haalt bij het optellen de staart
--     van 10 minuten van een oud blok af (behalve bij een blok dat door een wissel
--     Opname/Uitwerking is afgesloten: dat had geen staart). Terug naar de oude
--     telling kan dus altijd.
--
-- Waarom leeg toegestaan: de prullenbak zet een verwijderde rij terug uit de
-- bewaarde gegevens; een rij van vóór vandaag kent de kolom niet en komt dan leeg
-- terug. Leeg telt als oude meting, dat klopt voor zo'n rij.
--
-- Rechten: de kolom valt onder de bestaande rijbeveiliging van calculatie_tijd
-- (policy "calculatie_tijd ingelogd alles"). Geen nieuwe tabel, functie of trigger.
--
-- Idempotent: opnieuw draaien kan zonder risico.

do $$
begin
  if to_regclass('public.calculatie_tijd') is null then
    raise exception 'Verkeerd project of verkeerde volgorde: tabel public.calculatie_tijd bestaat hier niet (hoort bij schilders-calc, aangemaakt met v4.95.0)';
  end if;
end $$;

alter table public.calculatie_tijd
  add column if not exists meting smallint default 1;

alter table public.calculatie_tijd
  drop constraint if exists calculatie_tijd_meting_check;
alter table public.calculatie_tijd
  add constraint calculatie_tijd_meting_check check (meting in (1, 2));

comment on column public.calculatie_tijd.meting is
  '1 of leeg = oude meting t/m v4.136.0 (einde = laatste aanraking + 10 min); 2 = vanaf v4.137.0 (einde = laatste aanraking). Zie sql/tijd_03_meting.sql.';

-- Controle
do $$
declare n int; m int;
begin
  select count(*) into n from information_schema.columns
   where table_schema = 'public' and table_name = 'calculatie_tijd'
     and column_name = 'meting' and data_type = 'smallint' and is_nullable = 'YES'
     and column_default = '1';
  if n <> 1 then raise exception 'Controle mislukt: kolom meting (smallint, standaard 1, leeg toegestaan) niet gevonden'; end if;
  raise notice 'GOED 1/3: calculatie_tijd.meting bestaat (smallint, standaard 1)';

  select count(*) into n from pg_constraint
   where conrelid = 'public.calculatie_tijd'::regclass and conname = 'calculatie_tijd_meting_check';
  if n <> 1 then raise exception 'Controle mislukt: regel calculatie_tijd_meting_check ontbreekt'; end if;
  raise notice 'GOED 2/3: regel calculatie_tijd_meting_check staat erop (alleen 1 of 2)';

  select count(*) filter (where meting = 2), count(*) filter (where meting is distinct from 2)
    into n, m from public.calculatie_tijd;
  raise notice 'GOED 3/3: % blok(ken) nieuwe meting, % blok(ken) oude meting', n, m;
end $$;
