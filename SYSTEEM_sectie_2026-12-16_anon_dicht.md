<!-- Losse sectie voor SYSTEEM.md, gemaakt op 16-12-2026.
     Niet in SYSTEEM.md zelf verwerkt, omdat de levering van Calc v4.137.0 (13-12-2026)
     met een eigen SYSTEEM.md nog niet op GitHub stond. Bij de eerstvolgende bouwsessie
     voegt Claude deze sectie onderaan SYSTEEM.md in, zet in de sectie van 6 december 2026
     (herplan_taak_maak dicht) de twee punten onder "Open" op afgehandeld, en haalt dit
     losse bestand daarna weg. -->

## Wat er op 16 december 2026 gedaan is: controle op gelekte wachtwoorden aan en vier functies dicht voor niet-ingelogde bezoekers (SQL anon_dicht_vier_functies, geen app-wijziging, geen Edge Function)

**Aanleiding.** De twee open punten uit de sectie van 6 december 2026 (herplan_taak_maak dicht): de controle op gelekte wachtwoorden stond uit, en de `security definer`-functies die `anon` mag uitvoeren waren nog niet per stuk nagelopen.

**Controle op gelekte wachtwoorden.** Door Gian aangezet op 16-12 in het Supabase-dashboard: project `schilders-calc` → Authentication → Sign In / Providers → Email → *Prevent use of leaked passwords*. Daarna is de beveiligingscontrole van Supabase opnieuw gedraaid: de melding is weg. De schakelaar werkt bij aanmelden en bij het wijzigen van een wachtwoord (tekst in het dashboard); bestaande wachtwoorden worden er niet door geraakt. **Niet getest:** een echte wachtwoordwijziging met een gelekt wachtwoord.

**De functies nagelopen (16-12, gemeten in de database).** De adviseur noemde er 30. Alle 30 opgevraagd, van de 10 die geen trigger zijn de code gelezen.

| Groep | Aantal | Oordeel |
|---|---|---|
| Triggerfuncties | 20 | Postgres weigert een losse aanroep. Blijven zo. |
| Zoeken op de ingelogde gebruiker: `taken_rol`, `taken_persoon`, `taken_mijn_rol`, `taken_mijn_persoon`, `taken_yoobi_naam`, `yoobi_mag_lezen` | 6 | Zonder inlog leeg of "nee". Blijven bewust open: rijbeveiliging kan ze gebruiken, intrekken kan daar fouten geven. |
| `taken_sync_status()`, `prullenbak_cron_stand()`, `prullenbak_ouder_bestaat(text, uuid)`, `prullenbak_calc_id(text, jsonb, text)` | 4 | Gaven zonder inlog een klein beetje prijs (stand van de sync, of een id bestaat, het id van een calculatie bij een bekend id; nooit inhoud). Dichtgezet. |

Het oordeel over de eerste twee groepen berust op de code en op hoe Postgres werkt; ze zijn niet als anonieme bezoeker aangeroepen.

**Gedaan.** `sql/anon_dicht_vier_functies.sql`, door Claude live gedraaid op 16-12 (migratie `anon_dicht_vier_functies`): `revoke execute ... from public, anon` op de vier functies, en `grant execute ... to authenticated, service_role`.

**Waarom er niets breekt (nagelopen in de repo, commit 6870551 van 12-12-2026).**
- `taken.html` roept `taken_sync_status` alleen aan in `haalYoobiOp`, na de controle op een geldige inlog. Geen andere pagina noemt een van de vier functies.
- De prullenbak in `index.html` leest de view `prullenbak_overzicht` (`security_invoker`, alleen `authenticated` en `service_role` mogen lezen). Die view gebruikt `prullenbak_ouder_bestaat`; `authenticated` houdt dat recht.
- `prullenbak_calc_id` wordt aangeroepen door de trigger `prullenbak_vang`, die als eigenaar draait.

**Getest (16-12, in de live database, niets gewijzigd door de proeven).**
- Rechten per functie: `anon` nee, `authenticated` ja, `service_role` ja, `postgres` ja.
- Aanroep als `anon`: alle vier geweigerd (`permission denied for function ...`).
- Aanroep als `authenticated`: alle vier toegelaten; `prullenbak_overzicht` gelezen (87 rijen).
- De rechtenregels een tweede keer gedraaid: zelfde uitkomst.
- Beveiligingscontrole van Supabase daarna: 26 functies in plaats van 30 bij "zonder inloggen uit te voeren", en precies de 20 plus 6 hierboven.
- **Niet getest:** *Yoobi ophalen* in taken.html en de prullenbak in index.html in de echte browser. Dat doet Gian bij het eerstvolgende gebruik: werkt ophalen en opent de prullenbak, dan is het goed.

**Als het misgaat.** Blijft *Yoobi ophalen* hangen of opent de prullenbak niet, draai dan de vier `grant`-regels onder "Terugdraaien" bovenin `sql/anon_dicht_vier_functies.sql`.

**Let op bij herbouw.** Wordt een van de vier functies met `drop` en `create` opnieuw gemaakt, dan komen de standaardrechten terug en moet het bestand opnieuw gedraaid worden. `create or replace` laat de rechten ongemoeid.

**Wat de adviseur nu nog meldt (16-12).** 26 functies zonder inlog uit te voeren (de 20 plus 6 hierboven, bewust zo); 39 functies die ingelogde gebruikers mogen uitvoeren (hoort zo, de apps gebruiken ze); 9 functies zonder vast zoekpad; de uitbreiding `pg_net` in het schema public; 3 tabellen met rijbeveiliging zonder policy (`sync_state`, `fin_belasting_invoer`, `fin_belasting_tarieven`, bewust dicht, zie 6 december). De 9 functies zonder vast zoekpad en `pg_net` zijn niet nagelopen.
