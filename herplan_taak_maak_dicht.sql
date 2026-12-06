-- ============================================================
-- HERPLAN_TAAK_MAAK DICHT VOOR DE BUITENWERELD  (6 december 2026)
--
-- Wat dit doet:
--   De databasefunctie herplan_taak_maak(code, oud, nieuw) maakt de taak
--   "Yoobi: project- en orderdata aanpassen, start verschoven" voor Maud.
--   Hij draait met volle rechten (security definer) en mocht tot vandaag
--   door iedereen worden aangeroepen, ook door een niet-ingelogde bezoeker
--   met de openbare sleutel uit de repo. Die kon zo taken met eigen tekst
--   in de takenlijst zetten.
--
--   Dit bestand trekt dat recht in voor public, anon en authenticated.
--   De planning roept de functie niet rechtstreeks aan: dat doen de twee
--   databasetriggers trg_plan_projecten_herplan en trg_plan_fasen_herplan.
--   Die draaien als eigenaar en blijven gewoon werken.
--
-- Twee keer draaien kan geen kwaad.
-- Door Claude live gedraaid op 06-12-2026 (migratie herplan_taak_maak_dicht).
--
-- LET OP bij herbouw: wordt de functie ooit met DROP en CREATE opnieuw
-- gemaakt, dan komen de standaardrechten terug. Draai dit bestand dan
-- opnieuw. CREATE OR REPLACE laat de rechten ongemoeid.
--
-- Terugdraaien (niet aanbevolen):
--   grant execute on function public.herplan_taak_maak(text, date, date)
--     to authenticated;
-- ============================================================

-- ---------- 0. Projectwacht ----------
do $wacht$
begin
  if to_regprocedure('public.herplan_taak_maak(text, date, date)') is null then
    raise exception 'Verkeerd project of functie ontbreekt: herplan_taak_maak(text, date, date) bestaat hier niet.';
  end if;
end
$wacht$;

-- ---------- 1. Recht intrekken ----------
revoke execute on function public.herplan_taak_maak(text, date, date)
  from public, anon, authenticated;

-- ---------- 2. Uitslag ----------
-- Verwacht: anon en authenticated NEE, service_role en postgres JA.
select r as rol,
       case when has_function_privilege(r, 'public.herplan_taak_maak(text, date, date)', 'execute')
            then 'JA' else 'NEE' end as mag_uitvoeren
from unnest(array['anon', 'authenticated', 'service_role', 'postgres']) as r;
