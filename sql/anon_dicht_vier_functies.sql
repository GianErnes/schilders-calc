-- ============================================================
-- VIER FUNCTIES DICHT VOOR NIET-INGELOGDE BEZOEKERS  (16 december 2026)
--
-- Aanleiding:
--   De beveiligingscontrole van Supabase noemt 30 functies met volle
--   rechten (security definer) die een niet-ingelogde bezoeker mag
--   aanroepen. Op 16-12-2026 zijn ze alle 30 nagelopen:
--     * 20 zijn triggerfuncties; die weigert Postgres bij een losse aanroep.
--     * 6 zoeken op wie er is ingelogd (taken_rol, taken_persoon,
--       taken_mijn_rol, taken_mijn_persoon, taken_yoobi_naam,
--       yoobi_mag_lezen); zonder inlog geven ze leeg of "nee".
--       Die blijven BEWUST open, want rijbeveiliging kan ze gebruiken.
--     * 4 geven zonder inlog een klein beetje prijs. Die gaan hier dicht:
--         taken_sync_status()               fase, aantal en tijdstip van de Yoobi-sync
--         prullenbak_cron_stand()           of de opruimtaak bestaat
--         prullenbak_ouder_bestaat(t, id)   of een id in een tabel bestaat
--         prullenbak_calc_id(t, rij, batch) het id van de calculatie bij een bekend id
--
-- Wat dit doet:
--   Het recht om deze vier uit te voeren gaat weg bij public en anon.
--   Ingelogde gebruikers (authenticated) en service_role houden het,
--   en krijgen het hier voor de zekerheid uitdrukkelijk.
--
-- Wat blijft werken, en waarom (nagelopen op 16-12-2026):
--   * taken.html roept taken_sync_status alleen aan na de controle op een
--     geldige inlog (functie haalYoobiOp).
--   * De prullenbak in index.html leest de view prullenbak_overzicht. Die
--     draait met de rechten van de ingelogde gebruiker en gebruikt
--     prullenbak_ouder_bestaat; authenticated houdt dat recht.
--   * prullenbak_calc_id wordt aangeroepen door de trigger prullenbak_vang,
--     die als eigenaar draait.
--
-- Twee keer draaien kan geen kwaad.
-- Door Claude live gedraaid op 16-12-2026 (migratie anon_dicht_vier_functies).
--
-- LET OP bij herbouw: wordt een van deze functies ooit met DROP en CREATE
-- opnieuw gemaakt, dan komen de standaardrechten terug. Draai dit bestand
-- dan opnieuw. CREATE OR REPLACE laat de rechten ongemoeid.
--
-- Terugdraaien:
--   grant execute on function public.taken_sync_status() to anon;
--   grant execute on function public.prullenbak_cron_stand() to anon;
--   grant execute on function public.prullenbak_ouder_bestaat(text, uuid) to anon;
--   grant execute on function public.prullenbak_calc_id(text, jsonb, text) to anon;
-- ============================================================

-- ---------- 0. Projectwacht ----------
do $wacht$
declare
  f text;
begin
  foreach f in array array[
    'public.taken_sync_status()',
    'public.prullenbak_cron_stand()',
    'public.prullenbak_ouder_bestaat(text, uuid)',
    'public.prullenbak_calc_id(text, jsonb, text)'
  ] loop
    if to_regprocedure(f) is null then
      raise exception 'Verkeerd project of functie ontbreekt: % bestaat hier niet.', f;
    end if;
  end loop;
end
$wacht$;

-- ---------- 1. Recht intrekken bij public en anon ----------
revoke execute on function public.taken_sync_status()                    from public, anon;
revoke execute on function public.prullenbak_cron_stand()                from public, anon;
revoke execute on function public.prullenbak_ouder_bestaat(text, uuid)   from public, anon;
revoke execute on function public.prullenbak_calc_id(text, jsonb, text)  from public, anon;

-- ---------- 2. Ingelogde gebruikers en service_role houden het ----------
grant execute on function public.taken_sync_status()                    to authenticated, service_role;
grant execute on function public.prullenbak_cron_stand()                to authenticated, service_role;
grant execute on function public.prullenbak_ouder_bestaat(text, uuid)   to authenticated, service_role;
grant execute on function public.prullenbak_calc_id(text, jsonb, text)  to authenticated, service_role;

-- ---------- 3. Uitslag ----------
-- Verwacht per functie: anon NEE, authenticated JA, service_role JA, postgres JA.
select f as functie, r as rol,
       case when has_function_privilege(r, f, 'execute') then 'JA' else 'NEE' end as mag_uitvoeren
from unnest(array[
       'public.taken_sync_status()',
       'public.prullenbak_cron_stand()',
       'public.prullenbak_ouder_bestaat(text, uuid)',
       'public.prullenbak_calc_id(text, jsonb, text)']) as f
cross join unnest(array['anon', 'authenticated', 'service_role', 'postgres']) as r
order by f, r;
