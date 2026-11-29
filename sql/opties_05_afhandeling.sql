-- opties_05_afhandeling.sql — 29-11-2026 — hoort bij index.html v4.132.0.
-- Eén kolom op public.offerte_accorderingen: hoe is de online keuze van de
-- klant afgehandeld?
--
-- Aanleiding: Controlerapport 2026-11-29, bevindingen 7 en 8, en de briefing
-- "stap 2: Calc, opties veilig maken" van dezelfde dag. Besluit Gian
-- 29-11-2026: keuze 2A (een eigen kolom, niet achteraf afleiden).
--
--   optie_afhandeling  staat naast het stempel optie_verwerkt_op en zegt wat
--                      dat stempel betekent:
--                        bezig       de app heeft het stempel opgeëist en is aan
--                                    het omzetten. Blijft dit staan, dan is de
--                                    verwerking halverwege blijven hangen; de app
--                                    herkent dat bij het openen en maakt het af.
--                        verwerkt    de app heeft de calculatie in de samenstelling
--                                    van de klant gezet.
--                        afgetekend  de keuze stond al zo in de calculatie (met de
--                                    hand vastgelegd); alleen afgetekend.
--                        hand        de app kon de keuze niet verwerken en de
--                                    gebruiker koos "ik regel dit met de hand".
--                      Leeg bij een leeg stempel = nog te verwerken.
--                      Leeg bij een gezet stempel = afgehandeld door v4.131.x,
--                      die deze kolom niet kent; hoe is dan niet vastgelegd.
--
-- Bewust GEEN koppeling tussen de twee kolommen in een constraint: v4.131.2
-- zet het stempel zonder deze kolom en moet blijven werken tot de upload.
--
-- Rechten: de policy op offerte_accorderingen staat een ingelogde gebruiker
-- alles toe (gemeten 29-11-2026 in pg_policies). Prullenbak: terugzetten gaat
-- met jsonb_populate_record; een bewaarde rij van voor deze migratie krijgt
-- een lege waarde.
--
-- Idempotent. Bestaande rijen houden de kolom leeg. index.html v4.131.2 en
-- ouder en de Edge Function offerte-accord noemen de kolom niet en blijven
-- werken. VOLGORDE: eerst deze SQL, dan index.html. Geen Edge Function.

-- Projectguard: stopt als dit niet schilders-calc is.
do $$ begin
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'fin_werkvoorraad') then
    raise exception 'Verkeerd Supabase-project: dit is niet schilders-calc';
  end if;
end $$;

alter table public.offerte_accorderingen
  add column if not exists optie_afhandeling text;

do $$ begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'offerte_accorderingen_optie_afhandeling_check'
      and conrelid = 'public.offerte_accorderingen'::regclass
  ) then
    alter table public.offerte_accorderingen
      add constraint offerte_accorderingen_optie_afhandeling_check
      check (optie_afhandeling is null or optie_afhandeling in ('bezig', 'verwerkt', 'afgetekend', 'hand'));
  end if;
end $$;

comment on column public.offerte_accorderingen.optie_afhandeling is
  'v4.132.0: wat het stempel optie_verwerkt_op betekent: bezig, verwerkt, afgetekend of hand. Leeg bij gezet stempel = afgehandeld door v4.131.x, hoe is niet vastgelegd.';

-- Controle: de kolom en de constraint bestaan, en de kolom is overal leeg.
select
  (select count(*) from information_schema.columns
    where table_schema = 'public' and table_name = 'offerte_accorderingen'
      and column_name = 'optie_afhandeling') as kolom_aanwezig,          -- hoort 1 te zijn
  (select count(*) from pg_constraint
    where conname = 'offerte_accorderingen_optie_afhandeling_check') as constraint_aanwezig,  -- hoort 1 te zijn
  (select count(*) from public.offerte_accorderingen) as links_totaal,
  (select count(*) from public.offerte_accorderingen
    where optie_afhandeling is not null) as links_met_waarde;            -- hoort 0 te zijn
