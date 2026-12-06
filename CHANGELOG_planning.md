# CHANGELOG planning.html

> **Handleiding meebewegen.** Sinds v0.23.0 staat er een handleiding in planning.html (knop *Handleiding* in de kop, 18 secties). Wie een functie wijzigt, past in dezelfde wijziging de bijbehorende alinea in de handleiding aan en de *Sinds*-regel eronder. Een handleiding die achterloopt is erger dan geen: iemand handelt ernaar.

## v0.33.0 + planning_15 — Offertereserveringen op het bord, met telling per week en maand, 06-12-2026

Gebouwd op v0.32.0, live opgehaald van GitHub op 6-12-2026 om 15:02 uur en opnieuw om 15:21 uur direct voor het patchen (295.172 bytes, beide keren identiek). De projectkopie is niet gebruikt. Dit is stap 2 van het ontwerp `claude/Ontwerp_Periodereservering_offerte.md`; stap 1 (de calculatie schrijft de reservering) en stap 3 (akkoordpagina, taak bij een laat akkoord) zijn nog niet gebouwd.

**Aanleiding.** Gian 3-12: een week of maand die hij in de offerte toezegt wil hij 14 dagen in de planning zien staan, om zicht te hebben op de uren die nog in lopende offertes zitten. Gian 6-12, op het voorstel van Claude: eerst de planning, daarna de calculatie ("doe maar").

**Besluiten Gian 6-12-2026** (naast de tien van 3-12 in het ontwerp).
1. De verbinding tussen offerte en project is de klant. Na akkoord verdwijnt de reservering vanzelf zodra een project van die klant uren op het bord heeft.
2. De uren van een reservering landen op de eerstvolgende vrije dagen binnen de toegezegde week of maand, tot het werk erin past (niet naar rato over de maand).
3. De telling staat onderaan het bord, per week en per maand.
4. Gaat de offerte verloren of wijst de klant af, dan is de reservering meteen weg.

**Door Claude ingevuld, door Gian te beoordelen.** "Vrij" in de telling telt vanaf vandaag (wat vorige week vrij bleef is niet meer te gebruiken). De oudste vervaldatum krijgt het eerst haar dagen. Wat niet in de periode past komt op de laatste werkdag ervan en wordt rood gemeld (*past niet*). De regel "project heeft uren" is: de eerste uren van dat project zijn op of na de akkoorddatum op het bord gezet. Op het scherm heet dit "offerte", omdat "reservering" in de planning al een deel van een dag is (bureau, ziekenhuis).

**Gemeten 6-12-2026 (live database, via de Supabase-koppeling).**
- De klantnaam is niet "exact dezelfde": in de calculatie staat de achternaam ("Stengele"), in Yoobi de volle relatienaam ("Fam. B. Stengele"). Van de 43 akkoorden via de link in de laatste 75 dagen is de klantnaam bij 3 letterlijk gelijk aan een klant in de Yoobi-stand van 1-12, heeft de calculatie bij 3 een relatienummer dat in de stand voorkomt, is de projectnaam bij 32 gelijk aan de naam van de calculatie, het deel vóór de streep bij 36, en komt de klantnaam bij 38 als heel woord in de Yoobi-klantnaam voor (bij 3 daarvan bij meer dan één Yoobi-klant). Alle regels samen: 39 van 43. Geen treffer: Haan-Ghijsen, Fam. Rademakers, Drummen, Boumans. Let op: de stand bevat alleen actieve projecten, dus een deel van de missers kan een project zijn dat al gesloten is of nog niet bestaat.
- 15 van de 153 calculaties hebben een Yoobi-relatienummer.
- 28 van de 87 klanten in de stand hebben meer dan één project.
- Er bestond nog geen tabel voor reserveringen. `calculaties` heeft 18 rijen op status verzonden.
- De uren van een calculatie staan niet als kolom in de database. In `offerte_accorderingen.cijfers` staat `dagenWerkelijk`; in de live index.html (v4.132.2, `_calcDays`) is dat uren / schilders / uur per dag.

**Wijziging.**
1. **SQL `claude_planning_15_reserveringen.sql`** (projectguard, idempotent; door Claude live gedraaid 6-12 rond 15:17 uur via de koppeling met `execute_sql`, dus niet in `supabase_migrations`; zes controles GOED).
   - Tabel `plan_reserveringen`: calculatie, klant, omschrijving (naam van de calculatie), relatienummer, soort (week/maand), van, tot, uren, verzonden_op, vervalt_op (verzenddatum + 14 dagen, ligt daarna vast), akkoord_op (alleen voor een akkoord buiten de link), weggehaald_op/door/reden. Rijbeveiliging aan, policy `plan_reserveringen_authenticated_alles`, anon niets. Eén lopende reservering per calculatie (unieke index). Verdwijnt de calculatie, dan verdwijnt de reservering mee.
   - View `plan_reserveringen_actief` (`security_invoker`): wat nu op het bord hoort. Niet: weggehaald; calculatie op verloren; laatste reactie via de link is een afwijzing; vervaldatum voorbij zonder akkoord; akkoord ná de vervaldatum. Wel, met toestand `akkoord`: akkoord via de link binnen de termijn, of een calculatie op geaccepteerd zonder akkoord via de link (datum onbekend; blijft staan tot hij wordt weggehaald of het project op het bord staat).
2. **Vier proefreserveringen**, door Claude ingevoerd uit Gians eigen offertes van de laatste 14 dagen (`aangemaakt_door` = `claude-proef 06-12-2026`). De periode komt uit het tekstvak planning van de offerte ("Dat kan vanaf …"), de uren zijn `dagenWerkelijk` × schilders × uur per dag, de vervaldatum is de maildatum + 14:

   | Offerte | Periode | Uren | Vervalt |
   |---|---|---|---|
   | Kollee · Binnenwerk | week 5 2027 | 18,9 | 17-12-2026 |
   | Leclercq · Buiten- en binnenwerk | juni 2027 | 91,2 | 16-12-2026 |
   | VvE Leonard Stassenstraat 2-72 · Daklijsten | juni 2027 | 273,6 | 15-12-2026 |
   | VvE Mgr Schrijnenstraat 37-71 · binnen- en buitenwerk | maart 2027 | 236,4 | 16-12-2026 |

   De offertes zeggen "vanaf", niet "wij reserveren"; de rijen zijn er om het bord met echte gevallen te beoordelen. Weghalen kan per stuk met *weg*.
3. **planning.html v0.33.0.**
   - **Rij op het bord.** Elke reservering is een eigen paarse rij tussen de projecten, op haar startdatum (`tekenResRij`). De gestreepte lijn is de toegezegde week of maand, de gearceerde blokken zijn de dagen waarop de uren passen. Bij de lijn staan de naam van de calculatie, de uren en "gereserveerd t/m <datum>". Met akkoord is de rij groen: "akkoord, nog inplannen". Past het niet: rood label en een rode laatste dag.
   - **Verdeling** (`orVerdeel`, pure functie): per reservering de werkdagen van de periode af, vanaf vandaag, en op elke dag nemen wat de ploeg nog vrij heeft (norm min geplande uren min dag-reservering; vrije en gesloten dagen tellen niet). Het dagrestant per schilder onderaan blijft zoals het was.
   - **Vervallen door de planning** (`orIngeplandDoor`, `orZelfdeKlant`): een reservering met akkoord wordt niet meer getoond en niet meer geteld zodra een project van dezelfde klant uren heeft die op of na het akkoord zijn gezet. Zelfde klant = relatienummer, of dezelfde projectnaam, of hetzelfde deel vóór de streep, of de klantnaam als heel woord in de Yoobi-klantnaam.
   - **Telling** (`orTelRijenHtml`, `orTelDagen`): twee vaste regels onderaan het bord, *Per week* en *Per maand*, met gepland · offertes · vrij voor de hele ploeg. Rood bij een tekort, grijs als de week voorbij is. De muistip geeft de precieze uren en de capaciteit. De telregels en de reserveringsrijen worden bijgewerkt als je uren intikt (0,4 seconde rem).
   - **Kaart rechts** *Offertes gereserveerd*: alle lopende reserveringen, ook die van een ander jaar, met *toon* (springt naar het jaar en de periode) en *weg* (zet `weggehaald_op`, `weggehaald_door`, reden `handmatig`; met bevestiging). Onderaan het totaal aan uren en welke reserveringen door de planning vervangen zijn.
   - Zoeken in het bord vindt reserveringen op klant en naam. Legenda twee regels erbij.
   - Ontbreekt de view, dan laadt het bord zonder reserveringen en zegt de kaart waarom.
4. **Handleiding** sectie 18 (*Offertes: gereserveerde week of maand*), twee regels in het register.

**Getest.**
- SQL op een lokale Postgres 16 met nagebouwde tabellen: guard stopt in een leeg project; twee keer draaien, beide keren zes controles GOED; elf gevallen door de view (open binnen de termijn, vervallen, akkoord op tijd, akkoord te laat, verloren, afgekeurd, geaccepteerd buiten de link, weggehaald, oude afwijzing van vóór de verzending, afwijzing gevolgd door akkoord, zonder calculatie) geven precies de zes verwachte rijen; de vier beperkingen weigeren (soort, periode, uren, dubbele lopende reservering) en na weghalen mag er een nieuwe; anon mag niets; `updated_at` loopt mee; weg met de calculatie.
- Live na het draaien: zes controles GOED, vier rijen in de view met toestand `open`.
- planning.html: `node --check` schoon; div 183/183 (live 181/181), section 29/29 (live 28/28), CSS 328/328 (live 296/296).
- `test_reserveringen_v0.33.0.py`: 71 controles in Chromium (Playwright) op het echte bestand, met een nagebootste Supabase-client, proefgegevens en de klok op 6-12-2026: de pure functies (klantherkenning 8, vervallen door planning 6, verdelen 5, tellen en teksten 9), het bord van 2026 en 2027 (rijen, blokken per dag, week 5 = gepland 113 · offertes 19 · vrij 11, maart = vrij −176 rood met "past niet", twee offertes in juni achter elkaar, volgorde van de rijen), *toon* over de jaargrens, zoeken, uren intikken werkt telling en verdeling bij, klik op de rij, *weg* (één update met de juiste velden), mislukt weghalen, ingeklapte kolom, handleiding sectie 18 vindbaar, het bord zonder de view, en een smal scherm van 820 px. Geen fouten in de pagina. Schermbeelden bekeken door Claude.

**Niet getest.**
- In Gians eigen browser tegen de echte database: of het administratie-account de view leest, hoe het bord er met het echte aantal projecten uitziet, en *weg* op een echte rij. Dat is de eerste proef na het uploaden.
- De iPad en de iPhone zelf. Alleen de breedte van 820 px is nagebootst.
- De toestand `akkoord` in het echt: geen van de vier proefoffertes heeft nog akkoord.

**Bekend en bewust zo gelaten.**
- Zonder stap 1 komt er geen reservering bij; alleen de vier proefrijen staan erin.
- De klantherkenning miste 4 van de 43 gemeten akkoorden. Dan blijft de groene rij staan tot je hem weghaalt. Omgekeerd kan een klant met twee nieuwe projecten tegelijk een reservering te vroeg laten vervallen; de kaart noemt welke reserveringen door de planning vervangen zijn.
- Een reservering vervalt in zijn geheel zodra het project de eerste uren heeft, ook als nog niet alle uren gepland zijn. Het restant staat dan bij het project zelf (*Nog te plannen*).
- De rij verdwijnt bij het herladen van het bord, niet op het moment van intikken.
- Vrije dagen en gesloten dagen zijn alleen voor het bordjaar geladen. Een week over de jaargrens en de melding *past niet* voor een ander jaar dan het bord zijn daardoor minder precies; de kaart toont *past niet* alleen voor het jaar dat op het bord staat.
- Gezien in de test, niet van deze versie: onder 1100 px breedte schuift de hele pagina opzij in plaats van het bord (in v0.32.0 gemeten: pagina 12.731 px breed bij een scherm van 820 px). *toon* houdt daar rekening mee. VERMOEDEN: de knop *Vandaag* doet op zo'n smal scherm niets; niet gemeten.

**Open.** Stap 1: keuze week of maand in de calculatie, de zin in de offerte, het wegschrijven bij verzenden (met de basisuren zonder opties). Stap 3: de akkoordpagina zegt dat de periode niet meer gereserveerd is, en een taak voor Gian bij een akkoord na de vervaldatum. Daarna: de vier proefrijen weghalen of laten verlopen. `claude_planning_14_yoobi_afwijking.sql` staat op GitHub in de hoofdmap; de andere SQL-bestanden staan in `sql/`.

## v0.32.0 + planning_14 — Yoobi wijkt af van de planning: taak voor Maud per project en een knop met het aantal, 06-12-2026

Gebouwd op v0.31.3, live opgehaald van GitHub op 6-12-2026 om 13:20 uur en opnieuw direct voor het patchen (286.863 bytes, beide keren identiek). De projectkopie is niet gebruikt.

**Aanleiding.** Gian 6-12: "als de yoobi projectdata niet synchroon zijn aan de plannings data moeten die door maud gecorrigeerd worden, punt", en: "ook een tegel met waarschuwing en aantal in planning". Eerder in het gesprek gevraagd of de planning de datums zelf naar Yoobi kan schrijven; dat is niet gebouwd (onze Yoobi-koppeling leest alleen, en wat de API aan datums accepteert is opgezocht maar niet getest).

**Wat er al was (GEMETEN 6-12 in de live database).** Sinds 3-11-2026 maakten de triggers `trg_plan_projecten_herplan` en `trg_plan_fasen_herplan` via `herplan_taak_maak` een taak voor Maud als een bestaande startdatum verschoof (bron `herplan`, kenmerk `start:<code>`): 36 taken, waarvan 16 open. Dat keek naar de gebeurtenis en niet naar Yoobi: geen taak bij een eerste keer inplannen, geen taak bij een verschoven einddatum, geen controle achteraf. Claude zag dit pas tijdens de bouw en heeft het bestaande mechaniek uitgebreid in plaats van er een tweede taakstroom naast te zetten.

**Besluiten Gian 6-12.** (1) De regel is de toestand: wijkt Yoobi af, dan een taak voor Maud, ook voor wat er al stond. (2) Vanzelf, zonder knop "doorgeven". (3) Een tegel in de kop met het aantal. Door Claude ingevuld en gemeld, niet door Gian tegengesproken: afgelopen projecten (eind vóór vandaag) en verborgen projecten doen niet mee; over de order zegt de taak alleen "aanpassen", een regel voor de orderdatum is er niet.

**Wijziging.**
1. **SQL `claude_planning_14_yoobi_afwijking.sql`** (projectguard, idempotent; door Claude live gedraaid 6-12 via de koppeling met `execute_sql`, dus niet in `supabase_migrations`).
   - `plan_yoobi_afwijkingen()`: de lijst. Per project in de laatste Yoobi-stand: onze start en ons eind (eerste en laatste fase, anders `plan_start`/`plan_eind`) tegenover die van Yoobi. Alleen zichtbare projecten met een eigen datum en een eind vandaag of later. Toestand `open` (taak staat bij Maud), `nieuw` (nog geen taak) of `wacht` (afgevinkt ná de laatste stand, voor precies deze datums). `security invoker`: de rijbeveiliging van `fin_werkvoorraad` en `taken` geldt, dus alleen rol `alles` ziet iets.
   - `herplan_sync(p_piep)`: trekt de taken gelijk met de lijst. Eén open taak per project (bestaande unieke index `taken_herplan_open_uidx`); tekst wordt alleen ververst als de datums erin niet meer kloppen; een open taak van een project dat niet meer afwijkt gaat op `vervallen`. Vangnet: bij een lege Yoobi-stand gebeurt er niets.
   - Triggers `trg_plan_projecten_yoobi_sync`, `trg_plan_fasen_yoobi_sync` en `trg_fin_werkvoorraad_yoobi_sync` (per opdracht, na opslaan). Een fout in de sync houdt het opslaan in de planning niet tegen (`raise warning`).
   - De twee oude triggers zijn weg; de oude functies staan er nog, ongebruikt. Terugweg staat onderaan het bestand.
   - Bijvangst: de pieptijd van deze taken stond een uur te laat (13:30 UTC in plaats van 13:30 onze tijd). Nieuwe taken krijgen de goede tijd; de 14 bestaande open taken houden hun oude pieptijd.
2. **Taaktekst.** Onderwerp "Yoobi: project- en orderdata aanpassen · <project> (<start> t/m <eind>)". Notitie: wat er in Yoobi staat, wat het volgens de planning moet zijn, de projectcode, en dat de taak terugkomt als het bij de volgende stand nog niet klopt.
3. **planning.html.** Knop `⚠ N Yoobi` in de kop, links van *Yoobi verversen*; klik opent de lijst met per project beide periodes (het verschil vet) en *Toon*. Afgevinkte projecten die op controle wachten staan apart en tellen niet mee; zijn er alleen wachtende, dan staat er `⏳ N Yoobi`. De lijst wordt herladen na elke hertekening van het bord (1,5 seconde rem), elke twee minuten en bij het openen. Laden mislukt: de vorige lijst blijft staan en de knop zegt het in zijn titel.
4. **Handleiding** sectie 14 (Yoobi verversen): twee alinea's erbij, *Sinds*-regel en trefwoorden bijgewerkt.

**Eerste run (6-12, door Claude, teruggelezen).** `herplan_sync(false)`: 45 projecten wijken af. 31 nieuwe taken (zonder pieptoon), 14 bestaande open taken kregen de nieuwe tekst, 2 open taken vervielen (`start:20261649`, een afgelopen project; `start:20261729`, wijkt volgens de stand niet af). Na afloop 45 open taken bij Maud, alle gepland op maandag 7-12 om 13:30 uur. Yoobi-stand: 1-12-2026.

**Getest.**
- Database, droogloop in één transactie die daarna is teruggedraaid: eerste run 31 nieuw / 14 bijgewerkt / 2 vervallen; tweede run direct erna 0 / 0 / 0; aantal open taken gelijk aan de lijst (45 = 45). Triggerproef op project 20261665: datums gelijk aan Yoobi gezet → taak `vervallen`; eind een week later → nieuwe open taak met pieptoon op maandag 13:30 onze tijd.
- Rechten teruggelezen: `herplan_sync` en `herplan_sync_trg` alleen voor de database zelf, `plan_yoobi_afwijkingen` voor ingelogde gebruikers.
- `test_yoobi_afwijking_v0.32.0.js` (27 controles, met tegenproef op v0.31.3): alle scriptblokken parsen, div- en css-balans, de telfunctie, de knoptekst in vijf standen, de lijstregel (verschil vet, escapen, wachtstand, lege datums). `node test_yoobi_afwijking_v0.32.0.js <v0.31.3> <v0.32.0>`.

**Niet getest.** In de echte browser: of de knop verschijnt, de lijst opent en *Toon* naar het project springt. Het afvinken door Maud en de controle bij een nieuwe Yoobi-stand (de toestand `wacht` is in de database nog niet voorgekomen). Of 45 taken in één keer voor Maud werkbaar is.

**Open.** Een regel voor de orderdatum (welke datum, volgens welke regel). De richtperiode uit de offerte tonen in de planning: besproken 6-12, niet gebouwd, hoort bij het ontwerp periodereservering van 3-12. De oude functies `herplan_taak_maak`, `plan_projecten_herplan` en `plan_fasen_herplan` kunnen weg zodra dit een paar weken draait. SYSTEEM.md: de sectie is los geleverd (`SYSTEEM_sectie_2026-12-06_yoobi_afwijking.md`), omdat er van de controle van vanochtend nog een SYSTEEM.md (542.614 bytes) op upload wacht die vanuit deze sessie niet te zien is.

## v0.31.3 + taken_30 — Standaardlijstje automatisch bij elk nieuw project (database), handleiding bijgewerkt, 29-11-2026

**Aanleiding.** Gian 29-11: "kun je dat standaardiseren bij ieder nieuw project op de planning?", na het in één keer toevoegen van de taak Materiaal klaarzetten/bestellen aan bestaande projecten. Besluit Gian 29-11: het hele lijstje, automatisch.

**Eenmalige gegevensactie (29-11, via de Supabase-koppeling, teruggelezen).** 50 taken "Materiaal klaarzetten/bestellen" aangemaakt, één per zichtbaar niet-paraplu-project met een start tussen 9-12-2026 en 31-12-2027, op naam van gian, 10 dagen vóór start. Eerste taakdatum 29-11-2026, laatste 20-08-2027. De regel "Materiaal bestellen" (7 dagen) in `plan_taak_sjablonen` is hernoemd naar "Materiaal klaarzetten/bestellen" met 10 dagen. Overgeslagen op advies: 10 projecten die binnen 10 dagen starten, 13 die al gestart zijn, 2 zonder start en 53 met een start na 2027.

**Wijziging.**
1. **SQL `claude_taken_30_lijstje_automatisch.sql`** (projectguard, idempotent, geen DROP; door Claude live gedraaid 29-11 via de koppeling met `execute_sql`, dus niet in `supabase_migrations`).
   - Tabel `plan_taak_auto_gezien` (projectcode, wanneer, aantal taken, reden), rijbeveiliging aan, alleen leesbaar voor rol `alles`, niet schrijfbaar vanuit de apps. Bij invoering gevuld met 233 codes: alles wat ooit in `fin_werkvoorraad` stond, in `plan_projecten` staat of al een gekoppelde taak heeft.
   - Functie `plan_taken_auto_nieuw()`: elke code uit de laatste werkvoorraad die nog niet gezien is krijgt de regels van `plan_taak_sjablonen` als taak (bron `eigen`, categorie Werkvoorbereiding, melding aan, persoon en dagen van het lijstje). Wat op naam al bij het project staat wordt overgeslagen. Paraplu-projecten (zelfde naamregel als `PARAPLU_REGEL`) en verborgen projecten krijgen niets en worden wel als gezien genoteerd.
   - Trigger `trg_fin_werkvoorraad_taken_auto` na elke insert of update op `fin_werkvoorraad`. Vangt zijn eigen fout af en logt een waarschuwing; de sync wordt nooit geblokkeerd. Na een fout is het project niet als gezien genoteerd en krijgt het zijn taken bij de volgende stand.
2. **planning.html v0.31.3.** Alleen tekst: handleiding sectie 17 heeft een alinea "Automatisch bij een nieuw project", een aangevulde *Sinds*-regel en twee extra trefwoorden. Geen wijziging in gedrag.

**Getest.** SQL lokaal op Postgres 16 naast taken_29: twee keer gedraaid, 20 controles geslaagd (bestaande projecten krijgen niets, nieuw project krijgt het lijstje met de juiste datums en persoon, geen dubbele taak als er op naam al één staat, paraplu en verborgen overgeslagen, opnieuw verversen maakt niets dubbel, weggehaalde taak komt niet terug, taak zonder datum krijgt hem zodra de start er is, leeg lijstje, kapotte stand, fout blokkeert de sync niet en wordt daarna ingehaald, rechten). Syntax met pglast. Live: direct na invoering 0 taken aangemaakt en 0 projecten nog niet gezien; proefrit in een teruggedraaide transactie met een verzonnen project (start 15-06-2027) gaf Voorschot nota sturen op 01-06 en Materiaal klaarzetten/bestellen op 05-06, het verzonnen paraplu-project kreeg niets, en het totaal ging van 52 naar 54; daarna gecontroleerd dat er niets is achtergebleven. planning.html: `node --check`, en het verschil met v0.31.2 is vier regels (versie en handleiding).

**Niet getest.** Een echte Yoobi-verversing met een echt nieuw project: dat is de proef in gebruik. De handleidingtekst in de browser.

