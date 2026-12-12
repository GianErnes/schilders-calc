# CHANGELOG — wagenpark.html

Beheer van de vier eigen bussen, als pagina in de suite. Leest en schrijft
de vijf `wp_`-tabellen en de bak `wagenpark`. De taken in de Takenapp en de
kilometerstand van de bus regelt de database zelf
(`sql/wagenpark_01_tabellen.sql`, `sql/wagenpark_02_incident_taak_km.sql`
en `sql/wagenpark_03_storingen.sql`).

## v0.2.0 — Storing melden vervangt het aandachtspunt, met een formulier voor de garage (12-12-2026)

Gebouwd op v0.1.0, live opgehaald van GitHub op 12-12-2026 om 22:59 en opnieuw om 23:02 uur (72.401 bytes, beide keren identiek).

**Aanleiding**
- Gian, 12-12-2026: "Wagenpark app mist een storingsmelding en een samenvattend formulier van storingsmeldingen voor de garage."
- GEMETEN in `wagenpark.html` v0.1.0: de knop *Aandachtspunt noteren* was al bedoeld voor de garage, maar had alleen een tekstregel. Geen foto, geen kilometerstand, geen urgentie, geen taak, en geen overzicht om mee te geven.
- GEMETEN in de database op 12-12-2026 om 22:59 uur: 4 bussen, 2 aandachtspunten (1 open), 1 incident.
- Besluiten Gian 12-12-2026, "doe maar" op het voorstel: storing vervangt aandachtspunt (geen derde knop); taak voor Gian alleen bij "moet eerder naar de garage"; formulier als afdruk of pdf, niet mailen vanuit de app; formulier per bus.

**Gewijzigd**
- **Storing melden** in plaats van *Aandachtspunt noteren*, op het eerste scherm en op de voertuigkaart. Het tabblad heet *Storingen*. De twee bestaande aandachtspunten zijn storingen geworden met "kan wachten tot de volgende beurt".
- **Een storing heeft** een omschrijving, de keuze *Kan wachten tot de volgende beurt* of *Moet eerder naar de garage*, een kilometerstand en foto's. De keuze is verplicht en staat niet vooraf ingevuld: wie meldt moet kiezen.
- **Taak voor Gian** alleen bij *Moet eerder naar de garage*. De database maakt de taak ("Storing · bus · eerste regel"). Lukt dat niet, dan zegt de pagina dat tegen de melder en krijgt de storing het label "zonder taak".
- **Lijst van storingen:** wat eerder naar de garage moet staat bovenaan, daarna op datum van melden. Per storing: *Foto toevoegen*, *Wijzigen* (tekst, kilometerstand, urgentie) en *Vervalt, hoeft niet meer*.
- **Formulier voor de garage** (knop op het tabblad Storingen, alleen als er open storingen zijn): één blad met kenteken, merk en type, bouwjaar, kilometerstand en alle open storingen van die bus, genummerd, met melder, datum, kilometerstand, foto's en per storing een vakje *Verholpen* en een regel voor de garage. *Afdrukken of pdf* opent het afdrukvenster van de browser. *Als tekst delen* geeft dezelfde inhoud als platte tekst aan het deelvenster van de telefoon, anders aan het klembord, en als ook dat niet lukt staat de tekst in beeld om te kopiëren.
- **Afhandelen** blijft bij de onderhoudsbeurt: in *Onderhoud of reparatie invoeren* staan de open storingen met vinkjes ("Storingen die bij deze beurt zijn verholpen").
- **Overzicht:** per bus het aantal storingen, en in rood hoeveel er eerder naar de garage moeten.
- **Kilometerstand** van een storing werkt de bus bij als hij hoger is (database), met dezelfde vraag vooraf bij een sprong van meer dan 20.000 km.
- **Staat de pagina er eerder dan de database,** dan zegt de laadfout welk SQL-bestand nog gedraaid moet worden.

