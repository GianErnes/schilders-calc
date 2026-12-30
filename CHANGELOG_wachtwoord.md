# CHANGELOG — wachtwoord.html

Losse pagina om het wachtwoord van een account te wijzigen of te herstellen,
voor de suite (project `schilders-calc`) en voor de voorraad-app (project
`schilder-voorraad`). Er staat geen link naar deze pagina in de apps.

## v0.1.1 — Duidelijker tekst: welk account je wijzigt, en wat "overal uitgelogd" betekent (30-12-2026)

**Aanleiding.** Bij het gebruik in het echt bleken twee teksten niet
duidelijk genoeg. Onder de knop Suite vallen meerdere accounts, elk met een
eigen wachtwoord; de pagina zei dat niet, en dat gaf op 30-12-2026 verwarring
over welk wachtwoord al vervangen was. En "op alle toestellen uitgelogd"
klonk alsof elk toestel direct buiten staat, terwijl een toestel waarop de
app nog open stond nog korte tijd kan blijven werken. Akkoord Gian
30-12-2026, 12:43 uur.

**Wat er anders is. Alleen tekst; de pagina doet hetzelfde als v0.1.0.**
- Kies je Suite, dan staat eronder dat de Suite meerdere accounts heeft en
  dat het ingevulde e-mailadres bepaalt welk wachtwoord je wijzigt.
- De groene regels noemen het e-mailadres van het account dat gewijzigd is.
- Bij "op alle toestellen uitgelogd" staat erbij dat een toestel waarop de
  app nog open stond, nog korte tijd kan blijven werken en daarna vanzelf om
  opnieuw inloggen vraagt. Dezelfde zin staat onder de twee formulieren.

**Geen wijziging** aan de aanroepen naar de inlogdienst, aan de eisen voor
het wachtwoord of aan wat de pagina mag laden. Geen SQL, geen Edge Function.

**Getest.** GETEST 30-12-2026 in een nabootsing met
`test_wachtwoord_v0.1.1.js`: 68 controles, alle goed (de 63 van v0.1.0 plus 5
voor de nieuwe teksten). Tegenproef: dezelfde proef op de pagina v0.1.0 zakt
op 5 controles.

**In het echt gebruikt, v0.1.0 (door Gian, in Chrome op de Mac).** Wijzigen
met het huidige wachtwoord: op een proefaccount (27-12-2026), voor de
voorraad-app (28-12-2026) en voor de suite (30-12-2026). Wachtwoord vergeten
met een echte herstelmail: op een proefaccount in het voorraadproject
(27-12-2026). De server vraagt bij een herstellink niet om het huidige
wachtwoord, en de link komt terug in de vorm die de pagina verwacht.

**Niet getest.** v0.1.1 zelf in een echte browser. "Wachtwoord vergeten" in
de suite. De iPad en de iPhone.

## v0.1.0 — Eerste versie: wijzigen met het huidige wachtwoord, en herstellen via de mail (27-12-2026)

**Aanleiding.** Er was geen plek waar Gian zelf een nieuw wachtwoord kon
intikken voor het account van de voorraad-app (die app heeft geen
wachtwoordvenster) en voor een account dat de Calculatie-app niet binnenlaat.
Besluit Gian 27-12-2026, 11:42 uur (de pagina) en 11:44 uur (het ontwerp). Dit
herziet zijn besluit van 26-12-2026 om geen losse pagina te maken.

**Wat de pagina doet.**
- Je kiest Suite of Voorraad. Bovenaan staat groot voor welke van de twee je
  bezig bent.
- **Wachtwoord wijzigen:** e-mailadres, huidig wachtwoord en twee keer het
  nieuwe. De pagina logt vers in met het huidige wachtwoord, zet het nieuwe
  (het huidige gaat mee voor de controle op de server), en logt het account
  daarna op alle toestellen uit. Elke stap krijgt een eigen regel: gelukt of
  niet.
- **Wachtwoord vergeten:** de pagina laat de herstelmail sturen. De link uit
  de mail komt terug op deze pagina; daar kies je het nieuwe wachtwoord.
  Daarna wordt het account op alle toestellen uitgelogd.
- Eis aan het nieuwe wachtwoord, gelijk aan de Calculatie-app: minstens 10
  tekens, een letter en een cijfer, en anders dan het huidige.

**Wat de pagina bewust niet doet.**
- Geen script en geen opmaak van buiten; de pagina staat zelf alleen toe dat
  ze met de twee Supabase-projecten praat.
- Ze gebruikt geen sessie die al op het toestel staat en bewaart zelf niets
  in de browser.
- Mislukt het zetten van het nieuwe wachtwoord, dan blijven de toestellen van
  het account ingelogd; alleen de sessie van de pagina zelf wordt beëindigd.
- De gegevens uit een herstellink worden direct uit de adresbalk gehaald.

**Nodig bij Gian (dashboard van Supabase, beide projecten).** Bij
Authentication, URL Configuration het adres van deze pagina toevoegen aan de
toegestane doorstuuradressen. Zonder dat werkt "Wachtwoord vergeten" niet;
wijzigen met het huidige wachtwoord werkt wel.

**Getest.** GETEST 27-12-2026 in een nabootsing met
`test_wachtwoord_v0.1.0.js`: 63 controles, alle goed, met een tegenproef (een
opzettelijk kapotgemaakte pagina zakt op 3 controles). De inlogdienst is
daarin nagemaakt.

**Niet getest.** Tegen de echte inlogdienst, in een echte browser, op de
iPad of iPhone, en met een echte herstelmail. Niet bekend en dus nog te
proeven op een proefaccount: of de server bij een herstellink ook om het
huidige wachtwoord vraagt, en of de herstellink terugkomt in de vorm die de
pagina verwacht. Tot die proef is gedaan, geldt de pagina niet als werkend.