**Bewuste grenzen.**
- Een project dat verborgen was toen het voor het eerst langskwam krijgt later geen automatische taken meer; dan de knop Standaardlijstje toevoegen gebruiken.
- Een nieuw project zonder start krijgt taken zonder datum; die staan meteen in de Takenapp en krijgen hun datum zodra de start bekend is.
- Elk nieuw project krijgt het hele lijstje, ook een klein klusje of een onderhoudsbeurt. Afgesproken om na een paar weken te bekijken of een vinkje per regel nodig is.

**Nog te doen: SYSTEEM.md.** Bij deze levering zit bewust geen SYSTEEM.md: er staat nog een nieuwere SYSTEEM.md uit de calculatie-chat klaar om te uploaden (v4.132.1, 509.998 bytes; op GitHub stond op 29-11 nog 502.020 bytes). Een versie vanuit deze chat zou die overschrijven of erdoor overschreven worden. Over te nemen bij de eerstvolgende SYSTEEM.md-levering: tabel `plan_taak_auto_gezien`, functie `plan_taken_auto_nieuw()`, trigger `trg_fin_werkvoorraad_taken_auto`, de eenmalige actie van 50 taken, en bij nood: `alter table public.fin_werkvoorraad disable trigger trg_fin_werkvoorraad_taken_auto` zet het automatisme uit zonder iets te verliezen.

## v0.31.2 — De accountpoort logt alleen in deze browser uit, 29-11-2026

**Aanleiding.** Controlerapport 29-11-2026, bevinding 4: `poortOpen` riep `sb.auth.signOut()` aan zonder scope. Gemeten 29-11 in de live planning.html v0.31.1, r.3893: één aanroep, de enige `signOut` in het bestand. Opgezocht 29-11 (supabase.com/docs/reference/javascript/auth-signout): zonder scope is het `global`, dan vervallen alle sessies van dat account op alle apparaten; `{ scope: 'local' }` beëindigt alleen de huidige sessie. Wie met een eigen account de planning opende, verloor dus ook zijn inlog in de Takenapp, en merkte dat pas als het inlogbewijs verliep. Gemeten 29-11 in `auth.sessions`: gian@ernes.nl had precies één sessie, aangemaakt 27-11 17:10 UTC, de dag van v0.31.1. Dat dit door de poort kwam is een vermoeden: `auth.audit_log_entries` was leeg over 14 dagen.

**Wijziging.**
1. `poortOpen`: `sb.auth.signOut({ scope: 'local' })`. De `try/catch` blijft; de poort weigert ook als het uitloggen mislukt (`return false` staat erbuiten).
2. Handleiding sectie 1, alinea *Inloggen* en de Sinds-regel: uitloggen geldt alleen voor deze browser.
3. Versieankers: `APP_VERSION`, Sinds-regel sectie 1, deze entry. De versie in de kop volgt de constante.

**Correctie op v0.31.1.** Daar stond: "De Takenapp verandert niet: eigen opslagsleutel `sb-taken-auth`." Dat klopte voor de opslag in de browser, niet voor de server: de globale uitlog wiste ook de sessie van de Takenapp. Sinds v0.31.2 klopt de zin wel.

**Niet in deze stap (besluit Gian 29-11, "1a 2b").** De poort in de calculatie heeft hetzelfde lek (gemeten: index.html v4.131.2 r.4289, `_showApp`); die gaat mee in stap 2 van het plan. De drie gewone uitlogknoppen (index.html r.4264 `logout`, r.4497 `cancelRecovery`, taken.html r.3010 Afmelden) loggen ook overal uit; per stuk beslissen in stap 5. financieel.html en oplevering.html hebben geen `signOut` (gemeten).

**Test.** `node --check` op het inline scriptblok, div 169/169, scripttags 2/2, ankercoherentie (APP_VERSION = bovenste entry = 0.31.2). `poort_test.mjs`, 9 controles goed, op code die uit het gepatchte bestand gesneden is: het bestand bevat precies één `signOut` en die krijgt `{ scope: 'local' }` mee; een geweigerd account roept hem één keer aan met die scope; administratie roept hem niet aan; de poort weigert ook als `signOut` een fout gooit; hoofdletters en spaties; sessie zonder e-mail; lege sessie.

**Niet getest.** In de browser. Dat de supabase-js die de pagina van de CDN laadt (`@supabase/supabase-js@2`, geen vast versienummer) de scope zo uitvoert als de documentatie zegt: dat beslist de proef van Gian (aantal rijen in `auth.sessions` voor en na, en de Takenapp na ruim een uur).

## v0.31.1 — De planning werkt alleen met het administratie-account; de bevestigingsknop is voor dat account, 27-11-2026

**Aanleiding.** Op 27-11 kwam de eerste echte startdagbevestiging binnen (Schelling, 20261714, 10:13). Het mailtje kwam aan, maar in de planning verscheen geen groene knop. Gemeten: de bevestiging stond goed (bevestigd, niet gezien) en de planning in Chrome laadde om 15:06 alles opnieuw, maar die sessie was van **administratie@ernes.nl** (auth.sessions, zelfde seconde). De knop van v0.31.0 was alleen voor persoon `gian`. Gian kan in Chrome niet als zichzelf inloggen: de calculatie laat alleen het administratie-account toe (`TOEGESTANE_ACCOUNTS`, index.html v4.64.0) en deelt de inlog met de planning (beide de standaardopslag van supabase-js). **Besluit Gian 27-11:** "planning functies allemaal tonen en alleen inloggen met administratie account ook op planning."

**Wijziging.**
1. **Accountpoort** zoals in de calculatie: `TOEGESTANE_ACCOUNTS = ['administratie@ernes.nl']`, `accountToegestaan` (puur), `poortOpen`. Bij inloggen én bij een bewaarde sessie bij het openen: ander account → uitloggen, inlogscherm met "De planning werkt alleen met het administratie-account." Inlogtekst aangepast.
2. `BEV_PERSOON` = `'administratie'` (was `'gian'`). Andere functies die alleen voor één persoon waren, heeft de planning niet (gemeten: `bevVoorMij` was de enige).
3. Handleiding: sectie 1 alinea *Inloggen* + Sinds-regel + trefwoorden; sectie 11 ("dan krijg je een groene knop") en Sinds-regel.

**Gevolgen (besproken met Gian vóór de bouw).** Wie in de planning met een eigen account zat (Gians iPhone als gian@ernes.nl), wordt bij openen uitgelogd en moet inloggen als administratie. De Takenapp verandert niet: eigen opslagsleutel `sb-taken-auth` (gemeten in taken.html). Taken die in de planning worden afgevinkt, krijgen voortaan `voltooid_door = 'administratie'` (gebeurde in Chrome al: 18 keer, tegen 51 keer `gian`, gemeten in `taken`). Geen aanwijzing dat Max, Bjorn, Jens of Maud de planning gebruikten (geen taken van hen aangemaakt of afgevinkt vanuit de planning, gemeten). Het startdagmailtje gaat ongewijzigd naar gian@ernes.nl.

**Test.** Parse-test, CSS 291/291, div 169/169, scripttags 2/2. `bev_test.mjs` uitgebreid, 37 controles goed: de bestaande 28 met administratie als account (plus: account `gian` ziet de knop niet meer) en 8 nieuwe voor de poort, gesneden uit het bestand (administratie logt in en laadt; hoofdletters en spaties; gian geweigerd en uitgelogd met melding; fout wachtwoord ongewijzigd; bewaarde sessie administratie laadt; bewaarde sessie gian uitgelogd met melding; geen sessie; sessie zonder e-mail).

**Niet getest.** In de browser. Dat de bevestiging van Schelling na het verversen als ✓ 1 verschijnt (verwacht: ja, hij staat nog op niet gezien).

## v0.31.0 + claude_planning_13 + Edge Function planning-kennisgeving-bevestig v2.2 — Melding als de klant een kennisgeving bevestigt, 26-11-2026

**Aanleiding.** Gian 26-11: "Op dit moment kunnen klanten aangeven dat de kennisgeving van een planning ontvangen is. Dan zie ik dat in de planning bij de klant. Ik moet ernaartoe. Kunnen we iets maken dat ik een melding krijg zoals bij een geopende offerte?" Gemeten (query op `plan_kennisgevingen`, 26-11): 6 à 12 bevestigingen per week, piek 21 in de week van 2 november; startdag 2 à 6 per week. Claude wees erop dat een bevestiging goed nieuws is en dat het signaal dat werk vraagt (geen bevestiging) al via de nabeltaak loopt; een mail per bevestiging zou 1 à 3 per werkdag in de bus geven. **Besluiten Gian 26-11:** B + C samen (een melding op het bord voor alle soorten, plus een mail alleen bij een bevestigde startdag), alleen voor Gian.

**Wijziging.**
1. **SQL `claude_planning_13_bevestiging_gezien.sql`** (projectguard, idempotent; door Claude live gedraaid 26-11 ±19:53 via de koppeling, `apply_migration`): kolom `plan_kennisgevingen.bevestiging_gezien_op timestamptz`. Alleen bij het aanmaken van de kolom zijn de 74 bestaande bevestigingen op gezien gezet (gemeten: 74 bevestigd, 0 niet gezien). Tweede keer gedraaid als proef: niets veranderd (alle 74 houden hetzelfde tijdstip). Geen RLS-wijziging; `plan_kennisgevingen_authenticated_alles` dekt lezen en bijwerken.
2. **planning.html v0.31.0.** Groene knop **✓ n** in de kop, naast de ✉-teller (`bevKnop`, `tekenBevKnop`), alleen als `ikPersoon === 'gian'` (`BEV_PERSOON`, uit `taken_rollen`). Klik: venster *Bevestigd door de klant* (`bevOverlay`, `tekenBevLijst`, `bevRijHtml`) met per regel klant · project, soort (met fase en periode), wanneer bevestigd en door wie; knoppen **Toon** (`bevToon`: springt naar de project- of faserij en opent het paneel; staat het project niet op het jaarbord, dan een melding), **Gezien** en **Alles gezien** (`bevGezien`: zet `bevestiging_gezien_op`; bij een fout blijft de regel staan met een melding). Welke rijen meetellen: `bevFilter` (bevestigd, niet gezien, niet vervallen, niet overgeslagen; nieuwste eerst). De lijst komt mee met `laadAlles` (geen extra query) en wordt daarnaast elke 2 minuten en bij terugkeer naar het venster ververst (`bevLaad`, `BEV_VERVERS_MS`); verder ververst de planning nog steeds alleen bij herladen. Laden mislukt: knop **✓ !** met de reden in de tooltip, eerdere lijst blijft staan. Handleiding 11 aangevuld (alinea *Bevestigd door de klant*, Sinds-regel, trefwoorden).
3. **Edge Function `planning-kennisgeving-bevestig` v2.2** (functieversie 10, Verify JWT UIT, door Claude gedeployd 26-11 ±20:00): bij soort `dag` na het vastleggen een seintje via Resend aan Gian (`taken_rollen.mail` van persoon `gian`, terugval `gian@ernes.nl`), van info@ernes.nl, onderwerp "Startdag bevestigd: <onderwerp van de kennisgeving>", tekst met wie, wanneer, startdag, projectcode en de link naar de planning. Alleen als déze aanroep de rij omzette (PATCH met `return=representation`), dus geen dubbel seintje bij twee klikken. Geen sleutel, Resend-fout of time-out (8 s): alleen een logregel, de bevestiging en het antwoord aan de klant blijven gelijk. Daarnaast: `SOORT_NAAM` kent `opdracht` ("onze opdrachtbevestiging"; was de terugval "onze kennisgeving").

**Niet gewijzigd.** bevestig.html (v1.4), `planning-kennisgeving` (v3.6), `planning-kennisgeving-taken`, `planning-kennisgeving-status`, index.html.

**Test.**
- Edge Function: `deno check` schoon (Deno 2.2.7); Node-harnas met nagebootste PostgREST en Resend, 33 controles goed (startdag: één mail, aan Gian, van info@, onderwerp en tekst, mail ná het vastleggen, nabeltaak dicht; maand/week/opdracht: geen mail; gelijktijdige klik: geen mail; al bevestigd: niets; Resend 500, netwerkfout en geen sleutel: toch "bevestigd"; `taken_rollen` onleesbaar: terugvaladres; omschrijvingen; ongeldig token; GET). Datum in Deno gecontroleerd: "donderdag 26 november om 10:05".
- **Live (26-11 ±20:00):** testrij `TEST-CLAUDE` (soort dag, eigen token) bevestigd via `net.http_post` op de echte functie: antwoord 200 `bevestigd`, `bevestigd_op` gezet, log "seintje verstuurd aan gian@ernes.nl TEST-CLAUDE". Tweede aanroep: `al_bevestigd`, geen tweede seintje (geen logregel). Testrij daarna verwijderd. Of het mailtje in de inbox kwam: door Gian te bevestigen.
- planning.html: parse-test, CSS-accolades 291/291, div-balans 169/169 (live 161/161; +2 in het venster, +6 in de lijstcode), scripttags 2/2. `bev_test.mjs` (jsdom, code gesneden uit het bestand): 28 controles goed (filter; knop voor Gian, niet voor Maud, Max of onbekend, "!" bij een fout; regels met escaping, fase en zonder project; laden; openen, Gezien, Alles gezien, mislukt bijwerken; Toon naar fase-rij en niet op het bord; volgorde in `laadAlles`).

**Niet getest.** planning.html v0.31.0 in de browser (knop, venster, Toon, Gezien, verversen na 2 minuten; ook niet op iPad). Een echte bevestiging door een klant met de nieuwe functie.

**Controle na upload (Gian).** (1) Planning openen als Gian: geen groene knop zolang er niets nieuws is. (2) Na de eerstvolgende bevestiging van een klant: groene knop ✓ 1, lijst klopt, Toon springt naar het project, Gezien laat de knop verdwijnen. (3) Bij een bevestigde startdag: mailtje "Startdag bevestigd: …" op gian@ernes.nl. (4) Als Maud ingelogd: geen groene knop.

## v0.30.0 + Edge Function planning-kennisgeving v3.6 — Afsluitmail met aandachtspunten voor vers schilderwerk, keuze binnen/buiten, beoordelingsknoppen bovenaan, 24-11-2026

Gebouwd op v0.29.0, live opgehaald van GitHub op 24-11-2026 bij de start, opnieuw na de pauze en opnieuw vlak voor het afronden (268.154 bytes, drie keer identiek). De projectkopie stond nog op v0.27.0.

**Aanleiding.** Gian 24-11: "Planning versturen afsluitmail. Deze zou de Yoobi mail kunnen vervangen als hij onderstaande tekst zou bevatten", met de tekst van de Yoobi-afsluitmail: opening, vijf aandachtspunten (uitharding, reiniging, ventilatie en omgevingstemperatuur, condens en vochtbelasting, raam- en deurafdichting) en een regel met de twee beoordelingslinks. Besluiten Gian 24-11: keuze **binnen / buiten / beide** in het verzendvenster; **platte tekst** (geen vette kopjes); de vraag om te beoordelen **bovenaan**; op advies van Claude daarvoor de functie aanpassen zodat de knoppen zelf bovenaan staan (in plaats van kale links in de tekst).

**Keuzes Claude (niet door Gian besloten, terug te draaien).**
- De regel met de twee links uit Gians tekst is vervallen: de functie zet de knoppen al, anders staat de vraag er twee keer.
- De zin "Valt u toch nog iets op, laat het ons dan weten. Dan komen wij het in orde maken." uit v0.29.0 blijft, als laatste alinea. Gians tekst had geen ingang voor een klacht.
- De alinea "Bent u tevreden over ons werk? …" uit v0.29.0 blijft, direct boven de knoppen.
- *Alleen buitenwerk* laat punt 3 (ventilatie) en punt 4 (condens) weg en de zin "Bij binnenschilderwerk: ventileer goed …" in punt 1; de punten nummeren door (1, 2, 3). *Alleen binnenwerk* is gelijk aan *beide*, op die ene zin na die dan zonder "Bij binnenschilderwerk:" begint: de tekst van Gian heeft geen punt dat alleen voor buiten geldt. De indeling staat per punt in `AFSLUIT_PUNTEN` (`waar: 'altijd'` of `'binnen'`).
- Het venster opent altijd op *binnen- en buitenwerk* (de volledige tekst, gelijk aan wat Yoobi stuurde). De planning weet niet of een project binnen of buiten is.
- De plek van de knoppen is een zichtbare regel `[beoordelingsknoppen]` in de tekst. Te verplaatsen of weg te halen; zonder die regel staan de knoppen onderaan zoals in v3.5.
- Opening bij een gewoon project is letterlijk Gians zin "Het schilderwerk is succesvol afgerond." (zonder projectnaam; die staat in het onderwerp). Bij een onderhoudsplan-beurt "De onderhoudsbeurt van 2028 (…) is succesvol afgerond."

**Wijziging.**
1. **Edge Function `planning-kennisgeving` v3.6** (versie 19, Verify JWT AAN; door Claude uitgerold 24-11 via de Supabase-koppeling, vóór planning.html): nieuw `splitsOpMerk` en `afsluitTekst`; `tekstNaarHtml` en de tekstversie zetten bij soort `afsluiting` het blok "Wilt u ons beoordelen?" op de plek van de eerste regel die alleen `[beoordelingsknoppen]` bevat (hoofdletters en spaties eromheen maken niet uit; een tweede merkregel vervalt). Zonder merkregel: blok onder de tekst, gelijk aan v3.5, dus planning.html v0.29.0 blijft werken. `beoordeelBlokHtml(midden)` heeft een andere marge als er tekst onder staat. De rij in `plan_kennisgevingen` bewaart de tekst mét merkregel. Andere soorten ongewijzigd.
2. **planning.html v0.30.0.** Nieuw: `KENNIS_KNOPPEN_MERK`, `AFSLUIT_VARIANTEN`, `AFSLUIT_PUNTEN`, `afsluitPunten(variant)`, `afsluitKern(p, laatste, variant)`; `kennisTekst` heeft een vijfde parameter `variant` (onbekend of leeg = beide). Verzendvenster: rij *Aandachtspunten in de mail voor* met drie keuzerondjes (`kennisVariantRij`, alleen bij de afsluitmail, `kennisAfsluitVariant`); een andere keuze zet de standaardtekst opnieuw en vraagt eerst om bevestiging als de tekst al met de hand is aangepast. `KENNIS_HINT_AFSLUITING` legt de merkregel uit. Historie: voetregel bij een afsluitmail noemt de plek van de knoppen. Handleiding 11: alinea *Afsluiting*, trefwoorden, Sinds-regel.
3. Geen SQL. `planning-kennisgeving-taken` en bevestig.html niet gewijzigd.

**Test.** `test.mjs` 16/16 groen in Node 22: tekst per keuze (beide: vijf punten met Gians zinnen letterlijk; buiten: drie punten zonder binnen-zinnen; binnen; onbekende keuze = beide; merkregel één keer en op de goede plek; onderhoudsplan-opening; lengte 2.548 tekens tegen een grens van 20.000), de functie (blok op de plek van de merkregel in html en tekst, het woord zelf nergens in de mail; terugval zonder merkregel gelijk aan v3.5; merkregel verplaatst, met spaties, in hoofdletters, dubbel, als laatste regel, en midden in een zin; regressie weekmail), en `verwerk` met een nagebootste fetch (afsluiting: geen token, rij met merkregel; week: token en bevestigingsblok; zonder JWT 401 en geen verzending; onbekende soort 400). planning.html: parse-test, accolades 867/867, div-balans 161/161 (was 160/160, één rij erbij), scripttags 2/2.

**Live gemeten (24-11-2026, via de Supabase-koppeling).** Functie staat op versie 19, ACTIVE, Verify JWT aan. Een verzoek met een onbestaande soort (`net._http_response` 101216) geeft 400 "soort moet opdracht, maand, week, dag of afsluiting zijn": de functie start op. `plan_kennisgevingen` had op dat moment één afsluitmail (20261632, verstuurd 20-11 door administratie@, nog met de tekst van v0.29.0).

**Niet getest.** planning.html v0.30.0 is niet in de browser bekeken (de keuzerondjes, de vraag bij een aangepaste tekst, de hint). De uitgerolde functie is overgetypt uit het geteste bestand en niet byte voor byte met dat bestand vergeleken; live is alleen het opstarten gemeten, niet het plaatsen van de knoppen. Er is nog geen mail met de nieuwe tekst verstuurd: hoe de lange tekst en het blok bovenaan eruitzien in een mailprogramma is alleen uit de html afgeleid. Eerste echte verzending: een proefmail van Gian aan zichzelf.

**Bekende beperking.** De afsluitmail komt alleen bij projecten met ingeplande uren en na een klik. Werk dat nooit in de planning stond krijgt geen afsluitmail meer als de Yoobi-mail uit gaat. Hoe en wanneer Yoobi zijn mail verstuurt is niet nagezocht.

**Niet bijgewerkt.** SYSTEEM.md: op 24-11 staat er een SYSTEEM.md klaar in de uploadtaak van v4.130.0 (andere chat). Om geen derde versie in omloop te brengen is hij hier niet aangeraakt; deze entry is de bron.

**Let op bij uitrol.** De functie staat al live en werkt met v0.29.0 en v0.30.0. planning.html v0.30.0 uploaden, verversen, en eerst één afsluitmail naar je eigen adres sturen vóór er een naar een klant gaat.

## v0.29.0 + claude_planning_12 + Edge Functions planning-kennisgeving v3.5 / planning-kennisgeving-taken v1.6 — Afsluitmail na de laatste geplande dag, met de vraag ons te beoordelen, 20-11-2026

Gebouwd op v0.28.0, live opgehaald van GitHub op 20-11-2026 bij de start en opnieuw vlak voor het afronden (260.232 bytes, beide keren identiek). De projectkopie stond nog op v0.27.0.

**Aanleiding.** Gian 20-11: "Kan er bij de planning een laatste aankondiging maar dan als een project klaar is? met het verzoek ons te beoordelen rondom een afsluitende tekst?" Besluiten Gian 20-11: "na de laatst geplande dag een taak aanmaken voor de afsluitmail"; de klant kiest zelf tussen Google en Klantenvertellen (links van Gian: `https://g.page/r/Ccc0GbTHOUeXEBM/review` en `https://www.klantenvertellen.nl/add-review/1076744/ernes_schilders?lang=nl`); een onderhoudsplan-beurt krijgt na elke beurt dezelfde mail met de beoordelingsvraag. Gemeten vooraf (Supabase-koppeling, 20-11): het reviewverzoek dat op 20-09-2026 is ontworpen (taak met bron `review`) is nooit gebouwd: `taken_bron_check` kent geen `review`, er is geen functie of cronjob met die naam.

**Keuzes Claude (niet door Gian besloten, terug te draaien).**
- *Laatste geplande dag* = de laatste dag waarop uren zijn ingepland (`plan_uren`, uren > 0), niet het einde van de balk. Zonder uren geen signaal. Reden: een project dat alleen een Yoobi-einddatum heeft en nooit is ingepland zou anders een afsluittaak krijgen.
- Geen aparte knop "project klaar". Gian koos eerst voor zo'n knop en daarna voor de taak na de laatste geplande dag. De regel **Afsluiting** met *versturen* en *overslaan* is die knop; hij staat er vanaf de laatste geplande dag zelf.
- Signaal alleen voor werk met een laatste geplande dag **op of na 23-11-2026** (`AFSLUIT_VANAF`). Gemeten 20-11: 3 projecten in de stand hebben een laatste dag in het verleden; zonder grens kregen die meteen een taak (de les van 09-11).
- De taak *Afsluitmail sturen* staat op **gian**, niet op maud zoals de andere planningstaken: hij beoordeelt of het werk klaar is en de klant tevreden. Eén woord in de functie (`TOEGEWEZEN_AFSLUITING`).
- Bij fasen één afsluitmail per project, op de laatste fase, opgeslagen zonder fase.