**Database** (`sql/wagenpark_03_storingen.sql`)
- `wp_aandachtspunten` houdt zijn naam en krijgt `km_stand`, `urgentie` (`beurt` of `eerder`, standaard `beurt`) en `taak_id`. `wp_bijlagen` krijgt `aandachtspunt_id`; een bijlage hoort bij een logboekregel of bij een storing, nooit bij beide.
- Drie triggers erbij op `wp_aandachtspunten`: `wp_storing_taak` (taak maken, afvinken bij afhandelen, weer openen bij terugzetten, weghalen als de urgentie terug gaat naar `beurt`), `wp_storing_taak_weg` (open taak weg als de storing verwijderd wordt) en `wp_storing_km_naar_voertuig`. Op de tabel `taken` is niets gewijzigd.
- Live gedraaid op 12-12-2026 om 23:30 uur door Claude via de Supabase-koppeling (`execute_sql`, dus niet in `supabase_migrations`), twee keer achter elkaar in één opdracht. GEMETEN direct daarna: acht controleregels GOED, de drie functies in de database zijn teken voor teken gelijk aan het bestand (md5 van de functietekst), de twee bestaande rijen hebben urgentie `beurt` en er is geen taak bijgekomen. Een eerste poging om 23:10 uur liep niet: de toestemmingsvraag van de koppeling bleef onbeantwoord.

**Getest (12-12-2026)**
- Pure functies, gesneden uit het bestand: 11 groepen goed (`test_puur.js`).
- De hele pagina in Chromium op telefoonbreedte (390 px) tegen een nagebootste database met de echte kolomnamen: 56 controles goed (`test_pagina.js`, `nepsupabase.js`). Melden, wijzigen, foto, lijst, formulier op scherm en op papier (pdf van één bladzijde bekeken), delen met drie terugvallen, afhandelen bij een beurt, geen taak, foto niet op te halen, database nog niet bijgewerkt. Tegenproef: zes opzettelijk ingebouwde fouten laten de test alle zes mislukken.
- Het SQL-bestand in een echte Postgres in het geheugen (PGlite), bovenop de ongewijzigde bestanden 01 en 02 uit de repo en een nagebouwde tabel `taken`: drie keer achter elkaar gedraaid, elke keer 13 zelftestpunten en acht keer GOED. Daarna als ingelogde Bjorn een storing "eerder": taak op naam van Gian, aangemaakt door Bjorn, en afgevinkt bij afhandelen.
- **Niet getest:** op een echte iPhone, door een mens, met echte foto's. Of het afdrukvenster opent vanuit het icoon op het beginscherm van de iPhone is een AANNAME; de knop *Als tekst delen* is daar de terugval voor. Dat is het testplan in echt gebruik.

**Bekende grenzen**
- Vinkt Gian de taak af in de Takenapp, dan blijft de storing open staan. Dat is bewust: de taak is "afspraak maken", de storing is pas weg als hij verholpen is.
- Verwijdert Gian de taak in de Takenapp, dan toont de pagina geen "zonder taak"; de storing merkt het pas bij de volgende wijziging van urgentie of afhandeling.
- Een storing verwijderen kan niet op de pagina, alleen laten vervallen.
- Het formulier bevat alleen storingen, geen open incidenten en geen termijnen.
- De kop "Aandachtspunten voor de garage" onderaan de onderhoudstaak in de Takenapp heet nog zo (database, bestand 01).

## v0.1.0 — Eerste versie: stap 1 (22-11-2026)

