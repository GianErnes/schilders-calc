-- offerte_taken_sync_v4.sql
-- Ernes Schilders · 22 november 2026 · geen app-versie (index.html en taken.html ongewijzigd)
--
-- WAT ER VERANDERT
-- De taak "Offerte uitbrengen · <projectnaam>" voor Gian stond op de deadline
-- min 3 dagen om 09:00. De app vult de deadline met opname plus 14 dagen, dus
-- de taak viel 11 dagen na de opname. Besluit Gian 22-11-2026:
--
--   1. De taak staat op de eerstvolgende maandag na de opnamedag, 13:30 uur.
--   2. Is de opname zelf op maandag, dan de dag erna (dinsdag 13:30).
--   3. De taak blijft op naam van Gian. De naam van de taak blijft ook.
--
-- Uit het voorstel van dezelfde dag, door Gian niet weersproken:
--
--   4. Geen opnamedatum maar wel een deadline: de oude regel (deadline min 3
--      dagen, 09:00).
--   5. Ligt het berekende moment al in het verleden, dan vandaag (was al zo).
--   6. Een bestaande taak wordt alleen opnieuw gepland als het berekende moment
--      verandert (andere opnamedatum, of zonder opnamedatum een andere
--      deadline), of als de calculatie terugkomt uit verzonden, geaccepteerd,
--      verloren of planbasis. Een wissel tussen afspraak, concept en gereed
--      laat de geplande tijd met rust. Tot vandaag zette elke statuswissel de
--      taak terug op de berekende dag, ook als Gian hem in de Takenapp had
--      verzet, en ging mail_op op leeg zodat de melding opnieuw kwam.
--   7. De deadline stuurt de taak niet meer zodra er een opnamedatum is. De
--      taak vervalt pas als opnamedatum én deadline allebei leeg zijn (was:
--      deadline leeg).
--   8. Bestaande open taken blijven staan waar ze staan. Dit bestand werkt
--      niets bij; alleen de functie verandert.
--
-- TWEE REPARATIES IN HETZELFDE BLOK (blok A, de uitbreng-taak)
--   a. piep_op. De oude functie zette een tijd zonder tijdzone (09:00) in een
--      kolom mét tijdzone, in een sessie die op UTC staat. De melding kwam
--      daardoor een uur te laat in de winter en twee uur in de zomer (gemeten
--      22-11-2026: gepland_op 09:00, piep_op 10:00 Nederlandse tijd; in
--      oktober 11:00). In blok A staat nu AT TIME ZONE 'Europe/Amsterdam'.
--      Blok C en D (de maandagtaken van Maud) hebben dezelfde afwijking en
--      zijn NIET aangepast: daar is niet om gevraagd.
--   b. klantnaam. taken.klantnaam mag niet leeg-NULL zijn, de oude functie
--      schreef NULL bij een calculatie zonder klant. In blok A staat nu
--      COALESCE(NEW.klant, ''). Blok C en D zijn ook hierin NIET aangepast.
--   Verder zet een echte herplanning naast mail_op ook push_op op leeg, zoals
--   taken_plan_zet dat doet, zodat de pushmelding op het nieuwe moment komt.
--
-- BASIS
-- Gebouwd op de functie zoals die op 22 november 2026 in de database stond,
-- teruggelezen met pg_get_functiondef. Die was nieuwer dan
-- sql/offerte_taken_sync_v3.sql in de repo (o.a. maud_maandag() en de
-- opdrachtketen van 2 november 2026). Buiten blok A, de vroege uitgang, de
-- voorwaarde in het terugweg-blok en blok B is er niets gewijzigd.
--
-- NIEUW: public.offerte_uitbreng_moment(opname, deadline)
-- Rekent het geplande moment uit, zonder de klem op vandaag. Los van de
-- trigger te controleren:  select offerte_uitbreng_moment(date '2026-11-28', null);
--
-- IDEMPOTENT: CREATE OR REPLACE, mag zo vaak gedraaid worden als nodig.
-- De trigger trg_offerte_taken op calculaties blijft ongewijzigd bestaan
-- (AFTER INSERT OR DELETE OR UPDATE, zonder kolomlijst, dus hij vuurt al bij
-- een gewijzigde opnamedatum).
--
-- TERUG NAAR DE OUDE REGEL: draai sql/offerte_taken_sync_voor_v4.sql. Dat is
-- de functie zoals die tot 22 november 2026 in de database stond. De
-- hulpfunctie offerte_uitbreng_moment mag dan blijven staan; niets gebruikt
-- hem meer.