**Wijziging.**
1. **SQL `claude_planning_12_afsluiting.sql`** (projectguard, idempotent, één controle GOED; door Claude live gedraaid 20-11 via de koppeling): `plan_kennisgevingen_soort_check` kent nu ook `afsluiting`. Geen nieuwe kolommen of tabellen: `fase_id` en `bevestig_token` blijven leeg, `start_bij_verzending` draagt de laatste geplande dag, `periode_tekst` is "laatste dag vrijdag 27 november 2026".
2. **planning.html v0.29.0.** `KENNIS_ALLE`/`KENNIS_NAAM`/`kennisTitel` kennen `afsluiting` ("Afsluitmail"). Nieuw: `AFSLUIT_VANAF`, `laatsteUrenDag`, `werkdagNa`, `isLaatsteFase`, `afsluitGeldt`, `afsluitRij`, `kennisFaseVoor`, `kennisPeil`. `kennisStatus` geeft een rij `afsluiting` (zonder fasen altijd, met fasen alleen op de laatste): signaal op de eerste werkdag (ma–vr) na de laatste dag met uren; nooit correctie of nabellen; een bounce geeft wel het rode label. In het paneel: "vanaf … (werkdag na de laatste geplande dag)", "kan verstuurd worden", "nog geen uren ingepland" of "geen signaal: laatste geplande dag … ligt vóór 23-11-2026"; knoppen vanaf de laatste geplande dag. Tekst (`kennisTekst`): dank, "valt u toch nog iets op", en de vraag ons te beoordelen; bij een onderhoudsplan-beurt "De onderhoudsbeurt van 2028 (…) is afgerond". Onderwerp "Afronding schilderwerk <project>" of "Onderhoudsplan: beurt 2028 afgerond". Het verzendvenster toont onder het tekstvak welke knoppen eronder komen (`KENNIS_HINT_AFSLUITING`; de bestaande hint is `KENNIS_HINT_BEVESTIG` geworden, tekst ongewijzigd). `kennisStatusTekst` zegt bij een afsluitmail niet "nog niet bevestigd". Versturen en overslaan slaan de rij zonder fase op en sluiten de taak `kennis-afsluiting:<code>`. Historie: "beoordelingsknoppen" in de voetregel. Handleiding 11: alinea *Afsluiting*, trefwoorden, Sinds-regel.
3. **Edge Function `planning-kennisgeving` v3.5** (versie 18, Verify JWT AAN): soort `afsluiting` toegestaan; bij die soort geen token en geen bevestigingsblok maar een blok "Wilt u ons beoordelen?" met twee knoppen (`beoordeelBlokHtml`/`-Tekst`, links in `REVIEW_GOOGLE` en `REVIEW_KLANTENVERTELLEN`). Andere soorten ongewijzigd. `Deno.serve` staat nu achter een controle of `Deno` bestaat, zodat de test het bestand in Node kan laden.
4. **Edge Function `planning-kennisgeving-taken` v1.6** (versie 12, Verify JWT UIT): dezelfde afsluitregels; taak "Afsluitmail sturen · klant (laatste dag 27 november)" met kenmerk `kennis-afsluiting:<code>` op gian, bouncetaak `bounce-afsluiting:<code>` op maud. Loopt het werk uit (uren erbij), dan sluit de taak en komt hij terug na de nieuwe laatste dag. **Ook:** `plan_uren` wordt per 1000 rijen opgehaald tot alles binnen is (`restAlles`, volgorde `created_at, id`). Tot v1.5 was het één verzoek; boven de 1000 rijen (standaardgrens van de Supabase-API: aanname, niet opgezocht) vallen de nieuwste rijen weg, en die bepalen de laatste dag. Gemeten 20-11: 699 rijen. Het verslag noemt `uren_rijen`.
5. **bevestig.html**: niet gewijzigd (de afsluitmail heeft geen bevestigingsknop).

**Test.** `bord_test.mjs` 13/13 groen (6 bestaande gevallen met de afsluitrij in de verwachte volgorde, 7 nieuwe: werkdag erna en niet op de dag zelf of in het weekend; zonder uren en vóór 23-11; uitloop, verstuurd, overgeslagen, verborgen; bounce; fasen; teksten en titel; de regel in het paneel per toestand). `taken_test.mjs` 7/7 groen (dezelfde gevallen tegen de functie, taaktekst en toewijzing, regressie op maand/week/dag/opdracht/nabellen/correctie, en `verwerk` in droogstand met 2302 nagebootste uren-rijen in drie stukken). `mail_test.mjs` 4/4 groen (afsluiting: beide knoppen in html en tekst, geen bevestigingsblok, `bevestig_token` leeg; week: token en bevestigingsblok als voorheen; bodycontrole; zonder JWT 401 en geen verzending). planning.html: parse-test, accolades 1141/1141, div-balans 160/160 (gelijk aan v0.28.0), scripttags 2/2.

**Live gemeten (20-11-2026, via de Supabase-koppeling).** SQL: check kent vijf soorten, 215 rijen ongemoeid. Droogloop van v1.5 vlak vóór de uitrol (`net._http_response` 97179): `gewenst 2, openVooraf 2, nieuw [], gesloten []`. Droogloop van v1.6 na de uitrol (97185): `versie 1.6, uren_rijen 699, gewenst 2, openVooraf 2, nieuw [], gesloten []` — gelijk, en 699 klopt met de telling in de tabel. `planning-kennisgeving` v3.5 start op: een verzoek met een onbestaande soort (97183) geeft 400 "soort moet opdracht, maand, week, dag of afsluiting zijn". Verwachte eerste taken (laatste dag met uren per project in de stand van 17-11): di 24-11 (20261542), wo 25-11 (20261663), do 26-11 (20261687), ma 30-11 drie stuks.

**Niet getest.** planning.html v0.29.0 is niet in de browser bekeken (regel in het paneel, label op het bord, hint in het venster). Er is nog geen echte afsluitmail verstuurd: hoe de twee knoppen eruitzien in een mailprogramma (naast of onder elkaar) en of beide links goed openen is alleen uit de html afgeleid. De echte ronde van v1.6 heeft nog geen afsluittaak gemaakt; de eerste is die van 24-11 06:35 UTC. De bouncetaak voor een afsluitmail is alleen in de tests gezien.

**Bekende beperking.** Een project dat in Yoobi gesloten wordt, verdwijnt bij de eerstvolgende werkvoorraad-sync (dinsdag 06:00 UTC, cron `werkvoorraad-sync-wekelijks`) uit de stand en van het bord; de open afsluittaak sluit dan vanzelf en de mail kan niet meer vanuit de planning. Gemeten 20-11: van de 132 projecten in de stand hebben er 3 een laatste geplande dag in het verleden; werk blijft na afloop dus kort op het bord. Afspraak in de handleiding en in de taak: eerst de afsluitmail, dan sluiten in Yoobi.

**Let op bij uitrol.** planning.html v0.29.0 moet in de repo staan vóór dinsdag 24-11: dan komt de eerste taak, en v0.28.0 kent de regel Afsluiting niet. De SQL en de twee functies staan al live.

## v0.28.0 + taken_29 — Voorbereidingstaken per project: blok in het paneel, standaardlijstje, teller op de balk, 19-11-2026

**Aanleiding.** Gian 18-11: voorbereidingstaken (materiaal bestellen, toilet of steiger regelen) stonden vooral in Yoobi; de Takenapp werkt sneller. Wens: taken aan een project op de planning hangen, zichtbaar en afvinkbaar in planning én Takenapp. Besluiten 18-11: X kalenderdagen vóór de start en meeschuiven, project of fase, standaardlijstje én los intikken, teller op de balk (rood bij te laat), Yoobi-archief later beslissen.

**Wijziging.**
1. **SQL `claude_taken_29_projecttaken.sql`** (projectguard, idempotent, geen DROP; door Claude live gedraaid 19-11 via de koppeling). Zie CHANGELOG_taken.md v0.28.0 voor de onderdelen. Voor de planning van belang: de database zet de taakdatum en schuift open taken mee via triggers op `plan_fasen` (insert, delete, wijziging van `van`), `plan_projecten` (insert, wijziging van `plan_start`) en `fin_werkvoorraad`. Het bord rekent zelf geen taakdatums uit.
2. **planning.html v0.28.0.**
   - `laadAlles` haalt er vier dingen bij: taken met `plan_code` (niet vervallen), `plan_taak_sjablonen`, `taken_rollen` (voor "voor wie" en wie er ingelogd is) en de sessie. Elk faalt zacht met een console-waarschuwing.
   - Blok **Voorbereiding** in het paneel (gewoon én fasepaneel), onder Hulpmiddelen: vinkje, naam (link naar `taken.html?taak=…`), voor wie, datum, dagen vóór start of vaste datum, te laat, en bij gedaan wanneer en door wie. Toevoegen met naam, dagen (standaard 14, leeg = zonder datum) en persoon. Kruisje verwijdert de taak, ook uit de Takenapp.
   - **Standaardlijstje toevoegen** hangt het lijstje aan het project en slaat over wat er op naam al staat. **Lijstje beheren** klapt het lijstje uit in het paneel (naam, dagen, voor wie, weghalen, erbij).
   - Bij fasen: taken van de fase, plus taken zonder fase bij de eerste fase (zelfde regel als hulpmiddelen). Een nieuwe taak in het fasepaneel hangt aan die fase.
   - **Teller** `☑ 2/3` in de linkerkolom naast de kennisgevingslabels; rood als een open taak over zijn datum is.
   - `schrijfFasen`: bij samenvoegen gaan de taken van de fase die verdwijnt mee naar de fase die blijft. Lukt dat niet, dan zet de database de fase op leeg en vallen ze terug op het project; de fasen worden wel opgeslagen.
   - Elke schrijfactie eist minstens één geraakte rij: nul rijen (rijbeveiliging) is een rode melding, geen stil succes.
   - Handleiding: nieuwe sectie 17 plus een regel in het register.

**Getest.** `node --check`, div- en accoladebalans. Looptest in jsdom met nagebootste database: 39 van 39 geslaagd (telling en labels per project en fase, afvinken en terugzetten, toevoegen, ongeldige invoer, lijstje beheren, standaardlijstje zonder dubbelen, fasepaneel, verwijderen, nul-rijen-melding, samenvoegen van fasen). SQL: zie CHANGELOG_taken.md.

**Niet getest.** Niets in een echte browser: opmaak van het blok en de teller in de smalle linkerkolom zijn niet gezien. Slepen van een balk met een echte taak eraan (de database-kant is wel getest). Projecten waarvan de balk als aanname op vandaag begint: een taak met dagen krijgt daar bewust geen datum tot er een eigen start staat. Bij meer dan 1000 gekoppelde taken valt een deel weg (API-grens); nu staan er 0.

**Bewuste grens.** Wie in de Takenapp de rol `eigen` heeft, ziet hier alleen zijn eigen taken en kan alleen taken op eigen naam toevoegen. In de praktijk opent alleen rol `alles` het bord, want `fin_werkvoorraad` is alleen voor die rol leesbaar.

## v0.27.0 + planning_11 + Edge Functions planning-kennisgeving v3.4 / planning-kennisgeving-taken v1.5 + bevestig.html v1.4 — Onderhoudsplan-beurten: maandmelding in december, opdrachtbevestiging per klant, 09-11-2026

**Aanleiding.** Gian 09-11: "hoe kon het dat Maud die planningskennisgevingen zag en verstuurde?" Gemeten in `plan_kennisgevingen`/`plan_uren`: op 2 nov zijn uren ingevoerd voor vier Trilsbeek-God-beurten (2028, 2030, 2033, 2036); de maandregel (maandag na de eerste uren) kent geen horizon, dus op maandag 9 nov werden het vier signalen en vier taken; `administratie@` verstuurde om 10:36–10:38 de maandaankondigingen voor 2028, 2030 en 2033. Besluiten Gian 09-11: (a) een vinkje per project is de bron van waarheid (geen naamregel — de beurten heten te verschillend); (b) grens 1 december van het jaar vóór de start; (c) jaren uit de ingeplande beurten, tekst aanpasbaar in het venster; vinkje mag door iedereen die ingelogd is gezet worden; de drie te vroege mails worden "vervallen" (tellen niet meer mee, blijven in de historie).

**Wijziging.**
1. **SQL `planning_11_onderhoudsplan.sql`** (projectguard, idempotent, vier controles GOED, door Claude live gedraaid 09-11 ±14:45): kolom `plan_projecten.onderhoudsplan boolean not null default false`; `plan_kennisgevingen.soort` mag ook `opdracht`; kolommen `plan_kennisgevingen.vervallen_op`/`vervallen_reden`; de drie Trilsbeek-maandrijen van 09-11 op vervallen gezet. Daarna per SQL het vinkje gezet bij 20261699/20261700/20261701/20261702.
2. **planning.html v0.27.0.** Vinkje **onderhoudsplan-beurt** onderaan het paneel (gewoon én fase-paneel), met grijze hint als de naam op onderhoud/beurt/inspectie/controle uitkomt (`ONDERHOUD_HINT`; beslist niets). `kennisStatus`: bij een aangevinkt project maandsignaal op z'n vroegst `decemberGrens(start)` = 1 december van het jaar ervoor. Nieuwe soort **opdracht** (`KENNIS_ALLE`, `kennisTitel`): één per klant (`klantcode` uit de stand), op de beurt met de vroegste start (`opdrachtDrager`), signaal maandag na de eerste uren van welke beurt van die klant ook, alleen zolang de klant nog geen enkele kennisgeving over een beurt van dit plan kreeg (`groepHeeftKennisgeving` — bestaande plannen krijgen dus geen "dank voor uw opdracht" meer als je het vinkje alsnog zet); geen correctie-variant; nabellen/bounce/afgehandeld/gedekt-door zoals de andere soorten; andere beurten tonen "Opdrachtbevestiging … loopt via <drager>". Teksten: opdrachtmail (dank + uitvoeringsjaren + wat de klant wanneer hoort), maandmail bij een beurt "Zoals afgesproken in uw onderhoudsplan …" met onderwerp "Onderhoudsplan, beurt 2028: juni 2028". `kennisNoteer` slaat vervallen rijen over; historie toont ze doorgestreept met reden. `kennisPeriodeTekst` (opdracht = jaren). Handleiding 11 en 13 aangevuld, trefwoorden erbij.
3. **Edge Function `planning-kennisgeving` v3.4** (versie 17, Verify JWT AAN): soort `opdracht` toegestaan; bevestigblok "… dat de planning van de beurten bij u bekend is …". Verder ongewijzigd.
4. **Edge Function `planning-kennisgeving-taken` v1.5** (versie 11, Verify JWT UIT): dezelfde regels (`beurtenPerKlant`, `opdrachtDrager`, `groepHeeftKennisgeving`, decembergrens); leest `onderhoudsplan` en filtert `vervallen_op is null`; taak "Opdrachtbevestiging onderhoudsplan sturen · klant (2028, 2030, 2033 en 2036)" met kenmerk `kennis-opdracht:<code>`, plus `nabellen-/bounce-opdracht`.
5. **bevestig.html v1.4**: slotzin voor `opdracht`.

**Test.** `index_test.mjs` 13/13 groen (3 nieuwe gevallen: decembergrens wel/niet, één opdracht per klant op de vroegste beurt met alle jaren en taaktekst, lopend plan → geen opdracht). Nieuw `bord_test.mjs`: haalt brok 7 uit planning.html en draait 6 gevallen in Node (zonder vinkje, met vinkje + opdracht, december 2027 met onderhoudsplan-tekst en vervallen rij, beurt dit jaar, nabellen gedekt door maandmail, regressie gewoon project) — 6/6 groen. planning.html parse-test, accolades 1047/1047, div-balans 149/149. Droogloop op uittreksel van de echte tabellen mét vinkje bij Trilsbeek: 1 nieuw (`kennis-opdracht:20261699`), 1 te sluiten (`kennis-maand:20261702`), geen maandtaken meer voor 2028/2030/2033. **Live gemeten** na uitrol: droog (`net._http_response` 86283) identiek; echte ronde (86285) `aangemaakt 1, gesloten 1, fouten []`.

**Niet getest.** planning.html v0.27.0 niet in de browser bekeken (vinkje, paneelregel, historie-weergave); de opdrachtmail is nog niet echt verstuurd (`planning-kennisgeving` v3.4 alleen met Node gecontroleerd op `periodeWoord`/`controleerBody`/`tekstNaarHtml`); bevestig.html v1.4 alleen parse-test. Eerste echte verzending: de Trilsbeek-opdrachtbevestiging door Maud, ná upload van planning.html v0.27.0.

**Let op bij uitrol.** planning.html v0.27.0 moet in de repo vóór Maud de taak "Opdrachtbevestiging onderhoudsplan sturen · Trilsbeek-God" oppakt: v0.26.0 kent de soort niet. De functies en de SQL staan al live.

## v0.26.1 + Edge Function planning-kennisgeving-taken v1.4 — Taken lopen weer gelijk met het bord (per fase), 09-11-2026

**Aanleiding.** Gian 09-11: "de taak van plannen (doorgeven maand/dag etc.) loopt niet altijd helemaal synchroon met de planning." Gemeten via de Supabase-koppeling: de live Edge Function `planning-kennisgeving-taken` was nog **v1.3 van 9 oktober** (versie 9, laatst uitgerold 09-10-2026 18:11 UTC). De v1.4 die bij v0.22.0 (22-10) als stap 3 van de uitrol stond is nooit uitgerold en ook nergens bewaard (de besloten repo `ernes-edge-functions` spiegelt alleen wat in Supabase staat). Het bord rekende dus sinds 22 oktober per fase, de ochtendronde nog per project met de start van de eerste fase. Gevolgen in `taken` (gemeten 09-11): spooktaken "Correctie maandaankondiging sturen · … (april 2027 → oktober 2026)" bij Satijn plus architecten, Göttgens, Beekman en Adriolo (de maandmail van fase 2 vergeleken met de start van fase 1; op 3 en 7 nov aangemaakt, handmatig afgevinkt, elke ochtend terug); geen maand-/week-/startdagtaak voor een latere fase zodra fase 1 voorbij was; taken zonder `#fase-id` die planning.html bij versturen niet terugvond ("geen open taak gevonden").

**Wijziging.**
1. **Edge Function `planning-kennisgeving-taken` v1.4** (opnieuw geschreven vanuit de live v1.3 plus brok 7 van planning.html v0.26.0): signalen per fase met de start van die fase; rijen zonder `fase_id` horen bij de eerste fase; maandsignaal per fase uit de eerste uren die bij die fase horen (`faseVanDag`, letterlijk overgenomen); `bron_kenmerk` krijgt `#<fase-id>` achter de Yoobi-code, bij de eerste fase gelden oude taken zonder achtervoegsel ook als open en worden ze gesloten als het signaal weg is; nabelregel "gedekt door een latere bevestigde kennisgeving" (v0.22.0); handmatig afgevinkte nabel-/bouncetaak (`voltooid_door` gevuld) telt als afgehandeld zoals op het bord sinds v0.25.0 — door de ronde zelf gesloten taken tellen daar niet meer voor (v1.3 telde die wel mee); paraplu-projecten verborgen tenzij `toon_ondanks_regel` (v1.3 kende alleen `zichtbaar=false`); fase in onderwerp en notitie ("fase 2 (daklijsten) · april 2027"); verslag noemt `versie` en `gesloten_kenmerken`. Verify JWT UIT, cron en `x-aftap-key` ongewijzigd.
2. **planning.html v0.26.1**, `kennisStatus`: het correctiesignaal (oranje "✉ verschoven", knop corrigeren) stopt zodra de start voorbij is — besluit Gian 09-11-2026; v1.4 doet hetzelfde. Tot nu toe bleef dat signaal op het bord staan zolang de verzonden periode afweek, ook voor werk dat al begonnen was. Handleiding 11 (Correctie) en de Sinds-regel aangepast.

**Test.** `index_test.mjs` (Node, 10 gevallen, alle groen): zonder fasen; spook-correctie van fase 2 weg; eigen week-/dagtaak voor fase 2 met `#fase-id`; oude rij zonder `fase_id` bij fase 1 en maandsignaal per fase uit de uren; `verschil` met oude taakvorm en sluiten van een spooktaak; nabellen na 3 werkdagen en gedekt door latere bevestiging; handmatig afgevinkt wel/niet; bounce; correctie wel/niet bij voorbije start; verborgen (zichtbaar=false, paraplu, overrule). Droogloop (`droogloop.mjs`) op een JSON-uittreksel van de echte tabellen van 09-11 ±13:30: 4 gewenste signalen, 2 nieuw (Trilsbeek-God 20261702 maand juni 2036 — vandaag handmatig afgevinkt, kennis-taken komen volgens afspraak terug; Willems 20261631 fase 2 maand januari 2027 — een signaal dat v1.3 nooit gaf), 0 te sluiten (de spooktaken waren die ochtend al handmatig afgevinkt). planning.html: parse-test, accolades 1008/1008, div-balans 143/143 gelijk aan v0.26.0.

**Live gemeten (09-11-2026 ±13:50, via de Supabase-koppeling).** v1.4 uitgerold als versie 10 van de functie (Verify JWT UIT). Droogloop via dezelfde `net.http_post` met de kluissleutel als de cronjob (`net._http_response` 86257): `{"ok":true,"versie":"1.4","gewenst":4,"openVooraf":2,"nieuw":["kennis-maand:20261702","kennis-maand:20261631#1bfe…"],"gesloten_kenmerken":[]}` — identiek aan de lokale droogloop. Echte ronde (86258): `aangemaakt 2, gesloten 0, fouten []`; de vier open planningstaken daarna gecontroleerd, waaronder de eerste met fase-achtervoegsel.

**Niet getest.** planning.html v0.26.1 niet in de browser bekeken (één voorwaarde en twee handleidingszinnen). De cronronde van 10-11 06:35 UTC is de eerste automatische run van v1.4; verwacht: 0 nieuw, 0 gesloten, en géén terugkeer van de correctie-maandtaken van Satijn, Göttgens, Beekman en Adriolo.

## v0.26.0 — Reservering in de dagvolgorde en als tijdblok in de agenda (planning-ics v3, SQL planning_10), 08-11-2026

**Aanleiding.** Gian 08-11-2026, met twee schermafbeeldingen: bij Max staat op vr 13 nov de lijst *Volgorde in de agenda* met twee projecten, bij hemzelf staat "4,25 uur: Opmeten" als reservering maar nergens in een volgorde. "Het zou mooi zijn als ik … de gereserveerde tijd ook in een volgorde kan zetten met de geplande projecten." Gemeten in de code: `dagProjecten()` las alleen `plan_uren`; `plan_verlof` had geen kolom `volgorde` (Kolommen.csv en live `information_schema`: 7 kolommen, 85 rijen waarvan 73 reserveringen); `planning-ics` v2 zette een reservering als hele-dag-item, los van de blokken. Besluiten (ask_user_input): reservering zonder gekozen volgorde **laatst op de dag**; de klant-dagmail laat de starttijd **wel** opschuiven als er een reservering vóór het project staat; alles in één keer, bron van de Edge Function via de Supabase-koppeling opgehaald (versie 9 = v2).

