-- offerte_uitbreng_moment_v2.sql
-- Ernes Schilders · 8 december 2026 · geen app-versie (index.html en taken.html ongewijzigd)
--
-- WAT ER VERANDERT
-- De taak "Offerte uitbrengen · <projectnaam>" voor Gian stond sinds
-- 22 november 2026 op de eerstvolgende maandag na de opname om 13:30 (opname
-- op maandag: de dinsdag erna). Besluit Gian 8-12-2026: de taak staat op de
-- dag na de opname, zodat hij een uit te brengen offerte meteen in de
-- Takenapp ziet.
--
--   1. Opnamedatum ingevuld: de dag na de opname, 08:00 uur. Elke weekdag
--      hetzelfde; de uitzondering voor maandag vervalt.
--   2. Geen opnamedatum maar wel een deadline: ongewijzigd, deadline min 3
--      dagen, 09:00.
--   3. Geen van beide: geen taak (ongewijzigd).
--
-- Alleen de hulpfunctie offerte_uitbreng_moment verandert. De triggerfunctie
-- offerte_taken_sync (v4, sql/offerte_taken_sync_v4.sql) roept hem aan en is
-- NIET gewijzigd. Wat daar geregeld is blijft dus zo: ligt het moment in het
-- verleden dan vandaag op hetzelfde uur, een met de hand verzette taak blijft
-- staan bij een statuswissel, en een andere opnamedatum plant opnieuw.
--
-- Het tijdstip 08:00 is een voorstel van 8-12-2026 dat Gian met "doe maar"
-- heeft overgenomen; de dag (opname plus 1) is zijn eigen keuze.
--
-- BESTAANDE TAKEN: dit bestand werkt geen taken bij. De open taken zijn op
-- 8-12-2026 los, eenmalig, via de Supabase-koppeling verplaatst (zie
-- SYSTEEM.md, sectie van 8 december 2026).
--
-- IDEMPOTENT: CREATE OR REPLACE, mag zo vaak gedraaid worden als nodig.
--
-- TERUG NAAR DE MAANDAGREGEL: draai sql/offerte_taken_sync_v4.sql opnieuw.
-- Dat zet zowel deze hulpfunctie als de triggerfunctie terug op de stand van
-- 22 november 2026.

-- Projectguard: stopt als dit niet schilders-calc is.
do $$ begin
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'fin_werkvoorraad') then
    raise exception 'Verkeerd Supabase-project: dit is niet schilders-calc';
  end if;
end $$;


-- ── Het geplande moment van de uitbreng-taak, zonder klem op vandaag ──
--    opname bekend:   de dag na de opname, 08:00
--    alleen deadline: deadline min 3 dagen, 09:00
--    geen van beide:  NULL (geen taak)
CREATE OR REPLACE FUNCTION public.offerte_uitbreng_moment(p_opname date, p_deadline date)
 RETURNS timestamp without time zone
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  SELECT CASE
    WHEN p_opname IS NOT NULL THEN
      (p_opname + 1) + time '08:00'
    WHEN p_deadline IS NOT NULL THEN
      (p_deadline - 3) + time '09:00'
    ELSE NULL
  END;
$function$;

COMMENT ON FUNCTION public.offerte_uitbreng_moment(date, date) IS
  'Gepland moment van de taak Offerte uitbrengen: de dag na de opname 08:00 (v2, 8-12-2026; was de maandag na de opname 13:30), zonder opname deadline min 3 dagen 09:00. Zonder klem op vandaag; die zit in offerte_taken_sync (v4, 22-11-2026).';

REVOKE ALL ON FUNCTION public.offerte_uitbreng_moment(date, date) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.offerte_uitbreng_moment(date, date) TO authenticated, service_role;