-- Projectguard: stopt als dit niet schilders-calc is.
do $$ begin
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'fin_werkvoorraad') then
    raise exception 'Verkeerd Supabase-project: dit is niet schilders-calc';
  end if;
end $$;


-- ── Het geplande moment van de uitbreng-taak, zonder klem op vandaag ──
--    opname bekend:   eerstvolgende maandag na de opnamedag, 13:30
--                     (opname op maandag: de dinsdag erna)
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
      (p_opname
        + CASE WHEN EXTRACT(isodow FROM p_opname)::int = 1 THEN 1
               ELSE 8 - EXTRACT(isodow FROM p_opname)::int END)
      + time '13:30'
    WHEN p_deadline IS NOT NULL THEN
      (p_deadline - 3) + time '09:00'
    ELSE NULL
  END;
$function$;

COMMENT ON FUNCTION public.offerte_uitbreng_moment(date, date) IS
  'Gepland moment van de taak Offerte uitbrengen: eerstvolgende maandag na de opname 13:30 (opname op maandag: dinsdag), zonder opname deadline min 3 dagen 09:00. Zonder klem op vandaag; die zit in offerte_taken_sync (v4, 22-11-2026).';

REVOKE ALL ON FUNCTION public.offerte_uitbreng_moment(date, date) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.offerte_uitbreng_moment(date, date) TO authenticated, service_role;


CREATE OR REPLACE FUNCTION public.offerte_taken_sync()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  vandaag      date;
  plan_ts      timestamp;
  nu_lokaal    timestamp;
  projectnaam  text;
  ruw_nieuw    timestamp;   -- v4: berekend moment bij de nieuwe rij
  ruw_oud      timestamp;   -- v4: berekend moment bij de oude rij (alleen UPDATE)
  oud_status   text;        -- v4: status van de oude rij (alleen UPDATE)
  opnieuw      boolean;     -- v4: taak (opnieuw) plannen, of alleen de naam bijhouden