**Wijziging.**
1. **SQL `planning_10_verlof_volgorde.sql`** (migratie `planning_10_verlof_volgorde`, door Claude live gedraaid 08-11): `plan_verlof.volgorde smallint` (leeg toegestaan), met kolomcommentaar. Guard: `plan_verlof` moet bestaan en `plan_uren.volgorde` (planning_03) moet er al zijn. Drie controleregels.
2. **planning.html** — `dagReservering(mwId, iso)`: de verlofregel van die dag als lijstregel met code `RESERVERING_CODE` (`~reservering`, kan geen Yoobi-code zijn), klant "Gereserveerd", naam = omschrijving, uren en `plan_verlof.volgorde`; alleen bij uren > 0 en niet bij een ziekdag uit Personeel. `dagProjecten()` voegt hem toe; rang: handmatige volgorde, anders project 999 en reservering 1000 (laatst), dan grootste eerst, klant, code. Daardoor verschijnt de lijst nu ook bij één project + reservering (voorwaarde "≥ 2 regels" is ongewijzigd). `zetDagVolgorde()` schrijft per regel naar `plan_uren` of `plan_verlof` (match medewerker_id + datum) en houdt de lokale stand in `verlof[...].volgorde` resp. `urenVolgorde`; bij een fout draait hij beide terug; foutmelding noemt nu ook planning_10. `startTijden()` (dagmail) gebruikt `dagProjecten()` en rekent dus vanzelf de reservering mee. Handleiding 8 en 10 plus *Sinds*-regels; hint bij Medewerkers.
3. **Edge Function `planning-ics` v3** (functieversie 10, via de koppeling gedeployd, Verify JWT uit; link en token ongewijzigd): `plan_verlof` wordt gelezen met `volgorde` en `updated_at`; een reservering is een `DagRegel` in dezelfde dagsortering als de projecten (zelfde rang als de app) en wordt een tijdblok met titel "Gereserveerd – <omschrijving>", omschrijving "x uur niet beschikbaar voor <naam> (tijden, dag totaal), rest van de dag planbaar", `TRANSP:OPAQUE`. Het dagtotaal en de "Let op > 7,5 uur"-regel tellen de reservering mee. Hele dag vrij blijft het hele-dag-item "Verlof – …". UID blijft `verlof-<mw>-<datum>@ernes`, dus agenda-apps werken het bestaande item bij.

**Getest.**
- SQL: pglast-parse; lokaal Postgres 16 op nagebouwde tabellen: run 1 en run 2 (idempotent, NOTICE "already exists, skipping") alle drie GOED; guard zonder `plan_uren.volgorde` geeft de bedoelde fout. Live na migratie: kolom `volgorde smallint`, nullable YES.
- planning.html: `node --check` op het scriptblok OK; div 143/143 en CSS-accolades 269/269, gelijk aan het live bestand; Node-harness op code gesneden uit het gepatchte bestand, 12 tests: grootste eerst ongewijzigd; reservering zonder volgorde laatst; reservering op 1 eerst; dagmail-starttijd na 4,25 u reservering = "± 13:00 uur" (255 min werk → 12:30 is pauzegrens → 13:00), zonder reservering "± 8:15 uur"; één project + reservering = 2 regels; ziekdag en hele dag vrij tellen niet; verplaatsen naar 1 en 3; handmatig genummerde projecten + reservering zonder nummer → reservering laatst.
- Edge Function: `deno check` OK; 7 mocktests (Deno 2.1.4, zonder netwerk): reservering laatst als tijdblok 16:15–20:30 met "dag totaal 11,75 u" en "Let op"; reservering op 1 → 08:00–12:30, project 13:00–16:00; hele dag vrij blijft hele-dag-item; alleen een reservering → 08:00–10:00 zonder tijdregel; v2-gedrag zonder reservering ongewijzigd; uren 0 of tekst → hele-dag "Verlof"; `verwerk()` vraagt `plan_verlof?select=datum,uren,omschrijving,volgorde,updated_at` op en geeft text/calendar met "SUMMARY:Gereserveerd – Opmeten".
- Live (via `net.http_get` vanuit de database met Gians eigen token, status 200, 200 items): vr 13 nov 2026 = "VvE Chateau Geerlingshof – Geerlinghof | Afhandelen opleverpunten" 08:00–11:30 en "Gereserveerd – Opmeten" 11:30–16:15. Dat is precies het geval uit de schermafbeelding, met de reservering standaard laatst.

**Niet getest.** Het dagvenster zelf in de browser (knoppen bij een reservering, opslaan naar `plan_verlof`) — code gelezen en in Node getest, niet geklikt. Of Apple/Google Agenda het item dat van hele-dag naar getimed wisselt netjes bijwerken (aanname: ja, UID gelijk; Google kan tot een dag duren).

**Niet gewijzigd.** `plan_uren`-gedrag bij fase verschuiven of uren wissen (wist de projectvolgorde; `plan_verlof.volgorde` blijft staan — bewust, staat in de handleiding). Ziekdagen uit Personeel: niet in de lijst en niet in de agenda, zoals voorheen. `planning-kennisgeving` (de mail zelf): de starttijd komt uit de app. `zetVerlof()` schrijft `volgorde` niet (upsert raakt de kolom niet); een nieuwe reservering begint dus zonder volgorde = laatst.

## v0.25.0 — Afgehandelde nabeltaak met melding zichtbaar bij de kennisgeving; Gian mailt zichzelf niet meer, 27-10-2026

**Aanleiding.** Gian 27-10-2026: "ik zie die nabeltaken niet bij Maud staan." Query op `taken` (Gian): sinds 14 oktober zeven nabeltaken aangemaakt, alle bij maud, cron dagelijks `succeeded` — en alle zeven al voltooid, zes door gian (in blokken van seconden op 19 en 23 oktober), één vanzelf. Gian: "met die klanten is via de mail contact geweest en heb ik daarom gesloten. Misschien moet ik dat ergens bij kunnen zetten?" Dat kan al: taken.html v0.16.0 heeft het vak *Iets te melden?* bij het afvinken (`afvink_melding`), maar (a) het stond nergens in de planning terug, en (b) de trigger `trg_taak_melding_signaal` mailt elke melding naar Gian — dus ook zijn eigen. Besluiten (ask_user_input, na uitleg): melding tonen in planning.html én trigger overslaan voor gian.

**Wijziging.**
1. **SQL `planning_09_afvinkmelding_gian.sql`** (project-guard, idempotent): `public.taak_melding_signaal` krijgt één voorwaarde erbij — `voltooid_door = 'gian'` (hoofdletterongevoelig) → geen `net.http_post`, verder letterlijk de functie van 3 augustus (opgehaald door Gian met `pg_get_functiondef`). Trigger ongewijzigd. Vier controleregels.
2. **planning.html** — laadronde leest `taken` (bron planning, `voltooid_op` én `voltooid_door` gevuld; de kolommen crmtaskid, bron_kenmerk, voltooid_op, voltooid_door, afvink_melding) in `nabelAfgehandeld[bron_kenmerk]`. Nieuw `nabelTaakVan(rij, totIso)`: de nieuwste handmatig afgevinkte nabel-/bouncetaak van deze verzending (kenmerk met en zonder fase-suffix, zoals `kennisSluitTaak`; afgevinkt ná de verzending en, in de historie, vóór de volgende verzending van dezelfde soort+fase). `nabelTaakTekst(t)`: " · nabeltaak afgehandeld 19 okt 2026 door gian: “melding”" (bouncetaak bij `bounce-…`; melding cursief, ge-escaped, max 200 tekens; zonder melding geen dubbele punt). Getoond in het paneel achter de status en op de historiekaart.
3. **`kennisStatus`**: een handmatig afgevinkte taak heft het nabel- en bouncesignaal op (`afgehandeld` in de uitkomst). Dat is wat de ochtendronde al deed (v0.19.0: een afgevinkte nabel-/bouncetaak komt niet terug); het bord liet tot nu toe wél het oranje label en de teller staan. Nu kloppen label, teller en paneel met de taken-app.
4. Handleiding sectie 11: alinea *Status* uitgebreid (afvinken met melding, wat je dan ziet, Gian mailt zichzelf niet), trefwoorden en *Sinds*-regel bijgewerkt. CSS: één regel `.melding`.

**Niet gewijzigd.** taken.html (het vak bestond al; de placeholder "Wat je hier typt gaat naar Gian" klopt voor Gian zelf nu niet meer — bewust gelaten, klein), Edge Functions, `plan_kennisgevingen`. De planning-app zet bij `kennisSluitTaak` nog steeds geen `voltooid_door`; die taken tellen dus niet als "afgehandeld" en tonen geen regel — correct, want er is dan niets gemeld.

**Aannames.** (a) De ingelogde gebruiker mag `taken` lezen via RLS — afgeleid uit taken.html (zelfde login) en `kennisSluitTaak` (update werkt sinds v0.18.0). Faalt het lezen, dan `console.warn` en alles werkt als v0.24.0. (b) `voltooid_door` bevat de korte persoonsnaam (`gian`, `maud`), zoals taken.html schrijft (`IK.persoon`) en de query van 27-10 toont.

**Getest.** SQL op lokale Postgres 16 met nagebootste `taken`, `vault.decrypted_secrets` en `net.http_post` (logtabel): nulmeting (oude functie mailt ook voor gian), daarna gian insert → geen mail, maud insert → mail, update naar afgevinkt door `Gian` (hoofdletter) → geen mail, door max → mail, maud zonder melding → geen mail, melding van gian wél opgeslagen, tweede run idempotent, guard stopt in een leeg project. planning.html: `node --check` schoon; div 143/143, section 25/25 gelijk aan live v0.24.0; CSS 269/269 (+1). 17 jsdom-controles met de echte functies uit het bestand: geen taak → niets; taak na verzending gevonden, tekst met ge-escapete melding; taak van vóór de verzending telt niet; tot-grens; fase met en zonder suffix, nieuwste wint; zonder melding geen dubbele punt; bouncetaak; historiekaart oude vs nieuwe rij; overgeslagen → niets; 200-tekens-kap; kennisStatus-regel, laadronde en versieankers aanwezig. **Niet getest:** in de browser tegen de echte `taken` (RLS-aanname a), de weergave op iPad/iPhone. **Eerste echte test (Gian):** SQL draaien (vier GOED) → planning herladen → bij Durlinger/Bex staat "nabeltaak afgehandeld … door gian" zonder melding (de bestaande taken hadden er geen) en geen oranje "✉ nabellen" meer → een nieuwe nabeltaak afvinken mét melding → geen mail, tekst zichtbaar in paneel en historie. En Maud laat één gewone taak afvinken met melding: die mail moet wél komen.

## planning-kennisgeving v3.2 — Tekst van het bevestigingsblok, 27-10-2026 (geen planning.html-wijziging)

**Aanleiding.** Gian 27-10-2026 (schermafbeelding weekmail Beekman): "er wordt weinig op deze knop geklikt". Eerst gemeten (query Gian op `plan_kennisgevingen`, verzonden sinds 09-10-2026): maand 9/12, dag 16/26, week 3/9 bevestigd; alles afgeleverd (47/47). Totaal 60%; alleen de weekmail scoort laag, op een kleine basis. Besluiten (ask_user_input): geen pijl, geen open-tracking; wel een tekst die zegt waarom de klik telt en wat er zonder klik gebeurt — en die waar is (de nabeltaak na 3 werkdagen bestaat echt; "zonder klik plannen wij niet verder" is bewust niet opgeschreven, want dat klopt niet). Variant C, voor alle drie de soorten.

**Wijziging (alleen Edge Function `planning-kennisgeving` v3.1 → v3.2, besloten repo).**
- Kop van het blok: "Bevestigt u deze planning?" (was "Heeft u dit bericht ontvangen?").
- Uitleg: "Met één klik weten wij dat [de maand / de week / de startdag] bij u bekend is en de toegang geregeld wordt. Horen wij niets, dan bellen wij u binnen enkele werkdagen na." Nieuw `periodeWoord(soort)` en `bevestigUitleg(soort)`; `bevestigBlokHtml`, `bevestigBlokTekst` en `tekstNaarHtml` krijgen `soort` mee (optioneel; terugval "de planning"). Tekstversie: zelfde uitleg, link op een eigen regel.
- Knoptekst "Ja, ik heb dit ontvangen", token, link naar bevestig.html, volgorde token → mail → rij, vastleggen: ongewijzigd. Deploy met Verify JWT AAN (zoals v3.1).

**Niet gewijzigd.** planning.html (noemt alleen de knoptekst, regels 482/635/3029 — klopt nog), bevestig.html, SQL, `planning-kennisgeving-taken`, `-bevestig`, `-status`. Al verstuurde mails houden de oude tekst.

**Getest.** Deno 2.9.6 lokaal, 6 tests groen (`planning-kennisgeving_v3.2_index_test.ts`): periodeWoord per soort + terugval + hoofdletters; html-blok kop/uitleg/knoptekst/link-escaping, oude kop weg; tekstversie; tekstNaarHtml geeft soort door en knipt de groet één keer; volledige `verwerk` met nep-fetch: soortwoord in html én text, token in mail = token in rij, 200; 401 zonder JWT en 400 bij foute soort. `deno check index.ts` schoon. Het oorspronkelijke testbestand van v3.1 is in deze sessie niet gezien; de tests hierboven zijn nieuw geschreven en dekken ook het v3-gedrag (token/volgorde/401/400).

**Niet getest.** In het echt. Controle na deploy (Gian): één kennisgeving (bij voorkeur week) aan een eigen adres; in de mail staat "Bevestigt u deze planning?" met "de week"; knop → bevestig.html → "Bedankt"; `bevestigd_op` gevuld. Meetmoment: over ±4 weken dezelfde query opnieuw draaien en vergelijken met 9/12 · 16/26 · 3/9.

## v0.24.0 — Planbaar budget: −10% voor indirecte uren vanaf 30 uur, 26-10-2026 (reconstructie)

**Let op.** Deze entry is op 27-10-2026 geschreven uit de diff tussen projectknowledge v0.23.0 en live v0.24.0 (raw.githubusercontent.com); de live CHANGELOG stopte bij v0.23.0. Gian controleert of het besluit zo klopt.

**Aanleiding (uit de code-commentaar).** Besluit Gian 26-10-2026: net als de werkbon in de calculatie-app (10% aftrek indirecte uren, instelling `indirecteUrenAftrek`) houdt het bord een deel van het Yoobi-budget apart voor laden, overleg, opruimen — alleen bij een budget van 30 uur of meer; een klein werk heeft die ruimte niet.

**Wijziging (alleen planning.html).** Constanten `PLAN_AFTREK_PCT = 10` en `PLAN_AFTREK_VANAF = 30`; `planbaarBudget(budget)`; `budgetCelHtml(budget)` toont onder *Budget* in klein "planbaar … u (−10%)" als de aftrek geldt. *Nog te plannen* = planbaar budget − ingepland (twee plekken); *Nog te werken* blijft op het volle budget (in Yoobi worden de volle uren geboekt). Voetnoot in het paneel en handleiding sectie 2 (alinea *Planbaar budget*, trefwoorden, *Sinds*) bijgewerkt.

**Getest.** Onbekend — niet in deze sessie gedaan.

## v0.23.0 — Handleiding in de app: knop in de kop, 16 secties, zoekveld, 26-10-2026

**Aanleiding.** Gian 26-10-2026 vroeg hoe de agenda-volgorde ook alweer werkte; het antwoord uit de projectknowledge (v0.18.0) was achterhaald, want live stond v0.22.1 met nummerknoppen. Vraag: "Moeten we niet een handleiding in de planning zetten voor het geval jij niet bereikbaar bent?" Besluiten (ask_user_input): vaste tekst in de app, niet via de Vraagbaak (die hangt aan de Anthropic-API en kent alleen de calculatie-app); voor Max, Maud én Gian zelf (met waarom en valkuilen); een knop bovenin; met zoekveld.

**Wijziging (alleen planning.html; geen SQL, geen Edge Function).**
1. Knop **Handleiding** in de kop, naast *Vrije dagen & medewerkers*.
2. Overlay `handleidingOverlay` in het bestaande `.overlay`/`.modaal`-patroon (breder: 760px). Bovenin een zoekveld; daaronder een inhoudsopgave (16 links) en 16 secties met vaste opbouw *Waar · Wat · Hoe · Let op · Sinds*: 1 bord lezen, 2 project en cijfers, 3 uren plannen, 4 datums verschuiven, 5 fasen, 6 hulpmiddelen, 7 klantafspraak, 8 dagvenster en agenda-volgorde, 9 vrije dagen & medewerkers, 10 agenda-abonnement, 11 kennisgevingen, 12 over datum, 13 verbergen/paraplu/nog geen datum, 14 Yoobi verversen, 15 als iets misgaat, 16 "Ik wil…"-register (taak → sectie). Elke sectie heeft `data-trefwoorden` voor het zoeken.
3. Zoeken: `handleidingTreffers(term, secties)` (pure functie) toont alleen secties waarin élk zoekwoord in tekst of trefwoorden voorkomt; de inhoudsopgave verdwijnt zolang er gezocht wordt; treffermelding ("3 onderdelen gevonden" / "Niets gevonden…"). Links in inhoudsopgave en register springen naar de sectie (heffen het filter op als die verborgen was) en lichten hem 2 s op. Sluiten met ×, Escape of een klik naast het venster. `openHandleiding(sectieId)` bestaat voor latere ?-links vanuit het bord.
4. De tekst is geschreven uit de live code v0.22.1 en CHANGELOG v0.1.0–v0.22.1. Wat Claude niet kon nalezen staat er zo bij: het beeld op de iPhone-agenda, de menutekst in Google Agenda, slepen op iPad. Geen database, geen AI: werkt ook als Supabase of Claude niet bereikbaar is.
5. Versie 0.22.1 → 0.23.0 (`APP_VERSION`, en daarmee de ondertitel en de kop van de handleiding).

**Getest.** `node --check` schoon op het script; div 145/145 (live 140/140, +5 van het venster), section 25/25 (live 7/7, +18), CSS 268/268 (live 252/252, +16). 42 jsdom-controles met de echte handleidingfuncties uit het bestand: knop opent, versie in de kop, 16 secties met ids h1–h16, 16 inhoudslinks die alle bestaan, trefwoorden en Sinds-regels aanwezig; zoeken op "volgorde" (h8 en h10), twee woorden ("nabellen bounce" → h11, niet h3), onbekend woord → 0 en melding, leeg → alles terug; springen vanuit het register heft het filter op en licht de sectie uit; sluiten via knop, Escape en klik ernaast; en 18 knopteksten die de handleiding noemt komen letterlijk in de app-HTML voor. **Niet getest:** in de browser en op iPad/iPhone (past de extra knop nog in de kop op een smal scherm? — dat is de eerste blik van Gian), en de inhoud zelf tegen het echte gedrag; de tekst volgt code en changelog, niet een doorloop van elk scherm.

**Bewust zo gelaten.** Geen ?-knopjes per onderdeel op het bord (zou kunnen via `openHandleiding('h8')`); geen koppeling met de Vraagbaak van de calculatie-app — kan later met dezelfde tekst als kennisbron, apart besluit.

## v0.22.1 — Komma voor 'en' weg in de maandaankondiging, 23-10-2026

**Aanleiding.** Gian 23-10-2026: de zin "…laten wij u de precieze week weten, en in de week ervoor de startdag" is Engelse zinsbouw; in het Nederlands komt vóór *en* geen komma.

**Wijziging.** Zin wordt "…laten wij u de precieze week weten en in de week ervoor de startdag." op drie plekken: `kennisTekst` in planning.html (maand-aankondiging en maand-correctie) en de slotzin `SLOT.maand` in bevestig.html (→ v1.3). Verder niets. Andere komma's voor *maar/of/zodat/want* in klantteksten: niet gevonden. Al verstuurde kennisgevingen in `plan_kennisgevingen.tekst` houden de oude tekst (historie).

**Getest.** `node --check` schoon op het script; de zin komt in geen van beide bestanden nog met komma voor. **Niet getest:** de browser, en of de Edge Function `planning-kennisgeving` ergens een eigen kopie van deze zin heeft (aanname: nee, de functie zet alleen aanhef, knop en handtekening om `tekst` heen — CHANGELOG v0.21.0).

## v0.22.0 — Kennisgevingen per fase, nabelregel, fasen houden hun id, 22-10-2026

**Aanleiding.** Gian 22-10-2026: "Houden de kennisgevingsmomenten aan de klant rekening met een opknip van een project en dus een nieuwe aankondiging voor fase 2?" Nee: `projectStart` nam de vroegste fase, `kennisLabelHtml` toonde het label alleen bij de eerste fase en `plan_kennisgevingen` kende geen fase. Voor de Pastorie H. Cornelius (fase 2 in april 2027) kwam dus nooit een signaal. Besluiten (ask_user_input): hele cyclus per fase, ook de maand; elke fase los (fase 1 kondigt geen vervolg aan); stabiele fase-id's in plaats van een volgnummer; alles in één release. Tweede besluit: een nabelsignaal vervalt als een latere kennisgeving wél bevestigd is.

**Meting vooraf (Supabase, 22-10-2026).** `plan_middelen.fase_id` heeft `on delete set null`. Omdat `schrijfFasen` tot v0.21.1 bij elke knip of samenvoeging alle fasen verwijderde en opnieuw aanmaakte, raakte elk hulpmiddel daarbij zijn fase kwijt en viel terug naar de eerste fase. Dat was een bestaande fout; deze release lost hem op.

**Wijziging.**
1. **SQL `planning_09_kennisgeving_fase.sql`** (gedraaid 22-10-2026, drie controles GOED): kolom `fase_id uuid` op `plan_kennisgevingen`, verwijzing naar `plan_fasen` met `on delete set null`, index. Bestaande rijen blijven leeg en gelden als "eerste fase".
2. **Fasen houden hun id** (`schrijfFasen`): rijen met id worden bijgewerkt, rijen zonder id ingevoegd, verdwenen rijen verwijderd. `knipFase` geeft de ingekorte fase haar id mee (dat ging in de eerste bouwronde mis en kwam uit de test); `voegFaseSamen` houdt het id van de bovenste fase en zet eerst de hulpmiddelen én kennisgevingen van de opgeslokte fase over (`herkoppel`), dan pas verwijderen. Hernummeren in twee stappen (eerst +1000, dan definitief), omdat `plan_fasen` een unieke beperking `plan_fasen_yoobi_code_volgnr_key` op `(yoobi_code, volgnr)` heeft (GEMETEN, pg_constraint 22-10-2026): zonder tussenstap botst fase 2 → 3 op de bestaande 3.
3. **Kennisgevingen per fase.** Cache `kennis[code][fasesleutel][soort]` (sleutel `''` = zonder fase); `kennisVan(code, f)` geeft de laatste rij per soort, waarbij rijen zonder `fase_id` bij de eerste fase horen. `kennisStatus(p, f)`: start = `f.van`; maandsignaal = maandag ná de eerste invoer van uren die (via `faseVanDag`, dezelfde regel als het bord) bij die fase horen — nieuwe cache `urenRijen`. Label ✉ per faserij; teller in de kop telt per fase en springt naar de juiste faserij; paneelblok "Kennisgevingen aan de klant · fase 2" volgt de gekozen fase; versturen en overslaan schrijven `fase_id`; historiekaarten tonen de fasenaam.
4. **Mailtekst latere fase**: "Wij hebben fase 2 (daklijsten) van de werkzaamheden aan X voorlopig ingepland in april 2027" — zonder "Hartelijk dank voor uw opdracht", enkelvoud (is/start/staat). Onderwerp "Planning schilderwerk X, fase 2: april 2027". Fase 1 en projecten zonder fasen: ongewijzigd. Fasenaam alleen als hij niet de standaard "fase n" is.
5. **Nabelregel** (planning.html én functie v1.4): nabellen vervalt als een látere kennisgeving (week ná maand, startdag ná maand/week) bevestigd is, die bevestiging dateert van ná de verzending van de onbevestigde mail, én die latere niet verschoven is. In het paneel: "startdag wel bevestigd, niet nabellen". Tegengeval uit de praktijk (Bex): startdag bevestigd 14 okt voor 23 okt, weekmail 19 okt voor week 47, startdag inmiddels verschoven → nabellen blijft, terecht.
6. Paneel: "nog niet bevestigd · niet bevestigd, nabellen" stond dubbel; nu "nog niet bevestigd · nabellen".
7. **Taken**: `bron_kenmerk` krijgt `#<fase-id>` erachter bij een fase (`kennis-week:20251532#<uuid>`); zonder fasen ongewijzigd. `kennisSluitTaak` sluit bij de eerste fase ook de oude vorm. **Eenmalig** sluit de cron open taken van fase-projecten zonder achtervoegsel en maakt ze met achtervoegsel opnieuw aan.
8. **Edge Function `planning-kennisgeving` v3.2**: `fase_id` (uuid of leeg) in body en rij; ongeldige waarde = 400.
9. **Edge Function `planning-kennisgeving-taken` v1.4**: per fase (fasen gesorteerd op volgnr), `plan_fasen` met id/naam, `plan_uren` met datum, `plan_kennisgevingen` met fase_id; nabelregel; fase in onderwerp en notitie van de taak. Handtekening `gewensteTaken(stand, planProjecten, fasen, urenRijen, kennis, vandaag)` is veranderd (4e argument was `urenEerste`; `kennis` nu per fase; `kenmerkMetCode(kenmerk, code, sfx)`): **index_test.ts in de besloten repo moet mee**.

