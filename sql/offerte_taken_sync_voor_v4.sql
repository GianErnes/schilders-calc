-- offerte_taken_sync_voor_v4.sql
-- Ernes Schilders · vastgelegd op 22 november 2026
--
-- WAT DIT IS
-- De functie offerte_taken_sync zoals die tot 22 november 2026 in de database
-- stond, letterlijk teruggelezen met pg_get_functiondef vlak voor v4 werd
-- gedraaid (md5 van de definitie: c0e76bbfa0b72bb3adcaf82e7ac72b92, 6096
-- tekens, lokaal en live gelijk).
--
-- WAAROM DIT BESTAND
-- 1. Terugvalpad. Draai dit bestand en de taak "Offerte uitbrengen" staat
--    weer op de deadline min 3 dagen, 09:00, en elke statuswissel plant hem
--    opnieuw. De hulpfunctie offerte_uitbreng_moment mag blijven staan;
--    niets gebruikt hem dan nog.
-- 2. De repo liep achter. sql/offerte_taken_sync_v3.sql is van 3 augustus
--    2026. Wat er daarna in de database is veranderd (maud_maandag() en de
--    opdrachtketen van 2 november 2026, de taak "Yoobi: project aanmaken en
--    getekende offerte erbij") stond in geen enkel bestand in de openbare repo.
--
-- LET OP bij terugdraaien: de twee reparaties uit v4 gaan dan ook terug. De
-- melding van de uitbreng-taak komt weer een uur (winter) of twee uur (zomer)
-- na de geplande tijd, en een calculatie zonder klant met een deadline geeft
-- een fout bij het opslaan (klantnaam mag niet NULL zijn).
--
-- IDEMPOTENT: CREATE OR REPLACE. De trigger trg_offerte_taken blijft staan.

-- Projectguard: stopt als dit niet schilders-calc is.
do $$ begin
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'fin_werkvoorraad') then
    raise exception 'Verkeerd Supabase-project: dit is niet schilders-calc';
  end if;
end $$;

CREATE OR REPLACE FUNCTION public.offerte_taken_sync()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  vandaag      date;
  plan_dag     date;
  plan_ts      timestamp;
  nu_lokaal    timestamp;
  projectnaam  text;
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

  IF TG_OP = 'UPDATE'
     AND NEW.deadline_datum IS NOT DISTINCT FROM OLD.deadline_datum
     AND NEW.status         IS NOT DISTINCT FROM OLD.status THEN
    RETURN NEW;
  END IF;

  projectnaam := COALESCE(NULLIF(NEW.naam, ''), 'zonder naam');

  -- Terugweg: van verzonden/geaccepteerd/verloren terug naar open.
  -- De Yoobi-taken worden hier NIET aangeraakt.
  IF TG_OP = 'UPDATE'
     AND OLD.status IN ('verzonden', 'geaccepteerd', 'verloren')
     AND NEW.status IN ('afspraak', 'concept', 'gereed') THEN

    IF NEW.deadline_datum IS NOT NULL THEN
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

  -- A. Deadline aanwezig en offerte nog niet uitgebracht
  IF NEW.deadline_datum IS NOT NULL
     AND NEW.status IN ('afspraak', 'concept', 'gereed') THEN

    plan_dag := GREATEST(NEW.deadline_datum - 3, vandaag);
    plan_ts  := plan_dag + time '09:00';

    INSERT INTO taken
      (onderwerp, klantnaam, gepland_op, piep, piep_op,
       soort, toegewezen_aan, vandaag, bron, bron_ref, bron_kenmerk, status)
    VALUES
      ('Offerte uitbrengen · ' || projectnaam,
       NULLIF(NEW.klant, ''), plan_ts, true, plan_ts,
       'eenmalig', 'gian', false, 'offerte', NEW.id, 'uitbrengen', 'actueel')
    ON CONFLICT (bron_ref, bron_kenmerk) WHERE bron = 'offerte'
    DO UPDATE SET
       gepland_op = EXCLUDED.gepland_op,
       piep       = true,
       piep_op    = EXCLUDED.piep_op,
       mail_op    = NULL,
       status     = 'actueel',
       onderwerp  = EXCLUDED.onderwerp,
       klantnaam  = EXCLUDED.klantnaam
    WHERE taken.voltooid_op IS NULL;
  END IF;

  -- B. Deadline leeggehaald
  IF TG_OP = 'UPDATE'
     AND NEW.deadline_datum IS NULL
     AND OLD.deadline_datum IS NOT NULL THEN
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
$function$
;