BEGIN
  vandaag   := (now() AT TIME ZONE 'Europe/Amsterdam')::date;
  nu_lokaal := (now() AT TIME ZONE 'Europe/Amsterdam');

  -- Calculatie verwijderd: open offerte-taken laten vervallen.
  -- Raakt ook de Yoobi-, plan- en inplan-taken; dat is met opzet.
  IF TG_OP = 'DELETE' THEN
    UPDATE taken
       SET status = 'vervallen', piep = false, mail_op = NULL
     WHERE bron = 'offerte'
       AND bron_ref = OLD.id
       AND voltooid_op IS NULL
       AND status IS DISTINCT FROM 'vervallen';
    RETURN OLD;
  END IF;

  -- v4: de opnamedatum telt nu ook mee.
  IF TG_OP = 'UPDATE'
     AND NEW.deadline_datum IS NOT DISTINCT FROM OLD.deadline_datum
     AND NEW.opname_datum   IS NOT DISTINCT FROM OLD.opname_datum
     AND NEW.status         IS NOT DISTINCT FROM OLD.status THEN
    RETURN NEW;
  END IF;

  projectnaam := COALESCE(NULLIF(NEW.naam, ''), 'zonder naam');

  ruw_nieuw := offerte_uitbreng_moment(NEW.opname_datum, NEW.deadline_datum);
  IF TG_OP = 'UPDATE' THEN
    ruw_oud    := offerte_uitbreng_moment(OLD.opname_datum, OLD.deadline_datum);
    oud_status := OLD.status;
  END IF;

  -- Terugweg: van verzonden/geaccepteerd/verloren terug naar open.
  -- De Yoobi-taken worden hier NIET aangeraakt.
  IF TG_OP = 'UPDATE'
     AND OLD.status IN ('verzonden', 'geaccepteerd', 'verloren')
     AND NEW.status IN ('afspraak', 'concept', 'gereed') THEN

    IF ruw_nieuw IS NOT NULL THEN      -- v4: was NEW.deadline_datum IS NOT NULL
      UPDATE taken
         SET voltooid_op = NULL, status = 'actueel'
       WHERE bron = 'offerte'
         AND bron_ref = NEW.id
         AND bron_kenmerk = 'uitbrengen';
    END IF;

    UPDATE taken
       SET status = 'vervallen', piep = false, mail_op = NULL
     WHERE bron = 'offerte'
       AND bron_ref = NEW.id
       AND bron_kenmerk IN ('nabellen', 'opvolg-bel')
       AND voltooid_op IS NULL
       AND status IS DISTINCT FROM 'vervallen';

    UPDATE taken t
       SET status = 'actueel'
      FROM todos td
     WHERE t.bron = 'offerte'
       AND t.bron_kenmerk = 'todo'
       AND t.bron_ref = td.id
       AND td.calculatie_id = NEW.id
       AND td.done = false
       AND t.voltooid_op IS NULL
       AND t.status = 'vervallen';
  END IF;

  -- A. Er is een moment te berekenen en de offerte is nog niet uitgebracht.
  --    v4: het moment komt uit offerte_uitbreng_moment (opname gaat voor
  --    deadline); ligt het in het verleden, dan vandaag op hetzelfde uur.
  IF ruw_nieuw IS NOT NULL
     AND NEW.status IN ('afspraak', 'concept', 'gereed') THEN

    plan_ts := GREATEST(ruw_nieuw::date, vandaag) + ruw_nieuw::time;

    -- Opnieuw plannen bij een nieuwe calculatie, een ander berekend moment,
    -- of terugkomst uit een status waarin de taak dicht of vervallen was.
    -- Een wissel tussen afspraak, concept en gereed plant NIET opnieuw.
    opnieuw := TG_OP = 'INSERT'
            OR ruw_nieuw IS DISTINCT FROM ruw_oud
            OR oud_status IS NULL
            OR oud_status NOT IN ('afspraak', 'concept', 'gereed');

    IF opnieuw THEN
      INSERT INTO taken
        (onderwerp, klantnaam, gepland_op, piep, piep_op,
         soort, toegewezen_aan, vandaag, bron, bron_ref, bron_kenmerk, status)
      VALUES
        ('Offerte uitbrengen · ' || projectnaam,
         COALESCE(NEW.klant, ''), plan_ts, true,
         plan_ts AT TIME ZONE 'Europe/Amsterdam',
         'eenmalig', 'gian', false, 'offerte', NEW.id, 'uitbrengen', 'actueel')
      ON CONFLICT (bron_ref, bron_kenmerk) WHERE bron = 'offerte'
      DO UPDATE SET
         gepland_op = EXCLUDED.gepland_op,
         piep       = true,
         piep_op    = EXCLUDED.piep_op,
         mail_op    = NULL,
         push_op    = NULL,
         status     = 'actueel',
         onderwerp  = EXCLUDED.onderwerp,
         klantnaam  = EXCLUDED.klantnaam
      WHERE taken.voltooid_op IS NULL;
    ELSE
      -- Taak bestaat al en het moment is niet veranderd: alleen naam en klant
      -- bijhouden. Bestaat de taak nog niet (calculatie van voor de trigger),
      -- dan ontstaat hij hier alsnog.
      INSERT INTO taken
        (onderwerp, klantnaam, gepland_op, piep, piep_op,
         soort, toegewezen_aan, vandaag, bron, bron_ref, bron_kenmerk, status)
      VALUES
        ('Offerte uitbrengen · ' || projectnaam,
         COALESCE(NEW.klant, ''), plan_ts, true,
         plan_ts AT TIME ZONE 'Europe/Amsterdam',
         'eenmalig', 'gian', false, 'offerte', NEW.id, 'uitbrengen', 'actueel')
      ON CONFLICT (bron_ref, bron_kenmerk) WHERE bron = 'offerte'
      DO UPDATE SET
         onderwerp  = EXCLUDED.onderwerp,
         klantnaam  = EXCLUDED.klantnaam
      WHERE taken.voltooid_op IS NULL
        AND (taken.onderwerp IS DISTINCT FROM EXCLUDED.onderwerp
             OR taken.klantnaam IS DISTINCT FROM EXCLUDED.klantnaam);
    END IF;
  END IF;

  -- B. Niets meer om op te plannen: opnamedatum en deadline zijn allebei leeg
  --    (v4: was "deadline leeggehaald").
  IF TG_OP = 'UPDATE'
     AND ruw_nieuw IS NULL
     AND ruw_oud IS NOT NULL THEN
    UPDATE taken
       SET status = 'vervallen', piep = false, mail_op = NULL
     WHERE bron = 'offerte'
       AND bron_ref = NEW.id
       AND bron_kenmerk = 'uitbrengen'
       AND voltooid_op IS NULL
       AND status IS DISTINCT FROM 'vervallen';
  END IF;

  -- C. Offerte uitgebracht (status naar verzonden)
  IF NEW.status = 'verzonden'
     AND (TG_OP = 'INSERT' OR OLD.status IS DISTINCT FROM 'verzonden') THEN

    UPDATE taken
       SET voltooid_op = nu_lokaal, piep = false, mail_op = NULL
     WHERE bron = 'offerte'
       AND bron_ref = NEW.id
       AND bron_kenmerk = 'uitbrengen'
       AND voltooid_op IS NULL
       AND status IS DISTINCT FROM 'vervallen';

    -- Nabeltaak komt uit de Edge Function offerte-herinnering (opvolg-bel).
    plan_ts := maud_maandag();   -- 2 nov 2026: maandag vóór 13:30 = vandaag

    INSERT INTO taken
      (onderwerp, klantnaam, gepland_op, piep, piep_op,
       soort, toegewezen_aan, vandaag, bron, bron_ref, bron_kenmerk, status)
    VALUES
      ('Stukken in Yoobi bij verkoop zetten · ' || projectnaam,
       NULLIF(NEW.klant, ''), plan_ts, true, plan_ts,
       'eenmalig', 'maud', false, 'offerte', NEW.id, 'yoobi-verkoop', 'actueel')
    ON CONFLICT (bron_ref, bron_kenmerk) WHERE bron = 'offerte'
    DO NOTHING;
  END IF;

  -- D. Geaccepteerd of verloren
  IF NEW.status IN ('geaccepteerd', 'verloren')
     AND (TG_OP = 'INSERT' OR OLD.status IS DISTINCT FROM NEW.status) THEN

    UPDATE taken
       SET status = 'vervallen', piep = false, mail_op = NULL
     WHERE bron = 'offerte'
       AND bron_ref = NEW.id
       AND bron_kenmerk IN ('uitbrengen', 'nabellen', 'opvolg-bel')
       AND voltooid_op IS NULL
       AND status IS DISTINCT FROM 'vervallen';

    IF NEW.status = 'verloren' THEN
      UPDATE taken t
         SET status = 'vervallen', piep = false, mail_op = NULL
        FROM todos td
       WHERE t.bron = 'offerte'
         AND t.bron_kenmerk = 'todo'
         AND t.bron_ref = td.id
         AND td.calculatie_id = NEW.id
         AND t.voltooid_op IS NULL
         AND t.status IS DISTINCT FROM 'vervallen';
    END IF;

    -- Stap 1 opdrachtketen (2 nov 2026): Maud maakt het Yoobi-project aan.
    -- Bij afvinken maakt taken_akkoord_keten de inplan-taak voor Gian.
    IF NEW.status = 'geaccepteerd' THEN
      plan_ts := maud_maandag();

      INSERT INTO taken
        (onderwerp, klantnaam, gepland_op, piep, piep_op,
         soort, toegewezen_aan, vandaag, bron, bron_ref, bron_kenmerk, status)
      VALUES
        ('Yoobi: project aanmaken en getekende offerte erbij · ' || projectnaam,
         NULLIF(NEW.klant, ''), plan_ts, true, plan_ts,
         'eenmalig', 'maud', false, 'offerte', NEW.id, 'yoobi-akkoord', 'actueel')
      ON CONFLICT (bron_ref, bron_kenmerk) WHERE bron = 'offerte'
      DO NOTHING;
    END IF;
  END IF;

  RETURN NEW;
END;
$function$;


-- Controle: zo valt de taak per weekdag van de opname (week van 23 november 2026).
-- Een resultaat met zeven regels betekent dat het bestand tot het eind gelopen is.
SELECT (ARRAY['maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag','zondag'])[EXTRACT(isodow FROM x.d)::int]
         || ' ' || to_char(x.d, 'DD-MM-YYYY')                              AS opname,
       (ARRAY['maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag','zondag'])[EXTRACT(isodow FROM x.m)::int]
         || ' ' || to_char(x.m, 'DD-MM-YYYY HH24:MI')                      AS taak_op
  FROM (SELECT g::date AS d, public.offerte_uitbreng_moment(g::date, NULL) AS m
          FROM generate_series(date '2026-11-23', date '2026-11-29', interval '1 day') AS g) x
 ORDER BY x.d;