**Getest.** `node --check` schoon; div 140/140, script 2/2, CSS 252/252 (gelijk aan live). 17 gedragstests in node op functies die uit het gepatchte bestand zijn gesneden (`urenEersteVan`, `kennisVan`, `kennisStatus` per fase, `projectenMetKennis`, `faseLabel`, mailteksten en onderwerpen voor fase 1/2 en correcties, vijf nabelgevallen, kenmerken van `kennisSluitTaak`, `schrijfFasen` via `knipFase` en `voegFaseSamen` met een nagebootste Supabase-client inclusief foutdoorgave). 10 tests op de Edge Functions (TypeScript getranspileerd, Deno gestubd): signalen per fase, rij zonder fase_id bij fase 1, zonder fasen ongewijzigd, vier nabelgevallen, `eerderAfgevinkt` met achtervoegsel, `verwerk ?droog=1` met nagebootste PostgREST (querystrings, groepering, oude taak gesloten), `controleerBody` met fase_id. **Niet getest:** de echte browser (paneel, modaal, teller-klik), echte knip/samenvoeging tegen Supabase, `deno check` (geen deno hier), echte mail met fasetekst — dat doet Gian.

**Bekend en bewust gelaten.** `planning-kennisgeving-bevestig` v2 sluit de nabeltaak direct op het kenmerk zónder achtervoegsel; voor fase 2 en hoger sluit de cron die taak pas de volgende ochtend. Wil je dat ook direct, dan heb ik die functie nodig.

**Uitrollen, in deze volgorde.** (1) SQL is al gedraaid. (2) `planning-kennisgeving` v3.2 deployen (Verify JWT AAN). (3) `planning-kennisgeving-taken` v1.4 deployen (Verify JWT UIT). (4) planning.html naar de repo. Draai daarna de taken-functie één keer met `?droog=1` en bekijk `nieuw`/`gesloten_ids` voor je hem echt laat lopen.

## v0.21.1 — Kennisgevingen komen van info@ernes.nl, 20-10-2026

- Edge Function `planning-kennisgeving` verstuurt vanaf `info@ernes.nl` in plaats van `planning@ernes.nl` (spam-onderzoek 20-10-2026, zie CHANGELOG.md v4.98.1). Reply-to info@ en bcc administratie@ ongewijzigd.
- planning.html: hint boven het kennisgevingsvenster en commentaar aangepast. Geen gedrag gewijzigd, geen SQL.
- Getest: kennisgeving naar mail-tester met nieuwe afzender, 10/10 (Gian, 20-10-2026).

## v0.21.0 — Historie van kennisgevingen per project in het paneel, 16-10-2026

**Aanleiding.** Gian 16-10-2026: "Is het mogelijk om van de verstuurde kennisgevingen later terug te zien wat de inhoud van de mail was?" De gegevens stonden er al (`plan_kennisgevingen.onderwerp` en `.tekst` sinds v0.15.0), maar het paneel toonde alleen "verstuurd 5 okt voor week 43" en alleen de laatste rij per soort. Besluit Gian (ask_user_input): volledige historie per project, inclusief eerdere versies en overgeslagen signalen, in het projectpaneel van het bord.

**Wijziging** (alleen planning.html; geen SQL, geen Edge Function).
1. Nieuwe cache `kennisHistorie[yoobi_code]`: alle rijen van het project, nieuwste eerst. Gevuld in dezelfde laadlus als `kennis`; ook bijgewerkt na een verzending en na overslaan, zoals `kennis`. De bestaande cache `kennis` (laatste rij per soort) is onveranderd, dus signalen, labels en correctieteksten werken als voorheen.
2. Paneelblok "Kennisgevingen aan de klant": knop **historie · n** naast *wijzig*, alleen als er minstens één rij is.
3. Nieuw venster `historieOverlay` (zelfde overlay-patroon als het kennisgevingsvenster), titel "Kennisgevingen · [klant]", per rij een kaartje: soort, "verstuurd 5 okt 2026 door gian aan naam · adres" met de bezorgstatus uit `kennisStatusTekst` (afgeleverd/geopend/bevestigd/NIET afgeleverd), de periode, onderwerp vet en de volledige tekst alleen-lezen. Overgeslagen rijen: "overgeslagen 5 okt 2026 door gian · signaal voor week 43 · geen mail verstuurd", zonder tekstblok. Onder elke verstuurde kaart de regel dat groet, bevestigingsknop en handtekening er in de mail automatisch onder stonden — in `tekst` staat alleen de kern (functie v2, v0.17.0). Niets bewerken, verwijderen of opnieuw versturen vanuit dit venster.

**Getest.** `node --check` schoon; div-balans 140/140 (live 127/127, +13 van het nieuwe venster en de kaartjes in geen enkele rij — het verschil zit in het nieuwe overlay-blok), CSS 252/252 (live 241/241, +11 nieuwe regels). 13 gedragstests in jsdom met de echte functies uit het bestand: teller 4 en geen knop zonder rijen, lege melding, vier kaartjes nieuwste eerst, overgeslagen zonder onderwerp/tekst, bounce-rij toont "NIET afgeleverd (reden)" en html in de tekst wordt ge-escaped, bevestigde rij toont afgeleverd + bevestigd + voetregel, aan-naam en periode, titel, overlay open, 4 kaartjes in de DOM, sluitknop sluit. **Niet getest:** de knop zelf in `kennisHtml` (alleen de telregel nagebootst, niet de hele paneelrender), weergave op iPad/iPhone, en de echte rijen uit Supabase — dat doet Gian in de browser.

**Bewust niet.** De afgeleverde html uit Resend ophalen via `resend_id`: vraagt een nieuwe Edge Function. Kan later als de kale tekst niet volstaat.

## v0.20.0 — Dagvenster: volgorde in de agenda met nummerknoppen en ▲/▼, 15-10-2026

**Aanleiding.** Gian 15-10-2026: "Kan ik dan ook kiezen welk project als tweede moet?" Sinds v0.14.0 was er alleen een knop *eerst*; een andere volgorde dan "X vooraan" kon alleen door van achteren naar voren meerdere keren *eerst* te tikken. Besluit (ask_user_input): beide bedieningen.

**Wijziging (alleen planning.html).**
1. `dagVolgordeHtml`: per project een rij knoppen **1, 2, 3 …** (de huidige plek staat vet en is geen knop) plus **▲** (één plek eerder, niet op de eerste regel) en **▼** (één plek later, niet op de laatste). Alle knoppen dragen `data-vcode` (Yoobi-code) en `data-vnaar` (gewenste plek, 1 = eerst). De knop *eerst* en `data-eerst` zijn weg.
2. Nieuwe pure functie `dagVolgordeVerplaats(codes, code, naar)`: haalt `code` uit de lijst en voegt hem op plek `naar` weer in; de rest schuift door in de bestaande volgorde. Een plek buiten bereik wordt de laatste plek; een onbekende code laat de lijst ongemoeid.
3. `zetDagVolgorde(mwId, iso, code, naar)` gebruikt die functie en slaat daarna, als voorheen, de hele dag op met `update … match()` per rij (1, 2, 3 …); terugdraaien van het geheugen bij een fout en de hint naar `planning_03_volgorde.sql` zijn ongewijzigd. Klik-afhandeling in het dagvenster luistert nu op `button[data-vcode]`.
4. Drie CSS-regels voor de knoppenrij (`.dagvolgorde-lijst .knoppen`, `.knop`, `.pos`).

**Niet gewijzigd.** Edge Function `planning-ics` (leest alleen de nummers 1, 2, 3 …), SQL, de sorteerregel in `dagProjecten()` en het gedrag bij fase verschuiven of uren wissen (v0.14.0).

**Getest.** `node --check` schoon; div-balans 127/127 gelijk aan live v0.19.2; 12 controles met nagebootste Supabase-client: verplaatsen naar plek 1/2/3, naar de eigen plek, buiten bereik, onbekende code; aantal en plaatsing van de knoppen (▲ niet op regel 1, ▼ niet op de laatste, huidige plek als vette tekst); opslaan C→plek 2 geeft updates A=1, C=2, B=3 op `plan_uren` met juiste `match`; serverfout draait het geheugen terug en meldt de SQL-hint. Niet getest: in de echte browser/iPhone-agenda — dat is de volgende stap bij Gian.

---

## v0.19.2 + bevestig.html v1.2 — Bedanktpagina: slotzin per soort kennisgeving, 12-10-2026

**Aanleiding.** Gian 12-10-2026 (schermafbeelding): na bevestiging van een maandaankondiging zegt de pagina "Wij zien u graag op de afgesproken dag", terwijl die mail alleen een maand noemt en juist belooft dat de week en de startdag nog volgen. Bron: `bevestig.html` v1.1.1 regel 78 — de slotzin was één vaste tekst voor maand, week en startdag.

**Wijziging (alleen `bevestig.html` → v1.2).** Nieuwe tabel `SLOT` en helper `slotZin(soort)`; de slotzin volgt nu de belofte uit `kennisTekst` in planning.html: maand → "Ongeveer twee weken voor de start laten wij u de precieze week weten, en in de week ervoor de startdag."; week → "In de week voorafgaand ontvangt u van ons de exacte startdag."; dag → "Wij zien u graag op de afgesproken dag." (ongewijzigd); geen of onbekende `soort` → "U hoort van ons zodra er meer bekend is." Hoofdletters in `soort` worden genegeerd. Geldt ook bij `al_bevestigd`. Eerste zin met de omschrijving, de ongeldig- en storingsteksten en de automatische bevestiging bij openen zijn ongewijzigd. planning.html (v0.19.2), Edge Functions en SQL niet geraakt.

**Aanname.** Dat de functie `planning-kennisgeving-bevestig` v2.1 `soort` meestuurt in het antwoord (CHANGELOG v0.19.1b zegt dat; de functiecode is in deze sessie niet gezien). Stuurt hij dat niet, dan toont de pagina de terugvalzin — niet fout, wel minder specifiek. **Controle na deploy:** een maand- of weekaankondiging aan een eigen adres bevestigen en de slotzin lezen; staat er de terugvalzin, dan plakt Gian het `return`-deel van de GET/POST in de functie.

**Getest.** `node --check` op het scriptblok schoon; div-telling 2/2 gelijk aan v1.1.1; 9 runtime-tests met nagebootste DOM (maand/week/dag, al_bevestigd met hoofdletter, geen soort, onbekende soort, escaping, ongeldig en status `open` ongewijzigd). **Niet getest:** in de browser tegen de echte functie.

## v0.19.2 — Nabel-signaal alleen voor mails mét knop; statustekst zegt "nabellen", 09-10-2026

**Aanleiding.** Na de eerste geslaagde bevestiging zag Gian bij Hamers de Week-regel oranje: verstuurd 3 oktober, niet bevestigd, 3 werkdagen voorbij → nabel-signaal. Maar die mail is van vóór v0.19.0 en had geen knop; niemand kón bevestigen. Zonder ingreep had de ochtendronde van 10 oktober voor elke oudere kennisgeving een nabel-taak bij Maud gezet.

**Wijziging.** `kennisStatus`: nabellen alleen als `bevestig_token` gevuld is (de mail had een knop). Statustekst in het paneel krijgt bij nabellen " · niet bevestigd, nabellen", zodat zichtbaar is waarom de regel oranje is. **Edge Function `planning-kennisgeving-taken` v1.3**: dezelfde regel, `bevestig_token` opgenomen in de query. Oudere kennisgevingen geven dus nooit een nabel-signaal of -taak; bounce-signalen blijven wel mogelijk (die komen uit de webhook, ongeacht de knop).

**Getest.** Taken v1.3: 7 Deno-tests groen, nieuwe controle "mail zonder knop → geen nabellen". planning.html: `node --check` schoon, div-balans 127/127, 21 runtime-controles op uitgesneden code (nieuwe: token leeg → geen nabellen). **Niet getest:** de ochtendronde in het echt — eerste echte ronde is 10 oktober 06:35 UTC; controleer die ochtend in de taken-app dat er géén nabel-taken staan voor oude kennisgevingen.

## v0.19.1c — Bevestigen in één klik: bevestig.html v1.1, bevestig-functie v2.1, 09-10-2026

**Aanleiding.** Gian na de eerste pagina: de klant moet twee keer op een knop drukken en de mailknop zegt al "ja" terwijl pas de tweede klik telt. Besluit Gian: meteen de automatische variant, "dit gaat echt mis".

**Wijziging.** `bevestig.html` v1.1 bevestigt vanzelf bij openen (POST door het script), geen tweede knop; de pagina toont alleen nog "Bedankt!" (ook bij een al bevestigde link), "link niet geldig" of "geen verbinding" met een knop *Opnieuw proberen*. Functie v2.1 logt bij elke bevestiging de user-agent (`ua:` in de Supabase-logs). Mailknop blijft "Ja, ik heb dit ontvangen", want dat is nu wat hij doet. planning.html en kennisgeving v3.1 ongewijzigd.

**Risico, bewust aanvaard.** Mailscanners die alleen de link ophalen zonder de pagina te draaien, bevestigen niets (het script moet draaien). Scanners die de pagina wél draaien, kunnen een valse "bevestigd" geven, waardoor die klant niet wordt nagebeld. Hoe vaak dat voorkomt is onbekend (aanname: zelden). Te herkennen in de logs aan een vreemde user-agent, en aan een `bevestigd_op` binnen een minuut na `verzonden_op`. Zien we dat, dan terug naar twee stappen of een korte wachttijd.

**v1.1.1 (zelfde dag).** Na de eerste geslaagde klik door Gian stond de knop *Opnieuw proberen* onder "Bedankt!": `.knop { display:block }` won van het `hidden`-attribuut. Eén CSS-regel erbij (`.knop[hidden] { display:none }`). **Echte test geslaagd (Gian 09-10-2026):** mail → knop → bevestig.html → "Bedankt! Uw bevestiging is ontvangen."

**Getest.** Functie v2.1: 6 Deno-tests groen (ongewijzigd gedrag). bevestig.html: `node --check` schoon, 8 controles (bedankt bij bevestigd en al_bevestigd, ongeldig, escaping, automatische aanroep bij openen). **Niet getest:** in de browser tegen de echte functie.

## v0.19.1b — Bevestigingspagina naar GitHub Pages (bevestig.html), bevestig-functie v2, kennisgeving v3.1, 09-10-2026

**Aanleiding.** Eerste echte test door Gian: de knop in de mail gaf eerst "Requested function was not found" (functie nog niet uitgerold), daarna de broncode van de pagina als platte tekst. Oorzaak opgezocht in de Supabase-docs: HTML wordt niet ondersteund, een GET die `text/html` teruggeeft wordt herschreven naar `text/plain`. Ontwerpfout van Claude: een pagina uit een Edge Function laten komen zonder dat op te zoeken. Tussendoor ook v1.1 van de functie (formulierpad zonder `/functions/v1`, Supabase haalt dat prefix van `url.pathname` af) — achterhaald door v2.

**Wijziging.** Geen wijziging aan planning.html (blijft v0.19.1).
1. **`bevestig.html` (nieuw, in de repo naast planning.html)** — de pagina die de klant ziet: haalt met GET op wat voor kennisgeving het is, toont één knop; de klik doet een POST. Teksten: open / bedankt / al bevestigd / link niet geldig / geen verbinding. Geen Supabase-sleutel in de pagina.
2. **Edge Function `planning-kennisgeving-bevestig` v2** — alleen nog JSON-API met CORS: `GET ?t=` → `{ ok, status:'open'|'al_bevestigd', soort, omschrijving, periode_tekst, bevestigd_op }`; `POST { t }` → zet `bevestigd_op` (eerste keer), sluit de nabel-taak, status `'bevestigd'`; onbekend token → 404 `{ ok:false, status:'ongeldig' }`. OPTIONS/HEAD leeg. Verify JWT UIT (ongewijzigd).
3. **Edge Function `planning-kennisgeving` v3.1** — de knop wijst naar `https://gianernes.github.io/schilders-calc/bevestig.html?t=<token>` (constante `BEVESTIG_URL`). Nettere link voor de klant dan het supabase.co-adres.

**Getest.** Deno: bevestig v2 6 tests (GET open + CORS + json, 4 ongeldige tokens → 404, OPTIONS/HEAD, POST zet en sluit, al_bevestigd schrijft niets, formulier-POST ook, kapotte JSON 404, taaksluiting niet fataal); kennisgeving v3.1 6 tests (link in mail en token in rij). bevestig.html: `node --check` schoon, 11 controles op de weergavelogica (open/bedankt/al bevestigd/ongeldig/escaping). **Niet getest:** in de browser tegen de echte functie — dat is de eerste echte test: nieuwe kennisgeving aan eigen adres, knop in mail → pagina met knop → klik → "Bedankt" → `bevestigd_op` gevuld. De mail van de eerste test (token `ad77d94f…`) wijst nog naar de functie en geeft na v2 JSON te zien; die mail is afgeschreven.

**Aanname:** GitHub Pages serveert `bevestig.html` op `https://gianernes.github.io/schilders-calc/bevestig.html` zodra het bestand in de root van de repo staat, zoals planning.html.

## v0.19.1 — Uitleg in het kennisgevingsvenster noemt de bevestigingsknop, 09-10-2026

**Aanleiding.** Gian bij de eerste verzending na v0.19.0: "hier staat geen knop, kan dat?" De tekst in het venster is alleen de brief; de knop zet Edge Function `planning-kennisgeving` v3 er bij het versturen tussen. De uitleg onder het tekstvak noemde de handtekening wel en de knop niet.

**Wijziging.** Alleen die uitlegregel (`div.hint` in het kennisgevingsmodaal): noemt nu de knop, wat die doet en het nabel-signaal na 3 werkdagen. Geen andere code geraakt.

**Getest.** `node --check` schoon; div-balans 127/127; het is één tekstregel in de HTML.

## v0.19.0 — Status van kennisgevingen: afgeleverd, geopend, gebounced, bevestigd door de klant; nabel-signaal, 09-10-2026

**Aanleiding.** Gian 09-10-2026: na een verstuurde planningsaankondiging blijft het stil; niet te verifiëren of de klant hem gezien heeft. Besluiten Gian: alle drie de niveaus (afgeleverd/gebounced via Resend-webhook, geopend als indicatie, bevestigd via een knop in de mail); bij geen bevestiging na 3 werkdagen zowel een signaal op het bord als een taak "nabellen" in de taken-app. Op voorstel van Claude erbij: een taak "NIET afgeleverd" meteen bij een bounce (fout adres wil je dezelfde dag weten).

**Wijziging.**
1. **SQL `planning_08_kennisgeving_status.sql`** (project-guard, idempotent): acht kolommen op `plan_kennisgevingen` — `afgeleverd_op`, `geopend_op`, `bounce_op`, `bounce_reden`, `bevestigd_op`, `bevestig_token`, `webhook_laatste`, `webhook_laatste_op`; index op `resend_id`, unieke index op `bevestig_token`. Geen RLS-wijziging, niets aan `taken`. Gedraaid door Gian 09-10-2026, vijf controleregels GOED.
2. **Edge Function `planning-kennisgeving-status` v1 (nieuw)** — ontvangt de Resend-webhook (account-breed, dus ook voor offertes en taakmails; niet-kennisgevingen worden met 200 "niet van ons" genegeerd). Controleert de Svix-handtekening (HMAC-SHA256 over `svix-id.svix-timestamp.body`, sleutel uit `RESEND_WEBHOOK_SECRET`, 5 minuten speling), zoekt de rij op `resend_id` en zet `afgeleverd_op`/`geopend_op` (eerste keer wint), `bounce_op` + `bounce_reden`, en altijd `webhook_laatste(_op)`. **Verify JWT UIT.**
3. **Edge Function `planning-kennisgeving-bevestig` v1 (nieuw)** — de knop in de mail. GET met `?t=<token>` toont een pagina met één knop "Ja, ik heb dit ontvangen"; pas de POST van dat formulier zet `bevestigd_op` en sluit de open nabel-taak. Twee stappen met opzet: mailscanners (Outlook Safe Links, Gmail) openen links automatisch, formulieren versturen ze niet. HEAD → 200 leeg. Onbekend token → nette 404-pagina. **Verify JWT UIT.**
4. **Edge Function `planning-kennisgeving` v3** — maakt per verzending een token (uuid + 16 random bytes), zet boven de handtekening een blok "Heeft u dit bericht ontvangen?" met knop naar functie 3 (tekstversie: platte link), en schrijft het token in `bevestig_token`. Volgorde token → mail → rij, zodat de link in de mail staat vóór hij weg is. Verder ongewijzigd.
5. **Edge Function `planning-kennisgeving-taken` v1.2** — twee signalen erbij: `nabellen-<soort>` (echt verstuurd, ≥ 3 werkdagen ma–vr na verzending, `bevestigd_op` leeg, geen bounce, geen correctie open, start niet voorbij) en `bounce-<soort>` (`bounce_op` gevuld, start niet voorbij). Taakteksten noemen datum, adres en reden. Anders dan kennis-/correctietaken mogen deze twee wél handmatig worden afgevinkt: een na de verzending afgevinkte nabel-/bouncetaak komt niet terug (nieuwe query op afgevinkte planningstaken). Sluiten vanzelf bij bevestiging, opnieuw versturen of start voorbij.
6. **planning.html** — `kennisStatus` kent nu `bounce` en `nabellen` (zelfde regels als functie v1.2, helper `werkdagenNa`, constante `KENNIS_NABEL_WERKDAGEN = 3`); op het bord rode label "✉ niet afgeleverd" en oranje omrande label "✉ nabellen"; de ✉-teller in de kop telt ze mee; in het paneel achter "verstuurd …" nu " · afgeleverd", " · geopend <datum>", " · bevestigd <datum>" (groen), " · nog niet bevestigd" of " · NIET afgeleverd (reden)" (rood). `kennisSluitTaak` sluit bij versturen/overslaan ook de nabel- en bouncetaak.