- **Eerste scherm.** De bus die op jouw naam staat (vaste rijder) bovenaan, met twee grote knoppen: *Incident melden* en *Aandachtspunt noteren*. De andere bussen eronder. Bussen die uit gebruik zijn staan ingeklapt onderaan.
- **Voertuigkaart** met vier tabbladen: Logboek, Aandachtspunten, Termijnen, Gegevens. Het kenteken staat als gele plaat in beeld.
- **Incident melden.** Soort, omschrijving, datum, kilometerstand en foto's. De database maakt de taak voor Gian. Lukt dat niet, dan zegt de pagina dat tegen de melder. Een open incident zonder taak krijgt het label "zonder taak".
- **Incident afhandelen en weer openzetten: alleen Gian** (besluit 22-11-2026). De pagina verbergt de knoppen voor de anderen; de database staat het iedereen toe (keuze A van 21-11-2026). De pagina schrijft alleen `status`; de database vinkt de taak af.
- **Verwijderen van een logboekregel of bijlage: alleen Gian** (keuze van de bouwer, door Gian te bevestigen). Eerst de bestanden uit de bak, dan de regel.
- **Onderhoud of reparatie invoeren** met garage, bedrag, kilometerstand en factuur of foto. De open aandachtspunten van de bus staan erbij met vinkjes; wat je aanvinkt is afgehandeld in die beurt. Een punt kan ook los vervallen en weer teruggezet worden.
- **Kilometerstand.** De database zet de bus bij als een logboekregel een hogere stand heeft; de pagina leest daarna opnieuw. Bij een stand die meer dan 20.000 km boven de bus ligt vraagt de pagina eerst of het klopt. Op het tabblad Gegevens is de stand direct te corrigeren, ook naar beneden.
- **Termijnen** (APK, onderhoudsbeurt, verzekering, motorrijtuigenbelasting, overig) met vervaldatum, aantal dagen vooraf, herhaling en voor wie de taak is. Is de vervaldatum voorbij en de herhaler in de Takenapp doorgeschoven, dan toont de pagina de datum van de open taak plus de dagen vooraf als "geschat", met de knop *Nieuwe vervaldatum invullen*. Is de taak niet doorgeschoven, dan staat er "verlopen". Is de taak in de Takenapp verwijderd, dan staat er "geen taak".
- **Geen automatische termijnen bij een nieuwe bus.** Direct na het invoeren vraagt de pagina om de APK-vervaldatum en hoe vaak die terugkomt; "Later invullen" kan. Er is bewust geen standaard voor de herhaling: hoe vaak de APK terugkomt hangt af van brandstof en leeftijd (opgezocht 22-11-2026 bij ANWB en Autoreview, niet bij de RDW zelf).
- **Bijlagen** in de besloten bak `wagenpark`, pad `<voertuig>/<logboekregel>/<tijdstempel>_<naam>`, maximaal 25 MB. Een foto wordt verkleind (langste zijde 1600 px, JPEG 0,8, overgenomen uit `oplevering.html`); een factuur niet. Openen gaat met een ondertekende link van vijf minuten.
- **Bus uit gebruik nemen** in plaats van verwijderen. Een bus met logboek is in de database niet te verwijderen.
- **Inloggen** met hetzelfde account als de andere pagina's, met een eigen sessie (`sb-wagenpark-auth`, zoals Taken, Oplevering en Personeel elk hun eigen sessie hebben). Wie geen rij in `taken_rollen` heeft krijgt een melding en geen inhoud.
- **Eigen icoon voor het beginscherm:** `apple-touch-icon-wagenpark.png`.
- Foutmeldingen tonen de werkelijke fout uit Supabase.

**Getest (22-11-2026).**
- Pure functies, gesneden uit het bestand: 16 groepen goed (`test_puur.js`).
- De hele pagina in jsdom tegen een nagebootste database met de echte kolomnamen en regels: 9 scenario's goed (`test_pagina.js`, `nepdb.js`). Drie opzettelijk ingebouwde fouten werden gevangen.
- In Chromium op telefoonbreedte (390 px): geen scriptfouten, geen zijwaarts schuiven, een foto van 4000 bij 3000 werd door de echte browser verkleind naar JPEG.
- **Niet getest:** tegen de echte database, op een echte iPhone, door een mens. Dat is het testplan in echt gebruik.

**Bekende grenzen.**
- Een incident zonder taak dat weer op open gaat krijgt geen nieuwe taak (database). De pagina toont "zonder taak".
- Onderhoud op kilometerstand kan niet automatisch: de Takenapp kent alleen datums.
- De streepjes in het kenteken zijn alleen weergave. Zes tekens die in drie groepen vallen krijgen streepjes; anders blijft staan wat is ingetikt.
- De pagina ververst bij openen, na elke handeling, bij terugkomen in beeld en met de knop Verversen. Niet vanzelf terwijl hij openstaat.
- Banden, vloeistoffen, documenten, sleutels en tankpas horen bij stap 2.