**Instellen (Gian, Resend-dashboard).** (a) Webhooks → Add webhook → URL `https://gjcjpigirqbpkjkymbio.supabase.co/functions/v1/planning-kennisgeving-status`, events `email.delivered`, `email.bounced`, `email.delivery_delayed`, `email.opened`; de Signing secret (`whsec_…`) als Edge Function secret `RESEND_WEBHOOK_SECRET`. (b) Geopend werkt alleen met open-tracking op Domains → ernes.nl → Configuration → Enable tracking metrics; dat vraagt een tracking-subdomein (`links.ernes.nl`) met CNAME in de DNS — open beslissing 09-10-2026; **click tracking daarbij uit laten** (staat standaard aan; zou de bevestigingsknop via een Resend-omleiding laten lopen). Zonder open-tracking blijft `geopend_op` leeg en werkt al het andere gewoon.

**Getest.** Deno 2.9.6 lokaal: status-functie 6 tests (handtekening goed/fout/te oud/dubbel/body gewijzigd, delivered eerste keer wint, onbekend id genegeerd, 401 schrijft niets, bounce-reden, 405), bevestig-functie 6 tests (GET toont knop zonder te schrijven, 404 bij fout/kort/injectie-token, HEAD leest niets, POST zet bevestigd_op en sluit nabel-taak, tweede POST schrijft niets, taaksluiting niet fataal), kennisgeving v3 6 tests (token past in de controle van de bevestigfunctie, knop tussen tekst en handtekening, v2-functies ongewijzigd, zelfde token in mail en rij, mail vóór insert, vastgelegd:false zonder tweede mail, 401 zonder JWT), taken v1.2 7 tests (werkdagen ma→do=3 en vr→ma=1, oud gedrag ongewijzigd, nabellen pas op dag 3 en niet bij bevestigd/overgeslagen/bounce/verschoven/start voorbij, bounce meteen, taakteksten, eerderAfgevinkt, volledige ronde incl. droog). planning.html: `node --check` schoon, div-balans 127/127 en CSS-balans gelijk aan live v0.18.2 (+5 regels), 20 runtime-controles op uitgesneden code (kennisStatus, labels, teller, statustekst). SQL op lokale Postgres 16 (guard, nagebootst project, idempotentie, unieke token) en in het echte project (Gian).

**Niet getest.** In de browser; de echte Resend-webhook (de handtekeningcontrole is tegen de gedocumenteerde Svix-vorm gebouwd, niet tegen een echt bericht); de knop in echte mailprogramma's. **Aannames:** (a) de bounce-reden staat in `data.bounce.message/type/subType` — defensief gelezen, valt terug op de hele `data.bounce` als JSON; (b) `data.email_id` is het id dat Resend bij verzenden teruggaf (`resend_id`) — opgezocht, Resend-docs; (c) de bevestigingspagina onder `…supabase.co/functions/v1/…` is lelijk maar werkt; een eigen adres (bijv. `planning.ernes.nl`) is later mogelijk. **Eerste echte test:** een kennisgeving aan een eigen adres sturen, de webhook-rij en de knop bekijken, en na 3 werkdagen (of met `?droog=1`) de nabel-taak controleren.

## v0.18.2 — Correctie-kennisgeving kan ook worden overgeslagen, 07-10-2026

**Aanleiding.** Gian 07-10-2026: bij een verschoven start staat in het projectpaneel "corrigeren", maar bij korte-termijn-wijzigingen belt hij de klant zelf en wil hij geen correctiemail sturen. De knop *overslaan* ontbrak daar: in `kennisHtml` werd hij alleen getekend als er nog geen rij voor die soort bestond (`!x.rij`, regel 2418 van v0.18.1). Het oranje signaal en de taak "Correctie sturen" bleven dus staan tot er wél gemaild werd.

**Wijziging (alleen planning.html).**
1. `kennisHtml`: *overslaan* ook getoond als `x.verschoven` waar is, met titel "Geen correctiemail (klant al anders geïnformeerd), signaal weg".
2. `kennisOverslaan`: herkent via `kennisStatus` of het om een correctie gaat; bevestigingsvraag en statusregel zeggen dan "Correctie van de weekkennisgeving … overslaan". De weggeschreven rij is dezelfde als bij gewoon overslaan (`overgeslagen = true`, geen eigen veld; geen SQL nodig). Omdat zo'n rij geen `start_bij_verzending` telt, verdwijnt het signaal (`kennisStatus` regel 2350–2351, ongewijzigd) en `kennisSluitTaak` sloot al op `correctie-<soort>:<code>` (v0.18.0).
3. Nieuw geheugen `kennisOoitVerstuurd[code][soort]`, gevuld bij het laden (elke niet-overgeslagen rij) en na een geslaagde verzending. Helper `kennisOoitEcht(code, soort)`. De statusregel na overslaan luidt dan "correctie overgeslagen 7 okt door gian" in plaats van "overgeslagen …", zodat zichtbaar blijft dat er eerder wél een mail is gegaan. De eerdere verzonden rij blijft in `plan_kennisgevingen` staan.

**Getest.** `node --check` schoon; div-balans 98/99 en accolades 889/889 (v0.18.1: 98/99 en 885/885, verschil zijn de vier nieuwe accoladeparen). 11 runtime-tests op `kennisStatus`/`kennisHtml` met nagebootste globals: geen rij → 3× overslaan; verschoven week → corrigeren én overslaan met correctietitel; verstuurd en niet verschoven → geen overslaan, wel opnieuw; na overslaan van de correctie → signaal weg, label "correctie overgeslagen", geen tweede knop; gewoon overgeslagen zonder eerdere mail → label zonder "correctie". Nog niet getest in de echte omgeving: de klik zelf en het sluiten van de correctietaak (dat pad is ongewijzigd sinds v0.18.1).

**Bewust zo gelaten.** Geen extra waarschuwing bij het overslaan van een correctie; besluit Gian: bij korte termijn belt hij altijd zelf. Edge Functions, SQL en taken-app ongewijzigd.

## v0.18.1 — Startdagmail: alleen eerste lichting, tijd als ±, ochtend/middag; taaksluiting zichtbaar; RLS voor planningtaken, 05-10-2026

**Aanleiding.** (1) Gian 05-10: de startdagkennisgeving noemde per schilder apart hoe laat hij kwam; de klant wil alleen weten wanneer de eerste voor de deur staat. (2) Bij een middagstart stond er nog "Bent u die ochtend niet thuis". (3) Verstuurde kennisgevingen (door Maud) lieten hun taak in de taken-app open staan, terwijl v0.18.0 die onmiddellijk moest sluiten.

**Oorzaak van (3)** (bron: `pg_policies` en `taken_rollen`, door Gian geplakt): `taken_bijwerken` en `taken_lezen` kenden `bron = 'planning'` niet, dus niemand kon vanuit de browser een planningtaak bijwerken; de update raakte stil 0 rijen. Aanname (a) uit v0.18.0 was fout. Daarbovenop behandelde `kennisTaakTekst(0)` "0 rijen" als "niets te melden", waardoor het probleem onzichtbaar bleef.

**Wijziging.**
1. **planning.html** — `startTijden()` geeft ook `beginMin` terug en formatteert de tijd als `± 8:15 uur` (start ≤ 8:00) of `± HH:MM uur`. Nieuwe `startRegel(tijden)`: alleen de schilders met het vroegste tijdvak, namen met "en", komt/komen, "die ochtend" (≤ 8:00) of "die dag". Latere lichtingen worden niet genoemd. Niemand ingepland (komt volgens Gian niet voor): geen aankomstzin, geen verzonnen tijd meer. Nieuwe `thuisZin(tijden)`: "die ochtend" bij aankomst vóór 12:00, anders "die middag". Beide gebruikt in de twee startdagvarianten van `kennisTekst`.
2. **planning.html** — `kennisTaakTekst(0)` meldt nu " · geen open taak gevonden in de taken-app (al gesloten, of geen rechten: zie planning_08)".
3. **SQL `planning_08_taken_rls_planning.sql`** (idempotent, ALTER POLICY): `'planning'` toegevoegd aan de bron-lijst van `taken_lezen` (USING) en `taken_bijwerken` (USING + WITH CHECK). Gevolg: Maud (rol `eigen`, taken op haar naam) en rol `alles` kunnen planningtaken zien en sluiten. INSERT/DELETE ongewijzigd (doet de Edge Function). Controlequery onderaan.
4. `APP_VERSION` 0.18.0 → 0.18.1.

**Getest.** `node --check` schoon. Gedragstest `startRegel`/`thuisZin` met 4 gevallen (twee lichtingen 8:00+12:15 → "Gian en Max komen die ochtend ± 8:15 uur" + ochtend; één schilder 13:00 → "Jens komt die dag ± 13:00 uur" + middag; 10:30 → "die dag ± 10:30" + ochtend; niemand → lege zin + ochtend). Oude tekst "die ochtend niet thuis" komt niet meer hardgecodeerd voor.

**Niet getest.** In de browser met echte planningsdata; de SQL (RLS niet lokaal na te bootsen). De policy-teksten zijn letterlijk overgenomen uit de geplakte `pg_policies`-uitvoer met alleen `'planning'` toegevoegd. **Test na deploy:** Gian draait planning_08, Maud opent taken.html en ziet de "Startdagbericht sturen"-taken; daarna een kennisgeving versturen/overslaan → statusbalk zegt "taak in de taken-app gesloten". De 17 nu openstaande planningtaken van al verstuurde kennisgevingen sluit de dagelijkse ronde van 06:35 UTC morgenochtend.

## v0.18.0 — Kennisgevingstaak sluit meteen bij versturen/overslaan; cronronde dagelijks, 04-10-2026

**Aanleiding.** Gian 04-10-2026: alle aankondigingen die verstuurd konden worden zijn via de planning verstuurd, maar de taken "Maandaankondiging sturen · …" bleven in de taken-app staan. Oorzaak: de taken worden alleen gesloten door de ronde van Edge Function `planning-kennisgeving-taken`, en die draaide ma t/m vr 06:35 UTC (`planning_06_taken_bron.sql`); zaterdag en zondag was er geen ronde. Besluit Gian: route C — meteen sluiten vanuit de planning én de ronde dagelijks.

**Wijziging.**
1. **planning.html** — nieuwe helper `kennisSluitTaak(code, soort)`: zet `voltooid_op = nu` op de open rij(en) in `taken` met `bron = 'planning'` en `bron_kenmerk` in `kennis-<soort>:<code>` / `correctie-<soort>:<code>` (vorm van functie v1.1). Aangeroepen na een geslaagde verzending en na overslaan; de statusbalk zegt erbij " · taak in de taken-app gesloten", of "NIET gesloten (zie console)" als het schrijven mislukte. Een mislukte taaksluiting houdt de verzending of het overslaan niet tegen. `voltooid_door` blijft leeg, zoals bij de functie. De Edge Function en de signaalregels zijn niet gewijzigd.
2. **SQL `planning_07_taken_cron_dagelijks.sql`** (project-guard, idempotent): cronjob `planning-kennisgeving-taken-werkdagen` weg, `planning-kennisgeving-taken-dagelijks` erin met `35 6 * * *` (08:35 zomer / 07:35 winter), zelfde `net.http_post` met `aftap_secret` uit de kluis. Drie controleregels. Onderaan uitgecommentarieerd een directe aanroep om niet op morgen te hoeven wachten.

**Getest.** `node --check` schoon; div-balans 127/127 en CSS 233/233 gelijk aan live v0.17.1; 5 runtime-tests met nagebootste Supabase-client (juiste tabel, update-veld, filters en kenmerk-lijst; geen rij → 0; fout van de server → -1; exception → -1; statusteksten).

**Niet getest.** In de browser; de SQL (pg_cron/pg_net/vault zijn lokaal niet na te bootsen). **Aannames:** (a) de ingelogde gebruiker mag via RLS op `taken` updaten — afgeleid uit taken.html, dat onder dezelfde login afvinkt; faalt dit, dan meldt de statusbalk "NIET gesloten" en sluit de dagelijkse ronde de taak alsnog. (b) `trg_taak_melding_signaal` stuurt geen afvinkmail bij een `voltooid_op` zonder `afvink_melding` — dit is het open punt van 3 oktober; de eerste keer versturen/overslaan na deze versie is de test.

## v0.17.1 — Paraplu-regel verruimd naar "Onderhouds garantie+ Plan", 04-10-2026

**Aanleiding.** Constatering Gian na het testen van v0.17.0: offertes heten *naam | Onderhouds garantie+ Plan*, en projecten horen dezelfde naam te krijgen. De regel van v0.17.0 eiste het aaneengeschreven woord "onderhoudsplan" en zou die projecten niet herkennen.

**Wijziging.** `PARAPLU_REGEL`: "onderhoud", daarna binnen dertig tekens (zonder `|`) "plan", gevolgd door twee jaartallen met een streepje. Herkent nu *Onderhoudsplan 2026-2032* én *Onderhouds garantie+ Plan 2026-2032*. Eén jaartal telt nog steeds niet. Muistip en voetnoot aangepast. Geen SQL.

**Getest.** Node-parse; 18 runtime-tests (de 14 van v0.17.0 plus: "Onderhouds garantie+ Plan 2026-2032" wel, "Onderhouds garantie+ Plan 2027" niet, "Van Gessel | Onderhouds garantie+ Plan 2026-2032" wel, "Onderhoud | Plan 2026-2032" met `|` ertussen niet).

**Niet getest.** In de browser; v0.17.0 is wel door Gian in de browser bevestigd (bord, "Verborgen projecten" met "regel", "toon", deelprojecten blijven).

## v0.17.0 — Paraplu-projecten standaard van het bord, "verberg" in "Nog geen datum", 04-10-2026

**Aanleiding.** Hoofdprojecten in Yoobi waar jaarlijkse deelprojecten onder hangen (bijvoorbeeld *Van Gessel | Onderhoudsplan 2026-2032*) stonden op het bord en in de kaart "Nog geen datum in Yoobi", terwijl het werk in de deelprojecten zit. Gian koos op 04-10-2026 voor herkenning op de naam, met handmatig tonen/verbergen als overrule (route 2 via Yoobi `includeMainOrSubProject=1` blijft mogelijk voor later; de verkenning daarvoor is nog niet gedraaid).

**Regel.** `PARAPLU_REGEL`: de projectnaam bevat "onderhoudsplan" gevolgd door twee jaartallen met een streepje (ook –, — of /) ertussen. Eén jaartal, zoals het deelproject "Onderhoudsplan 2027", telt niet. Volgens Gian is de naam van een hoofdproject altijd zo opgebouwd.

**Gebouwd.**
- Eén functie `isVerborgen(p)`: bewust verborgen (`zichtbaar === false`) óf paraplu zonder overrule. Gebruikt in `rijenOpBord`, `projectenOverDatum`, `kennisStatus`, `tekenVerborgen` en nu ook in `projectenZonderDatum` — die laatste negeerde de verberg-vlag (bug sinds het begin: een verborgen project bleef in "Nog geen datum" staan).
- Kaart "Verborgen projecten" toont ook de regel-verborgen hoofdprojecten, met label "regel" en muistip; knop "toon" werkt voor beide. Voetnoot aangevuld.
- Kaart "Nog geen datum in Yoobi": knop "verberg" per regel (zelfde `zetZichtbaar`).
- `zetZichtbaar` onderscheidt nu: paraplu → `toon_ondanks_regel` aan/uit (zichtbaar blijft true); gewoon project → `zichtbaar` zoals voorheen. "Verbergen" in het projectpaneel zet bij een teruggehaalde paraplu de overrule dus weer uit.
- Nieuwe kolom `plan_projecten.toon_ondanks_regel boolean not null default false` via `planning_06_paraplu.sql` (één controleregel). Oude rijen en standen zonder de kolom gelden als "geen overrule"; de app leest `=== true`, dus niets breekt als de SQL nog niet is gedraaid — alleen "toon" op een hoofdproject geeft dan "Opslaan mislukt" (kolom bestaat niet).

**Niet gewijzigd.** Sync `fin-werkvoorraad-sync`, Edge Function `planning-ics` (aanname: leest `plan_uren`; hoofdprojecten hebben geen uren), deelprojecten (eigen Yoobi-code, blijven gewoon staan).

**Getest.** Node-parse; 14 runtime-tests op `isParaplu`/`isVerborgen`/`verborgenDoorRegel` (Gessel-naam, en-dash, kleine letters, één jaartal niet, "2027 Controlebeurt" niet, jaartallen zonder het woord niet, leeg; zonder rij, rij met default true, overrule true/false, expliciet verborgen wint); div-balans 127/127 en CSS-balans 876/876 gelijk aan live v0.16.2.

**Niet getest.** In de browser tegen de echte stand. Te controleren door Gian: Gessel verdwijnt van bord en uit "Nog geen datum" en staat onder "Verborgen projecten" met "regel"; "toon" haalt hem terug (na de SQL); de deelprojecten staan er nog; "verberg" in "Nog geen datum" werkt.

## v0.16.2 — Voetrijen "Nog te plannen per dag" bij eerste openen allemaal zichtbaar, 04-10-2026

**Aanleiding.** Melding van Gian: bij nieuw openen van de planning is onderaan meestal maar één rij van "Nog te plannen per dag" zichtbaar (alleen Jens); na een willekeurige klik die het bord hertekent staan alle rijen er wel.

**Oorzaak (uit de code).** De voetrijen hangen met `position: sticky; bottom` onder elkaar; per rij wordt `bottom` berekend uit `offsetHeight` van de rijen eronder. In `laadData()` werd `tekenBord()` aangeroepen terwijl `.wrap` nog `display:none` had. Een onzichtbaar element heeft `offsetHeight` 0, dus alle rijen kregen `bottom: 0px` en lagen over elkaar; alleen de laatst getekende (Jens) was zichtbaar. Elke herteken daarna gebeurde met zichtbaar bord en ging goed.

**Wijzigingen.**
- `laadData()`: `.wrap` eerst zichtbaar maken en de laadmelding sluiten, pas daarna `tekenBord()`.
- Berekening van de voet-`bottom`s uit `tekenBord()` gehaald naar `zetVoetRijenVast()`. Vangnet: is de onderste voetrij nog 0 pixels hoog, dan wordt een frame later opnieuw gerekend (max. 60 frames, ca. 1 seconde). Daarmee kan dit niet terugkomen als het bord ooit op een andere plek onzichtbaar getekend wordt.

**Status.** Diagnose uit de code; JS parse-test (`node --check`) geslaagd. Nog te controleren door Gian in de echte browser: planning vers openen (ook met Cmd/Ctrl+Shift+R) en zien dat Gian, Max, Bjorn en Jens plus de kopregel onderaan allemaal staan.

## v0.16.1 — Correctietekst als de planning na een kennisgeving is verschoven, 03-10-2026

**Aanleiding.** Vraag van Gian na de eerste tien weekaankondigingen: zegt de mail bij een verschuiving ook dát er iets verschoven is? Nee: "opnieuw" maakte dezelfde standaardtekst. Besluit Gian: wel een correctietekst, zonder excuses (de wijziging kan ook van de klant komen).

**Wijziging.** `kennisVorige(p, soort)`: de laatste niet-overgeslagen verzending voor die soort, alleen als de periode sindsdien veranderd is (zelfde regel als het oranje label). Is die er, dan begint de tekst met "In afwijking van ons eerdere bericht: de werkzaamheden aan [project] zijn verplaatst van week 43 naar week 45 (2 november t/m 6 november 2026)." (maand: "van oktober 2026 naar november 2026"; dag: "starten niet op donderdag 22 oktober 2026 maar op maandag 2 november 2026", met de startijden zoals gewoonlijk), het onderwerp krijgt "Gewijzigd: " ervoor en de knop in het paneel heet "corrigeren". De oude periode komt uit `periode_tekst` van de eerdere rij (wat de klant las), met terugval op de berekening uit `start_bij_verzending`. Zelfde periode of eerdere rij overgeslagen: gewone tekst en knop "opnieuw".

**Getest.** `node --check` schoon; 49 gedragstests (6 nieuw: week-, dag- en maandcorrectie, onderwerp "Gewijzigd:", zelfde week geeft gewone tekst, overgeslagen geeft gewone tekst). Niet in de browser getest.

## v0.16.0 — Aanhef met heer/mevrouw en achternaam in de kennisgevingen, 03-10-2026

**Aanleiding.** Wens van Gian: "Geachte heer Kamp," in plaats van "Geachte Peter Kamp,". Yoobi geeft geen geslacht mee en de calculatie (waar de aanspreekvorm per calculatie gekozen wordt, `_offAanhef`) is niet aan de Yoobi-projectcode gekoppeld, dus de keuze moet in de planning zelf. Besluit Gian: versturen pas mogelijk als de aanspreekvorm gekozen is; geen gok, geen neutrale terugval.

**Wijziging.**
1. **SQL `planning_05_aanhef.sql`** (guard op planning_04, idempotent): `plan_projecten.contact_aanspreekvorm` (check: heer / mevrouw / echtpaar / familie / zakelijk) en `contact_achternaam`.
2. **planning.html**: in het kennisgevingvenster onder de contactpersoon een regel Aanhef: keuzelijst met dezelfde vijf vormen als de offerte en een veld "tussenvoegsel en achternaam" dat uit de Yoobi-naam wordt gegokt (`achternaamGok`: titels als Dhr./Mevr./Fam./De heer en voorletters eraf, vanaf het eerste tussenvoegsel, anders het laatste woord; "Jan van der Berg" → "van der Berg", "L. en M. Willems" → "Willems"). Onder de regel staat live "De mail begint met: Geachte heer Kamp,". Bij zakelijk is het naamveld uit en luidt de aanhef "Geachte heer, mevrouw,". Zonder aanspreekvorm (of zonder achternaam bij een niet-zakelijke vorm) weigert Versturen met een melding. Contactpersoon én aanhef worden vóór elke verzending (en bij "wijzig" zonder mail) met één upsert op `plan_projecten` bewaard; mislukt dat, dan gaat er geen mail. De week- en dagmail nemen de bewaarde aanhef over; het paneel toont hem achter de contactpersoon, of "aanhef nog kiezen" in oranje.

**Getest.** SQL op lokale Postgres 16: guard, tweemaal draaien 3× GOED, check weigert "meneer". App: `node --check` schoon; 43 gedragstests (de 30 bestaande, plus aanhef per vorm en negen naamgokken). Niet in de browser getest; de live-voorbeeldregel en het uitschakelen van het naamveld bij zakelijk zijn alleen uit de code beoordeeld.

**Bewust zo gelaten.** De gok is een voorstel; wat er in het veld staat gaat mee. Eén aanhef per project, ook bij meerdere contactpersonen: wissel je van contactpersoon, dan wordt de achternaam opnieuw gegokt zolang je hem niet zelf hebt aangepast.

## v0.15.2 — Volledige mailhandtekening onder de kennisgevingen, 03-10-2026

**Aanleiding.** Eerste echte verzending (dagmail, 3 oktober 20:16, afzender planning@ernes.nl): werkt, maar zonder de handtekening met logo's die de offertemail wel heeft.

**Wijziging.**
1. **Edge Function `planning-kennisgeving` v2** (opnieuw uitrollen, Verify JWT blijft AAN): `handtekening()` letterlijk overgenomen uit `offerte-verzenden` v3.96.0 (groet "Met kleurrijke groet, Gian Ernes", logo, contactgegevens, klantenvertellen, Vakwerk PlusGarantie, KvK; plaatjes op www.ernes.nl). Staat onder elke kennisgeving, in dezelfde omslag (640 px, Arial) als de offertemail. De tekstversie krijgt een platte handtekening van drie regels. Eindigt de tekst uit de app toch op een groet ("Met vriendelijke/kleurrijke/hartelijke groet, …"), dan knipt de functie die weg zodat de groet één keer staat; in `plan_kennisgevingen.tekst` komt de tekst zonder groet en zonder handtekening.
2. **planning.html**: de drie mailteksten eindigen niet meer op "Met vriendelijke groet, Ernes Schilders"; de hint onder het tekstvak zegt dat de handtekening er automatisch onder komt.

**Getest.** Functie: 9 Deno-tests (de 8 van v1 plus: handtekening aanwezig in de html; groet in de app-tekst wordt weggeknipt; groet staat één keer in html én tekst; vastgelegde tekst zonder groet); `deno check` schoon. App: `node --check` schoon, 30 gedragstests slagen (de aanhef-test en de teksttests ongewijzigd). Niet getest: de weergave van de handtekening in Gmail/Apple Mail voor deze mail — in de offertemail is hij al in gebruik.

## v0.15.1 — 2027-werk stond op het 2026-bord, 03-10-2026

**Aanleiding.** Gezien na v0.15.0 (schermafbeelding Gian): Penders "2027 Controlebeurt" met Yoobi-datums in april 2027 en 0 uur in 2026 stond toch op het 2026-bord. Oorzaak: de terugval in `rijenOpBord` ("geen datum in dit jaar, maar wel uren: toch tonen") gebruikt `urenVanFase`, en die telt sinds v0.12.0 ook `urenBuiten` mee. Elk project met uren in welk jaar dan ook kwam zo op elk jaarbord. Fout uit v0.12.0, zichtbaar geworden door de labels van v0.15.0.

**Wijziging.** `urenVanFase(code, f, ditJaar)`: met `ditJaar` alleen de uren van het bordjaar. De bordfilter geeft `true` mee; het paneel (fase-sommen) blijft alle jaren tellen, zoals bedoeld in v0.12.0.

**Getest.** `node --check` schoon; de 28 gedragstests van v0.15.0 slagen nog; extra test: project met start in 2027 en alleen uren in 2027 staat niet op het 2026-bord, met uren in 2026 wel. Niet in de browser getest.

## v0.15.0 — Kennisgevingen aan de klant: maand, week en startdag, 03-10-2026

**Aanleiding.** Wens van Gian: vanuit de planning drie korte mails aan de klant kunnen sturen — de geplande maand direct na het inplannen, de week ongeveer twee weken vooraf, en de startdag de week ervoor — met vastlegging van wanneer wat verzonden is. Keuzes van Gian (03-10-2026): contactpersoon uit Yoobi kiezen bij de eerste mail (niet de sync uitbreiden), signalen op het bord maar versturen blijft handmatig, de drie mails staan los van elkaar, afzender planning@ernes.nl, starttijd in de dagmail "tussen 8:15 en 8:30 uur" tenzij later ingedeeld, en een knop "overslaan" zodat oude projecten niet blijven knipperen.

**Wijziging.**

1. **SQL `planning_04_kennisgevingen.sql`** (project-guard, idempotent): kolommen `plan_projecten.contact_naam` en `contact_email`; nieuwe tabel `plan_kennisgevingen` (yoobi_code, soort maand/week/dag met check, verzonden_op, overgeslagen, aan, aan_naam, door, periode_tekst, start_bij_verzending, onderwerp, tekst, resend_id) volgens het sjabloon: RLS aan, policy `plan_kennisgevingen_authenticated_alles`, anon niets. Eén rij per verzending of overslaan; de laatste rij per soort geldt. Door Gian gedraaid op 03-10-2026: 7× GOED.
2. **Edge Function `planning-kennisgeving` v1** (Verify JWT AAN; archief in `ernes-edge-functions`). Volgorde: harde stop zonder `RESEND_API_KEY` → body controleren (400) → inlog controleren via `/auth/v1/user` voor de kolom `door` (401) → Resend vanaf `Ernes Schilders <planning@ernes.nl>`, `reply_to info@ernes.nl`, `bcc administratie@ernes.nl`, tekst als text én eenvoudige html → rij in `plan_kennisgevingen` → contactpersoon op `plan_projecten` bijwerken. Mislukt het vastleggen ná de mail: antwoord `ok:true, vastgelegd:false`, geen tweede mail. De **app** stelt de tekst samen en toont hem vooraf; de functie controleert, verstuurt en legt vast. Overslaan schrijft de app zelf (authenticated), daar komt de functie niet aan te pas.
3. **planning.html** — nieuw brok 7:
   - Signalen. Maand: vanaf de maandag ná de eerste ingeplande uren van het project (`min(plan_uren.created_at)`, beide urenqueries laden nu `created_at`). Week: vanaf de maandag twee weken vóór de startweek. Startdag: vanaf de maandag van de week vóór de startweek. Start = eerste fase, anders de projectdatums (zelfde terugval als het bord). Geen signaal als er al een rij is, als de start voorbij is, of als het project verborgen is.
   - Verschoven: is er gemaild en valt de start nu in een andere maand (maand), andere week (week) of op een andere dag (dag) dan `start_bij_verzending`, dan oranje "verstuurd … voor week 43 — nu week 45" in het paneel en een omlijnd label op het bord.
   - Bord: oranje label "✉ maand · week" in de linkerkolom (bij fasen alleen op de eerste rij) en een teller "✉ n" in de kop die, zoals de over-datum-teller, langs de projecten springt en het paneel opent.
   - Paneel (met en zonder fasen): blok "Kennisgevingen aan de klant" met de contactpersoon (knop wijzig) en per soort status + knop versturen/opnieuw + overslaan. Teksten in het paneel: "kan verstuurd worden", "vanaf 5 okt", "verstuurd 5 okt voor week 43", "overgeslagen 5 okt door gian".
   - Modaal: contactpersonen opgehaald uit Yoobi via de bestaande Edge Function `yoobi-klant` (`?code=<klantcode>` uit de Yoobi-stand; contacten met e-mail, plus het algemene relatieadres als dat afwijkt), de eerder gekozen contactpersoon voorgeselecteerd, of handmatig naam + adres. Onderwerp en volledige tekst aanpasbaar; de aanhef volgt de gekozen naam zolang de tekst niet met de hand is gewijzigd. Versturen roept de functie aan met het sessietoken; de keuze wordt op `plan_projecten` bewaard (ook via de knop wijzig zonder mail, met upsert op yoobi_code).
   - Dagmail-starttijden: dezelfde blokindeling als `planning-ics` v2 (`WERKBLOKKEN` en `klokNaWerk` letterlijk overgenomen, volgorde via `dagProjecten`). Eerste blok van de dag → "tussen 8:15 en 8:30 uur", later → "rond 12:15 uur"; per schilder een regel als de tijden verschillen; geen uren op de startdag → algemene zin. Weekaanduiding: "week 43 (19 oktober t/m 23 oktober 2026)".
   - Ontbreekt de tabel (SQL nog niet gedraaid), dan laadt het bord gewoon zonder kennisgevingen (melding in de console) en zegt overslaan het erbij; een 404 van de functie geeft de hint dat hij nog niet is uitgerold.

**Getest.**
- SQL op lokale Postgres 16: guard in lege database stopt; tweemaal draaien schoon; soort `jaar` geweigerd; anon geen rechten, authenticated lezen en schrijven.
- Edge Function met Deno 2.2.7 en nagebootste Resend/auth/PostgREST, 8 tests: harde stop raakt niets aan; vijf foute bodies 400 zonder aanroepen; niet ingelogd 401; geslaagde verzending met controle op from/bcc/reply_to, de rij (door, resend_id, start) en de contact-PATCH in de juiste volgorde; Resend-fout 502 zonder rij; vastleggen mislukt → mail één keer, melding apart. `deno check` schoon.
- planning.html: `node --check` schoon; 28 gedragstests in Node met nagebootste DOM en vaste datum (za 3 okt 2026): signaaldatums per soort, teller, labels, verschoven per soort (zelfde week andere dag = alleen dag verschoven), overgeslagen telt niet als verschoven, start voorbij en verborgen geven geen signaal, fasen nemen de eerste fase, starttijden (08:00 → "tussen 8:15 en 8:30 uur", na 4 uur ander werk → "rond 12:15 uur"), en de drie mailteksten en onderwerpen.
- **Nog niet getest in de echte omgeving:** de functie tegen Supabase en Resend, het ophalen van contactpersonen via `yoobi-klant` vanuit planning.html, het modaal op iPad/iPhone, en de rij die `laadAlles` na een verzending terugleest.

**Bewust zo gelaten.** Geen automatische verzending (cron): elke mail gaat na een klik met de tekst in beeld. De signalen gebruiken `plan_uren.created_at` van de oudste nog bestaande urenrij; worden alle uren gewist en opnieuw gezet, dan schuift het maandsignaal mee. De starttijd in de dagmail is een indeling van de geplande uren, geen afspraak die de planning vastlegt; wijzigt de volgorde na verzending, dan ziet het bord dat niet (alleen datumverschuivingen). Bij projecten met fasen gelden de kennisgevingen voor de eerste fase; latere fasen krijgen geen eigen mails.

## v0.14.0 — Agenda als tijdblokken 08:00–16:15, volgorde per dag kiesbaar, 03-10-2026

**Aanleiding.** v0.13.0 werkte in de echte iPhone-agenda (bevestigd met schermafbeeldingen), maar als hele-dag-items bovenin. Wens van Gian: blokken in de dagweergave, zoals 08:00–12:30 Laumen en 12:30–16:30 Oudelhoven. Kader dat hij gaf: werkdag altijd 08:00–16:15, pauze 10:00–10:15 en 12:30–13:00, in principe nooit meer dan 7,5 uur per dag gepland.

**Wijziging.**

1. **Edge Function `planning-ics` v2** (opnieuw uitrollen, Verify JWT blijft UIT; link en token veranderen niet). Per project per dag een tijdblok met `DTSTART;TZID=Europe/Amsterdam`, plus een `VTIMEZONE`-blok voor zomer-/wintertijd. De blokken liggen achter elkaar vanaf 08:00; pauzes schuiven alleen de eindtijd op (één afspraak per project, geen gesplitste blokken). Eindigt een blok precies op een pauzegrens, dan staat er 10:00 en niet 10:15. Meer dan 7,5 uur op een dag loopt voorbij 16:15 door, met een "Let op"-regel in de omschrijving — zichtbaar met opzet. Titel "Klant – project"; omschrijving: uren, bij meerdere projecten de tijden en het dagtotaal, Yoobi-code, en de zin dat de tijden een indeling van de uren zijn en geen afspraak met de klant. Verlof blijft een hele-dag-item. Volgorde: `plan_uren.volgorde` (1 = eerst), anders grootste blok eerst, dan klant alfabetisch, dan Yoobi-code.
2. **SQL `planning_03_volgorde.sql`**: kolom `plan_uren.volgorde smallint` (leeg = regel). Guard eist dat `planning_02` al gedraaid is.
3. **planning.html**: het dagvenster (klik onderaan het bord op een dag bij een medewerker) toont bij twee of meer projecten de volgorde zoals de agenda hem krijgt, met per project een knop **eerst**. Die zet de volgorde van alle projecten op die dag (1, 2, 3…) met `update … match()` en herbouwt het venster. Mislukt het opslaan, dan draait het geheugen terug en meldt de status het, met een hint naar het SQL-bestand als de kolom ontbreekt. Dezelfde sorteerregel als in de functie staat in `dagProjecten()`. `volgorde` wordt meegeladen in `laadAlles` en gaat uit het geheugen zodra de uren van die dag op nul gaan.

**Bewust zo gelaten.** Bij het verschuiven van een fase (`slaDatumsOp`: delete + upsert) en bij het wissen van uren gaat de handmatige volgorde van die dagen verloren; de dag is dan toch opnieuw ingedeeld. Een gewone urenwijziging via het bord laat `volgorde` staan: de upsert stuurt die kolom niet mee, en PostgREST zet bij een conflict alleen de meegestuurde kolommen — dat laatste is een aanname op basis van PostgREST-gedrag, lokaal met gewone SQL nagebootst, niet tegen PostgREST getest. Begintijd en pauzes staan vast in de functie (`WERKBLOKKEN`), niet per medewerker instelbaar.

**Getest.**
- SQL op lokale Postgres 16: guard zonder `planning_02` stopt; tweemaal draaien schoon; een upsert die `volgorde` niet meestuurt laat hem staan.
- Edge Function: `deno check` schoon; 31 mocktests, waaronder 7,5 u → 08:00–16:15, 4 u + 3,5 u → 08:00–12:15 en 12:15–16:15, handmatige volgorde die van de regel wint, een blok over de 10:00-pauze heen (1 u + 2 u → 09:00–11:15), 8,5 u op een dag → eind 17:15 plus waarschuwing, 9 u in één blok → 17:45, een 2-uursblok dat op 10:00 eindigt en niet op 10:15, VTIMEZONE vóór de afspraken, verlof als hele dag. Uitvoer geparsed door ical.js: 08:00 Europe/Amsterdam komt uit op 06:00 UTC (zomertijd, klopt voor oktober vóór de 25e).
- planning.html: Node-parsetest, CSS 217/217, div 113/113, runtime-harnas met stub-Supabase: regelvolgorde, lijst alleen bij ≥2 projecten, "eerst" slaat 1-2-3 op voor de juiste medewerker en dag, andere medewerker ongemoeid, terugdraaien bij databasefout, deels gezette volgorde.

**Niet getest (aan Gian).** De keten tot in de agenda-app na de herdeploy; of Apple en Google de `VTIMEZONE` netjes overnemen rond de wintertijdwissel van 25 oktober; het dagvenster op de iPad in het echt (knop "eerst" en herbouw van het venster). De eerste controle: één dag met twee projecten, in de agenda moeten ze aansluiten en de dag moet op 16:15 eindigen.

## v0.13.0 — Agenda-abonnement per medewerker (Apple/Google Agenda), 03-10-2026

**Aanleiding.** Vraag van Gian: kan de planning in de agenda van de telefoon? Gekozen (na afweging van losse ICS-download en tweewegs Google API): een abonnements-feed, eenrichting, één hele-dag-item per project per werkdag, per medewerker gefilterd. Weekblik is genoeg; trage verversing door Google (soms pas na een dag) is aanvaard.

**Wijziging.** Drie delen, in deze volgorde uit te rollen:

1. **SQL `planning_02_ics_token.sql`** — kolom `plan_medewerkers.ics_token` (tekst, leeg = geen feed) met unieke index. Geen RLS-wijziging: de bestaande policy `plan_medewerkers_authenticated_alles` geldt, dus iedereen die in planning.html kan, kan links maken en vernieuwen.
2. **Edge Function `planning-ics` (nieuw, Verify JWT UIT)** — `GET ?t=<token>` → medewerker via `ics_token` → `plan_uren` en `plan_verlof` van vandaag −30 t/m +365 dagen → projectnaam en klant uit de laatste `fin_werkvoorraad`-stand (`data.projecten[]`, match op `code`, zelfde bron als het bord) → `text/calendar`. Per dag met uren één hele-dag-afspraak `"<klant> – <project> (7,5 u)"`, omschrijving met Yoobi-code; verlof als `"Verlof – <omschrijving>"` of `"<x> u gereserveerd"`. UID stabiel per project+medewerker+datum (`@ernes`), zodat agenda-apps een gewijzigde dag bijwerken in plaats van verdubbelen. `LAST-MODIFIED` uit `plan_uren.updated_at`. Dagen met 0 uur en onbekende tokens (ook te korte: geen databaseaanroep) geven niets terug; databasefout → 503. Leest met de service-rol, schrijft nooit.
3. **planning.html** — in Beheer → Medewerkers per medewerker een knop **Agenda** (✓ als er een link is). Paneel: de `webcal://`-link, *Kopieer link*, *Open in agenda-app*, *Link vernieuwen* (nieuw token, oude link direct dood, met bevestiging), *Intrekken* (token leeg, agenda wordt leeg, met bevestiging), een QR-code en drie regels uitleg. Token: 24 willekeurige bytes uit `crypto.getRandomValues` → 32 tekens base64url. De QR wordt in de pagina zelf berekend (eigen implementatie, bytemodus, foutcorrectie M, versie 1 t/m 10; geen externe bibliotheek). Opslaan via `update … eq('id')`, dus de bestaande `slaMedewerkerOp`-upsert raakt het token niet aan.

**Bewust buiten scope.** Adres in het item, begintijden, gesloten dagen/feestdagen (staan al in ieders agenda), verlof van anderen, pushmelding bij wijziging, iets terugschrijven vanuit de agenda.

**Beveiliging, eerlijk gezegd.** De link is zonder login bereikbaar; dat moet, want agenda-apps kunnen niet inloggen. Het geheim is het token (32 tekens, ~144 bits). Wie zijn link doorstuurt, geeft zijn planning weg; daarvoor is *Link vernieuwen*. Het token staat leesbaar in `plan_medewerkers` voor iedere ingelogde planninggebruiker (zelfde kring die het bord ziet).

**Getest.**
- SQL op lokale Postgres 16: project-guard stopt in een leeg project; tweemaal draaien schoon; dubbel token geweigerd; gewone update op de rij laat het token staan.
- Edge Function: `deno check` schoon; 20 mocktests (404-paden, 405, HEAD, lege planning, 503 bij databasefout, escaping van `,` en `;`, regelvouwing op 75 octetten incl. é, stabiele UID, LAST-MODIFIED, CRLF); uitvoer onafhankelijk geparsed door ical.js (Mozilla) als hele-dag-afspraken.
- QR: 120 willekeurige teksten in versie 1 t/m 10 correct teruggelezen door jsQR (onafhankelijke lezer). Daarbij drie fouten in de eerste versie gevonden en hersteld — zonder die externe lezer waren er twee ongemerkt gebleven.
- planning.html: Node-parsetest, CSS-balans (214/214), div-balans (110/110), runtime-harnas: 500 tokens uniek en passend op de `TOKEN_RE` van de functie, url-opbouw, paneel in drie toestanden met stub-DOM, QR van een echte link leesbaar (versie 6).

**Niet getest (aan Gian).**
- De hele keten in het echt: SQL → deploy → link maken → abonneren op een iPhone en in Google Agenda. Hoe het er in de agenda-apps uitziet kan ik niet zien.
- Aanname: op iPhone opent tikken op een `webcal://`-link de Agenda met een abonnementsvraag (algemeen bekend gedrag, niet door mij getest).
- Aanname: de menutekst "Andere agenda's → Via URL" in Google Agenda staat uit het geheugen, niet opgezocht. Controleren voordat de uitleg aan een medewerker wordt gegeven; staat in `tekenAgendaPaneel`.
- Of Supabase een `HEAD` op een Edge Function doorlaat is niet gecontroleerd; `GET` is wat agenda-apps gebruiken.

## v0.12.0 — Nog te plannen en fase-uren tellen over alle jaren, 01-10-2026

Melding van Gian (project De Bie, Yoobi 20261671, fase 1 in nov 2026, fase 2 in apr 2027): op het bord 2026 stond "nog te plannen 8,89" (budget 21,64 − 12,75 gepland), op het bord 2027 stond ineens 21,64 nog te plannen en fase 1 toonde 0 uur. Oorzaak: `laadAlles` haalde `plan_uren` alleen voor het bordjaar op, en "nog te plannen" en de fase-sommen rekenden met dat jaar. Intern consistent, maar fout voor elk project dat over de jaargrens loopt.

Hoe het nu werkt: één extra query in `laadAlles` haalt de uren **buiten** het bordjaar (`datum < 1 jan OR datum > 31 dec`) in een aparte laag `urenBuiten`. Het bord zelf blijft rekenen op `uren` (alleen bordjaar) en wordt niet trager. In het paneel:
- **Ingepland <jaar>**: ongewijzigd, telt alleen het bordjaar.
- **Nog te plannen**: budget − ingepland over álle jaren (`urenVanProject(code, true)`).
- **Uren per fase**: over alle jaren, dus fase 1 toont op het bord 2027 ook haar 12,75 uur uit 2026.
- Uren die bij een verschuiving over de jaargrens landen, gaan in `urenBuiten` in plaats van uit het geheugen te verdwijnen (voorheen pas zichtbaar na herladen).
- Voetnoten en muistips aangepast.

Terugval: mislukt de extra query, dan een waarschuwing in de console en gedrag als v0.11.1 (alleen dit jaar).

Niet gewijzigd, bewust: bij het verschuiven van een fase gaan alleen de uren van het bordjaar mee (`slaDatumsOp` kijkt in `uren`). Een fase die zelf over de jaargrens ligt verschuif je dus per bordjaar.

Getest: Node-parsetest, CSS/div-balans, rekenlogica met synthetische De Bie-data (12,75 / 8,89 / fase-sommen beide kanten op). De PostgREST `.or('datum.lt.…,datum.gt.…')`-filter is uit de supabase-js-documentatie en niet live getest — controleer bij de eerste lading dat het paneel op 2027 nu 8,89 toont.

## v0.11.1 — Hulpmiddel-naam altijd zwart, 25-09-2026

- De naam en omschrijving in de hulpmiddelstrook waren wit (donker alleen bij mobiel toilet). Loopt de tekst voorbij een korte strook over de projectblokken of leeg veld heen, dan was hij onleesbaar. Nu altijd zwart, ongeacht de kleur eronder.
- Technisch: `.middeltekst` color `#000`; `.middeltekst.donker` en de bijbehorende klasse in `tekenProjectRij` verwijderd (overbodig).

## v0.11.0 — "Over datum": nog open in Yoobi, planning voorbij, 23-09-2026

Vraag van Gian: een werk dat door regen of anderszins niet is uitgevoerd, blijft stil op zijn oude plek in de planning staan en schuift uit beeld. Regel (Gian): een project dat in Yoobi gesloten is, is echt klaar; alles wat over datum is en nog open staat, is ofwel nog uit te voeren (herplannen) ofwel te sluiten. Dat moet een melding krijgen.

Hoe het werkt: een project dat nog in de Yoobi-stand staat (de sync haalt alleen actieve projecten, dus "niet in de stand" = gesloten) en waarvan de einddatum op ons bord (`plan_eind`, anders Yoobi-eind; bij fasen het einde van de laatste fase) meer dan **2 werkdagen** vóór vandaag ligt, telt als over datum. Weekend en gesloten dagen tellen niet mee (`werkdagenTussen`). Voorbeeld: eind vrijdag → maandag en dinsdag nog stil, woensdag melding. Verborgen projecten worden met rust gelaten.

Zichtbaar: rood label "Over datum" in de linkerkolom, rode gestreepte periodelijn en rode urenblokken op de rij, muistip met wat te doen. In de kop een rode knop "N over datum"; elke klik springt naar de volgende over-datum-rij (uitgelicht, 2,5 s) en scrolt de einddatum in beeld. Projecten die over datum zijn maar niet op dit jaarbord staan (eind vóór dit jaar) komen in een kaart "Over datum, niet op dit bord" rechts, met einddatum — anders zou de teller iets tellen dat je niet kunt vinden. Legenda-item toegevoegd. Melding verdwijnt vanzelf na balk slepen of na sluiten in Yoobi (het tweede na de nachtsync).

Geen nieuwe tabel of opslag; puur berekening bij het tekenen. Nieuwe functies: `projectEind`, `isOverDatum`, `projectenOverDatum`, `tekenOverDatum`; constante `OVER_DATUM_WERKDAGEN = 2`.

Getest (node, synthetisch): drempel rond weekend en gesloten dag (7 gevallen), laatste-fase-bepaling, JS-parse, divbalans. Niet getest: echt bord, iPhone, gedrag van de springknop met ingeklapte kolom.

Hoort erbij, apart gesprek: het 3-maandenfilter ("verlopen") in Edge Function `fin-werkvoorraad-sync` uitzetten, zodat oude nooit-gesloten projecten in de stand blijven en hier zichtbaar worden. Gian ruimt die handmatig op. Volgorde: eerst dit bord, dan het filter.

## v0.10.5 — Eigen icoon op het iPhone-beginscherm, 16-09-2026

Eén regel in de head: `apple-touch-icon` naar het nieuwe `apple-touch-icon-planning.png` (Ernes-logo met groene band "Planning", 180×180, uit `erneslogo.png`). Wie Planning op het beginscherm heeft staan ziet nu een grijze P; na verwijderen en opnieuw toevoegen het logo. Verder niets gewijzigd. Getest: JS-parse (node) en tagbalans. Niet getest: iPhone.

## v0.10.4 — Stroken onder en boven de lijn, rij groeit pas bij drie, 09-09-2026

Idee van Gian: niet de rij hoger maken, maar de ruimte in de rij gebruiken. De eerste hulpmiddelstrook ligt nu onder de projectlijn, de tweede erboven, beide over de werkblokken heen (de blokken zijn achtergrond). Zo blijft een rij met twee hulpmiddelen gewoon 40 px. Pas bij een derde en vierde overlappende strook groeit de rij, 12 px per strook, en die komen bovenop. Lijn, blokken, grepen en tekst zijn onderaan de rij verankerd, zodat een hogere rij ze niet meer oprekt. Bij vier overlappende middelen: rij 64 px in plaats van 76. 135 controles.

## v0.10.3 — Naam ín de hulpmiddelstrook, 09-09-2026

De namen bij de stroken stonden als losse tekst boven de strook, over de werkblokken heen, en waren slecht leesbaar. Nu is de strook 11 px hoog met de naam erin: wit op de kleur, donker op het gele toilet. Geen losse tekst meer boven de strook. Lagen staan 12 px uit elkaar in plaats van 14 (vier hulpmiddelen: rij 76 in plaats van 82 px). Alleen CSS en één getal; 132 controles ongewijzigd goed. Leesbaarheid beoordeelt Gian in de browser.

## v0.10.2 — Twee takken samengevoegd, 09-09-2026

Op 9 september is aan planning.html in twee chats tegelijk gewerkt: v0.9.3 (paneel: nog te plannen / nog te werken) in de planningschat en v0.10.0/v0.10.1 (ziekdagen uit Personeel, hulpmiddelen in lagen) in de personeelschat, beide vanaf v0.9.2. v0.10.2 is v0.10.1 plus de paneelwijziging van v0.9.3; verder geen nieuw gedrag. Volledige testreeks (132 controles in jsdom) op het samengevoegde bestand: fasen, hulpmiddelen, verlof, zoeken, slepen, paneel. De ziekdagen- en lagenlogica staan niet in die reeks en bewijzen zich in de browser (F-testronde uit de personeelschat).

## v0.10.1 — Overlappende hulpmiddelen onder elkaar, 09-09-2026

Twee of meer hulpmiddelen die elkaar in tijd overlappen (steiger én toilet) stonden op dezelfde pixels, strook én naam door elkaar. Nu krijgt elk middel een eigen laag: op volgorde van startdatum de laagste laag die vrij is, zoals afspraken in een agenda. De projectrij groeit 14px per extra laag (40 → 54 → 68 → 82px); rijen zonder overlap blijven exact zoals ze waren. Gevonden door Gian bij een demonstratie aan Max.

## v0.10.0 — Ziekdagen uit Personeel op het bord, 09-09-2026

Het bord leest de view `pers_verzuim_dagen` uit de personeelsmodule (alleen leesbaar voor wie `ziet_personeel` heeft). Elke ziekdag komt als regel in dezelfde verlof-map: 100% ziek blokkeert de hele dag (licht rood, "z" in plaats van ✕), gedeeltelijk ziek telt als reservering van norm × percentage, zodat de rest van de dag inplanbaar blijft. Een eigen verlofregel op dezelfde dag wint. Klik op een ziekdag in de totaalrij geeft geen "Opheffen" maar de tekst dat dit in Personeel is gemeld. Planning schrijft nooit in personeel. Is de view niet leesbaar, dan gaat het bord zonder ziekdagen verder (console.warn), zoals bij `plan_verlof`.

## v0.9.3 — "Resterend" vervangen door "nog te plannen" en "nog te werken", 09-09-2026

"Resterend = budget − geboekt − ingepland" telde bij een lopend project de gewerkte dagen dubbel (Terworm: −26,75 terwijl er 43,75 uur budget over was). Nu, zoals Yoobi de cijfers naast elkaar zet:
- **Nog te plannen** = budget − ingepland (dit jaar). Rood als je meer hebt ingezet dan het budget.
- **Nog te werken** = budget − geboekt (Yoobi). Rood als het project over zijn budget is.
Ingepland telt alleen het gekozen jaar (keuze Gian). Gebouwd in de planningschat, los van v0.10.0/v0.10.1 uit de personeelschat; samengevoegd in v0.10.2.

## v0.9.2 — Urencel selecteert het hele getal, 07-09-2026

Klik of tab je in een urencel met inhoud, dan staat het hele getal geselecteerd en vervangt wat je typt het meteen. Voorheen kwam de cursor achter het getal en typte je eraan vast.

## v0.9.1 — "Wijkt af van Yoobi" alleen bij echt verschil, 07-09-2026

De melding verscheen zodra er eigen datums waren opgeslagen, ook als die gelijk waren aan Yoobi (bijvoorbeeld na verschuiven en terugzetten). Nu alleen als start of eind werkelijk anders is. De knop "Terug naar Yoobi-datum" blijft zichtbaar zolang er eigen datums staan, zodat je ze kunt opruimen. 130 controles.

## v0.9.0 — Hulpmiddelen: hoogwerker, steigers, toilet (brok 4b), 07-09-2026

Vereist eerst `planning_05_middelen.sql` (tabel `plan_middelen`). Zonder die tabel werkt het bord gewoon, zonder hulpmiddelen.

### Wat er kan
- **Hulpmiddelen per project of fase**: hoogwerker (oranje), rolsteiger (blauw), vaste steiger (rood), mobiel toilet (geel), overig (grijs, met eigen naam). Elk met periode en notitie (leverancier, tijd).
- **Op het bord** een smalle strook onderin de projectrij van opbouw- tot afbouwdag, met het woord erbij aan het begin, zodat de kleur niet het enige signaal is. Aanwijzen toont periode en notitie.
- **In het paneel** een blok Hulpmiddelen: bestaande regels aanpassen (van, tot, notitie) of verwijderen (met bevestiging); toevoegen met van/tot standaard op de periode van het project of de gekozen fase.
- **Bij een hele verschuiving** van project of fase een aparte vraag of de hulpmiddelen mee moeten ("een bestelde steiger schuift meestal niet mee"). Standaard is niets meeschuiven.
- Geen dubbel-gebruikwaarschuwing: de hoogwerker wordt gehuurd.

### Ook in deze ronde
- **Oranje lijn alleen nog voor de aanname** (Yoobi-start in een eerder jaar, geen eigen datum gezet). Een bewuste afwijking van Yoobi blijft blauw en staat alleen in het paneel. Zo blijft oranje een signaal in plaats van ruis. Legenda aangepast, met de hulpmiddelkleuren.

### Onder de kap
- `plan_middelen` (yoobi_code, fase_id, soort, omschrijving, van, tot). Middelen zonder fase horen bij fase 1 als een project later geknipt wordt.
- Getest: 128 controles in jsdom, waaronder strook en label, toevoegen (overig zonder naam geweigerd), wijzigen, meeschuiven met bevestiging, verwijderen.

## v0.8.1 — Tekst schuift achter de linkerkolom, 07-09-2026

De naam en afspraak vóór de lijn bleven zichtbaar bóven de vaste linkerkolom bij horizontaal scrollen; de blokken verdwenen wel. Oorzaak: gelijke stapelhoogte (z-index) als de kolom. Tekst en grepen staan nu één laag lager. Alleen CSS.

## v0.8.0 — Projecten in fasen knippen (brok 4a), 07-09-2026

Vereist eerst `planning_04_fasen.sql` (tabel `plan_fasen`). Zonder die tabel werkt het bord gewoon, zonder fasen.

Aanleiding: een project als Massop met werk in september en één dag in november stond als één lange rij hoog op het bord; in november keek je omhoog naar een anonieme lijn.

### Wat er kan
- **Knip in fasen** in het paneel: kies een datum, het project splitst in fase 1 (tot en met de dag ervoor) en fase 2 (vanaf die dag). Een fase kun je nog eens knippen. Standaardnamen "fase 1", "fase 2", … zelf te hernoemen.
- **Elke fase is een eigen rij** op het bord met eigen lijn, gesorteerd op eigen start: fase 2 van Massop staat tussen de novemberprojecten. Slepen en trekken werken per fase; uren meeverschuiven geldt voor de dagen van die fase.
- **Eigen klantafspraak per fase**, vóór de lijn naast de naam ("Massop | Kelderkamer · fase 2  vast doc week 46").
- **Elke dag hoort bij precies één fase**: de fase waarin hij valt, anders de dichtstbijzijnde. Een uur staat dus nooit dubbel en verdwijnt nooit; in de andere fase-rijen is die dag niet invulbaar.
- **Samenvoegen met vorige** per fase. Blijft er één over, dan verdwijnen de fasen en krijgt het project die periode als eigen start/eind terug.
- Paneel bij een project met fasen: aanneemsom, budget, ingepland, geboekt en resterend voor het geheel; per fase naam, van/tot, uren, knip- en samenvoegknop.

### Onder de kap
- `plan_fasen` (yoobi_code, volgnr, naam, van, tot, notitie). Knippen en samenvoegen schrijven alle fasen van een project opnieuw (renummerd); slepen, hernoemen en de notitie zijn losse updates.
- Getest: 116 controles in jsdom, waaronder knippen (ook geweigerd buiten de periode), toewijzing van dagen aan fasen, slepen per fase met alleen de eigen uren, hernoemen, notitie per fase, samenvoegen terug naar één periode.

## v0.7.1 — Kop blijft altijd zichtbaar, 07-09-2026

De pagina scrolde mee als het paneel rechts hoger was dan het scherm, waardoor de kop van het bord (weeknummers, dagen) uit beeld verdween. Nu staat de pagina stil: het bord vult het scherm onder de kopbalk en scrolt zelf, het paneel rechts scrolt zelf als het te hoog wordt. Op smalle schermen (onder 1100 px) scrolt de pagina zoals voorheen, met het paneel bovenaan. Alleen CSS; 97 controles ongewijzigd goed. Beeld niet in een echte browser getest.

## v0.7.0 — Naam vóór de lijn, inklapbare kolom, zoeken, 07-09-2026

Op verzoek na v0.6.0: de projectnaam hoort wel in de tijdlijn.

### Wat er anders is
- **Projectnaam + afspraak staan vóór de start van de lijn**, tegen het beginpunt aan (zoals Yoobi). Klik op de naam klapt het project open; klik op de afspraak bewerkt hem. Geen ruimte links (start in de eerste week, of overloopwerk vanaf 1 januari): dan achter het einde van de lijn.
- **Linkerkolom inklapbaar** met het knopje ‹ › in de kop. Ingeklapt blijft 40 px over en krijgt het bord de breedte; de keuze wordt in de browser onthouden.
- **Zoekveld** boven de linkerkolom (bij ingeklapte kolom in de kopbalk): filtert op klant, projectnaam of Yoobi-code terwijl je typt. De totaaltelling onderaan blijft over alle projecten rekenen. Geen treffer geeft een melding.

Getest: 97 controles in jsdom. v0.6.0 is niet live geweest; v0.7.0 bevat die wijzigingen ook (lijn met blokken).

## v0.6.0 — Periode als lijn, geplande dagen als blokken, 07-09-2026

Uit het plannen zelf: een project als Massop (periode september–november, werk op vijf dagen) vulde de hele tijdlijn met een dik blok, en de tekst erop dekte de cellen af zodat je de geplande dagen alleen aan de randjes zag.

### Wat er anders is
- De **periode** (start tot eind) is een dunne lijn met de grepen aan de uiteinden. Gestreept zolang er niemand op gepland is, oranje als onze datum van Yoobi afwijkt, oranje gestippeld bij een aanname.
- Alleen **dagen met geplande uren** krijgen een vol blok. Zo zie je het werk en niet de contractperiode.
- De **projectnaam staat niet meer in de balk**; de vaste linkerkolom toont hem al.
- De **klantnotitie** is een klein label direct achter het einde van de lijn, buiten de cellen (of ervoor, als de lijn het jaar uitloopt). Leeg = "+ afspraak".
- Legenda aangepast.

Getest: 88 controles in jsdom. Het beeld zelf beoordeelt Gian.

## v0.5.0 — Reservering: een deel van een dag niet beschikbaar, 07-09-2026

Vereist eerst `planning_03_verlof_uren.sql` (kolom `plan_verlof.uren`).

Aanleiding: bureau-uren en ziekenhuisbezoeken stonden nergens en werden zo overgepland. Yoobi's "Indirecte uren" wordt bewust weggefilterd, en verlof was alleen een hele dag.

### Wat er kan
- Verlof heeft nu een veld **uren**. Leeg = hele dag vrij (✕, zoals voorheen). Ingevuld = reservering: die uren gaan van de dag af in de totaaltelling (7,5 wordt 4,5 bij 3 uur ziekenhuis), de rest blijft planbaar, en plan je er overheen dan komt het rode hoekje met de reservering in de uitleg. De cel onderaan krijgt een grijs randje; aanwijzen toont de reservering.
- **Wekelijks herhalen t/m** in het verlofformulier: "elke vrijdag 4 uur bureau tot 9 oktober" is één handeling.
- Het popover onderaan het bord vraagt nu ook om uren (leeg = hele dag) en toont bij een bestaande regel wat er staat, met "Opheffen".
- Uurvelden in beheer en popover accepteren een komma (waren getalvelden, die weigeren "2,5").

### Onder de kap
- `plan_verlof.uren` numeric, null = hele dag. Een reservering blokkeert de dag niet voor meeverschuiven; een hele dag wel.
- Getest: 84 controles in jsdom.

## v0.4.0 — Medewerkers, Yoobi verversen, verbergen (brok 3b, deel 2), 07-09-2026

### Wat er kan
- **Medewerkers beheren** in hetzelfde scherm als Vrije dagen: norm (uren per dag) aanpassen, actief aan/uit, volgorde met pijltjes, nieuwe medewerker toevoegen (dubbele naam wordt geweigerd). Niet-actief verdwijnt van het bord; uren blijven bewaard.
- **Yoobi verversen** (knop bovenaan): start `fin-werkvoorraad-sync` v5 met het sessietoken van de ingelogde gebruiker, wacht tot de stand een nieuw tijdstempel heeft (hoogstens 2 minuten) en herlaadt het bord. Een 401 betekent dat v5 niet gedeployd is of Verify JWT aan staat.
- **Project verbergen** (knop in het paneel) voor kapstokprojecten zonder werk. Kaart "Verborgen projecten" rechts met "toon" om ze terug te zetten.

### Onder de kap
- `plan_medewerkers` wordt nu volledig geladen (ook inactief) en bij gebruik gefilterd. Schrijft `plan_medewerkers` (upsert op id, insert bij nieuw) en `plan_projecten.zichtbaar`.
- Verversen leest `fin_werkvoorraad.bijgewerkt_op` voor en na; die kolom schrijft de Edge Function (bron: `fin-werkvoorraad-sync_v5_index.ts`).
- Getest: 75 controles in jsdom. De echte aanroep van de Edge Function is alleen te testen in de browser.

## v0.3.0 — Vrije dagen: gesloten dagen en verlof (brok 3b, deel 1), 07-09-2026

Vereist eerst `planning_02_verlof.sql` (tabel `plan_verlof`). Zonder die tabel werkt het bord gewoon, maar zonder verlof (melding in de browserconsole).

### Wat er kan
- Knop **Vrije dagen** bovenaan opent het beheer voor het gekozen jaar.
- **Gesloten dagen** (voor iedereen): "Nederlandse feestdagen voorstellen" toont de negen feestdagen van het jaar (Paasdatum berekend, Koningsdag op zaterdag als 27 april een zondag is), alle aangevinkt behalve wat er al staat of in het weekend valt; met één knop toevoegen. Periode toevoegen (van t/m, soort, omschrijving) slaat elke weekdag op. Verwijderen per regel.
- **Verlof per medewerker**: periode via het beheer, of één dag door onderaan het bord op de dag bij de medewerker te klikken (popover met "Vrij zetten" / "Verlof opheffen", waarschuwt als er al uren staan).
- Verlofcel: grijs met ✕, geen invoer, telt niet in het restant. Staan er tóch uren op een dag die later vrij werd, dan blijven ze rood zichtbaar zodat je ze kunt verplaatsen.
- Meeverschuiven van uren springt per medewerker over zijn eigen verlof heen.

### Onder de kap
- Leest en schrijft `plan_verlof` (upsert op medewerker_id+datum), `plan_gesloten_dagen` (upsert op datum).
- Getest: 63 controles in jsdom, waaronder feestdagen 2025/2026/2027, periodes zonder weekend, verlof via beheer en via popover, verschuiven over verlof.

## v0.2.1 — Slepen werkte niet in de browser, 07-09-2026

Slepen en trekken deden niets. Vermoedelijke oorzaak (niet na te bootsen in jsdom): de browser begon zelf tekst te selecteren of te slepen en stuurde `pointercancel`. Drie maatregelen: balktekst niet selecteerbaar, browsergedrag bij muis-omlaag op de balk uitgeschakeld, native slepen binnen het bord geblokkeerd. Als dit het niet is, is de volgende stap een kijkje in de browserconsole.

## v0.2.0 — Datums aanpassen (brok 3a), 07-09-2026

### Wat er kan
- Balk slepen: midden vastpakken verschuift start en eind samen; de grepen aan het linker- en rechteruiteinde verschuiven alleen start of alleen eind. Tijdens het slepen staan de nieuwe datums rechtsboven.
- Datumvelden Start en Eind in het paneel rechts, plus de knop "Terug naar Yoobi-datum" die onze datums wist.
- Uren verschuiven mee bij een hele verschuiving (slepen in het midden, of start en eind in het paneel even veel opschuiven), na bevestiging met aantal uren, dagen en werkdagen. Elke geplande dag gaat evenveel werkdagen op; weekend en gesloten dagen tellen niet mee. Bij trekken aan een uiteinde blijven de uren staan.
- Overloopwerk: ligt de Yoobi-start vóór het gekozen jaar en is er geen eigen datum, dan begint de balk als aanname op vandaag (oranje rand met streepjes; het paneel legt het uit). Reden: Yoobi's `startdate` is de opdrachtdatum, niet de geplande uitvoering.
- Aanraking: slepen start pas na 350 ms vasthouden zodat scrollen over het bord blijft werken. Niet getest op iPad; de datumvelden zijn het zekere alternatief.

### Gerepareerd
- De kleur van de totaaltelling (groen/oranje/rood) werd bij het tekenen niet gezet, pas na een wijziging.
- De markering van overschrijdingen doorzocht na elke tekening 730 keer de hele tabel; nu alleen de dagen waar uren op staan. In jsdom van 19 s naar 0,4 s per tekening.

### Onder de kap
- Schrijft `plan_projecten.plan_start`/`plan_eind` (upsert; null = terug naar Yoobi). Bij meeverschuiven: eerst de oude dagen van dat project uit `plan_uren`, dan de nieuwe dagen erin.
- Getest: 44 controles in jsdom, waaronder slepen en trekken met nagebootste muisgebeurtenissen, bevestigingstekst, verplaatste rijen en terug naar Yoobi.

## v0.1.2 — Kolombreedtes afgedwongen, 06-09-2026

In de browser rekte de linkerkolom mee met de langste projectnaam, stond de scroll op maart en liepen de getallen onderaan in elkaar. Eén oorzaak: `table-layout: fixed` werkt alleen met een tabelbreedte, en die ontbrak. De tabel krijgt nu 300 + 365 × 34 px, de linkerkolom knipt lange namen af met "…" (volledige naam in de zweeftekst), en "Vandaag" scrolt op de echte kolompositie. Rijhoogte ongewijzigd. 23/23 controles in jsdom; het beeld zelf is niet in een echte browser getest.

## v0.1.1 — Projectnaam in de balk, 06-09-2026

Na eerste blik in de browser: als je naar de huidige week scrolt zegt een balk niets meer. De projectnaam staat nu vooraan in de balk, de klantnotitie erachter. De tekst heeft de balkkleur als achtergrond en loopt bij een korte balk leesbaar over het einde heen. Getest: 23/23 controles in jsdom.

## v0.1.0 — Het bord in zijn kern (brok 2), 06-09-2026

Eigen pagina naast financieel.html en taken.html, zelfde login en stijl.

### Wat er kan
- Jaarbord met dagkolommen, weeknummers, weekend grijs (niet invulbaar), gesloten dagen grijs gearceerd (niet invulbaar), vandaag gemarkeerd. Knop "Vandaag" en jaarkiezer.
- Projecten uit de laatste stand in `fin_werkvoorraad` (Yoobi) die in het gekozen jaar vallen, gesorteerd op startdatum. Blauwe balk; gearceerd zolang er geen uur op gepland is.
- Klik op een project: medewerkerrijen klappen uit, paneel rechts toont aanneemsom, budget, ingepland (dit jaar), geboekt en resterend (rood als negatief). Nog een klik klapt weer in.
- Uren per medewerker per dag invullen; opslaan bij verlaten van de cel (komma of punt). Leegmaken verwijdert de rij. Pijltjestoetsen bewegen door het rooster.
- Totaaltelling onderaan: restant per medewerker per dag (norm min gepland). Grijs = niets gepland, oranje = deels, groen = precies vol, rood = te veel.
- Rood hoekje op elke gevulde cel van een medewerker op een dag waarop zijn totaal boven de norm zit, met uitleg bij aanwijzen.
- Klantnotitie in de balk ("afspraak klant…"), klik om te bewerken, Enter of wegklikken slaat op, Escape breekt af.
- Lijst "Nog geen datum in Yoobi" voor projecten zonder startdatum.

### Nog niet (brok 3)
- Balk verschuiven, project verbergen, knop "Yoobi verversen" (vereist Edge Function v5), beheer van gesloten dagen en medewerkers, verlof per medewerker.

### Onder de kap
- Leest: `fin_werkvoorraad` (laatste peildatum), `plan_medewerkers` (actief, op volgorde), `plan_projecten`, `plan_uren` (alleen het gekozen jaar), `plan_gesloten_dagen` (gekozen jaar).
- Schrijft: `plan_uren` (upsert op yoobi_code+medewerker_id+datum, delete bij 0), `plan_projecten` (upsert klantnotitie).
- Mislukt opslaan: geheugen en cel worden teruggedraaid en de status meldt het.
- "Ingepland" en "gearceerd" kijken alleen naar uren in het geladen jaar.
- Projecten met lege Yoobi-code worden niet getoond (twee in de stand van 01-09-2026); Edge Function v5 geeft die een noodsleutel.
- Getest: JS parse (node), 23 functionele controles in jsdom met nagebootste Supabase. Niet getest: echte browser, echte Supabase, aanraakbediening.
