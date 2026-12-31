## v4.141.0 — Dashboard: ook Verzonden per jaar in- en uit te klappen (2026-12-31)

Gebouwd op v4.140.0, live opgehaald van GitHub op 31-12-2026 om 13:24 uur (`index.html` 2.399.818 bytes) en om 14:28 uur vlak voor het leveren opnieuw (ongewijzigd, v4.140.0). `index.html`, een sectie in `SYSTEEM.md` en een nieuw testbestand. Geen SQL, geen Edge Function.

**Aanleiding**
- Vraag Gian 31-12-2026, 13:24 uur: hebben alle lijsten op het dashboard een sublijst met jaartal? Uit de code gelezen: alleen Geaccepteerd en Verloren (`JAAR_STATUSSEN`, sinds v4.42.0).
- Besluiten Gian 31-12-2026, 13:25 uur: alleen Verzonden erbij; het nieuwste jaar open, oudere jaren dicht. Het advies van Claude was om bij Verzonden alle jaren open te laten omdat daar offertes staan die nog opvolging vragen; Gian koos voor oude jaren dicht.
- **Correctie tijdens het bouwen.** Claude had die keuze omschreven als "zelfde gedrag als Geaccepteerd en Verloren: alleen het nieuwste jaar staat open". Dat klopte niet: de test liet zien dat bij Geaccepteerd en Verloren bij meer dan één jaar álle jaren dicht beginnen, ook het nieuwste (v4.42.0, zo bedoeld volgens het commentaar in de code). Gebouwd is wat de omschrijving beloofde, alleen voor Verzonden. Geaccepteerd en Verloren zijn niet aangeraakt.

**Gewijzigd**
- `JAAR_STATUSSEN` is nu `['verzonden', 'geaccepteerd', 'verloren']`.
- Nieuw: `JAAR_NIEUWSTE_OPEN = ['verzonden']`. In `_renderJaarLaag` krijgt bij die statussen het nieuwste jaar geen dichte startstand. `_jaarVan` en `toggleDashJaar` zijn ongewijzigd.
- Welkomsttekst en de versielijst in de app bijgewerkt.

**Bewust niet**
- Afspraak, Concept, Gereed en Planbasis blijven plat; de Prullenbak en de lijst met onderhoudsplannen ook.
- De startstand van Geaccepteerd en Verloren is niet gewijzigd: bij meer dan één jaar beginnen daar alle jaren dicht.

**Wat de gebruiker ervan merkt**
- Verzonden toont een jaarkop met aantal en totaal. Het jaar is het jaar van aanmaak van de calculatie, niet van verzenden.
- Zolang er alleen 2026 in staat, staat dat jaar open. Zodra er een calculatie in staat die in 2027 is aangemaakt, begint 2027 open en 2026 dicht: de openstaande offertes van 2026 staan dan achter één klik. De stand wordt niet bewaard; na opnieuw laden geldt de startstand weer.
- Bij zoeken blijft de lijst plat.

**Getest**
- GETEST 31-12-2026 met `test_verzonden_jaarlaag_v4.141.0.js` (node, 36 controles, alle goed): parse-test van alle scriptblokken, versienummers op de drie plekken gelijk, en de jaarlaag-functies uit het bestand geknipt en gedraaid met nagebootste calculaties (één jaar, twee jaren, een jaar dat er later bij komt, onleesbare datum), voor Verzonden en ter controle voor Geaccepteerd met de vorige versie ernaast.
- **Niet getest:** de app zelf in de browser of op de iPad.
- **Nog te testen in echt gebruik door Gian:** (1) dashboard openen: Verzonden toont de kop 2026 met de offertes eronder, open; (2) de jaarkop dicht- en openklikken; (3) zoeken op een klantnaam: lijst plat; (4) in januari, na de eerste verzonden offerte die in 2027 is aangemaakt: 2027 open, 2026 dicht.

## v4.140.0 — Een regel eerst alleen benoemen, het verfsysteem later; geen offerte zolang het ontbreekt (2026-12-24)

Gebouwd op v4.139.0, live opgehaald van GitHub op 24-12-2026 om 15:00 uur en opnieuw om 15:13 uur vlak voor het patchen (beide keren v4.139.0, `index.html` 2.389.885 bytes). Alleen `index.html` en een nieuw testbestand. Geen SQL, geen Edge Function.

**Aanleiding**
- Vraag Gian 24-12-2026, 15:00 uur: Claude zette op 17-12 meetstaten in twee calculaties met regels die alleen een naam hadden, zonder verfsysteem; kan dat in de app ook? Dat kon niet: de enige knop in een onderdeel is "+ Verfsysteem toevoegen", en die maakt de regel pas aan na de keuze van een systeem. Gian had intussen zelf gezien dat 🔄 op zo'n regel gewoon een systeem erbij zet.
- Besluiten Gian 24-12-2026, 15:03 uur: geen nieuwe knop, de keuze komt bovenaan de bestaande keuzelijst; en als vangnet de offerte blokkeren zolang een regel die aan staat geen verfsysteem heeft.

**Gewijzigd**
- **Keuzelijst.** Achter "+ Verfsysteem toevoegen" staat bovenaan **Nog geen verfsysteem, alleen benoemen** (`addRegelZonderSysteem`). Alleen bij toevoegen en zonder zoektekst; niet in de wisselstand. De regel krijgt geen systeem-id, een lege systeemnaam, eenheid m² en geen bewerkingen; de cursor gaat naar het naamveld.
- **Wat zo'n regel is** (`_regelZonderSysteem`): geen systeem-id, geen systeemnaam en geen bewerkingen. Een regel waarvan het systeem later uit de bibliotheek is verwijderd valt er niet onder: die heeft zijn naam en bewerkingen nog.
- **De regel op het scherm.** Label *nog geen verfsysteem* op de plek van de systeemnaam, knop **🔄 kies verfsysteem**, en een uitlegregel op de plek van de bewerkingen. Losse bewerkingen toevoegen (+ Stap) en ⧉ (bewerkingen toepassen op andere regels) staan er op zo'n regel niet. Het venster heet dan "Verfsysteem kiezen". In de keuzelijst van de Meetstaat heet een regel zonder naam "nog geen verfsysteem" in plaats van "?".
- **Systeem erbij zetten** (`wisselRegelSysteem`). Op een alleen benoemde regel geldt de blokkade "meetstaat aanwezig en andere eenheid" niet: er is daar nog nooit een eenheid gekozen. De hoeveelheid volgt dan de meetstaat in de eenheid van het systeem (`_meetstaatSomMet`) en de melding noemt het nieuwe totaal. Op een regel die al een systeem heeft is de blokkade ongewijzigd.
- **Meetstaat-rekenwerk.** Het rekenen van één meetrij staat nu in `_meetstaatRijTotaalMet(ms, eenheid)`; `_meetstaatRijTotaal` rekent via die functie en geeft hetzelfde terug als voorheen.
- **Vangnet** (`_geenSysRegels`, `_geenSysStopTekst`). Geen offerte, geen PDF, geen Yoobi-offerte en geen accordeerlink zolang er een regel zonder verfsysteem is die meetelt. De melding noemt de regels met hun pad (hoofdgroep › onderdeel › regel). Meetellen: de regel en alles erboven staat aan, of hoort bij een optie voor de klant. Ingebouwd in `_offCijfersVoorDocument` (beide documentbouwers), `printOfferteYoobi` en `_accordNieuweLink` (vóór er iets wordt vastgelegd).

**Bewust niet**
- Een regie-offerte (sectie "Kosten als tekst (regie)" aan) wordt niet tegengehouden: daar staat geen prijs op.
- Het onderhoudsplan (planbrief, planlink) heeft dit vangnet niet. Een regel zonder verfsysteem telt daar voor € 0 mee. Niet gevraagd en niet gebouwd; komt het voor, dan is dat een eigen stap.
- De interne afdrukken (calculatie, meetstaat) en het dashboard zijn niet geblokkeerd.

**Wat de gebruiker ervan merkt**
- Bij de opname: + Verfsysteem toevoegen, bovenste keuze, naam intikken, meten. Op kantoor: 🔄 kies verfsysteem.
- Eén bestaande calculatie heeft 14 van zulke regels (gemeten in de database op 24-12-2026, 15:08 uur; welke, staat in de uploadtaak in de Takenapp). Die krijgen nu het label, en een offerte van die calculatie wordt geweigerd tot ze een systeem hebben of uit staan. Verder zijn er geen calculaties met zulke regels.

**Getest**
- GETEST 24-12-2026 met `test_regel_zonder_systeem_v4.140.0.js` (node 22, 79 controles met de vorige versie ernaast, alle goed): parse-test en versienummers; het herkennen van de regel (ook de regel met verwijderd bibliotheeksysteem); welke regels een offerte tegenhouden (uit, onderdeel uit, hoofdgroep uit, optie); het meetstaat-rekenwerk in m², m¹ en stuk, en 600 willekeurige meetrijen oud naast nieuw met exact hetzelfde totaal; toevoegen (ook als opslaan mislukt); de keuzelijst; het systeem erbij zetten met en zonder metingen en met een andere eenheid; de drie plekken van het vangnet, ook bij regie; het tekenen van de regel, waarbij een gewone regel teken voor teken hetzelfde blijft als in v4.139.0.
- GEMETEN 24-12-2026 in de database: de kolommen van `calc_regels` laten een regel zonder systeem toe (`systeem_id` mag leeg, `systeem_naam` heeft '' als beginwaarde, geen controle die het tegenhoudt).
- GEMELD door Gian 24-12-2026: 🔄 op een regel zonder systeem zet het systeem erbij (v4.139.0, echte calculatie).
- **Niet getest:** de app zelf in de browser of op de iPad. De controles draaien op functies die uit het bestand geknipt zijn, met nagebootste database en scherm.
- **Nog te testen in echt gebruik door Gian:** (1) een regel toevoegen via de bovenste keuze, benoemen en meten op de iPad; (2) met 🔄 een m²-systeem erbij zetten; (3) een offerte proberen terwijl er nog zo'n regel aan staat: de melding moet de regel noemen; (4) als het zich voordoet: een benoemde regel met lengtes een m¹-systeem geven en het totaal in de melding nalopen.

## v4.139.0 — Accordeerlink: Zelf bekijken stuurt de eigen inlog mee, de klantpagina meldt een te lange tekst vooraf, en een link alleen met een sterk token (2026-12-22)

Gebouwd op v4.138.0, live opgehaald van GitHub op 22-12-2026 om 12:54 uur, opnieuw om 17:40 uur en vlak voor het maken van de tak (alle drie v4.138.0). `index.html`, `oplevering.html` (v0.4.1, zie `CHANGELOG_oplevering.md`) en een nieuw testbestand. Geen SQL. De Edge Function offerte-accord krijgt hierna een eigen, kleine versie (47); die staat in `SYSTEEM.md` zodra ze live is.

**Aanleiding**
- Vervolg op het nalopen van de Edge Functions van 21-12-2026 (stap 4, de twee punten die de app raken). Besluiten Gian 22-12-2026, 18:02 uur: alle drie de plekken waar een link wordt gemaakt aanpakken, de grens op de klantpagina vooraf melden, en "bouw door".

**Gewijzigd**
- **Zelf bekijken.** De knop opent de klantpagina met `intern=1`, zoals altijd. Nieuw: de klantpagina leest dan de inlog van de calculatie uit dezelfde browser (`_accordInternSessie`) en stuurt die mee naar offerte-accord. Wordt die inlog niet aangenomen (antwoord 401), dan vraagt de pagina het nog één keer op als gewone bezoeker, zodat ze altijd opent. Zonder `intern=1` wordt de inlog niet gelezen: voor een klant verandert er niets.
- **Grenzen op de klantpagina.** Een naam van meer dan 200 tekens of een opmerking, reden of vraag van meer dan 5000 tekens wordt vóór het versturen gemeld, met dezelfde zin als de server geeft. Er wordt niets afgekapt.
- **Token van een nieuwe link.** Offertelink en planlink maken hun token nu op één plek (`_accordNieuwToken`), alleen uit de sterke bron van de browser. Kan de browser dat niet, dan komt er geen link en staat er "Deze browser kan geen veilige link maken." De vorm van het token is ongewijzigd; bestaande links blijven werken.

**Wat de gebruiker ervan merkt**
- Bij gewoon gebruik niets. Zelf bekijken werkt als altijd in de browser waarin je in de calculatie bent ingelogd.

**Getest**
- GETEST 22-12-2026 met `test_accordeerlink_v4.139.0.js` (node 22, 35 controles, alle goed): parse-test van beide bestanden; versienummers; het token met en zonder `randomUUID` en zonder sterke bron; het lezen van de inlog (ingelogd, niet ingelogd, bibliotheek ontbreekt, fout); het ophalen op de klantpagina (klant, Zelf bekijken met en zonder inlog, inlog geweigerd, onbekende link); de grenzen (200 en 201, 5000 en 5001, bestaande meldingen ongewijzigd).
- AANNAME, alleen in echt gebruik te bewijzen: dat een verlopen inlog bij het lezen vanzelf ververst wordt. Gebeurt dat niet, dan vangt de tweede aanroep het op en opent de pagina als voor een bezoeker.
- **Nog te testen in echt gebruik door Gian:** Zelf bekijken op een proefofferte; een nieuwe accordeerlink maken voor een offerte en voor een onderhoudsplan.

**Terugdraaien**
- `index.html` v4.138.0 terugzetten (de vorige versie in de geschiedenis van GitHub). Er is niets aan de gegevens veranderd.

## v4.138.0 — Werkzaamheden uit de calculatie: de inleidende zin staat vanzelf boven het blok (2026-12-17)

Gebouwd op v4.137.0, live opgehaald van GitHub op 17-12-2026 om 14:33 uur en opnieuw om 14:38 uur (identiek, 2.382.509 bytes) en vlak voor het klaarzetten. `index.html` en twee nieuwe testbestanden. Geen SQL-bestand, geen Edge Function. Wel twee wijzigingen in de inhoud van de database, zie "Database".

**Aanleiding**
- Gian, 17-12-2026, met een schermafbeelding van een offerte: "Ik mis de tekst dat de beschrijving wat houterig lijkt maar dat dat komt vanwege synchroniteit met de bewerkingen uit de calculatie". Op 13-12-2026 was daarvoor de zin "Hieronder leest u per onderdeel welke werkzaamheden in onze prijs zijn opgenomen." afgesproken (zonder het woord calculatie, keuze Gian) en als bibliotheektekst "Inleiding bij Uit de calculatie" bij Werkzaamheden gezet. Die tekst moest per offerte met de hand in een eigen blok boven het blok "Uit de calculatie" worden gekozen.
- GEMETEN in `offerte_teksten` op 17-12-2026: de tekst staat er (volgorde 5) en is aangevinkt als standaard voor Particulier, VvE en Zakelijk. Op 13-12 stonden die vinkjes uit; ze zijn daarna aangezet.
- GEMETEN in `index.html` v4.137.0 (`_offStandaardVariantId`): een nieuwe offerte krijgt door die vinkjes één blok met de inleiding. Wie dat blok in de keuzelijst omzet naar "Uit de calculatie" vervangt de inleiding. AANNAME dat het zo in de offerte van de schermafbeelding is gegaan; welke calculatie het was is niet nagekeken.
- In dezelfde schermafbeelding: "Waar nodig brengen wij een laag gevelverf aan. Wij brengen een laag gevelverf aan." Hetzelfde dubbel als bij de muurverf van 13-12-2026.
- Besluit Gian 17-12-2026: "graag" op het voorstel om de zin vast in de app te bouwen en de klantzinnen van gevelverf aan te passen zoals bij muurverf.

**Gewijzigd**
- Staat in de sectie Werkzaamheden een blok "Uit de calculatie", dan staat de inleidende zin als eigen alinea direct boven dat blok (`_wkcMetInleiding`). Dat geldt voor het voorbeeld, het HTML-document, de PDF (en dus de accordeerlink), de leescontrole en de tekst naar Craft. Ook boven een tekst uit de calculatie die met de hand is aangepast.
- De zin komt uit de bibliotheek: de tekst bij Werkzaamheden met de naam "Inleiding bij Uit de calculatie" (`_wkcInleiding`; hoofdletters en spaties in de naam maken niet uit). Gian past de zin dus zelf aan bij de offerteteksten.
- De zin komt er niet als hij al ergens in de sectie staat (in een eigen blok erboven, getypt in een eigen tekst, of in de aangepaste tekst van het blok zelf). Offertes waarin hij met de hand boven het blok is gezet krijgen hem dus niet dubbel.
- De zin komt er niet als het blok geen tekst oplevert, en niet in een offerte zonder het blok.
- Er wordt niets opgeslagen: de blokken van de offerte blijven zoals ze zijn, de zin wordt bij het tonen ingevoegd. Het Offerte-blok (het scherm waar je de blokken kiest) is ongewijzigd en toont de zin niet; het voorbeeld wel.
- De melding "naast de tekst uit de calculatie staat er nog een andere tekst in deze sectie" telt een blok dat alleen de inleidende zin bevat niet meer mee (`_wkcIsInleidingBlok`).

**Terugvalgedrag**
- Bestaat de bibliotheektekst niet (verwijderd of hernoemd), dan gebruikt de app de vaste zin van 13-12-2026 (`WKC_INLEIDING_VAST`).
- Bestaat hij wel maar is hij leeg, dan komt er geen zin. Zo zet je hem uit.
- Gaat er bij het bepalen van de zin iets fout, dan komt het document er zonder zin en staat er een waarschuwing in de browserconsole.

**Database**
- Geen structuurwijziging.
- Klantzinnen gevelverf, op 17-12-2026 om 14:36 uur door Claude gewijzigd via de Supabase-koppeling (`execute_sql`) en teruggelezen, voor `Aanbrengen gevelverf`, `Aanbrengen gevelverf Alphaloxan` en `Aanbrengen gevelverf Keim Soldalan`: volledige zin was "Wij brengen een laag gevelverf aan.", is "Wij werken af met een laag gevelverf."; waar nodig was "brengen wij een laag gevelverf aan", is "werken wij bij met gevelverf". Zelfde formulering als bij muurverf (Gian, 13-12-2026). In de schermafbeelding wordt de tekst dan: "Waar nodig werken wij bij met gevelverf. Wij werken af met een laag gevelverf." Geldt direct, in elke versie van de app, voor elke offerte waarvan de link nog niet is gemaakt. Aanpassen kan bij Bewerkingen met het vinkje Klantzinnen tonen.
- De vinkjes van de bibliotheektekst "Inleiding bij Uit de calculatie" zijn niet aangeraakt.

**Getest**
- `test_klanttekst_v4.138.0.py`, de opvolger van de test van v4.134.1 (Playwright, de echte `index.html` in Chrome, Supabase nagebootst, v4.137.0 ernaast): 166 controles, 166 goed. Aanroep: `python3 test_klanttekst_v4.138.0.py <index.html v4.138.0> <index.html v4.137.0> <map met bibliotheken>`. Een offerte zonder het blok is letter voor letter gelijk aan v4.137.0 (A3 tot en met A10). Met het blok verschilt het HTML-document alleen in de ene alinea met de zin (A12) en de tekst van de echte PDF alleen in die zin, tussen de kop en het eerste kopje (A12b). Nieuw blok I, 12 controles: vaste zin zonder bibliotheektekst, bibliotheektekst gevolgd en veilig weergegeven, leeg is uit, niet dubbel in document en PDF, plaats direct boven het blok, geen zin zonder blok of zonder tekst, en het document komt er ook als het bepalen van de zin een fout geeft.
- Tegenproef: dezelfde test op v4.137.0 valt om op 13 punten (A2, A12, A12b, A13, E1, E7 tot en met E10, I1, I3, I7, I8).
- Nulmeting vooraf: `test_klanttekst_v4.134.1.py` op v4.137.0 gaf 151 van 154 (de drie die v4.134.0 ernaast verwachten); op v4.138.0 vielen er precies vijf bij (A13, E1, E8, E9, E10), alle vijf door de zin.
- `test_inleiding_v4.138.0.js` (Node, de functies rechtstreeks uit het gepatchte bestand gesneden): 21 controles, 21 goed; op v4.137.0 vallen er 10 om. Aanroep: `node test_inleiding_v4.138.0.js <index.html>`.
- `node --check` op het scriptblok goed; `<div>` 1614 open en 1617 dicht en 6 scripttags, gelijk aan v4.137.0.

**Niet getest**
- De echte app met de echte database, de iPad, een echte accordeerlink. De leescontrole (Edge Function) en Craft met de extra zin: de tekst die ernaartoe gaat is getest, de aanroep zelf niet.
- De andere testsets (opties, onderaannemers, tijd) zijn niet opnieuw gedraaid; deze release raakt die delen niet.
- De nieuwe klantzinnen van gevelverf zijn in de database teruggelezen, niet in een echte offerte bekeken.

**Bewuste grenzen**
- De zin hangt aan de naam van de bibliotheektekst. Hernoem je die tekst, dan volgt de app je aanpassingen niet meer en staat de vaste zin op de offerte, zonder melding.
- Verwijder je de bibliotheektekst, dan komt de vaste zin terug. Uitzetten doe je door de tekst leeg te maken, niet door hem te verwijderen.
- Uitzetten per offerte kan niet; het is voor alle offertes aan of uit.
- Zolang de bibliotheektekst als standaard is aangevinkt, begint een nieuwe offerte met een blok met alleen de zin en zonder het blok "Uit de calculatie". Dat is niet veranderd.
- Een PDF die al bij een accordeerlink hoort verandert niet.
- De sectie Werkzaamheden in de brief bij een onderhoudsplan doet niet mee.

**Terugvalweg**
- Terug naar v4.137.0 kan zonder de database aan te raken: de zin staat dan alleen nog waar hij met de hand als blok is gekozen.
- De klantzinnen van gevelverf terugzetten: bij Bewerkingen, vinkje Klantzinnen tonen, de twee zinnen per bewerking overtypen uit "Database" hierboven.

## v4.137.0 — Tijd per calculatie: alleen apptijd, zonder doortellen; de app kiest zelf Opname of Uitwerking (2026-12-13)

Gebouwd op v4.136.0, live opgehaald van GitHub op 13-12-2026 om 20:49 uur, opnieuw om 22:03 uur (identiek) en vlak voor het klaarzetten om 22:08 uur (nog v4.136.0).

**Aanleiding**
- Gian, 13-12-2026: "Kun je al iets zeggen over de tijd die ik besteed aan de opnames en aan de uitwerking van calculaties". Bij het uitlezen bleek de meetregel van v4.95.0 het antwoord te bepalen.
- GEMETEN in `calculatie_tijd` op 13-12-2026 (607 blokken, 86 calculaties, 19-10 t/m 13-12): 167,1 uur in de app-telling. Elk blok eindigt 10 minuten na de laatste aanraking; zonder die staart blijft 67,7 uur over (opname 20,8, uitwerking 46,9; 10 blokken zijn door een stand-wissel gesloten en hadden geen staart). Op de klok, zonder overlap tussen calculaties, 117,2 uur: bij wisselen van calculatie liep de vorige 10 minuten door. 74 blokken zijn precies 10 minuten (één aanraking); op 57 van de 241 dagen dat er in een calculatie is uitgewerkt was het alleen openen en kijken.
- GEMETEN in `index.html` v4.136.0: alleen `pointerdown` en `keydown` voeden de teller; een open venster telt niet uit zichzelf. De offerte en de foto's zijn vensters binnen de tab Calculatie en tellen dus al mee (eerder in de chat stond dat ze niet meetelden; dat was fout).
- Besluiten Gian 13-12-2026: "meet alleen hoelang ik met de app bezig ben, het meest zuiver"; "Graag" op het voorstel (één regel, grens 5 minuten, geen staart, label automatisch); "als ik een nieuwe calculatie open op de ipad ben ik bij de nieuwe klant en start daarvan de calculatie"; en over de schakelaar: "vergeet ik altijd om te zetten".

**Gewijzigd**
- Meetregel: een blok eindigt op de laatste aanraking (`_tijdSluitBlok`, `_tijdFlush`), niet meer op laatste aanraking + 10 minuten. Een nieuw blok staat in de database met einde = begin. Eén aanraking zonder vervolg is nul minuten.
- Stiltegrens `TIJD_STILTE_MS` van 10 naar 5 minuten: zit er tussen twee aanrakingen hooguit 5 minuten, dan telt die tijd mee; een langere stilte telt niet. De 5 minuten is een AANNAME (losse aanrakingen zijn nooit bewaard, dus niet uit de gegevens te halen).
- Een andere calculatie openen sluit de vorige op haar laatste aanraking; er is geen dubbeltelling meer.
- Opname of Uitwerking kiest de app zelf (`_tijdVoorzetStand`): op de iPad is het Opname zolang er bij die calculatie nog geen opname gemeten is, of de laatste aanraking in Opname hooguit 45 minuten geleden is (`TIJD_BEZOEK_MS`); daarna is het Uitwerking, ook op de iPad en ook op een latere dag. iMac en iPhone: altijd Uitwerking (de voorzet "Meetstaat = Opname" op de iMac is weg). De 45 minuten bepalen alleen het label, ze voegen geen tijd toe. Onderbouwing: GEMETEN 71 stiltes langer dan 10 minuten op de iPad (zelfde dag, zelfde calculatie): 42 korter dan 30 min, 9 van 30 tot 45, 3 van 45 tot 60, 17 langer dan een uur.
- Een tik op de knoppen geldt tot er 45 minuten niets aan die calculatie is gedaan (bewaard per apparaat in `verfcalc_tijdhand_<id>`). Vervangt "iPad altijd Opname" van v4.99.0 en de voor altijd onthouden stand van v4.95.0 (`verfcalc_tijdstand_<id>` wordt niet meer gelezen).
- Kop van de calculatie: het rode stipje gaat uit na 5 minuten stilte en de knoppen tonen dan de stand waarin het volgende blok begint. Nieuwe hulpteksten op de knoppen en het totaal.
- Oude blokken (`meting` 1 of leeg) blijven in de database staan zoals ze gemeten zijn. Bij het optellen haalt de app de staart van 10 minuten eraf (`_tijdCorrigeerBlokken`), behalve bij een blok dat door een stand-wissel is gesloten. De tijden in de kop en in de lijst vallen daardoor lager uit dan tot nu toe.
- Bijvangst, stille fout: `_tijdLaadTotalen` haalde alles in één verzoek op en de database geeft dan hooguit 1000 rijen terug. Bij 607 blokken ging dat nog goed; vanaf het duizendste blok zouden de totalen zonder melding te laag zijn geworden. Nu in bladzijden van 1000.
- Bijvangst: een blok dat gesloten werd voordat de database zijn id had teruggegeven (trage verbinding) krijgt zijn einde alsnog weggeschreven (`_tijd.naPending`).

**Database**
- `sql/tijd_03_meting.sql`: kolom `calculatie_tijd.meting` (smallint, standaard 1, leeg toegestaan) en regel `calculatie_tijd_meting_check` (1 of 2). De app schrijft 2 bij een nieuw blok. Live gedraaid op 13-12-2026 om 22:09 uur door Claude via de Supabase-koppeling (`execute_sql`); daarna GEMETEN: 607 blokken, alle met meting 1, 82 tabellen in `public` (ongewijzigd). Geen bestaand blok is gewijzigd.
- Volgorde maakt niet uit: v4.136.0 noemt de kolom niet en schrijft dus vanzelf meting 1.

**Getest**
- `test_tijd_v4.137.0.js` (Node, de module rechtstreeks uit het gepatchte bestand gesneden, nagebootste database en klok): 62 controles goed. Onder meer: 4 minuten werk is 4 minuten; 16 minuten stilte voegt niets toe; één aanraking is 0; de grens van precies 5 minuten; wisselen van calculatie zonder overlap; welke tabs tellen; iPad eerste bezoek, 20 en 45 minuten stilte, daarna uitwerking; tik op Opname voor een tweede bezoek en het vervallen daarvan; een nieuwe calculatie op de iPad begint als opname; oude blokken omrekenen; 2300 blokken in drie bladzijden; terugval zonder de kolom `meting`; trage verbinding.
- Tegenproef: dezelfde controles op de module van v4.136.0 zakken op 16 punten en lopen dan vast; de proeven meten dus het verschil.
- `tijd_03_meting.sql` in een lokale Postgres 16: fout zonder de tabel, twee keer achter elkaar goed met de tabel, standaard 1, 2 en leeg toegestaan, 3 geweigerd.
- Poorten: `node --check` op het scriptblok, tag-balans gelijk aan live (alleen één alinea erbij), CSS ongewijzigd, vijf versieankers.

**Niet getest**
- In een echte browser, op de iPad en op de iMac. Niets is af voor Gian het in echt gebruik heeft gezien.
- `_tijdCorrigeerBlokken` op de echte 607 blokken in de app zelf; de uitkomst is wel in SQL nagerekend met dezelfde regel (67,7 uur).

**Bewuste grenzen**
- Het getal is apptijd, geen opnametijd. GEMETEN: bij 46 bezoeken van een kwartier of langer zit er 65 minuten tussen eerste en laatste aanraking op de iPad (mediaan), terwijl de apptijd ongeveer 22 minuten is. Lopen, meten en praten met de klant zonder de iPad aan te raken zit er niet in, reistijd ook niet.
- Een tweede bezoek bij de klant telt als Uitwerking tenzij Gian op Opname tikt.
- Een bestaande calculatie zonder gemeten opname (bijvoorbeeld van vóór 19-10-2026) begint op de iPad als Opname, ook als het aanvullen is.
- Rijd je binnen 45 minuten naar huis en vul je daar op de iPad aan, dan telt dat als Opname.
- Oude blokken bevatten nog stiltes tussen 5 en 10 minuten; die zijn er niet uit te halen.
- De stand van een ander apparaat kent de app alleen van het moment van openen.
- Een apparaat met een oude versie in het geheugen schrijft nog blokken met staart (meting 1); de app rekent die bij het optellen om.
- `Kolommen.csv` en `DATADICTIONARY_SchildersCalc.md` in de repo kennen de kolom `meting` nog niet.

**Terugvalweg**
- Terug naar v4.136.0 kan zonder de database aan te raken: de oude app negeert de kolom en telt weer met staart. Blokken die v4.137.0 intussen schreef hebben geen staart en vallen in de oude telling dus korter uit dan de rest.
- De kolom weghalen (hoeft niet): `alter table public.calculatie_tijd drop column meting;`. v4.137.0 valt dan terug op laden en schrijven zonder de kolom en behandelt alle blokken als oude meting; nieuwe blokken vallen dan 10 minuten te laag uit. Dus alleen samen met het terugzetten van v4.136.0.

## v4.136.0 — Aanvraag onderaannemer: meer bedrijven per vakgebied, stukadoor erbij en eigen vakgebieden (2026-12-12)

Gebouwd op v4.135.1, live opgehaald van GitHub op 12-12-2026 om 21:19 en 21:20 uur en opnieuw om 21:22 uur vlak voor het klaarzetten (2.359.761 bytes, elke keer identiek). Eerst gebouwd op v4.135.0 (opgehaald om 20:55 uur) en om 21:16 uur in de chat gezet; omdat een andere chat intussen v4.135.1 had gebouwd is die levering niet geüpload en is de wijziging met hetzelfde patchscript opnieuw op v4.135.1 gezet. De vervangingen troffen elk precies één plek; v4.135.1 raakt het blok Aanvraag onderaannemer niet. Bouw van het ontwerp `claude/Ontwerp_Onderaannemers_lijst.md` (projectkennis). `index.html`, een nieuw testbestand en een nieuwe versie van de Edge Function `onderaannemer-aanvraag`. Geen SQL.

**Aanleiding**
- Gian, 12-12-2026: "We missen nog een onderaannemer en ik moet meerdere een mail kunnen sturen naar aanleiding van een opname, nu beperkt tot 1 discipline en behoefte aan meerdere timmerbedrijven als optie." Daarna: de stukadoor ontbreekt, en hij wil een tweede en derde timmerbedrijf, een tweede glaszetter en een tweede installateur of glaszetter.
- GEMETEN in `index.html` v4.134.1 en in de bron van de Edge Function (versie 6): vier vaste vakgebieden, per vakgebied één naam en één e-mailadres (`<vak>Naam`, `<vak>Email` in `app_settings.data`). GEMETEN in de database op 12-12-2026 rond 20:33 uur: alleen `steigerNaam` en `steigerEmail` zijn gevuld; `calculatie_aanvragen` telt 7 rijen, alle steiger.
- Besluiten Gian 12-12-2026: stukadoor erbij; meer bedrijven per vakgebied; "bouw maar" om 20:55 uur op het voorstel (lijst onder Instellingen, eigen vakgebieden, per vakgebied bedrijven aanvinken, elk bedrijf een eigen mail, venster blijft open, één opvolgtaak per verzending). Eén knop die naar alle vakgebieden tegelijk mailt is afgeraden en niet gebouwd: tekst en foto's verschillen per vak.

**Gewijzigd**
- Instellingen, Onderaannemers: de acht vaste velden zijn vervangen door een lijst per vakgebied (`_oaInstRender`). Met + Bedrijf komt er een regel bij (bedrijfsnaam en e-mailadres), met ✕ gaat hij weg. Een e-mailadres dat niet klopt wordt rood en geeft een melding; dat bedrijf is in het venster niet te kiezen.
- Vijfde vaste vakgebied: Stukadoor (sleutel `stuc`, "offerte voor stucwerk", foto-zin over wanden en plafonds, taak "Offerte stukadoor … al binnen?").
- Eigen vakgebieden: onderaan de lijst voeg je een vakgebied toe met twee velden, wie het is (Dakdekker) en waarvoor je een offerte vraagt (dakwerk). Een eigen vakgebied krijgt de algemene foto-zin en het icoon 🔧. Weghalen kan alleen als er geen bedrijven meer onder staan. Een vast vakgebied kan niet weg en niet overschreven worden.
- Opslag: `app_settings.data.onderaannemers` = `[{ id, vak, naam, email }]` en `app_settings.data.oaVakken` = `[{ key, label, werk }]`. De oude velden (`steigerEmail` en de rest) blijven staan en worden niet meer bijgewerkt.
- Overgang zonder ingreep: staat er nog geen lijst in de instellingen, dan leiden app en server hem af uit de oude velden (id `oud-<vak>`), zonder iets op te slaan. De steigerbouwer staat er dus meteen in. Bij de eerste wijziging onder Instellingen wordt de lijst opgeslagen.
- Venster Aanvraag onderaannemer: onder de vakknoppen staan de bedrijven van het gekozen vakgebied met een vinkje, en per bedrijf of het voor deze calculatie al is aangeschreven (op e-mailadres, binnen het vakgebied). Eén bedrijf dat nog niets kreeg staat aangevinkt; bij meer bedrijven, of als het bedrijf al is aangeschreven, staat er niets aan. De verstuurknop noemt het aantal en is uit zolang er niets is aangevinkt. De vakknop noemt het aantal bedrijven.
- De aanhef staat niet meer in het tekstvak: de server zet per bedrijf "Beste <bedrijfsnaam>," boven de tekst (zonder naam: "Beste,").
- Na het versturen blijft het venster open en wordt het opnieuw getekend: de stand per bedrijf klopt, aangevinkte foto's en een zelf aangepaste tekst blijven staan. Een bedrijf waarbij het versturen mislukte blijft aangevinkt. De knop Annuleren heet Sluiten.
- De melding noemt alle bedrijven waar de mail naartoe is, en apart (rood) wie niet gelukt is en waarom.
- De groene knop bovenaan de calculatie toont ook Stukadoor en eigen vakgebieden; de uitleg noemt per aanvraag bedrijf en adres.
- Vervallen functies: `_oaEmailVan`, `_oaNaamVan`. Nieuw: `_oaVakken`, `_oaLijst`, `_oaBedrijvenVan`, `_oaEmailOk`, `_oaAanhef`, `_oaLaatsteNaar`, `_oaVoorkeuze`, `_oaVerstuurTekst`, `_oaNamenRij`, `_oaNieuwId`, `_oaInstLijst`, `_oaInstOpslaan`, `_oaInstRender`, `oaInstBedrijfErbij`, `oaInstBedrijfWijzig`, `oaInstBedrijfWeg`, `oaInstVakErbij`, `oaInstVakWeg`. `loadSettings` roept `_oaInstRender` aan.
- Versieankers: `APP_VERSION`, welkomstkop, een nieuwe eerste introalinea en de bovenste regel van `RELEASE_HIGHLIGHTS`.

**Edge Function `onderaannemer-aanvraag`, versie 7 (live sinds 12-12-2026, 21:08 uur, door Claude uitgerold via de Supabase-koppeling)**
- Aanroep: `POST { calculatie_id, vakgebied, ontvanger_ids: [id, …], tekst, fotos }`. De functie zoekt naam en adres zelf op in `app_settings.data.onderaannemers`; de app stuurt geen adressen mee. Een id dat niet in de lijst staat, bij een ander vakgebied hoort of geen geldig adres heeft wordt geweigerd, met de reden in het antwoord. Hooguit tien bedrijven per aanroep; twee keer hetzelfde adres wordt één mail.
- Per bedrijf een eigen mail (aan één adres, blinde kopie naar administratie@ernes.nl), met de aanhef erboven. Tussen twee mails 0,6 seconde pauze.
- Per verstuurde mail een rij in `calculatie_aanvragen`; per aanroep één opvolgtaak (over 7 dagen, 09:00 uur, gian) met alle aangeschreven bedrijven in de notitie.
- Antwoord: `resultaten` per bedrijf (`ok`, `fout`, `aanvraag_id`). `ok` is waar zodra minstens één mail weg is; mislukt alles, dan 502 en geen logrij en geen taak.
- Vakgebieden: de vijf vaste plus `app_settings.data.oaVakken`. Een eigen vakgebied krijgt onderwerp "Aanvraag <werk>" en taak "Offerte <naam>".
- Terugval: zonder opgeslagen lijst leest de functie de oude velden. Een app van vóór v4.136.0 (geen `ontvanger_ids`) werkt als voorheen: mail naar het eerste bedrijf met een geldig adres van dat vakgebied, zonder extra aanhef.

**Terugvalgedrag in de app**
- Draait de server nog versie 6 (antwoord zonder `resultaten`), dan meldt de app in rood dat alleen het oude vaste adres is gemaild, zonder aanhef per bedrijf.
- Terug naar v4.135.1 kan zonder de database aan te raken: v4.135.1 leest de oude velden, die niet zijn gewijzigd. Bedrijven die alleen in de nieuwe lijst staan ziet v4.135.1 niet; de server mailt dan het eerste bedrijf van het vakgebied uit de lijst.

**Bekende beperkingen**
- De instellingen worden als één geheel opgeslagen (bestaand gedrag). Staat de app op twee apparaten open en wijzig je op beide de instellingen, dan wint de laatste; dat geldt nu ook voor de lijst onderaannemers.
- De bedrijfsnaam is ook de aanhef. Wil je "Beste Jan," dan zet je Jan in het naamveld.
- Een ander vakgebied kiezen voor een bestaand bedrijf kan niet; haal het weg en zet het onder het andere vakgebied.
- Na een mislukte mail staat de eigen tekst nog in het venster, maar de opvolgtaak noemt alleen de gelukte bedrijven; opnieuw versturen naar de mislukte geeft een tweede taak.

**Getest**
- `test_onderaannemers_v4.136.0.js` (Node, de app in een eigen vm-context via `test_keuzes_laad.js`, de serveraanroep nagebootst): 80 controles, 80 goed. Aanroep: `node test_onderaannemers_v4.136.0.js <index.html v4.136.0>`. Deel 1: vakgebieden en de lijst, ook afgeleid uit de oude velden. Deel 2: standaardtekst, stand per bedrijf, voorkeuze. Deel 3: het venster. Deel 4: openen. Deel 5: versturen (meer bedrijven, opnieuw sturen, deels mislukt, taak of log mislukt, server weigert, oude server, eigen tekst). Deel 6: de knop bovenaan. Deel 7: instellingen.
- Tegenproef app: 16 van de 16 keer valt de test om als de app opzettelijk stuk wordt gemaakt (onder meer: ongeldig adres toch te kiezen, alles vooraf aangevinkt, aanhef terug in de tekst, vreemde id's mee naar de server, oude velden niet gelezen, mislukte mail als gelukt geteld, geen vraag bij opnieuw sturen, naam niet veilig in het venster).
- Edge Function: `deno check` zonder fout; test met een nagebootste database en verzenddienst: 62 controles, 62 goed (drie timmerbedrijven in één aanroep, niemand ziet een ander, aanhef per bedrijf, één taak, deels en geheel mislukt, geweigerde id's, steiger, stuc, eigen vakgebied, onbekende vakgebieden waaronder `constructor` en `__proto__`, instellingen zonder lijst, de oude aanroep zonder `ontvanger_ids`). Tegenproef: 14 van 14.
- Live, 12-12-2026 om 21:10 uur, zes aanroepen via de database (pg_net) die geen mail kunnen versturen: onbekend vakgebied geeft 400; `stuc` wordt herkend en meldt dat er geen bedrijf is; niets aangevinkt geeft 400; `oud-steiger` komt met de huidige instellingen door tot "onbekende calculatie" (404), dus de afleiding uit de oude velden werkt op de echte instellingen; de oude aanroep zonder `ontvanger_ids` idem (404); de oude aanroep voor timmer meldt dat er geen bedrijf is. GEMETEN in `net._http_response`.
- De tests van de vorige twee releases, elk gedraaid op v4.135.1 en op v4.136.0: `test_optienaam_v4.135.1.js` (v4.135.0 ernaast) 35 van 35 op v4.135.1 en 32 van 35 op v4.136.0; `test_optievenster_v4.135.0.js` (v4.134.1 ernaast) 125 van 127 op v4.135.1 en 124 van 127 op v4.136.0. Alles wat op v4.136.0 extra afwijkt is een inventariscontrole (nieuwe, verdwenen en gewijzigde functies) die de functies van deze release ziet; geen inhoudelijke controle wijkt af.
- Poorten: het inline script ontleedt zonder fout, div- en scripttagbalans gelijk verschoven met v4.135.1 (twee div's erbij, twee sluitingen erbij), CSS ongewijzigd, de vier ankers en de eerste introalinea op v4.136.0.

**Niet getest**
- In de echte browser met de echte database, en een echte mail naar een onderaannemer: dat doet Gian met een proef (eerst zichzelf als bedrijf in de lijst).
- De uitgerolde functie is dezelfde tekst als het geteste bestand, maar niet byte voor byte vergeleken; de zes live aanroepen hierboven zijn het bewijs dat versie 7 draait.
- De pauze van 0,6 seconde tussen twee mails is een AANNAME over de grens van de verzenddienst (twee per seconde); bij een weigering staat het bedrijf rood in de melding en blijft het aangevinkt.
- `test_keuzes_v4.128.0.js`, `test_posten_v4.129.0.js`, `test_optieregel_v4.129.1.js` en `test_online_v4.131.2.js` zijn in deze sessie niet gedraaid; deze release raakt de opties niet.

---

## v4.135.1 — De naam van de optieregel is de titel van de optie (2026-12-12)

Gebouwd op v4.135.0, live opgehaald van GitHub op 12-12-2026 om 21:06 uur (2.355.577 bytes, identiek aan de levering van 20:55 uur) en opnieuw vlak voor het klaarzetten. Alleen `index.html` en een nieuw testbestand. Geen SQL, geen Edge Function.

**Aanleiding**
- Gian, 12-12-2026 vanaf 20:58 uur, bij zijn eerste proef met v4.135.0 in calculatie `d2dffc19`: "Het klopt nog niet!". Op de offerte stond "Optie 1: Glasweefsel" met "Geldt voor: Binnen › Woonkamer › Glasweefsel", terwijl de optie renovlies is: "geen optie naam Renovlies, gewoon twee keer Glasweefsel. Dat snapt toch niemand?"
- GEMETEN in de database om 20:58 uur: in alle vier de ruimten heet de basisregel "Glasweefsel" en de optieregel "Renovlies"; de vier opties hadden de titel "Glasweefsel". De offerte toont achter "Optie 1:" de titel van de optie en nooit de naam van de optieregel. Sinds v4.135.0 noemt "Geldt voor" de basisregel, dus wat Gian bij de optieregel had ingevuld bereikte de klant nergens meer.
- Zijn vraag: "Doet de app dan helemaal niets met wat ik hier invul?" en zijn eis: het naamveld van de optieregel moet één op één overeenkomen met de titel in het blok Opties, "zonder dat ik bij de opties de naam van de optie alsnog moet ingeven". Op het voorstel daarvoor: "ik denk dat het zo goed komt."
- Dit is een fout in het ontwerp van v4.135.0 (keuze A1 zoals Claude die had voorgesteld), geen fout in de uitvoering: twee velden voor hetzelfde, waarvan de klant er maar één zag.

**Gewijzigd**
- Bij een optie "in plaats van" zijn de naam van de optieregel en de titel van de optie hetzelfde.
  - Naam wijzigen bij de optieregel (`updReg`, nieuw: `optRegelNaam`): de titel van de optie wordt die naam.
  - Titel wijzigen in het blok Opties voor de klant (`optZetVeld`): de optieregel krijgt die titel als naam.
  - Heeft een optie meer optieregels, dan heten ze allemaal gelijk; hernoem je er één, dan gaan de titel en de andere mee.
  - Leegmaken kan niet, van geen van beide kanten: "Een optie heeft een titel nodig; die staat op de offerte. De naam is teruggezet."
  - Volgorde van schrijven (`_optNaamEnTitel`): eerst de titel in `offerte_config` (gericht, met telling), dan de regels. Lukt de titel niet, dan wordt de regel niet hernoemd. Lukt een regel niet, dan springt die naam terug en zegt de melding dat.
  - Bij een vergrendelde offerte kan de naam van een optieregel niet wijzigen (de titel kon dat al niet).
- Het naamveld van een optieregel heeft de hulptekst "Naam van de optie: dit is ook de titel op de offerte". De zin in het optievenster is daarop aangepast.
- Versieankers: `APP_VERSION`, welkomstkop, een nieuwe eerste introalinea en de bovenste regel van `RELEASE_HIGHLIGHTS`.

**Niet gewijzigd**
- "Geldt voor" (`_optWaar`): blijft bij een alternatief de basisregel noemen. Samen met de koppeling geeft dat "Optie 1: Renovlies" met "Geldt voor: Binnen › Woonkamer › Glasweefsel".
- Een hele regel als optie: de naam van de regel blijft los van de titel, want daar is de regelnaam wat onder "Geldt voor" staat. Ook de basisregel, gewone regels, de andere velden van een optieregel en de omschrijving voor de klant schrijven letter voor letter hetzelfde als v4.135.0 (GEMETEN door de test, deel 2 en 3).
- ⧉, het optievenster, de rekenkern, de Edge Function en de database.
- In het hele bestand: 4 regels gewijzigd, 39 nieuw; 2.359.761 bytes (GEMETEN door de poorten).

**Gevolg voor bestaande offertes**
- De app past niets vanzelf aan. De koppeling werkt vanaf het moment dat een naam of titel gewijzigd wordt. Een bestaand alternatief dat anders heet dan zijn optie blijft zo tot een van de twee wordt aangeraakt.
- De eerder voorgestelde tekst "Renovlies in plaats van Glasweefsel" onder de titel is niet gebouwd; ze is met deze koppeling vervallen.

**Getest**
- `test_optienaam_v4.135.1.js` (Node, zelfde opzet als de test van v4.135.0, met v4.135.0 ernaast): 35 controles, 35 goed. Aanroep: `node test_optienaam_v4.135.1.js <index.html v4.135.0> <index.html v4.135.1>`, met `test_keuzes_laad.js` en `test_keuzes_fixture.js` in dezelfde map.
  - Deel 1: naam invullen bij de optieregel, met het geval van 12-12 (de offerte geeft "Optie 1: Renovlies" en "Geldt voor: … › Glasweefsel"), spaties, leegmaken. Deel 2: titel wijzigen in het blok. Deel 3: wat niet gekoppeld is, naast v4.135.0. Deel 4: twee optieregels onder één optie. Deel 5: vergrendeld, een weigerende database, twee wijzigingen direct na elkaar. Deel 6: het scherm en welke functies nieuw en gewijzigd zijn.
- Tegenproef: 14 van de 14 keer valt de test om als de app opzettelijk stuk wordt gemaakt.
- `test_optievenster_v4.135.0.js` op v4.135.1 (met v4.134.1 ernaast): 125 van 127. De twee andere verwachtingen zijn de lijsten "nieuwe functies" en "gewijzigde functies" in deel 8, die bij v4.135.0 horen en de drie nieuwe en drie extra gewijzigde functies van deze versie niet kennen.
- Poorten: de inline scripts ontleden zonder fout, div- en scripttagbalans gelijk aan v4.135.0, CSS ongewijzigd, de vier ankers en de eerste introalinea op v4.135.1.

**Niet getest**
- **In de echte browser met de echte database.** Af is het pas als Gian bij een optieregel een naam invult en die als titel op de offerte leest.
- `test_keuzes_v4.128.0.js`, `test_posten_v4.129.0.js`, `test_optieregel_v4.129.1.js` en `test_online_v4.131.2.js` zijn op v4.135.1 niet opnieuw gedraaid.
- Twee tabbladen met dezelfde calculatie.

**Open**
- Wijzig je de naam twee keer heel snel achter elkaar, dan wordt de tweede wijziging niet opgeslagen en springt het veld terug naar de eerste (GEMETEN door de test, deel 5). Naam en titel blijven daarbij gelijk aan elkaar.
- De open punten van v4.135.0 staan nog: de melding over opties met dezelfde titel, en de naam van de optieregel op de werkbon na een vastgelegde keuze (AANNAME, niet nagegaan).

---

## v4.135.0 — Optievenster: systeem kiezen zoals bij wisselen, en opties mee naar andere ruimten (2026-12-12)

Gebouwd op v4.134.1, live opgehaald van GitHub op 12-12-2026 om 20:27 uur en opnieuw om 20:48 uur vlak voor het klaarzetten (2.334.780 bytes, beide keren identiek). Bouw van het ontwerp `claude/Ontwerp_Optievenster_en_opties_kopieren.md` (projectkennis). Alleen `index.html` en een nieuw testbestand. Geen SQL, geen Edge Function.

**Aanleiding**
- Gian, zaterdag 12-12-2026, tijdens het maken van een echte offerte (calculatie `d2dffc19`, hoofdgroep Binnen, vier ruimten met elk een regel Glasweefsel): de lijst bij "Ander verfsysteem" toonde ook alle buitensystemen, het systeem Behangwerk glasweefsel stond er niet in terwijl het bij Verfsysteem wisselen wel stond ("dat is het 'grootste' pijn punt"), de weergave was heel anders dan bij wisselen, de titel uit het venster kwam niet mee als naam van de optieregel, en opties konden niet mee naar andere ruimten.
- GEMETEN in de code van v4.134.1: de lijst was een uitklaplijst zonder lege eerste keuze, dus het eerste systeem op naam was vooraf gekozen ("Balkon onderkant (Beton)" op de schermafbeelding van 18:00 uur); er was geen filter op binnen of buiten en geen zoekveld; het systeem van de regel zelf was uitgesloten. `executeKopieerRegels` (⧉) sloeg optieregels over sinds v4.125.0.
- Keuzes van Gian, 12-12-2026 om 20:28 uur: A1 (de optieregel krijgt de titel als naam, "Geldt voor" noemt de basisregel), B2 (per doelruimte een nieuwe optie met dezelfde titel en omschrijving), C akkoord (de naam "Zelfde systeem, andere uitvoering").

**Gewijzigd**
- Optievenster, "Ander verfsysteem": in plaats van de uitklaplijst dezelfde keuzelijst als bij Verfsysteem wisselen, in het venster zelf getekend. Een zoekveld; per systeem de naam, het label binnen, buiten of beide, en daaronder ondergrond, eenheid en verkoopprijs; alleen systemen die bij de locatie passen, met het vinkje "Toon ook systemen die niet bij de locatie passen" (standaard uit). De locatie komt uit de naam van de hoofdgroep (bevat "buiten" of "binnen", zoals bij wisselen); zegt die niets, dan uit het systeem van de regel; is dat "beide" of onbekend, dan is er geen filter en geen vinkje. Alleen systemen met de eenheid van de regel. Onder de lijst staat hoeveel systemen door de locatie en door de eenheid niet getoond worden. Het systeem van de regel staat grijs bovenaan met "systeem van nu" en is niet te kiezen. Nieuwe functies: `_optSysLocatie`, `_optSysKeuze`, `_optSysRegelTekst`, `_optSysLijstHtml`, `optSysTeken`, `optSysKies`.
- Geen voorkeuze: er is niets gekozen tot je zelf een systeem aanklikt (`_optMaakCtx.sysId`). Het gekozen systeem is gemarkeerd en staat onder de lijst genoemd, ook als je daarna verder zoekt. Optie maken zonder keuze geeft "Kies eerst een verfsysteem." en schrijft niets.
- Naam van de optieregel (`optMaakBevestig`): bij "Ander verfsysteem" en bij de tweede soort krijgt de nieuwe optieregel de titel van de optie als naam; hoort de regel bij een bestaande optie, dan de titel van die optie. Bij "Hele regel als optie" verandert niets.
- "Geldt voor" (`_optWaar`): bij een alternatief de naam van de basisregel; heeft die geen naam, dan die van de optieregel. Bij een hele regel als optie en bij delen ongewijzigd. Het venster zegt vooraf wat de klant onder de titel leest.
- De tweede soort heet "Zelfde systeem, andere uitvoering" in plaats van "Extra bewerking": in het venster, in de knoptekst van het ruitje, in de lege staat van het blok Opties en in de melding na het maken. De waarde in de code (`kopie`) is gebleven.
- ⧉ "Regels kopiëren naar andere onderdelen" neemt optieregels mee (`executeKopieerRegels`, nieuw: `_kopieerOptiePlan`, `_kopieerOptieInfoHtml`). Elk gekozen doelonderdeel krijgt per optie uit de bron een nieuwe optie met dezelfde titel, omschrijving en soort. Een alternatief hangt aan de kopie van zijn basisregel in het doel; een hele regel als optie gaat mee als optieregel. De app schrijft eerst de nieuwe opties en dan de regels; een nieuwe optie die geen regel heeft gekregen gaat weer weg. Het venster zegt vooraf hoeveel optieregels meegaan, hoeveel opties er per ruimte bijkomen en voor hoeveel ruimten er plaats is.
- Past het niet binnen `OPT_MAX` (8), dan kopieert ⧉ niets, ook de gewone regels niet, en zegt hoeveel opties er nodig zijn en hoeveel plaats er is.
- Optieregels gaan niet mee: naar een doel dat zelf een keuze is (geen optie binnen een keuze, v4.128.0), als de offerte vergrendeld is, als er een keuze is vastgelegd, of als de optie of de basisregel van de optieregel ontbreekt in het brononderdeel. De melding zegt welke van deze het was.
- Versieankers: `APP_VERSION`, welkomstkop, een nieuwe eerste introalinea en de bovenste regel van `RELEASE_HIGHLIGHTS`.

**Afwijkingen van het ontwerp, door Claude ingevuld**
- Het vinkje "N optieregels meekopiëren" in het venster van ⧉ staat standaard aan. De versie van het ontwerp in de projectkennis (bijgewerkt om 20:26 uur, in de bouw pas na de levering gelezen) zei: past het niet binnen de acht, dan staat het vinkje uit en vast. Gebouwd is: het venster zegt vooraf voor hoeveel ruimten er plaats is, en bij Kopieer regels weigert ⧉ alles met de melding hoeveel opties nodig zijn. Reden: of het past hangt af van het aantal ruimten dat je daarna aanvinkt. Met het vinkje uit kopieer je de gewone regels, precies zoals in v4.134.1.
- De melding "opties hebben dezelfde titel" (v4.131.2) is niet aangepast. Dezelfde versie van het ontwerp stelt voor haar alleen te tonen als ook "Geldt voor" gelijk is; dat is aan Gian voorgelegd en nog niet besloten.
- Een meegekopieerde optieregel neemt de stand aan of uit over van de bron. Het ontwerp zei "uit in de basis"; dat is de gewone stand en dan is het resultaat hetzelfde. Staat een optie in de bron aan zonder vastgelegde keuze, dan staat de kopie ook aan.
- De lijst staat op naam gesorteerd (zoals de oude uitklaplijst); het wisselvenster toont de volgorde van de bibliotheek.

**Niet gewijzigd**
- Het venster Verfsysteem wisselen, het dupliceren van een calculatie, de rekenkern, de Edge Function `offerte-accord` en de database. GEMETEN op 12-12-2026 in de bron van `offerte-accord` versie 45 (opgehaald via de Supabase-koppeling): het veld `waar` wordt alleen doorgegeven (`waar: String(o.waar ?? "").trim().slice(0, 300)`), dus de functie hoefde niet mee.
- Posten bij een optie en meetstaatkoppelingen gaan bij ⧉ niet mee.
- ⧉ zonder optieregels in de bron, en met het vinkje uit, schrijft letter voor letter hetzelfde naar de database en geeft dezelfde melding als v4.134.1 (GEMETEN door de test, deel 6).
- In het hele bestand: 27 regels gewijzigd of vervallen, 228 nieuw; 2.355.577 bytes (GEMETEN door de poorten).

**Gevolg voor bestaande offertes**
- "Geldt voor" verandert alleen waar een alternatief anders heet dan zijn basisregel. GEMETEN in de database op 12-12-2026 om 20:18 uur (uit het ontwerp): dat zijn de vier alternatieven in `d2dffc19`; daar wordt "… › Glasweefsel" de naam van de basisregel. Een link die al gemaakt is houdt zijn tekst.
- Opties met dezelfde titel: het blok Opties meldt al sinds v4.131.2 dat opties dezelfde titel hebben. Na ⧉ met opties staat die melding er dus; "Geldt voor" noemt per optie de ruimte.

**Getest**
- `test_optievenster_v4.135.0.js` (Node, de app in een eigen vm-context met een nagebootste pagina en database, v4.134.1 ernaast): 127 controles, 127 goed. Aanroep: `node test_optievenster_v4.135.0.js <index.html v4.134.1> <index.html v4.135.0>`, met `test_keuzes_laad.js` en `test_keuzes_fixture.js` in dezelfde map.
  - Deel 1 en 2: de lijst (binnen, buiten, beide, eenheid, zoeken, vinkje, locatie onbekend), de opmaak, geen voorkeuze, kiezen. Deel 3: de naam van de optieregel per soort en bij een bestaande optie. Deel 4: "Geldt voor", met het document en de tabel van de link naast v4.134.1. Deel 5: de nieuwe naam. Deel 6: ⧉ zonder optieregels naast v4.134.1. Deel 7: ⧉ met optieregels, het maximum, een doel dat zelf een keuze is, vastgelegde keuze, vergrendeld, een alternatief dat vóór zijn basisregel staat, twee opties in één ruimte, een weigerende database, dubbel klikken. Deel 8: welke functies nieuw en gewijzigd zijn, en dat de bedragen gelijk zijn aan v4.134.1.
- Tegenproef: 30 van de 30 keer valt de test om als de app opzettelijk stuk wordt gemaakt (onder meer: filter uit, voorkeuze terug, naam terug, "Geldt voor" terug, alternatief niet gekoppeld, kopie bij de optie van de bron, maximum niet bewaakt, optie binnen een keuze, posten mee).
- De bestaande optietests, elk gedraaid op v4.134.1 en op v4.135.0:
  - `test_keuzes_v4.128.0.js`: 189 van 189 op v4.134.1; op v4.135.0 188, met één andere verwachting: "venster optie maken: drie nieuwe namen" verwacht `Extra bewerking`.
  - `test_posten_v4.129.0.js`: 69 van 69 op beide.
  - `test_optieregel_v4.129.1.js`: 23 van 23 op v4.134.1; op v4.135.0 22, met één andere verwachting: "gewone regel: gelijk aan v4.129.0 op het ruitje na" vergelijkt de regel letterlijk en ziet de nieuwe knoptekst van het ruitje.
- Poorten: de inline scripts ontleden zonder fout, div- en scripttagbalans gelijk aan v4.134.1, CSS ongewijzigd, de vier ankers en de eerste introalinea op v4.135.0.

**Niet getest**
- **In de echte browser met de echte database.** Af is het pas na de proef van Gian: een optie maken in een hoofdgroep Binnen, en ⧉ naar een tweede ruimte.
- `test_online_v4.131.2.js` is niet gedraaid: de werkruimte van deze sessie weigerde het script uit te voeren. VERMOEDEN: de verwachtingen daarin over "Geldt voor" veranderen niet, omdat optieregel en basisregel in de testgegevens dezelfde naam hebben; te beslissen door de test te draaien.
- Het venster op de iPad. De nagebootste pagina kent geen echte keuzelijsten en geen opmaak: hoe de lijst eruitziet is niet gezien, alleen welke HTML er staat.

**Open**
- Na het vastleggen van een keuze staat de optieregel aan en heet hij naar de titel van de optie. AANNAME: die naam komt dan op de werkbon en in de samengestelde tekst bij Werkzaamheden; niet nagegaan in deze bouw.
- Uit het ontwerp, niet in deze bouw: het prijsverschil per systeem ten opzichte van het systeem van nu, de volgorde van de drie soorten in het venster, en de twee open punten bij Werkzaamheden uit v4.134.1.

---

## v4.134.1 — Werkzaamheden uit de calculatie: de regelnaam staat altijd in het kopje (2026-12-11)

Gebouwd op v4.134.0, live opgehaald van GitHub op 11-12-2026 om 19:37 en 19:52 uur en opnieuw vlak voor het klaarzetten (2.332.848 bytes, elke keer identiek aan de levering van die avond). Alleen `index.html` en een nieuw testbestand. Geen SQL, geen Edge Function.

**Aanleiding**
- Gian, 11-12-2026, bij zijn eerste proef in de echte app: "wacht, dit wordt niet genoemd", met een schermafbeelding van de regel Gevelvlakken. GEMETEN in de database kort na 19:47 uur: calculatie `6ba0cecf` (concept) heeft hoofdgroep Buiten, onderdeel Voorgevel en één regel Gevelvlakken (127 m², systeem Gevelvlakken geprofileerd). De samengestelde tekst had als kopje alleen "Voorgevel".
- Zijn vraag vlak daarvoor: kan de sectie Onderdelen ("Welke onderdelen worden behandeld?") vervallen nu de werkzaamheden per onderdeel beschreven staan?
- Oorzaak: ontwerpbesluit 4 van 9-12-2026 (het kopje is het onderdeel; de regelnaam erbij alleen als regels binnen één onderdeel een verschillende tekst hebben). GEMETEN in vier calculaties (6ba0cecf en de drie van de proef bij v4.134.0: 13fb, 177e, 3283): het onderdeel is steeds de plek (Voorgevel, Slaapkamer, Trappenhuizen) en de regel het bouwdeel (Gevelvlakken, Plafond, Daklijst). Bij één regel, of bij regels met dezelfde tekst, stond dus nergens wat er geschilderd wordt.
- Besluit Gian 11-12-2026 ("graag"): de regelnaam staat altijd in het kopje.

**Gewijzigd**
- `_wkcSamenstellen`: de naam van de regel staat altijd achter het onderdeel (`Voorgevel: Gevelvlakken`). Regels met dezelfde tekst in één onderdeel: de namen achter elkaar (`Slaapkamer: Plafond en Wanden`). Onderdelen met dezelfde tekst en dezelfde regelnamen: samen voor de dubbele punt (`Slaapkamer en Gang: Plafond en Wanden`); dezelfde namen in een andere volgorde of met een andere hoofdletter tellen daarbij als gelijk. Verschillen de namen per onderdeel: per onderdeel, met een puntkomma ertussen (`Woonkamer: Plinten; Hal: Plinten en kozijnen`).
- Ongewijzigd in die functie: een lege regelnaam en een naam gelijk aan het onderdeel voegen niets toe; de hoofdgroep komt ervoor als dezelfde onderdeelnaam onder meer hoofdgroepen voorkomt; regels met precies dezelfde tekst staan samen onder één kopje.
- Versieankers: `APP_VERSION`, welkomstkop, een nieuwe eerste introalinea en de bovenste regel van `RELEASE_HIGHLIGHTS`.

**Niet gewijzigd**
- De zinnen, de percentages, het aaneenrijgen, het blok in het Offerte-blok, de meldingen, Bewerkingen en de database. Een offerte zonder het blok "Uit de calculatie" is letter voor letter gelijk aan v4.134.0 (GEMETEN door de test, A3 tot en met A10). Met het blok verschilt het document alleen in het kopje (A12 en A12b).
- In het hele bestand: 9 regels gewijzigd, 6 nieuw, 0 vervallen (GEMETEN door de poorten); 2.334.780 bytes.

**Gevolg voor bestaande offertes**
- Het kopje verandert in elke offerte die het blok volgt, zolang er geen link is gemaakt. GEMETEN 11-12-2026 om 20:00 uur: één calculatie heeft het blok (6ba0cecf, concept, niet met de hand aangepast).
- Een tekst die onder v4.134.0 met de hand was aangepast zou na deze versie "de calculatie is gewijzigd" melden, omdat de samengestelde tekst waarmee hij wordt vergeleken een ander kopje heeft. Zo'n offerte bestaat niet (zelfde meting).

**De sectie Onderdelen**
- Niet gewijzigd en niet weggehaald. Met de regelnaam in het kopje staat elk bouwdeel bij zijn werkzaamheden; wie het blok gebruikt kan de sectie Onderdelen per offerte uitzetten met het vinkje. Daar is niets voor gebouwd.
- Beperking, uit de code gelezen (`_wkcBasisRegels`): een regel zonder verfsysteem (geen stappen) of zonder hoeveelheid komt niet in de samengestelde tekst, en de Controleer-knop meldt dat niet. De lijst bij Onderdelen kon zo'n post wel noemen.

**Getest**
- `test_klanttekst_v4.134.1.py`, de opvolger van de test van v4.134.0 (Playwright op de echte index.html, met v4.134.0 ernaast): 154 controles, 154 goed. Aanroep: `python3 test_klanttekst_v4.134.1.py <index.html v4.134.1> <index.html v4.134.0> <map met bibliotheken>`.
  - Nieuw: C19 (de proef van Gian: één onderdeel, één regel), C20 (drie ruimtes met plafond en wanden), C21 (andere volgorde, andere hoofdletter), C22 (de regel heet als het onderdeel), C23 (regel zonder naam), C24 (vier regels, drie met dezelfde tekst), A12 en A12b (naast v4.134.0 verschilt alleen het kopje, in het HTML-document en in de PDF).
  - Aangepast aan de nieuwe regel: de verwachte kopjes in A, C, D, E en I. Elke nieuwe verwachting is vooraf uit de regel afgeleid, niet overgenomen van wat de app teruggaf; de eerste run gaf 154 goed.
- Tegenproef: 27 van de 27 keer valt de test om als de app opzettelijk stuk wordt gemaakt. Daaronder het terugdraaien van deze wijziging (23 controles vallen dan om) en zes andere fouten in het kopje.
- Poorten: 22 van 22 (`node --check`, tagbalans, CSS ongewijzigd, de vier ankers en de eerste introalinea op v4.134.1, geen regel vervallen).
- Op echte gegevens (structuur en percentages uit de database, door de samensteller van v4.134.1): 6ba0cecf geeft "Voorgevel: Gevelvlakken"; 177e krijgt ": Plafond en Wanden" achter zijn ene kopje; 13fb (2 kopjes) en 3283 (13 kopjes) blijven gelijk. In alle vier zijn de alinea's letter voor letter gelijk aan v4.134.0.

**Niet getest**
- **In de echte browser met de echte database.** Af is het pas als Gian in zijn proefcalculatie "Voorgevel: Gevelvlakken" boven de tekst leest: in het blok, in het voorbeeld en in het document.
- De iPad, de leescontrole en Craft met de nieuwe tekst. De andere testsets zijn niet opnieuw gedraaid. `test_klanttekst_v4.134.0.py` hoort bij v4.134.0 en verwacht de oude kopjes.

**Open**
- Dezelfde bewerking eerst gedeeltelijk en dan volledig geeft twee bijna gelijke zinnen achter elkaar ("Waar nodig brengen wij een laag gevelverf aan. Wij brengen een laag gevelverf aan."). Gezien in de proef van Gian en in het systeem Plafond glad stucwerk. Niet aangepast.
- Een regel zonder verfsysteem of zonder hoeveelheid staat niet in de tekst en wordt niet gemeld (zie hierboven).
- `klantzin_01_bewerkingen.sql` staat in de hoofdmap van de repo in plaats van in `sql/` (GEMETEN 11-12-2026, 19:37 uur). Geen gevolg voor de werking.

## v4.134.0 — Werkzaamheden in de offerte uit de calculatie: een klantzin per bewerking (2026-12-11)

Gebouwd op v4.133.0, live opgehaald van GitHub op 11-12-2026 om 17:41, 18:43 en 19:03 uur en opnieuw vlak voor het klaarzetten (2.295.938 bytes, elke keer identiek). De projectkopie stond op v4.128.0 en is niet gebruikt. `index.html`, een SQL-bestand (`sql/klantzin_01_bewerkingen.sql`, staat al live) en een nieuw testbestand. Geen Edge Function. Dit is de bouw van het ontwerp `claude/Ontwerp_Klanttekst_bewerkingen.md` van 9-12-2026.

**Aanleiding**
- Gian, 9-12-2026: de beschrijving van het werk in de offerte maakt hij nu met de hand, per offerte, uit bibliotheekteksten die hij bijschaaft. "Zo kan een beschrijving die ik nu nog handmatig maak nooit meer uit de pas lopen met de berekening."
- De regel van 13-11-2026 blijft: de technische opbouw van een verfsysteem hoort niet op de offerte. Een vertaling voor de klant mag wel.
- Gian, 11-12-2026: de lijst met klantzinnen nagelopen, drie opmerkingen geplaatst, en "ja" op drie keuzes: (1) twee gelijke zinnen direct na elkaar worden "twee lagen"; (2) hele zinnen worden aaneengeregen, hooguit drie per zin; (3) de offerte volgt de klantzin uit de bibliotheek tot de link wordt gemaakt, daarna ligt de tekst vast in de PDF.

**Eerst gemeten (11-12-2026, database schilders-calc via de Supabase-koppeling)**
- GEMETEN: 49 verfsystemen, 278 stappen, 556 bewerkingen, waarvan 88 in een verfsysteem.
- GEMETEN, het open punt uit het ontwerp ("hoe vaak staat een bewerking op 0?"): in de calculaties van de laatste 120 dagen (100 calculaties, 72 met regels) staan 2185 stappen op regels met een hoeveelheid. Daarvan 324 op 0 (in 50 calculaties), 781 tussen 0 en 100 (in 56 calculaties), 974 op 100 en 106 boven 100. De vorm "waar nodig" is dus geen uitzondering maar ruim een derde van alle stappen.
- GEMETEN: in die calculaties heeft elke stap een bewerking die nog in de bibliotheek staat (0 zonder, 0 verdwenen). Vijf stappen gebruiken een bewerking die in geen enkel verfsysteem zit: `Schrapen` (m¹, Hout buiten) en `Aanbrengen duplex behang`. Die twee hebben ook een klantzin gekregen.
- GEMETEN: in 29 van de 49 systemen staat dezelfde bewerking meer dan één keer. In 7 van de 12 systemen met `Plamuren 2k` staat geen `Schuren plamuur`. `Plaatselijk plamuren` en `Schuren plamuur` staan in alle 7 systemen samen.
- GEMETEN: de systemen `Balkon onderkant` en `Balkon onderkanten` hebben elk twee stappen zonder bewerking.
- GEMETEN in drie echte calculaties van de laatste weken: tot acht stappen achter elkaar op 25 of 50%. Zie "Gewijzigd ten opzichte van het ontwerp".

**Gebouwd**
- **Klantzin per bewerking.** Elke bewerking heeft drie nieuwe velden: de zin voor de klant bij 100% of meer (een hele zin die met Wij begint), de vorm "waar nodig" voor een percentage tussen 0 en 100 (een zinsdeel met het werkwoord voorop, zonder punt), en "deze zin noemt ook het werk van" (de hulpbewerking die in de zin al is meegenomen, zoals `Schuren plamuur` bij `Plaatselijk plamuren`). Beheren op het tabblad **Bewerkingen** met het vinkje **Klantzinnen tonen**: onder elke bewerking staan dan de twee zinnen en de verwijzing. Staat het vinkje uit, dan is het scherm zoals het was.
- **Het blok "Uit de calculatie".** In het Offerte-blok, sectie **Werkzaamheden**, heeft de keuzelijst van een blok een nieuwe keuze: **⚙ Uit de calculatie (samengesteld)**. Standaard is ze niet gekozen; een nieuwe offerte begint met de bibliotheektekst, zoals altijd. De keuze kan in één blok van die sectie staan en in geen andere sectie. Andere blokken in de sectie (een bibliotheektekst over houtrot bijvoorbeeld) blijven gewoon werken en staan in de volgorde van de blokken in het document.
- **De samensteller** (`_wkcSamenstellen`). Per regel van de calculatie, in de volgorde van de stappen: een bewerking op 0 vervalt; tussen 0 en 100 de vorm "waar nodig"; op 100 of meer de hele zin (110 en 120 zijn een toeslag, geen ander werk); zonder klantzin wordt de bewerking nooit genoemd, en nooit valt de interne naam ervoor in de plaats. Hele zinnen worden aaneengeregen, hooguit drie per zin en zo gelijk mogelijk verdeeld ("Wij reinigen de ondergrond en schuren het houtwerk machinaal."). Opeenvolgende vormen "waar nodig" worden één zin ("Waar nodig plamuren wij beschadigingen, schuren wij deze glad en brengen wij een grondlaag aan."), hooguit vier delen per zin. Dezelfde zin twee keer direct na elkaar wordt één zin met "twee lagen" ("een grondlaag" wordt "twee grondlagen"); staat er iets tussen, dan blijft de volgorde staan. Een zin waar al "en" in staat, of die niet met Wij begint, blijft een eigen zin. Percentages staan nooit in de tekst.
- **Kopjes.** Regels met precies dezelfde tekst staan samen onder één kopje. Het kopje is het onderdeel ("Woonkamer en Hal"). Verschillen regels binnen een onderdeel, dan staat de naam van de regel erbij ("Woonkamer en Hal: Plinten"). Komt dezelfde onderdeelnaam onder meer hoofdgroepen voor, dan staat de hoofdgroep ervoor ("Binnen › Woonkamer"). Een regel zonder naam geeft nooit een leeg kopje. In het document en de PDF staat het kopje vet boven zijn tekst; in de PDF blijft een kopje nooit alleen onder aan een pagina staan.
- **De basis, zonder opties.** De tekst beschrijft dezelfde regels als het kostenoverzicht: de basisuitvoering. Optieregels en delen die als optie worden aangeboden doen niet mee, ook niet als de klant ze gekozen heeft; die houden hun eigen omschrijving. Uitgezette regels, regels zonder hoeveelheid en regels zonder stappen doen niet mee.
- **Volgen tot je aanpast.** De tekst wordt nergens vastgelegd: hij wordt bij elk gebruik (het blok, het voorbeeld, het document, de PDF, de leescontrole, Craft) opnieuw samengesteld uit de percentages van dat moment en de klantzinnen van dat moment. Pas je de tekst in het blok met de hand aan, dan ligt jouw tekst vast (`blok.tekst`), met de samengestelde tekst van dat moment erbij (`blok.basis`). Het blok toont dan het label **aangepast** en de knop **↺ Samengesteld**. Verandert de calculatie daarna, dan blijft jouw tekst staan en waarschuwt de app: één melding onder in beeld, een rood vak in het blok met de tekst zoals de calculatie hem nu samenstelt, en een punt in de controle. Pas je jouw tekst daarna opnieuw aan, dan geldt dat als gezien.
- **Een lege regel begint een nieuw stuk.** In de tekst van dit blok is de eerste regel van elk stuk het kopje. Dat geldt ook voor een tekst die je zelf typt: één regel is gewone tekst, een stuk van meer regels krijgt zijn eerste regel vet, een opsomming met streepjes blijft een opsomming.
- **Controleer** (alleen als het blok gekozen is en de sectie aan staat): een bewerking die aan staat maar geen klantzin heeft, bij naam en met de vorm die ontbreekt; een hulpbewerking die aan staat terwijl de bewerking waar ze bij hoort op 0 staat of ontbreekt (het werk is dan gerekend en staat niet in de tekst), met de plek; het blok levert geen tekst op; de tekst is aangepast en de calculatie is daarna gewijzigd; ter overweging: de tekst is aangepast, en: er staat nog een andere tekst in de sectie. Dezelfde punten staan in het blok zelf, bij het vak.
- **Opslaan van een klantzin** gaat als een gerichte schrijfopdracht van alleen die ene kolom (`updBewKlant`). De gewone opslag van een bewerking (`_mapBewToDB`) noemt de drie kolommen bewust niet: een scherm dat al langer open staat kan de zinnen zo niet met een oude stand overschrijven, en v4.133.0 en ouder raken ze niet. Dupliceren van een bewerking neemt de zinnen mee; verwijderen van een hulpbewerking maakt de verwijzingen ernaar leeg (de database doet dat zelf).
- Versieankers: `APP_VERSION`, welkomstkop, een nieuwe eerste introalinea en de bovenste regel van `RELEASE_HIGHLIGHTS`.

**Database (live gezet op 11-12-2026 via de Supabase-koppeling, migratie `klantzin_01_bewerkingen`, versie `20261211175807`)**
- Drie kolommen op `bewerkingen`: `klantzin` (text), `klantzin_waar_nodig` (text) en `klantzin_dekt` (uuid, verwijst naar `bewerkingen.id`, wordt leeg als die bewerking verdwijnt). Geen nieuwe tabel; de kolommen vallen onder de bestaande rijbeveiliging.
- De startvulling: 85 zinnen uit de lijst die Gian op 11-12-2026 heeft nagelopen (88 bewerkingen in een verfsysteem, waarvan 5 hulpbewerkingen bewust zonder eigen zin, plus de 2 van hierboven) en 9 verwijzingen. De startvulling draait alleen de eerste keer: heeft al een bewerking een klantzin, dan slaat het bestand haar over. Wat Gian daarna aanpast of leegmaakt komt dus nooit terug.
- GEMETEN na het draaien: 85 bewerkingen met een zin, 85 met de vorm "waar nodig", 9 verwijzingen, 45 verschillende zinnen; alle 5 bewerkingen in een systeem zonder eigen zin worden door een andere zin genoemd. De md5 van alle zinnen in de database (`f1fabad43a72e2c50c766df9eeb9584b`) is gelijk aan die van de lijst waaruit het bestand is gemaakt.
- Het bestand hoeft niet opnieuw gedraaid te worden. Het is idempotent en heeft een projectguard.

**Opmerkingen van Gian bij de lijst, verwerkt (11-12-2026)**
- `Plamuren 2k` ("mag je wel altijd doen"): het gladschuren staat nu altijd in de zin, ook in de systemen zonder `Schuren plamuur`.
- `Behang verwijderen stelpost`: "(stelpost)" staat in de zin, zoals in de bibliotheektekst Behangwerk.
- `Reinigen muurverflaag hogedruk` in het binnensysteem `Plafond glad stucwerk` ("binnen doen wij niet aan hogedrukreiniging"): de eerste stap van dat systeem is op 11-12-2026 's avonds vervangen door `Reinigen` (Algemeen, m²), na een "ja" van Gian op de vraag. Via de Supabase-koppeling, één rij in `verfsysteem_stappen`. Het systeem rekent voor het reinigen nu 5 minuten per m² in plaats van 10 (GEMETEN). Bestaande calculaties houden hun eigen stappen: 17 regels gebruiken dit systeem en 15 daarvan hebben de hogedrukstap nog (GEMETEN); die veranderen niet vanzelf. Geen binnensysteem gebruikt de hogedrukstap nog (GEMETEN).

**Gewijzigd ten opzichte van het ontwerp**
- **Een keuze in de lijst van het blok, geen apart schakelaartje.** Het ontwerp sprak van een nieuw blok dat standaard uit staat. Het is een keuze in de bestaande keuzelijst geworden: zo vervangt het de bibliotheektekst van dat blok (geen dubbele beschrijving) en kan er een tweede blok met een bibliotheektekst naast blijven staan.
- **De verwijzing "noemt ook het werk van" is nieuw.** Het ontwerp gaf een hulpbewerking alleen een lege zin. De controle "hoofdbewerking op 0, hulpbewerking aan" kan dat niet weten zonder te weten welke zin het werk noemt.
- **"Waar nodig": hooguit vier delen per zin.** Het ontwerp zei: opeenvolgende vormen worden altijd één zin. In echte calculaties (GEMETEN, zie boven) gaf dat één zin van negen delen. Nu begint na vier delen een nieuwe zin, weer met "Waar nodig"; de delen van één bewerking blijven bij elkaar. Terug naar altijd één zin: `WKC_MAX_WN` op 99.
- **De klantzin reist niet mee in de regel.** Hij wordt opgezocht in de bibliotheek van nu, op het id van de bewerking (besluit 11-12-2026: volgen tot de link). De regelstappen in de database hebben er geen kolom voor en hebben die ook niet nodig.
- **Kopje:** heeft één onderdeel de regelnaam nodig en heten de regels in alle onderdelen van dat stuk hetzelfde, dan staat de naam één keer achter de onderdelen. Zo gekozen na de proef met een echte calculatie, waar het kopje anders "A: naam; B; C: naam; D" werd.

**Niet gewijzigd**
- Een offerte zonder het blok: het HTML-document, de PDF-opbouw, de PDF-tekst, het voorbeeld, de controle, de leescontrole en de tekst naar Craft zijn letter voor letter gelijk aan v4.133.0 (in de test vergeleken, zonder en met een optie). In het Offerte-blok is alleen de ene keuze in de lijst van Werkzaamheden erbij.
- De rekenkern, de prijstabel, de opties, het onderhoudsplan, de planbrief, alle Edge Functions, de klantpagina, de sectie Onderdelen en de bibliotheek met offerteteksten.
- De CSS. In het hele bestand zijn 11 regels gewijzigd en 529 regels nieuw; er is geen regel vervallen (GEMETEN). Het bestand is 2.332.848 bytes.

**Getest**
- `test_klanttekst_v4.134.0.py`: 147 controles, 147 goed. Aanroep: `python3 test_klanttekst_v4.134.0.py <index.html v4.134.0> <index.html v4.133.0> <map met bibliotheken>` (Playwright met Chrome of Chromium; eenmalig `npm install @supabase/supabase-js@2 pdfmake@0.2.20 pdf-lib@1.17.1` in die map; `pdftotext` voor het lezen van de PDF).
  - De echte index.html draait in Chrome. De pagina, de bibliotheken en elke aanroep van Supabase zijn onderschept; er is niets naar de echte database gegaan.
  - Zonder het blok gelijk aan v4.133.0 (zie boven). De samensteller zin voor zin: het voorbeeld uit het ontwerp letterlijk, 0 / tussen / 100 / 110 / 120, lagen, de volgorde, de verdeling over zinnen, een ontbrekende zin, een verdwenen bewerking, de hulpbewerking. De kopjes in acht situaties. Opties: niet gekozen, gekozen, ander verfsysteem, een onderdeel als optie. Het blok met echte klikken: kiezen, de tekst loopt mee na een wijziging via de echte handler `updRegelStap`, aanpassen, waarschuwen, terugzetten, en wat er wordt opgeslagen. Het document, de echte PDF (tekst teruggelezen met `pdftotext`), het voorbeeld, de leescontrole en Craft. De controle. Bewerkingen: tonen, wijzigen, leegmaken, de verwijzing, wat er naar de database gaat, een weigerende database, dupliceren, verwijderen.
  - Een link maken van begin tot eind met de echte `_accordNieuweLink`: de PDF die voor de klant wordt opgeslagen bevat het kopje en de samengestelde tekst; in de calculatie wordt de tekst daarbij niet vastgelegd; een klantzin die daarna wijzigt komt in een nieuw document en niet in de opgeslagen PDF.
  - Snelheid, GEMETEN: 320 regels met 8 stappen samenstellen kost 3 tot 6 ms, het Offerte-blok tekenen 5 tot 8 ms.
- Tegenproef: 21 regels één voor één opzettelijk stukgemaakt (100 telt als waar nodig, 0 vervalt niet, de interne naam valt in, de eigen tekst wordt overschreven, opties doen mee, de gewone opslag schrijft de zin mee, geen waarschuwing, het percentage in de tekst, enzovoort); de test viel 21 van de 21 keer om.
- Database, lokaal in Postgres 16 op een nabouw van `bewerkingen` met de live gemeten kolommen: 26 controles, 26 goed. Eerste keer 85 gevuld; tweede keer niets gewijzigd; een eigen aanpassing en een bewust leeggemaakte zin blijven staan; een verwijderde hulpbewerking maakt de verwijzing leeg; een update zonder de kolommen laat de zin staan; verkeerd project stopt; een dubbele sleutel stopt zonder iets te vullen; een verdwenen bewerking wordt overgeslagen en gemeld. SQL-syntaxis met pglast.
- De samensteller op alle 49 verfsystemen, met de stappen en percentages uit de database (md5 gecontroleerd) en de zinnen uit de database: de lijst staat als tabblad "49 systemen" in de sheet *Concept klantzinnen bewerkingen*. 49 systemen leveren 39 verschillende teksten; geen enkel systeem blijft zonder tekst; bij 3 systemen staat een opmerking.
- De samensteller op de structuur van drie echte calculaties van de laatste weken (md5 gecontroleerd, alleen gelezen): buitenwerk met percentages, binnenwerk met zes opties, en een calculatie met vijftien regels binnen en buiten. Hieruit kwamen de grens van vier delen en het kopje.
- Poorten: `node --check` op het inline scriptblok; balans van div, section, script, details, table, select, label, span, tr, td, optgroup en strong gelijk aan v4.133.0; de CSS is ongewijzigd; de vijf ankers op v4.134.0.
- Op het oog bekeken: schermafbeelding van het blok (volgend en aangepast met waarschuwing), van de klantzinnen bij Bewerkingen en van de eerste pagina van de PDF.

**Niet getest**
- **In de echte browser, met de echte database.** Af is het pas als Gian in een echte calculatie het blok kiest, de tekst leest, een percentage wijzigt en de tekst ziet meelopen, de PDF bekijkt, en bij Bewerkingen een zin wijzigt en die na verversen nog ziet staan.
- De leescontrole (Edge Function `offerte-leescontrole`) en de export naar Craft met de nieuwe tekst: de app geeft de tekst mee (in de test gezien), wat die diensten ermee doen is niet gedraaid.
- De iPad. Het blok gebruikt de bestaande keuzelijst en het bestaande tekstvak; de rij met klantzinnen bij Bewerkingen is drie kolommen breed.
- De bestaande testsets zijn niet opnieuw gedraaid.

**Bewust niet gedaan, of open**
- De zinnen zijn een eerste versie. Wat de offerte zegt is zo rijk als de bewerkingen in het systeem: een systeem met alleen twee lagen muurverf geeft "Wij brengen twee lagen muurverf aan." De bibliotheekteksten van nu zeggen soms meer dan er gerekend is.
- Bij veel regels met eigen percentages worden het veel kopjes: de grootste calculatie uit de proef (vijftien regels) gaf er dertien. Dat volgt uit het besluit "kopje per onderdeel, regelnaam erbij als regels verschillen"; opnieuw bekijken na een paar echte offertes.
- In bestaande calculaties met het systeem `Plafond glad stucwerk` staat de hogedrukstap nog (15 regels, GEMETEN); alleen de bibliotheek is aangepast. Wie zo'n calculatie opnieuw gebruikt, vervangt de stap daar zelf.
- `Balkon onderkant` en `Balkon onderkanten` hebben twee stappen zonder bewerking; `Behangwerk` onder Steenachtig binnen eindigt op inlijmen, zonder behang. Niet aangeraakt.
- De sectie Onderdelen is niet veranderd (voorstel uit het ontwerp: opnieuw bekijken na een paar echte offertes).
- De handleiding van de vraagbaak (`app_help_kb`) kent dit nog niet. `Kolommen.csv` en `DATADICTIONARY_SchildersCalc.md` kennen de drie kolommen nog niet.

## v4.133.0 — Een week of maand reserveren bij een offerte (2026-12-06)

Gebouwd op v4.132.2, live opgehaald van GitHub op 6-12-2026 om 15:41 uur en opnieuw om 15:59 uur vlak voor het klaarzetten (2.263.069 bytes, beide keren identiek). De projectkopie stond op v4.128.0 en is niet gebruikt. `index.html`, een SQL-bestand (`accord_06_reservering.sql`, staat al live) en een nieuw testbestand. Geen Edge Function. Dit is stap 1 van het ontwerp `claude/Ontwerp_Periodereservering_offerte.md`; stap 2 (het planbord) is planning.html v0.33.0, stap 3 (de akkoordpagina) is nog niet gebouwd.

**Aanleiding**
- Gian, 3-12-2026: bij een offerte zegt hij de klant een week of maand toe, die 14 dagen voor de klant vrij blijft. Die belofte moet in de offerte staan en in de planning terug te zien zijn, zodat hij zicht heeft op de uren die nog in lopende offertes zitten.
- Besluiten van 3 en 6 december staan in het ontwerp. De planning toont reserveringen sinds v0.33.0 (6-12-2026), tot nu toe alleen vier proefrijen.
- Gian, 6-12-2026, "bouw maar" op drie keuzes: (1) de 14 dagen tellen vanaf de offertedatum, niet vanaf de verzenddatum; (2) de keuze staat bij Offerte-instellingen, naast Offertedatum en Geldig tot; (3) de zin komt erbij, onder de eigen planningtekst.

**Eerst gemeten (6-12-2026)**
- GEMETEN in de database: de PDF wordt gemaakt bij het maken van de link, de mail gaat soms later. Van 83 links die in 90 dagen vanuit de app gemaild zijn, gingen er 5 op een andere dag weg dan de link gemaakt is; via later versturen (de wachtrij) gingen er 3 weg. Eén van de vier proefrijen is zo'n geval (link 1 december, mail 2 december). "Verzenddatum + 14" is bij het maken van de PDF dus nog niet bekend; vandaar keuze 1.
- GEMETEN in de database: van 96 links in 90 dagen (offertes en onderhoudsplannen samen) zijn er 13 niet vanuit de app gemaild, en geen daarvan is door een klant geopend. "Gemaild vanuit de app" dekt dus wat er echt de deur uit gaat.
- GEMETEN in de database: de uren van de vier proefrijen zijn werkdagen werkelijk × schilders × uur per dag (Kollee 3,15 × 2 × 3 = 18,9).
- GEMETEN in de bron van `offerte-verzenden` (functieversie 38, via de Supabase-koppeling): na een geslaagde mail zet de functie `gemaild_op` op de link, voor direct versturen en voor de wachtrij; de trigger `trg_eerst_gemaild_op` legt daarbij het stempel van de eerste mail vast.
- GEMETEN in de database: het planningblok is vrije tekst ("We plannen de werkzaamheden in overleg met u in. Dat kan vanaf …"); Gian vult daar ook "8 maart 2027" of "eind juni 2027" in, preciezer dan een week of maand. Daarom blijft die tekst staan.

**Gebouwd**
- **Offerte-instellingen, vak Periode reserveren.** Geen, een week of een maand; daarna de week (78 weken vooruit, met weeknummer en dagen) of de maand (24 maanden vooruit), en de uren. De uren zijn voorgevuld uit de calculatie: werkdagen werkelijk × schilders × uur per dag van de basis zonder opties (`_resvBasisUren`; staat er een optie aangevinkt, dan rekent `_optMetStand` de basis apart uit). Overschrijven kan; leegmaken haalt het getal weer uit de calculatie. Onder het vak staat de zin zoals hij in de offerte komt. De keuze staat in `offerte_config.reservering` (`soort`, `van`, `uren`). De kop van het blok noemt de reservering.
- **De zin in de offerte.** Onder *Wanneer kunt u ons verwachten?* komt een eigen alinea, na de eigen planningtekst: "Wij reserveren maart 2027 voor u tot en met 20 december 2026. Daarna kunnen wij deze periode niet meer toezeggen." Bij een week: "week 5 van 2027". De datum is de offertedatum plus 14 dagen (`RESV_DAGEN`). De zin staat in het HTML-document, de PDF, het voorbeeld en de teksten van de leescontrole. De tekst van de zin staat vast in de code (`RESV_ZIN_SLOT`).
- **Op de link.** Bij het maken van een accordeerlink gaat de reservering mee in de nieuwe kolom `offerte_accorderingen.reservering`: soort, van, tot, uren, `vervalt_op` en het account. Precies wat in de PDF van die link staat. Niet in `snapshot`: die gaat naar de klantpagina, en de uren zijn intern.
- **In de planning, door de database.** De trigger `trg_reservering_bij_verzenden` (functie `fn_reservering_bij_verzenden`, `sql/accord_06_reservering.sql`) zet één rij in `plan_reserveringen` zodra een offertelink met een reservering voor het eerst gemaild is. De app schrijft die tabel zelf niet. Zo werkt het ook bij later versturen, waar de app niet bij open staat. `verzonden_op` is de dag van de mail (onze tijd), `vervalt_op` komt van de link. De trigger vangt elke fout en houdt het verzendstempel nooit tegen.
- **Daarna ligt het vast.** Staat er voor de calculatie een rij in `plan_reserveringen`, dan gaan de velden dicht en toont elk nieuw document de periode en datum van die rij. Een V2 of een langere geldigheid verandert niets (besluit 2); de trigger zet per calculatie nooit een tweede rij. Is de datum voorbij of is de rij in de planning weggehaald, dan staat de zin niet meer in een nieuw document en draagt een nieuwe link geen reservering. Uitzondering: de calculatie staat op geaccepteerd en het akkoord kwam op een link met de zin; dan blijft het document gelijk aan wat getekend is.
- **Stoppen vóór de link.** Geen link en geen PDF als bij een gekozen periode: het blok Planning uit staat, er geen uren zijn, de periode in het verleden ligt, of de stand in de planning niet gelezen kan worden (ook als de kolom `reservering` zou ontbreken). Die vier stoppen vóór de versievraag, dus er is dan niets gewijzigd. De vijfde, de datum "tot en met" is al voorbij, stopt pas na de vraag of de offertedatum op vandaag mag (met vandaag als offertedatum is de datum nooit voorbij), vóór de PDF. De reden staat in het venster. Dezelfde punten staan in de controle.
- **Bij het mailen.** Is de datum in de offerte op de dag van versturen (of het ingeplande moment) al voorbij, dan vraagt de app eerst om bevestiging: er komt dan geen reservering in de planning. In het venster Accordeerlink staat bij de link wat er gereserveerd is en of het in de planning staat.
- Versieankers: `APP_VERSION`, welkomstkop, een nieuwe eerste introalinea en de bovenste regel van `RELEASE_HIGHLIGHTS`.

**Database (live gezet op 6-12-2026 via de Supabase-koppeling, migratie `accord_06_reservering`)**
- Kolom `offerte_accorderingen.reservering` (jsonb, leeg toegestaan), functie `fn_reservering_bij_verzenden`, trigger `trg_reservering_bij_verzenden` (after insert or update). GEMETEN na het draaien: kolom aanwezig, de drie triggers op de tabel staan aan (`offerte_accorderingen_prullenbak`, `trg_eerst_gemaild_op`, `trg_reservering_bij_verzenden`), 0 links met een reservering, de vier proefrijen in `plan_reserveringen` ongewijzigd.
- Het bestand hoeft niet opnieuw gedraaid te worden. Het is idempotent en heeft een projectguard.

**Gewijzigd ten opzichte van het ontwerp**
- Besluit 7: `vervalt_op` = offertedatum + 14 dagen (was verzenddatum + 14). Mailt Gian een dag later, dan heeft de klant 13 dagen.
- Contract stap 1: niet de calculatie maar een trigger schrijft de rij, op het moment van de eerste mail.

**Niet gewijzigd**
- Een offerte zonder reservering: het HTML-document, de PDF-opbouw en de PDF-tekst zijn letter voor letter gelijk aan v4.132.2 (in de test vergeleken, zonder en met een optie). De nieuwe rij van een link heeft dan geen veld `reservering`.
- De rekenkern, de prijstabel, de opties, het onderhoudsplan, de planbrief, Craft, alle Edge Functions, de klantpagina, planning.html en de view `plan_reserveringen_actief`.
- Dupliceren neemt de reservering niet mee (de witte lijst `_DUP_CFG_ALTIJD` is niet aangepast).
- De vier proefrijen van 6-12-2026. Ze horen bij calculaties zonder keuze: daar komt geen zin in de offerte, en het vak zegt dat er al een (proef)reservering staat. Ze vervallen op 15, 16 en 17 december.
- In het hele bestand zijn 4 regels gewijzigd en 515 regels nieuw; het is 511 regels langer (GEMETEN met `diff` en `wc`). Het bestand is 2,295,938 bytes.

**Getest**
- `test_reservering_v4.133.0.py`: 107 controles, 107 goed. Aanroep: `python3 test_reservering_v4.133.0.py <index.html v4.133.0> <index.html v4.132.2> <map met bibliotheken>` (Playwright met Chromium; eenmalig `npm install @supabase/supabase-js@2 pdfmake@0.2.20 pdf-lib@1.17.1` in die map; `pdftotext` voor het lezen van de PDF).
  - De echte index.html draait in Chromium. De pagina, de bibliotheken en elke aanroep van Supabase zijn onderschept; er is niets naar de echte database gegaan.
  - Zonder reservering gelijk aan v4.132.2 (document, PDF-opbouw, PDF-tekst). Weeknummers en maandagen tegen de kalender van Python, 2600 dagen, in drie tijdzones. De zin in het HTML-document, in de echte PDF (tekst teruggelezen met `pdftotext`), in het voorbeeld en in de leescontrole. Uren zonder optie, met een niet gekozen en met een aangevinkte optie. Het vak met echte keuzelijsten en wat er wordt opgeslagen. Vast na verzending, de laatste dag, de dag erna, geaccepteerd, weggehaald, een proefrij. Elf redenen om wel of niet te stoppen, waaronder een onbereikbare planning en een ontbrekende kolom.
  - Een link maken van begin tot eind met de echte `_accordNieuweLink`: de rij die naar `offerte_accorderingen` gaat draagt de reservering, de PDF die voor de klant wordt opgeslagen bevat dezelfde zin en datum, de momentopname voor de klantpagina bevat geen uren, en er gaat niets naar `plan_reserveringen`.
  - Het mailvenster met echte klikken: Annuleren op de waarschuwing = geen mail, OK = mail, geen waarschuwing als de datum niet voorbij is.
- Tegenproef: zes regels één voor één opzettelijk stukgemaakt (13 in plaats van 14 dagen, de zin niet in de PDF, de reservering niet op de link, de vaste rij genegeerd, uren van de stand nu, de waarschuwing uit); de test viel elke keer om (13, 4, 1, 7, 2 en 3 controles fout).
- Database, lokaal in Postgres 16 op een nabouw van de drie tabellen met de live gemeten kolommen, constraints en `trg_eerst_gemaild_op`: het SQL-bestand twee keer gedraaid (idempotent), daarna 16 gevallen, 16 goed: geen rij vóór de mail, één rij na de mail met de juiste inhoud, opnieuw mailen en een V2 veranderen niets, middernacht in onze tijd, te laat gemaild, de laatste dag, zes soorten kapotte inhoud (het verzendstempel komt er dan toch), planlink en houtrotlink, weggehaald, lege klant, calculatie verwijderd. De hele keten: de link zoals de app hem in de test maakte is door de lokale trigger gehaald en gaf de juiste rij.
- Poorten: `node --check` op het inline scriptblok; div-, script- en sectionbalans gelijk aan v4.132.2; de CSS is ongewijzigd; de vijf ankers op v4.133.0.
- Op het oog bekeken: schermafbeelding van het vak (keuze en vast) en van de eerste pagina van de PDF.

**Niet getest**
- **In de echte browser, met de echte database en een echte mail.** Af is het pas als Gian bij een proefofferte naar zijn eigen mailadres een maand kiest, de zin in de PDF leest, de offerte mailt, en daarna in het vak "Staat in de planning" ziet en in de planning de strook. De trigger is live gezet maar heeft daar nog geen echte mail gezien.
- Later versturen via de wachtrij met een reservering: de wachtrij gebruikt dezelfde `offerte-verzenden` en hetzelfde stempel (gelezen in de bron), maar is niet echt gedraaid.
- De iPad. Het vak gebruikt gewone keuzelijsten en een getalveld.
- De bestaande testsets zijn niet opnieuw gedraaid.

**Bewust niet gedaan, of open**
- Stap 3: de melding op de akkoordpagina bij een akkoord na de datum, en de taak voor Gian. `offerte-accord` kan `vervalt_op` straks van de link lezen.
- Eén reservering per calculatie, voor altijd. Wil Gian na een verlopen reservering een nieuwe periode toezeggen, dan kan dat nu alleen met een gedupliceerde calculatie of door de oude rij in de database weg te halen.
- De tekst van de zin is niet per offerte aan te passen.
- Een offerte die buiten de app om wordt verstuurd (link gekopieerd in een eigen mail) krijgt geen strook in de planning, ook al staat de zin in de PDF.
- De prullenbak zet een verwijderde calculatie terug zonder haar reservering (de rij in `plan_reserveringen` verdwijnt met de calculatie; bestaand gedrag van v0.33.0).
- Dupliceren neemt de keuze niet mee; bij de kopie kies je opnieuw.

## v4.132.2 — Klant uit Yoobi: de voornaam komt niet meer op de offerte (2026-12-05)

Gebouwd op v4.132.1, live opgehaald van GitHub op 5-12-2026 rond 19:50 uur bij de start en opnieuw om 19:54 uur direct voor het patchen (2.256.249 bytes, beide keren identiek). De projectkopie stond op v4.128.0 en is niet gebruikt. `index.html` en een nieuw testbestand. Geen SQL. De Edge Function `yoobi-klant` is in deze sessie niet gewijzigd: functieversie 41 stond al live.

**Aanleiding**
- Gian, 1-12-2026: op een offerte voor een VvE stond achter t.a.v. de voorletter én de voornaam van de contactpersoon ("de heer R. Ronald P."), en in de aanhef de voornaam ("Geachte heer Ronald P.").
- GEMETEN 5-12-2026 in de live index.html v4.132.1: `_yoobiVulIn` vulde de contactpersoon met `_yoobiSplitContact(naam)`. Die functie krijgt de aaneengeplakte naam, haalt vooraan alleen woorden in hoofdletters weg (voorletters), neemt het laatste woord als achternaam en zet alles ertussen in het tussenvoegsel. Bij "voornaam achternaam" belandt de voornaam dus in het vakje Tussenvoegsel. De test bootst dat na (ijkpunt, onderdeel 1).
- GEMETEN 5-12-2026 via de Supabase-koppeling: `yoobi-klant` staat op functieversie 41, uitgerold op 1-12-2026 om 14:30 uur. In de bron geeft `mapContacten` per contactpersoon naast `naam`, `email` en `telefoon` de velden `voorletters`, `voornaam`, `tussenvoegsel` en `achternaam` (uit `initials`, `firstname`, `infix`, `lastname`). Besluit 1 van 1-12 was daarmee al uitgevoerd; de app deed er nog niets mee.
- Besluiten Gian 1-12-2026: (1) de koppeling geeft de naamdelen los door en houdt de oude vorm erbij; (2) de app vult de vakjes met die delen en raadt niet meer, de voornaam komt nergens op de offerte; (3) wel een voornaam maar geen voorletters in Yoobi: de eerste letter van de voornaam; (4) levert Yoobi de delen niet, dan het raden van nu, maar zonder de voornaam in het tussenvoegsel.

**Eerst gemeten: komen de voorletters mee via de route van de import?**
- GEMETEN 5-12-2026 in `yoobi_klanten` (nachtelijke spiegel, kolom `ruw`, lijst `contactpersons`): 850 contactpersonen, alle 850 hebben het veld `initials`; bij 644 is het gevuld, bij 132 is het leeg en staat er wel een voornaam, bij 74 zijn beide leeg. 74 hebben een tussenvoegsel, 0 hebben geen achternaam. De contactpersoon van de aanleiding heeft daar `initials` "R." naast een voornaam en een achternaam. (Op 1-12 was de telling 127 van 844; er is sindsdien bijgekomen.)
- Die spiegel komt van hetzelfde Yoobi-onderdeel (klanten met hun contactpersonen), maar via de lijstroute. De import gebruikt de detailroute `customers/{code}?expand=all`.
- NIET GEMETEN: het antwoord van de detailroute zelf. Een aanroep van `yoobi-klant` vanuit de werkruimte kwam niet door het netwerkfilter (403), en een aanroep vanuit de database is door de beveiliging van de sessie geweigerd. VERMOEDEN: de detailroute geeft `initials` net als de lijstroute. De meting die het beslist doet Gian in het venster (zie Niet getest); de app zegt daar zelf waar de voorletters vandaan komen.

**Gebouwd**
- `_yoobiContactDelen(co)`: heeft de contactpersoon een losse achternaam, dan gaan `voorletters`, `tussenvoegsel` en `achternaam` één op één in de vakjes. Er wordt niets aan verbeterd of geraden; wat in Yoobi staat, staat in de vakjes. De voornaam wordt nergens bewaard. De functie zegt erbij hoe het is gegaan (`yoobi`, `voornaam`, `geen-voorletter`, `geraden`).
- `_yoobiVoorletterUitVoornaam(voornaam)`, besluit 3: Nick wordt N. De functie gebruikt de bestaande regel van Naar Yoobi (`_yoobiInitialen`, v4.113.0): staan er in het voornaamveld al voorletters (R., A.J.M.), dan blijven die; een aanhef vooraan (Mevrouw P.) telt niet mee. Keuze bij het bouwen: twee voornamen geven twee letters (Bert Carl wordt B.C.), gelijk aan de naamregel van 8-11; dat is ruimer dan "de eerste letter" en komt in de spiegel één keer voor. Is er niets betrouwbaars van te maken (titel en naam door elkaar), dan blijft het vakje leeg en meldt de bestaande controle dat de voorletters ontbreken.
- GEMETEN 5-12-2026 op de 132 zonder voorletters: 120 zijn één gewone voornaam, 9 zijn voorletters in het voornaamveld, en verder "Bert Carl" (B.C.), "Mevrouw P." (P.), "Z.E.H. Deken" (leeg) en "SPS" (S.P.S., lijkt een afkorting en geen voornaam).
- `_yoobiSplitContactVeilig(naam)`, besluit 4: de terugval. Voorletters alleen als ze er als voorletters staan; in het tussenvoegsel alleen echte tussenvoegsels (de lijst `YOOBI_TUSSENVOEGSELS` van v4.113.0); woorden daarvoor zijn voornamen en vervallen; zonder tussenvoegsel is het laatste woord de achternaam. De terugval geldt als de velden ontbreken (koppeling van voor functieversie 41, of de heel oude vorm zonder lijst) of als de achternaam leeg is.
- `_yoobiVulIn`: zoekt de gekozen contactpersoon op in de lijst die het venster toont (`_yoobiContactenHuidig`, nieuw) en gebruikt diens delen. Gaan rondje en lijst niet over dezelfde naam, dan de terugval op de naam uit het rondje; zo komen nooit de delen van een ander in de vakjes.
- Venster Klant uit Yoobi: onder elke contactpersoon een regel "Op de offerte: R. Jansen". Komen de voorletters uit de voornaam, dan staat erbij "(voorletters uit de voornaam)"; heeft Yoobi er geen, "(geen voorletters in Yoobi)"; is er geraden, "(naam geraden, controleer de vakjes)". Deze regel zat niet in de besluiten van 1-12; hij is toegevoegd omdat de terugval anders onzichtbaar is.
- Versieankers: `APP_VERSION`, welkomstkop, een nieuwe eerste introalinea en de bovenste regel van `RELEASE_HIGHLIGHTS`.

**Niet gewijzigd**
- `_yoobiSplitContact` zelf, en `_yoobiKlantAchternaam` die hem gebruikt voor de klantnaam van een particulier. Staat in een relatienaam een voornaam voluit ("Dhr. Bert van Duren"), dan komt die nog steeds in de klantnaam. Dat is niet gemeld en niet aangepakt.
- De aanspreekvorm. Yoobi geeft het geslacht van de contactpersoon mee; de app kiest daar niets mee.
- Het venster Naar Yoobi, het zoeken, de schrijfroutes, de rekenkern, de offerte-opmaak (`_offContactVol`, `_offAanhef`) en alle Edge Functions. De test vergelijkt 12 functies letterlijk met v4.132.1.
- Bestaande calculaties. Wat al in de vakjes staat blijft staan: het vakje Tussenvoegsel leegmaken of de klant opnieuw ophalen. Bekend: twee oude VvE-calculaties op verloren met "Nick van" als tussenvoegsel; daar is niets aan gedaan.
- In het hele bestand zijn 5 regels gewijzigd en 96 regels nieuw; het is 91 regels langer (GEMETEN met `diff`).

**Getest**
- `test_voorletter_v4.132.2.js`: 76 controles, 76 goed. Aanroep: `node test_voorletter_v4.132.2.js <index.html v4.132.1> <index.html v4.132.2>` (eenmalig `npm install acorn jsdom`).
  - Poorten: `node --check` op het inline scriptblok; div-balans en scripttagbalans gelijk aan v4.132.1; de vier ankers in index.html op v4.132.2.
  - De functies zijn op naam uit beide bestanden gesneden en gedraaid in een nagebootst venster (jsdom); de rondjes worden echt aangeklikt en `_yoobiVulIn` wordt echt uitgevoerd. IJkpunt: v4.132.1 geeft bij dezelfde invoer "de heer R. Robert Pieters" en "heer Robert Pieters"; v4.132.2 geeft "de heer R. Pieters" en "heer Pieters".
  - Verder: tussenvoegsel uit Yoobi, voorletter uit de voornaam met de afwijkende waarden uit de meting, de terugval bij de oude koppeling en bij de heel oude vorm, kiezen uit drie contactpersonen, een contactpersoon zonder naam, rondje en lijst die uiteenlopen, tekens als & en ", en dat klantnaam, adres, e-mail en het venster verder gelijk zijn aan v4.132.1.
- Tegenproef: vijf regels één voor één opzettelijk stukgemaakt; de test viel elke keer om (18, 11, 3, 5 en 1 controle fout).
- In Chromium (Playwright), met een nagebootste database: de nieuwe index.html laadt zonder paginafouten, `APP_VERSION` en de welkomstkop geven v4.132.2, en `_yoobiRenderDetail` zet in de echte pagina de drie regels neer ("R. Pieters", "N. van Dijk (voorletters uit de voornaam)", "de Groot (naam geraden, controleer de vakjes)"). Het venster zelf is daarbij niet bekeken; het inlogscherm stond ervoor.
- In de test is `mapContacten` van de koppeling nagemaakt naar de bron van functieversie 41. De koppeling zelf is niet aangeroepen. De sleutels van de testgegevens zijn die uit de spiegel; de namen zijn verzonnen.

**Niet getest**
- **In de echte browser, met de echte koppeling.** Af is het pas als Gian in een calculatie Klant uit Yoobi opent, de VvE van de aanleiding kiest en onder de contactpersoon "Op de offerte: R." met de achternaam leest, zonder iets tussen haakjes; en na Velden invullen in het Offerte-blok de voorletter en de achternaam ziet staan en een leeg vakje Tussenvoegsel. Staat er "(voorletters uit de voornaam)", dan geeft de detailroute van Yoobi geen voorletters en klopt het vermoeden hierboven niet; de offerte is dan nog steeds goed. Staat er "(naam geraden, controleer de vakjes)", dan komen de delen niet mee en moet de koppeling worden nagekeken.
- De bestaande testsets zijn niet opnieuw gedraaid. Er is geen rekenende of schrijvende code gewijzigd.

## v4.132.1 — Controle: de melding over online akkoord bij opties klopte niet meer (2026-12-03)

Gebouwd op v4.132.0, live opgehaald van GitHub op 3-12-2026 rond 21:58 uur bij de start en opnieuw om 22:01 uur direct voor het patchen (2.255.537 bytes, beide keren identiek). De projectkopie stond op v4.128.0 en is niet gebruikt. Alleen `index.html`. Geen SQL, geen Edge Function.

**Aanleiding**
- Gian, 3-12-2026, met een schermafbeelding van het controlepaneel: onder Ter overweging stond "De offerte heeft 6 opties. Online akkoord geven kan alleen op de basis; kiest de klant een optie, leg die dan vast in het blok Opties voor de klant." Zijn vraag: "Waarom, het kan toch wel?"
- GEMETEN 3-12-2026 in de live index.html v4.132.0: de zin stond als vaste tekst in de harde controle (`_controleerVerzamel`, r.6185) en dateert van v4.125.0, toen online kiezen nog niet bestond. De voorwaarde was: opties aanwezig, geen keuze vastgelegd, niets aangevinkt. `_optTabelVoorLink` (r.17061) geeft de link in precies die situatie het merkteken `online = 1`, mits er geen fouten zijn en elke samenstelling is doorgerekend. De melding zei dus het omgekeerde van wat de app sinds v4.131.0 doet.
- GEMETEN, zelfde bestand: de melding komt niet van de leescontrole (Claude, Edge Function `offerte-leescontrole`). Die krijgt via `_leescontroleVerzamel` geen opties mee. Beide lagen tonen wel hetzelfde kopje "Ter overweging · kan kloppen, maar sta er even bij stil"; daardoor leek het een melding van Claude.
- GEMETEN, zelfde bestand: een tweede verouderde zin op r.17228, onder het veld "Zin onder de opties op de offerte": "online zelf kiezen volgt in stap 2".
- Besluit Gian 3-12-2026: "foute melding weg". De omgekeerde waarschuwing (opties aanwezig, maar de klant kan op deze link niet online kiezen) is voorgesteld en niet gekozen; die is niet gebouwd.

**Over het versienummer**
- Het nummer v4.132.1 was op 29-11-2026 toegezegd aan "venster Accordeerlink zegt de reden" (uploadtaak van die dag in de Takenapp). Die versie is nooit op GitHub gekomen (GEMETEN 3-12-2026: live v4.132.0, `test_reden_v4.132.1.js` geeft 404) en Gian vond de bestanden niet terug. In de chatgeschiedenis is het laatste antwoord van die chat leeg (GEMETEN 3-12-2026); VERMOEDEN: de levering is nooit bij Gian aangekomen. Het nummer is hier opnieuw gebruikt. De wijziging aan het venster Accordeerlink zit dus NIET in deze versie en moet opnieuw gebouwd worden. Duiken de bestanden van 29-11 alsnog op: niet uploaden.

**Gewijzigd**
- `_controleerVerzamel`: de melding onder Ter overweging is vervallen. De rest van het optieblok in de controle is ongewijzigd: fouten in de opties blijven blokkerend, waarschuwingen en een optie zonder omschrijving voor de klant blijven onder Controleer.
- Blok Opties voor de klant, onder het veld "Zin onder de opties op de offerte": "Leeg laten = geen zin. De klant kiest online zelf bij zijn digitale akkoord. Heb jij hieronder al een keuze vastgelegd, dan geldt het akkoord voor die keuze."
- Versieankers: `APP_VERSION`, welkomstkop, een nieuwe eerste introalinea en de bovenste regel van `RELEASE_HIGHLIGHTS`.

**Niet gewijzigd**
- De rekenkern, `_optBereken`, `_optTabelVoorLink`, de link, de klantpagina, de leescontrole en alle Edge Functions. In het hele bestand zijn 6 regels nieuw of gewijzigd en is het 2 regels langer (GEMETEN door de test).

**Getest**
- `test_melding_v4.132.1.js`: 20 controles, 20 goed. Aanroep: `node test_melding_v4.132.1.js <index.html v4.132.0> <index.html v4.132.1>`.
  - Poorten: `node --check` op het inline scriptblok; div-balans en scripttagbalans gelijk aan v4.132.0; de vier ankers in index.html op v4.132.1.
  - Het optieblok van de controle, uit beide bestanden gesneden en gedraaid. IJkpunt: v4.132.0 geeft bij zes opties op de basis de melding van de schermafbeelding; v4.132.1 geeft daar geen enkele melding. Verder: een optie op de basis, een vastgelegde keuze, een fout in de opties, een waarschuwing, een optie zonder omschrijving en een calculatie zonder opties; daar is de uitkomst gelijk aan v4.132.0.
  - De oude zinnen komen niet meer voor; de nieuwe regel staat er precies een keer.
- In die test is `_optBereken` nagemaakt (de uitkomst wordt aangereikt). Dat is voldoende voor wat hier is gewijzigd: de regel die de melding maakte las alleen `n`, `keuze` en `huidig` uit die uitkomst.

**Niet getest**
- **In de echte browser.** Af is het pas als Gian de controle opent op een offerte met opties waar niets is vastgelegd en de melding daar niet meer ziet, en in het blok Opties voor de klant de nieuwe regel onder het zinveld leest.
- De bestaande testsets (`test_keuzes_v4.128.0.js`, `test_posten_v4.129.0.js`, `test_optieregel_v4.129.1.js`, `test_veilig_v4.132.0.js`) zijn niet opnieuw gedraaid. Er is geen rekenende of schrijvende code gewijzigd; dat is gemeten met de regeltelling hierboven.

## v4.132.0 — Opties veilig: de app zegt alleen "gelukt" als het in de database staat (2026-11-29)

Gebouwd op v4.131.2, live opgehaald van GitHub op 29-11-2026 bij de start en opnieuw direct voor het patchen (2.237.739 bytes, beide keren identiek). Stap 2 uit het Controlerapport 2026-11-29: bevindingen 3, 5, 6, 7, 8 en 9. `index.html` en één kolom in de database. Geen Edge Function.

**Aanleiding**
- Controlerapport 2026-11-29 (Calc v4.131.2): op zes plekken in de optiecode kon iets stil misgaan, of meldde de app "vastgelegd" of "verwerkt" zonder te weten of het in de database stond. Briefing "stap 2: Calc, opties veilig maken" van dezelfde dag.
- GEMETEN 29-11-2026 in de live database, bij de briefing en opnieuw bij de start van de bouw: 0 accordeerlinks met een `optiekeuze`, 0 met een stempel `optie_verwerkt_op`, 0 calculaties met een vastgelegde `optiesKeuze`, 2 calculaties met opties. Er is dus nog niets misgegaan; deze stap moest af zijn voordat de eerste klant online kiest.
- GEMETEN 29-11-2026 op de live index.html: alle regelnummers en functies uit het rapport klopten. In het optieblok (r.16424–18207) gingen 3 van de 12 database-aanroepen buiten `_sbQuery` om (r.18067, 18073, 18085), stonden 21 lege `catch`-blokken (1 in deze stap, de andere 20 om hertekenen en bijwerken achteraf) en 9 `catch`-blokken die stil een standaardwaarde teruggaven (2 in deze stap). De `.then(() => {})` van bevinding 3 staat buiten het blok, in `_updateStaartCalcDB` (r.9592).
- Besluiten Gian 29-11-2026 ("ik volg jouw advies overal"): 1B geen timer, de tekst corrigeren; 2A een eigen kolom voor hoe een akkoord is afgehandeld; 3A bij een fout alles terug; de vier extra vondsten gaan mee; deze stap vóór de wijziging aan het uitloggen.

**Database (eerst gedraaid)**
- `sql/opties_05_afhandeling.sql`: kolom `optie_afhandeling` (text, niet verplicht) op `offerte_accorderingen`, met een check op de waarden `bezig`, `verwerkt`, `afgetekend`, `hand`. Live gedraaid op 29-11-2026 via de Supabase-koppeling (`apply_migration`), daarna een tweede keer als proef op idempotentie. Nagemeten: kolom en check bestaan, 131 links, 0 met een waarde.
- Bewust geen constraint die de kolom aan het stempel koppelt: v4.131.2 zet het stempel zonder deze kolom en moest blijven werken tot de upload.
- v4.131.2 en ouder en `offerte-accord` noemen de kolom niet. Het venster Accordeerlink laadt met `select *` en krijgt de kolom vanzelf mee.

**Gebouwd: vastleggen is alles of niets (bevinding 3, keuze 3A)**
- Nieuwe functie `_optStaartBij`: schrijft één staartpost bij, wacht op het antwoord en geeft alleen `true` als de database precies één rij heeft geraakt. `_updateStaartCalcDB` (wacht niet, meldt niets) wordt door de optiecode niet meer gebruikt; voor de 10 andere aanroepers is zij ongewijzigd.
- `_optSchrijfStaart` houdt bij wat er gedaan is. Mislukt een schrijfopdracht, dan gaat alles terug: een bijgewerkte post krijgt zijn oude waarden, een toegevoegde post gaat weg, een weggehaalde post komt terug (met een nieuw id). Uitkomst `{ ok, fout, onzeker }`; `onzeker` betekent dat ook het terugzetten niet helemaal lukte.
- `_optPasStandToe`: de staart hoort nu bij "alles". Mislukt de staart, dan gaan ook de vinkjes terug. Het terugzetten van de vinkjes wordt gecontroleerd (was: niet gecontroleerd, en dan toch "Er is niets gewijzigd"). Bij succes komt er een functie `terug()` mee waarmee de aanroeper alles alsnog ongedaan maakt.
- `optLegVast` (vastleggen en wissen): is de aantekening van de keuze niet op te slaan, dan gaan vinkjes en staart terug (`res.terug()`). De melding "De vinkjes zijn omgezet, maar de aantekening is niet opgeslagen" en "staartpost(en) konden niet worden bijgewerkt" bestaan niet meer: die halve standen komen niet meer voor.
- Drie uitkomsten bij een fout, elk met een eigen tekst: "mislukt (reden). Er is niets gewijzigd" als het terugzetten gelukt is; "Alles is teruggezet" als de aantekening weigerde; en een venster dat de app de stand niet kent (`_optOnzekerTekst`) als ook het terugzetten mislukte, met wat er te doen is: verbinding controleren, herladen, in het blok Opties kijken, en zo nodig Keuze wissen en opnieuw vastleggen.
- `_offCfgGerichtZetten` kreeg een derde, optionele parameter `tel`: dan wordt ook gecontroleerd dat precies één rij is geraakt. Alleen `_optZetCfg` vraagt daarom; de overige aanroepers werken zoals voorheen.
- `_optVerstuurdeTabel`: het lezen van de eerder gemaakte links heeft een tijdslimiet (20 seconden). Zonder antwoord bleef de knop "Leg deze keuze vast" stil hangen; nu komt de vraag met de bestaande zin dat er niet vergeleken kon worden.

**Gebouwd: online akkoord verwerken (bevindingen 5, 7, 8 en 9, keuze 2A)**
- Nieuwe functie `_optOnlineDb`: elke vraag of schrijfopdracht aan `offerte_accorderingen` loopt hierdoor, met een tijdslimiet (`OPT_ONLINE_DB_MS`, 20 seconden) en zonder eigen melding. Uitkomst `ok`, `fout` of `timeout`.
- Zoeken (bevinding 5): met tijdslimiet. Een fout geeft een zichtbare melding en status `fout` (was: stil `geen`). De vlag `_optOnlineLoopt` komt altijd vrij. De zoekvraag filtert niet meer op een leeg stempel in de database maar in de app, zodat ook een link op `bezig` gevonden wordt.
- Het stempel (bevinding 9): `_optOnlineEis`, `_optOnlineNeemOver`, `_optOnlineRondAf` en `_optOnlineGeefVrij` geven elk `ok`, `bezet` of `fout` terug. `bezet` (de database antwoordde maar raakte niets) geeft "zojuist elders afgehandeld"; `fout` geeft een venster dat de app geen antwoord kreeg en niet weet of het aftekenen is aangekomen. Dat waren voorheen dezelfde melding.
- Hoe het is afgehandeld (bevinding 7): bij het opeisen zet de app `optie_afhandeling` op `bezig`, na afloop op `verwerkt`. "Ik regel dit met de hand" zet `hand`; een keuze die al zo in de calculatie stond zet `afgetekend`. Het venster Accordeerlink (`_optOnlineAkkoordHtml`) volgt de kolom: "Verwerkt in de calculatie" staat er alleen bij `verwerkt`. Een stempel zonder afhandeling (gezet door v4.131.x) krijgt "afgehandeld door een oudere versie; of de calculatie daarbij is omgezet, is niet vastgelegd".
- Vrijgeven (bevinding 8): het resultaat wordt gecontroleerd en gemeld. Vrijgeven en afronden werken alleen vanaf `bezig`, zodat een afgeronde afhandeling nooit per ongeluk gewist wordt.
- Mislukt het verwerken en staat alles weer zoals het stond, dan komt het akkoord vrij en zegt een venster dat (status `mislukt`). Is de stand onbekend, dan blijft de link op `bezig` en zegt de app dat hij het niet weet (status `onzeker`).
- Is de aantekening van de keuze niet op te slaan, dan gaat alles terug en komt het akkoord vrij. De oude halve stand (vinkjes omgezet, stempel gezet, en bij opnieuw vastleggen met de hand `bron: 'klant'` en `akkoordIncl` kwijt) bestaat niet meer.
- Een verwerking die is blijven hangen (link op `bezig`) herkent de app bij het openen. Hij vraagt of hij haar moet afmaken, neemt de link over met een voorwaardelijke schrijfopdracht (alleen als de link nog op `bezig` staat met het stempel dat net gelezen is), zet de calculatie zo nodig eerst terug naar de basis en verwerkt dan gewoon, met narekenen op de cent. Stond de keuze al helemaal in de calculatie (alleen het afronden was mislukt), dan wordt alleen de link afgerond.
- Meldingen over een mislukte verwerking zijn vensters die blijven staan (`alert`), geen balkje dat na 3,5 seconde verdwijnt.

**Gebouwd: de vijf minuten (bevinding 6, keuze 1B)**
- Geen timer. Commentaar bij `_optOnlineTrigger`, bij de aanroep in `renderCalcStructuur` en in de kop van het blok zegt nu wat er gebeurt: de controle draait bij het openen van een calculatie en verder alleen bij hertekenen, hooguit eens per vijf minuten.

**Correcties op eerdere entries**
- v4.131.0 schreef: "Dezelfde controle loopt ook mee als het tabblad Calculatie in beeld is, hooguit eens per vijf minuten, zodat een akkoord dat binnenkomt terwijl de calculatie open staat ook wordt opgepikt." WEERLEGD (Controlerapport 29-11, bevinding 6; nagelezen in de code): er is geen timer. De controle draait alleen als de calculatie opnieuw getekend wordt, dus als je er iets in doet. Een akkoord dat binnenkomt terwijl de calculatie open staat en je niets doet, wordt pas bij de eerstvolgende handeling of opening opgepikt. Bij elk akkoord gaat wel de mail naar info@.
- v4.131.0 schreef: "Mislukt het opslaan onderweg, dan komt het stempel weer vrij." GEDEELTELIJK WAAR: het vrijgeven werd niet gecontroleerd en kon zelf stil mislukken, en bij een mislukte aantekening van de keuze bleef het stempel staan. Sinds v4.132.0 wordt het gecontroleerd en gemeld.
- v4.131.0, bekende beperking "Sluit de browser precies tijdens het verwerken, dan kan het stempel gezet zijn terwijl niet alle vinkjes zijn omgezet": de link staat dan op `bezig` en de app biedt bij het volgende openen aan het af te maken.

**Keuzes Claude**
- Een hangende verwerking wordt niet stil afgemaakt maar na een vraag. Een collega kan er op dat moment mee bezig zijn, en een tijdsgrens ("ouder dan zoveel minuten") is een gok.
- Bij het afmaken eerst terug naar de basis, dan naar de keuze van de klant. De staartsimulatie (`_optSimStaart`) rekent met het verschil tussen twee standen; vanuit een half omgezette stand kwam de kleinschaligheidstoeslag in de test verkeerd uit (€ 6.828,85 tegen een akkoord van € 6.819,31). Via de basis klopt het op de cent.
- Overnemen vergelijkt het stempel met `.eq` op de tekst zoals de database die teruggaf. Dat is exact, maar niet getest tegen de echte database (zie Niet getest).
- `OPT_ONLINE_DB_MS` is een `let`, zodat de test de tijdslimiet kan verkorten.
- `_updateStaartCalcDB` zelf niet aangepast: 10 andere aanroepers buiten de opties. Die zijn even stil als de optiecode was en horen in een latere stap.

**Niet gewijzigd**
- De rekenkern, `_optBereken`, `_optSimStaart`, `_optMetStand`, de tabel voor de link, de klantpagina, de documenten en de mails.
- De Edge Function `offerte-accord` (versie 45).
- Het uitloggen in `index.html` (`_showApp`, `logout`, `cancelRecovery`). Dat is een andere stap; zie SYSTEEM.md.

**Bekende beperkingen**
- Bevinding 2 (`_offCfgSave` schrijft het hele blok) staat nog open: heeft een collega dezelfde calculatie open, dan kan hij een gericht geschreven `optiesKeuze` overschrijven. Tot stap 4: na het verwerken van een akkoord laten collega's de calculatie herladen.
- Na een storing waarbij ook het terugzetten mislukte kent de app de stand niet. Hij zegt dat en biedt een weg (herladen; bij een online akkoord afmaken, bij vastleggen met de hand Keuze wissen en opnieuw vastleggen), maar herstelt niet uit zichzelf.
- Kiest de gebruiker bij een hangende verwerking Annuleren, of weigert hij daarna een afwijking, dan blijft de link op `bezig` tot iemand OK kiest.
- De 20 lege `catch`-blokken om hertekenen en bijwerken achteraf (`_touchCalc`, `_syncCalcTotalToDB`, `renderDashboard`) zijn niet aangeraakt. Mislukt zo'n aanroep, dan loopt het totaal op het dashboard achter; de keuze zelf staat goed.

**Getest**
- Poorten op het gebouwde bestand: `node --check` op alle inline scriptblokken goed; div-balans (1571 open, 1574 dicht) en scripttagbalans (6 en 6) gelijk aan v4.131.2; de vier ankers in index.html coherent op v4.132.0. SQL ontleed met pglast (5 statements).
- `test_veilig_v4.132.0.js`: 112 controles, 112 goed. De code komt uit het inline script van het gebouwde bestand; de database is nagebootst en storingen worden per tabel en per opdracht ingespoten (foutmelding, netwerk weg, geen antwoord, nul rijen, antwoord verloren).
  - Bewijs dat de fouten in v4.131.2 zitten (4): staartpost niet geschreven en toch "Keuze vastgelegd"; een fout bij het stempel heet "elders verwerkt"; met de hand geregeld en het venster zegt "Verwerkt in de calculatie"; een zoekvraag zonder antwoord blijft hangen met de vlag vast.
  - De gewone weg bij vastleggen en wissen, vier samenstellingen: totaal op de cent, database gelijk aan geheugen.
  - Bevinding 3: twaalf foutpaden bij vastleggen (staartpost bijwerken, toevoegen, nul rijen, vinkje, aantekening, elk met en zonder mislukt terugzetten), drie bij wissen, twee met een weggevallen verbinding gevolgd door de handmatige weg uit de melding.
  - Bevinding 5: zoekvraag zonder antwoord, met foutmelding en met een weggevallen netwerk; daarna werkt het weer.
  - Bevinding 7: de vijf teksten van het venster (nog niet verwerkt, verwerkt, stond er al, met de hand, bezig) en het stempel van v4.131.x.
  - Bevinding 8: staartpost of aantekening weigert (alles terug, link vrij, daarna alsnog verwerkt met `bron: 'klant'` en `akkoordIncl`); vrijgeven mislukt; afronden mislukt; opeisen aangekomen maar antwoord verloren; vier keer een weggevallen verbinding halverwege, gevolgd door een verse app op dezelfde database die het afmaakt op de cent.
  - Bevinding 9: gelukt, bezet en fout (foutmelding, netwerk weg, geen antwoord) elk met een eigen uitkomst en melding; twee gebruikers tegelijk bij opeisen en bij overnemen.
  - Bevinding 6: geen `setInterval` in het optieblok, de trigger zet geen timer, de rem werkt als voorheen.
- Regressie op het definitieve bestand, met de bestaande sets uit de repo:
  - `test_keuzes_v4.128.0.js`: 182 van 189 goed, op v4.131.2 en op v4.132.0 precies dezelfde 7 missers. Die 7 vergelijken documenten met een oudere referentieversie; als referentie is v4.129.1 gebruikt omdat v4.127.0 niet is opgehaald. AANNAME dat dat de oorzaak is; GEMETEN is dat deze wijziging er niets aan verandert.
  - `test_posten_v4.129.0.js`: 69 van 69 goed (vaste posten bij een optie, met vastleggen en wissen).
  - `test_optieregel_v4.129.1.js`: 23 van 23 goed, op beide versies.

**Niet getest**
- **In de echte browser en tegen de echte database.** Alles hierboven draait in Node tegen een nagebootste database. De proeven A tot en met G staan in SYSTEEM.md en in de oplevering; slaagt er één niet, dan is de stap niet af.
- **Het overnemen van een hangende verwerking tegen de echte database.** De voorwaarde vergelijkt een tijdstempel als tekst via PostgREST. In de test werkt dat; of de echte database dezelfde tekst als gelijk herkent is een AANNAME tot proef G. Terugval als het niet klopt: de app meldt "zojuist elders afgehandeld" en schrijft niets; de link blijft op `bezig` en is met de query uit SYSTEEM.md vrij te geven.
- **`test_online_v4.131.0.js`, `test_online_v4.131.1.js` en `test_online_v4.131.2.js`** zijn niet gedraaid: ze hebben de broncode van `offerte-accord` als bestand nodig en die stond in deze sessie niet op schijf. VERMOEDEN (niet gemeten): enkele controles daarin verwachten het oude gedrag, zoals één schrijfopdracht op de link bij verwerken; dat is te beslissen door de sets te draaien met de broncode erbij. De rekenketen op de cent is in de nieuwe set getest met een akkoord dat uit de tabel van de link is opgebouwd.
- `test_verlengen_v4.130.0.js` is niet gedraaid; de code van het verlengen is niet aangeraakt.
- Het foutpad van een staartpost in de echte browser: met DevTools op Offline mislukt al het eerste vinkje. Dat pad is alleen in de testopstelling nagebootst.

## v4.131.2 — Bij elke optie staat waar ze voor geldt (2026-11-25)

Gebouwd op v4.131.1, live opgehaald van GitHub op 25-11-2026 bij de start van deze bouw en byte voor byte gelijk aan de levering. `index.html` en een nieuwe versie van Edge Function `offerte-accord` (45). Geen SQL.

**Aanleiding**
- Proef Gian op de telefoon, 25-11-2026 12:55 uur, met v4.131.1: twee opties met bijna dezelfde titel ("Extra grondlaag i.v.m. kleurwissel" en dezelfde met een punt erachter), de tweede zonder omschrijving. Opmerking Gian: de opties vermelden na Akkoord geven niet op welke post ze van toepassing zijn; de klant moet terug naar het document.
- GEMETEN 25-11 in de code van v4.131.1: een optie kreeg overal alleen haar titel, de omschrijving en de meerprijs mee, ook op het offertedocument (`_optVoorDocument`, `_optDocHtml`, `_optDocContent`). De app weet per optie wel bij welke hoofdgroep, welk onderdeel en welke regel ze hoort (`_optAanbod`, lijst `mee`).
- Besluit Gian 25-11 ("1 b 2 c"): hoofdgroep › onderdeel › omschrijving van de regel als die is ingevuld (1b); overal waar de optie genoemd wordt, ook in mail B, mail C en op de akkoordbevestiging (2c).

**Gebouwd in `index.html`**
- `_optWaar(o)`: per optie de tekst "hoofdgroep › onderdeel › omschrijving". De omschrijving is het veld Locatie/omschrijving van de optieregel, anders dat van de basisregel; is dat leeg, dan stopt het pad bij het onderdeel. Bij een heel onderdeel als optie: hoofdgroep › onderdeel. Bij een hele hoofdgroep: alleen de hoofdgroep. Slaat een optie op meer plekken, dan worden ze opgesomd, hooguit drie en dan "en N andere". Nooit langer dan 240 tekens. De naam van het verfsysteem komt er nooit in (besluit 13-11).
- Offertedocument (scherm en PDF): onder de titel van elke optie de regel "Geldt voor: …", bij het aanbod en bij "Uw keuze".
- Tabel van de link (`_optTabelVoorLink`): per optie het veld `waar`.
- Klantpagina: bij elk vinkje onder de titel "Geldt voor: …"; ook in het blok "Uw keuze" na het akkoord.
- Akkoordbevestiging op het getekende exemplaar: onder elke gekozen optie een regel "Geldt voor: …" (met > in plaats van ›, dat het lettertype daar niet heeft; te lange tekst wordt afgekapt).
- Blok Opties voor de klant: onder de omschrijving staat wat de klant te lezen krijgt ("De klant ziet onder de titel: Geldt voor: …"), of dat er niets staat omdat hoofdgroep en onderdeel geen naam hebben. Nieuwe melding als twee opties dezelfde titel hebben (hoofdletters en leestekens tellen niet mee).
- Telefoon: het vinkje stond los boven de titel. De tekst van een optie krijgt nu de resterende breedte naast het vinkje (`flex: 1 1 0`).

**Edge Function `offerte-accord` versie 45**
- Uitgerold op 25-11-2026 via de Supabase-koppeling: versie 45, status ACTIVE, `verify_jwt` aan (antwoord van Supabase). De tekst is overgenomen uit het geteste bestand en niet machinaal met dat bestand vergeleken. Bij het schrijven van deze entry was er na de uitrol (rond 13:24 uur) nog geen verzoek door versie 45 gegaan (logboek van de functie, 25-11); het openen van een bestaande link door Gian is de eerste controle en staat in het testplan in SYSTEEM.md.
- Ophalen geeft `waar` per optie mee. Akkoord legt het vast in `optiekeuze.waar`, een lijst naast `titels` in dezelfde volgorde. Mail B zet onder elke gekozen optie "Geldt voor: …"; mail C zet het erachter tussen haakjes.
- Een link zonder het veld (gemaakt voor v4.131.2) geeft een lege tekst; de regel staat er dan niet.
- Ten opzichte van versie 44: 25 regels erbij, 3 regels vervangen, alle over `waar` (geteld door de test).

**Keuzes Claude**
- `waar` staat los naast `titels` in de vastgelegde keuze en zit niet in de titel zelf. Zo blijft "Optie 1: titel" overal gelijk en kan elke plek zelf bepalen hoe de regel getoond wordt.
- De server kapt `waar` af op 300 tekens en zet het in de mail als tekst (geen opmaak uit de calculatie).
- De regel staat ook op het document bij een offerte zonder link.

**Niet gewijzigd**
- De rekenkern, `_optBereken`, `_optAanbod`, `_optPasStandToe`, `optLegVast`, `_optOnlineVerwerk`, `_accordRender`, `_accordFormHtml`, `_accordVerstuur` en de mailtekst (getest: letterlijk gelijk aan v4.131.1). Bedragen, de controle van ids en de voorwaarde "nog open" in de functie.
- Links zonder opties, planlinks en houtrot-opgaven: ophalen, akkoord, de geschreven rij en de mails zijn bij versie 45 gelijk aan versie 44 (getest naast elkaar).

**Bekende beperkingen**
- Links die voor v4.131.2 gemaakt zijn tonen de regel niet; maak een nieuwe link.
- De tekst volgt de namen in de calculatie. Heet een onderdeel "Nieuw onderdeel", dan staat dat er.
- Bij meer dan drie plekken ziet de klant er drie en "en N andere".
- Het bevroren document van een bestaande link verandert niet.

**Getest**
- Poorten: het inline script parseert in Node; div-tags 1571 / 1574 tegen 1569 / 1572 in v4.131.1 (twee erbij aan beide kanten); script-tags 6 / 6; accolades 9689 / 9689. De Edge Function door de typecontrole van TypeScript, met alleen de bekende meldingen over de import en Deno.
- `test_online_v4.131.2.js` (nieuw), v4.131.1 naast v4.131.2 en versie 44 naast versie 45 van de functie, beide als echte code in Node: 73 controles, alle goed. Wat `_optWaar` geeft voor een andere uitvoering, een hele regel, een heel onderdeel, een hele hoofdgroep, lege omschrijvingen, meer plekken en te lange namen; nooit het verfsysteem; de tabel en het document verder letterlijk gelijk aan v4.131.1; versie 45 gelijk aan 44 voor links zonder `waar`, zonder opties, plan en houtrot; `waar` uit de tabel en niet uit de browser; mail B en C; tekst als tekst; de klantpagina; de akkoordbevestiging; welke functies gewijzigd zijn (acht) en nieuw (twee).
- De test op de proef gesteld met vier opzettelijke fouten in een kopie (het verfsysteem als terugval; `waar` van alle opties in plaats van de gekozen; `waar` zonder ontsnappen in de mail; zonder ontsnappen op de pagina): alle vier gevonden.
- `test_online_v4.131.0.js` (bijgewerkt: laat het veld `waar` toe) tegen v4.131.2 met versie 45 van de functie: 228 controles, alle goed. De keten op de cent voor elf samenstellingen zit daarin.
- Statische weergave op telefoonbreedte als schermafbeelding bekeken: vinkje naast de titel, "Geldt voor" eronder.

**Niet getest**
- In een echte browser of op een telefoon. De mails met de nieuwe regel. Het document als PDF. Tot Gian het in gebruik gezien heeft heet dit niet werkend.

## v4.131.1 — Opties staan bij Akkoord geven; mailzin, miniaturen, sessiemelding (2026-11-25)

Gebouwd op v4.131.0, live opgehaald van GitHub op 25-11-2026 bij de start van deze bouw en byte voor byte gelijk aan de levering van die ochtend. Alleen `index.html`. Geen SQL, geen wijziging aan een Edge Function.

**Aanleiding**
- Eerste echte proef met v4.131.0 en `offerte-accord` versie 44, door Gian op 25-11-2026 met "TESTEN Calculatie 140" op zijn eigen mailadres: link 12:17, akkoord 12:21 met één optie, verwerkt in de calculatie om 12:25:01. Bedrag op de link, bedrag van het akkoord en totaal van de calculatie alle drie € 1.935,40 (query 25-11). Het venster "De klant heeft online gekozen" verscheen met "op de cent gelijk". Ook na verwijderen en terugzetten van de calculatie klopte alles.
- Opmerking Gian bij die proef: het blok met de vinkjes staat helemaal onderaan, onder het document en de algemene voorwaarden. Daarbij komt dat de balk met Akkoord geven altijd in beeld blijft: een klant kon akkoord geven op de basis zonder de opties gezien te hebben. Besluit Gian 25-11: keuze c, de vinkjes verhuizen naar het akkoord zelf, met een regel bovenaan de pagina en een zin in de mail.
- Tijdens de proef mislukte het mailen met "Geen toegang: sessie ongeldig (403)". GEMETEN 25-11 in het logboek van Supabase: `offerte-verzenden` (versie 38) vroeg de inlogdienst wie er aanklopte en kreeg vier keer `session_not_found`. Om 11:52:55 was als administratie@ernes.nl uitgelogd met `logout?scope=global`; dat wist alle sessies van dat account, ook die van het tabblad Calculatie. Databasevragen bleven werken tot het inlogbewijs verliep, de mail niet. Afgeleid, niet gemeten: de uitlog kwam uit `taken.html` of `start.html`, die een eigen inlog bewaren (`sb-taken-auth`, `sb-start-auth`).
- Opmerking Gian: de PDF opent bij de klant met de strook paginaminiaturen links open.

**Gebouwd**
- De keuze staat in het akkoordformulier. Het blok "Stel uw offerte samen" staat niet meer onder het document. Drukt de klant op Akkoord geven, dan staan de vinkjes en het meelopende totaal bovenaan het formulier, boven zijn naam. Wat hij aanvinkte blijft staan als hij tussendoor naar Afwijzen of Vraag stellen wisselt. Het formulier schuift met de bovenkant in beeld.
- Regel bovenaan de pagina, onder de kop: "Deze offerte heeft 2 opties. U kiest ze onderaan bij Akkoord geven; daar ziet u direct het totaal van uw samenstelling." Bij één optie in het enkelvoud. Boven de knoppen: "U kiest uw opties na Akkoord geven." Beide verdwijnen na een akkoord of afwijzing.
- Na het akkoord komt het blok "Uw keuze" als eigen kaart boven de bevestiging.
- Venster Offerte mailen: bij een link met online opties krijgt de standaardtekst een eigen alinea: "De offerte bevat 2 opties. Bij uw akkoord kiest u zelf welke u wilt laten uitvoeren; u ziet dan direct het totaal." Bij één optie: "bevat 1 optie" en "of u die wilt laten uitvoeren". De tekst blijft aanpasbaar. Zonder online opties is de tekst letterlijk die van v4.131.0.
- PDF op de klantpagina: de aanwijzing `navpanes=0` op de twee plekken waar de PDF getoond wordt, zodat de strook met miniaturen dicht blijft waar de browser dat ondersteunt.
- Mailen met een gewiste sessie: weigert `offerte-verzenden` met 401 en "Geen toegang: …", dan meldt de app: "Mailen mislukt: je bent in dit tabblad niet meer ingelogd. Log uit en opnieuw in, en probeer het nog eens." met de oorspronkelijke melding erachter. Dit loopt via `_offerteVerzendCall` en geldt dus ook voor de mail bij Geldigheid verlengen.

**Keuzes Claude**
- De aanwijzing boven de knoppen blijft staan als het formulier open is.
- De mailzin staat als tweede alinea, vóór "U kunt de offerte hieronder bekijken".
- De wijzer telt de opties van de link; hij noemt geen titels of bedragen.

**Niet gewijzigd**
- De rekenkern, `_optBereken`, `_optPasStandToe`, `optLegVast`, `_optTabelVoorLink`, `_optOnlineVerwerk`, de akkoordbevestiging op het getekende exemplaar en de Edge Functions (getest: letterlijk gelijk aan v4.131.0). Een link zonder opties, een planlink en een houtrot-opgave geven dezelfde pagina als in v4.131.0, op `navpanes=0` bij een PDF na.
- Uitloggen geldt nog steeds voor alle tabbladen en apparaten van het account (`signOut()` zonder beperking in `index.html`, `taken.html`, `start.html` en `klanten.html`). Dat krijgt een eigen voorstel.

**Bekende beperkingen**
- `navpanes=0`: opgezocht, niet zelf in een browser getest. Volgens de bronnen leest Chrome de aanwijzing en negeert Firefox hem; Safari en telefoons zijn niet nagegaan. Een browser die hem niet kent doet wat hij altijd deed.
- De klant ziet het totaal met opties pas na Akkoord geven. De meerprijzen per optie staan in het document.
- Bij Inplannen (wachtrij) is de melding bij een gewiste sessie niet aangepast; daar loopt het versturen niet via `_offerteVerzendCall`.

**Getest**
- Poorten: het inline script parseert in Node; div-tags 1569 / 1572 tegen 1566 / 1569 in v4.131.0 (drie erbij aan beide kanten); script-tags 6 / 6; accolades 9681 / 9681.
- `test_online_v4.131.1.js` (nieuw), v4.131.0 naast v4.131.1, met de echte Edge Function in Node: 94 controles, alle goed. Welke functies gewijzigd zijn (negen) en nieuw (twee); pagina's zonder opties gelijk aan v4.131.0 in acht varianten, met de drie formulieren; de keuze in het formulier met het echte antwoord van de functie (geen vinkjes vóór Akkoord geven, blok boven de naam, elke samenstelling uit de tabel, vinkjes overleven het wisselen, akkoordvinkje uit bij wijzigen, alleen ids verstuurd, basis bij niets aangevinkt, afwijzen, vraag, weigering door de server, één optie, acht opties, zakelijk, tekst als tekst); de mailzin; de sessiemelding.
- De test op de proef gesteld met vijf opzettelijke fouten in een kopie (blok ook onder het document; vinkjes vergeten bij wisselen; mailzin ook zonder opties; sessiemelding op de verkeerde statuscode; geen kaart Uw keuze na akkoord): alle vijf gevonden.
- `test_online_v4.131.0.js` bijgewerkt: krijgt hij v4.131.1 of nieuwer, dan slaat hij sectie 10 (de klantpagina op de oude plek) en de tellingen van gewijzigde functies over. Tegen v4.131.1: 228 controles, alle goed (tabel, Edge Function, de keten op de cent voor elf samenstellingen, verwerken, getekend exemplaar). Ter controle tegen v4.131.0: 270 controles, alle goed.
- Statische weergave van de pagina bij openen en met het formulier open, als schermafbeelding bekeken.

**Niet getest**
- In een echte browser of op een telefoon. De mail met de nieuwe zin. De strook miniaturen. Tot Gian het in gebruik gezien heeft heet dit niet werkend.

## v4.131.0 — Opties: de klant kiest online en geeft akkoord op zijn samenstelling (2026-11-25)

Gebouwd op v4.130.0, live opgehaald van GitHub op 25-11-2026 bij de start van deze bouw (2.198.087 bytes). De projectkopie stond op v4.128.0 en is niet gebruikt. Dit is release 3 uit het ontwerpmemo "Keuzes voor de klant, online samenstellen" van 20-11-2026 (stap D en hoofdstuk 7), gebouwd vanaf de overdrachtsbriefing van 22-11-2026. Drie delen die in deze volgorde live moeten: SQL (gedraaid), Edge Function `offerte-accord` (versie 44, uitgerold op 25-11-2026 rond 11:45 uur), `index.html`.

**Uitrol van de Edge Function, 25-11-2026.** Besluit Gian 25-11: overdag in plaats van op een avond, met Gian op kantoor. Versie 43 vlak ervoor opnieuw volledig opgehaald via de koppeling. Uitgerold via de koppeling: versie 44, status ACTIVE, `verify_jwt` aan (antwoord van Supabase). De koppeling kan geen bestand uploaden; de tekst is overgenomen uit het geteste bestand en niet machinaal met dat bestand vergeleken. Controle: Gian opende een geaccordeerde link in een incognitovenster (document, stempel en downloadknop in beeld, schermafbeelding); in de database drie openingen van na de uitrol geregistreerd (twee open links, één geaccordeerde; query 11:52 uur). Het logboek van de functie is niet gelezen. Een akkoord, een afwijzing of een vraag via versie 44 is nog niet in het echt gedaan.

**Aanleiding en besluiten**
- Besluiten Gian 20-11 (memo): de klant vinkt aan, ziet zijn exacte totaal en geeft akkoord op zijn samenstelling; een online keuze wordt vanzelf verwerkt bij het openen van de calculatie.
- Besluiten Gian 22-11 (briefing): bedragen op de klantpagina volgen het klanttype; nieuwe standaardzin onder de opties; één lijst met dezelfde nummering als op de offerte; niets aanvinken is akkoord op de basis; na het akkoord kan de klant niet meer wijzigen; een link zonder opties gedraagt zich exact als nu; de app controleert het bedrag op de cent en verwerkt niets als het niet klopt.
- Besluiten Gian 25-11 ("1A 2A 3A"): bij akkoord komt het gekozen totaal in `bedrag` (1a); de zin bij drie of meer opties wordt aangepast (2a); dubbel versturen gaat dicht (3a).

**Gemeten op 25-11-2026, vóór de bouw**
- Edge Function `offerte-accord` versie 43, `verify_jwt` aan, volledig gelezen via de Supabase-koppeling. Ze las `cijfers` niet, raakte `bedrag` bij akkoord niet aan, stelt mail B en mail C zelf op, en schreef het akkoord zonder de voorwaarde dat de link nog open staat.
- Eén echte open link met opties bij een klant: gemaakt 20-11 met v4.126.0, gemaild, één keer geopend, twee opties, particulier, basis € 4.741,16. In die bevroren PDF staat de oude slotzin. Daarnaast één ongemailde open proeflink van 22-11 waarbij al een keuze aanstond, en twee vervangen proeflinks.
- `offerte_accorderingen.bedrag` wordt in `index.html` op vier plekken gelezen (akkoordzin, akkoordbevestiging op het getekende exemplaar, lijstje Eerdere versies, versievergelijking). `financieel.html`, `planning.html`, `taken.html`, `start.html`, `klanten.html`, `personeel.html` en `bevestig.html` noemen de tabel niet (0 treffers in de bestanden van 25-11). Geen view leest de tabel; van de databasefuncties alleen `prullenbak_herstel`.
- `calculaties.totaal_incl_btw` wordt alleen door `index.html` gelezen. Geen view of functie gebruikt de kolom; de triggers `trg_offerte_taken` en `trg_planbasis_taken` reageren op status en datums. Tussen akkoord en openen toont dus alleen het dashboard van de calculatie-app nog het basisbedrag. De aanvulling "ook verwerken bij Reacties op offertes" is daarom niet gebouwd.
- Niet gelezen: `offerte-verzenden` (v38), `offerte-herinnering` (v29), `offerte-leescontrole` (v28), `offerte-wachtrij` (v7) en de live versie van `fin-werkvoorraad-sync`. De projectkopie van die sync (v5) noemt de tabel niet.

**Database (gedraaid)**
- `sql/opties_04_online.sql`: kolommen `optiekeuze` (jsonb) en `optie_verwerkt_op` (timestamptz) op `offerte_accorderingen`. Live gedraaid op 25-11-2026 via de Supabase-koppeling. Nagemeten: beide kolommen bestaan, 129 links, geen enkele met een waarde. Policy `ingelogd alles offerte_accorderingen [ALL]`.

**Edge Function `offerte-accord` (versie 44, bestand `offerte-accord_index.ts`)**
- Online kiezen geldt alleen voor een offerte-link waarvan `cijfers.opties.online` de waarde 1 heeft. Links van vóór deze versie, planlinks en houtrot-opgaven hebben dat merkteken niet.
- Ophalen: bij een open, niet verlopen link met merkteken gaat het veld `opties` mee: klanttype, basis, per optie `id`, `nr`, `titel`, `klanttekst`, `meerExcl`, `meerIncl`, en per samenstelling `ids`, `excl`, `incl`. De rest van `cijfers` (regels, staart, uren) gaat niet naar de browser. Na een akkoord geeft ophalen `optiekeuze` terug.
- Akkoord: de browser stuurt alleen ids (veld `opties`). De functie controleert elke id tegen de tabel van de link, zoekt het bedrag zelf op en schrijft `optiekeuze` en `bedrag`. Geweigerd met HTTP 400, zonder iets te schrijven of te mailen: een onbekende id, een dubbele id, een id die geen tekst is, iets anders dan een lijst, meer ids dan opties, een samenstelling die niet of twee keer in de tabel staat, een bedrag van nul of onleesbaar. Geen veld `opties` is akkoord op de basis. Een meegestuurd bedrag wordt nergens gelezen.
- Dubbel versturen dicht: het akkoord of de afwijzing wordt geschreven met de voorwaarde `status = open` in de schrijfopdracht zelf. Schrijft die nul rijen, dan stopt de functie met "reeds afgehandeld" (HTTP 409), zonder gevolgen en zonder mail. Dit geldt voor alle drie de soorten links.
- Mail B noemt de gekozen opties en het totaal; mail C krijgt de regels Keuze klant en Totaal samenstelling. Particulier: inclusief btw voorop; zakelijk en VvE: exclusief voorop.
- De calculatie wordt door de functie op geaccepteerd gezet zoals altijd, maar niet in de gekozen samenstelling: dat doet de app.

**Gebouwd in `index.html`**
- Link maken (`_optTabelVoorLink`): de tabel krijgt `online`, `klanttype` en per optie `nr`, `klanttekst`, `meerExcl`, `meerIncl`. Het merkteken is 1 als de offerte op de basis staat (geen vastgelegde keuze, niets aangevinkt), er geen fouten zijn en alle samenstellingen zijn doorgerekend; anders 0.
- Klantpagina: tussen het document en de knoppen het blok **Stel uw offerte samen** met per optie een vinkje, nummer, titel, omschrijving en meerprijs, en daaronder het totaal van de samenstelling. Elk totaal komt uit de tabel; de pagina telt nergens op. De akkoordzin noemt de samenstelling en het bedrag en loopt mee; wijzigt de klant een vinkje, dan gaat het akkoordvinkje uit. Na het akkoord staat er **Uw keuze** met wat de server heeft vastgelegd, ook als de klant de link later opnieuw opent.
- Akkoordbevestiging op het getekende exemplaar (`_bouwGetekendePdfBytes`): het bedrag is het gekozen totaal; daaronder de gekozen opties, en bij zakelijk en VvE een regel met het bedrag exclusief btw. Geldt voor het exemplaar van de klant en voor het archiefexemplaar.
- Verwerken (`_optOnlineVerwerk`, nieuw blok "ONLINE KEUZE VAN DE KLANT VERWERKEN"): bij het openen van een calculatie met opties kijkt de app of er een akkoord met een keuze ligt dat nog niet verwerkt is. Hij rekent die samenstelling door en vergelijkt inclusief en exclusief met het akkoord.
  - Gelijk op de cent: stempel `optie_verwerkt_op` opeisen, `_optPasStandToe`, `optiesKeuze` vullen met de klant als bron, melden wat er gedaan is.
  - Bedrag wijkt af, of er staat al een andere keuze in de calculatie: niets verwerkt; de app vraagt OK (toch in deze samenstelling zetten) of Annuleren (nu niets doen).
  - Niet te verwerken (een gekozen optie bestaat niet meer, fouten in de opties): niets verwerkt; de app vraagt OK (ik regel het met de hand, niet meer melden) of Annuleren.
  - Mislukt het opslaan onderweg, dan komt het stempel weer vrij.
- Dezelfde controle loopt ook mee als het tabblad Calculatie in beeld is, hooguit eens per vijf minuten, zodat een akkoord dat binnenkomt terwijl de calculatie open staat ook wordt opgepikt.
- Venster Accordeerlink: bij een open link met opties staat of de klant op die link online kan kiezen; na een akkoord wat de klant koos en of het verwerkt is. Reacties op offertes toont achter "Geaccordeerd door" de samenstelling.
- Standaardzin onder de opties (`OPT_SLOT_STD`): "Bij uw digitale akkoord kiest u zelf welke opties u wilt laten uitvoeren; u ziet daar direct het totaal van uw samenstelling." Een calculatie met een eigen zin houdt die.
- Zin bij drie of meer opties: "Het exacte totaal van uw samenstelling ziet u bij uw digitale akkoord."

**Keuzes Claude**
- Het merkteken `online` op de link, zodat de offerte die al bij een klant ligt geen vinkjes krijgt terwijl zijn document zegt dat het akkoord voor de basis geldt.
- Een eigen kolom `optie_verwerkt_op` als stempel, opgeëist met een voorwaardelijke schrijfopdracht. Openen twee mensen de calculatie tegelijk, dan verwerkt er één.
- Bij een afwijking is OK "toch verwerken" en niet alleen een melding. Zonder die weg zou de melding bij elke start terugkomen en moest de keuze met de hand worden nagebouwd. De afwijking wordt bewaard in `optiesKeuze.akkoordIncl`.
- Na een geslaagde verwerking met opties een venster (alert) en geen korte melding: de calculatie is zonder klik veranderd, dat mag niet gemist worden. Bij alleen de basis een korte melding.
- Het akkoordvinkje gaat uit bij elke wijziging van de vinkjes.
- De akkoordzin staat bij een link met opties in één span naast het vinkje. Het label is een flexbox; zonder die span brak de zin in drie kolommen (gezien op de schermafbeelding, hersteld, controle toegevoegd).
- De meerprijs per optie volgt op de klantpagina het klanttype. Op het document staat de meerprijs zoals in v4.130.0 (exclusief groot, inclusief klein, voor elk klanttype); dat is niet gewijzigd.

**Niet gewijzigd (bewust)**
- De rekenkern `_berekenOfferteCijfers`, `_optBereken`, `_optMetStand`, `_optPasStandToe`, `optLegVast`, `_accordNieuweLink` en `_accordCijfersVoorLink`: letterlijk gelijk aan v4.130.0 (getest).
- Het bevroren document: dat blijft de basis met het aanbod van opties.
- Planlinks en houtrot-opgaven, op de bescherming tegen dubbel versturen na.

**Bekende beperkingen**
- Tussen het akkoord en het eerste openen van de calculatie staat de calculatie op geaccepteerd met de vinkjes, uren en werkbon van de basis. Het afgesproken bedrag staat wel goed op de link en in de mails.
- Sluit de browser precies tijdens het verwerken, dan kan het stempel gezet zijn terwijl niet alle vinkjes zijn omgezet. Het blok Opties meldt dan dat de vinkjes niet kloppen; zie SYSTEEM.md, "als het misgaat".
- Maak je na een akkoord met online keuze nog een nieuwe versie, dan vergelijkt de versievergelijking het nieuwe bedrag met het gekozen totaal van de vorige link (gevolg van keuze 1a).
- Een offerte waarvan het bedrag als tekst staat (regie) krijgt geen tabel en dus geen online keuze; dat was al zo voor de tabel.
- De standaardzin belooft online kiezen. Bij een link waarop dat niet kan terwijl er wel opties als aanbod op het document staan (niet elke samenstelling was te berekenen) klopt de zin niet; het venster Accordeerlink meldt dan "Online kiezen: niet op deze link". In de tests niet voorgekomen.
- De andere vier offertefuncties zijn niet gelezen op het gebruik van `bedrag`.

**Getest**
- Poorten: het inline script parseert in Node; div-tags 1566 / 1569 tegen 1549 / 1552 in v4.130.0 (zeventien erbij aan beide kanten); script-tags 6 / 6; accolades 9673 / 9673. De Edge Function is door de typecontrole van TypeScript gehaald; de enige meldingen zijn de import van supabase-js en de naam Deno, die buiten Supabase niet bestaan.
- `test_online_v4.131.0.js` (nieuw), v4.130.0 naast v4.131.0, met de echte Edge Function in Node (`test_online_edge.js`: typen eraf, database en mail nagebootst, geen netwerk): 270 controles, alle goed. De tabel bij de link, de toetsing van een keuze, ophalen, akkoord met alle weigeringen, plan, houtrot, verlopen, vervangen en twee gelijktijdige klikken, de keten op de cent voor elf samenstellingen (4 van 4 bij twee opties, 7 van 256 bij acht opties, met delen als optie en posten waaronder een steiger van derden met 21% btw naast 9%): tabel, server en calculatie na verwerken gelijk in exclusief, btw en inclusief, en gelijk aan het echte v4.130.0 waar dezelfde samenstelling met de knop is vastgelegd; verwerken gebeurt één keer, ook met twee gebruikers tegelijk; een calculatie zonder online keuze wordt niet aangeraakt; afwijking; niet te verwerken; mislukken onderweg; de klantpagina in jsdom met het echte antwoord van de functie; het getekende exemplaar met pdf-lib; en wat niet mocht veranderen.
- In de test met twee opties telt basis plus beide meerprijzen op tot € 7.100,70 terwijl de samenstelling € 7.099,41 is. De pagina toont het bedrag uit de tabel.
- De test op de proef gesteld met zes opzettelijke fouten in een kopie: een bedrag uit de browser vertrouwen; de voorwaarde "nog open" uit de schrijfopdracht halen; een onbekende id door de vingers zien; het stempel niet voorwaardelijk zetten; het bedrag inclusief niet vergelijken; de klantpagina meerprijzen laten optellen. Alle zes gevonden (35, 3, 3, 3, 1 en 3 missers).
- De bestaande sets opnieuw gedraaid tegen v4.131.0: `test_posten_v4.129.0.js` 69 van 69; `test_optieregel_v4.129.1.js` 23 van 23; `test_verlengen_v4.130.0.js` 126 van 128, de twee missers zijn de tellingen van gewijzigde en nieuwe functies (F2, F3), en de set vraagt nu ook `_optOnlineLinkHtml`, `_optOnlineAkkoordHtml` en `_accordOptNrs` in zijn selectie (gedraaid met een tijdelijke kopie; het bestand in de repo is niet aangepast en loopt op v4.131.0 vast); `test_keuzes_v4.128.0.js` 182 van 189, de zeven missers vergelijken het document en de tabel van de link letterlijk met v4.127.0. Nagemeten: het document is gelijk na het omwisselen van de slotzin, en de cijfers van de link zijn gelijk na het weglaten van de nieuwe velden.
- Statische weergave van de klantpagina met de echte opmaak, als schermafbeelding bekeken.

**Niet getest**
- De Edge Function op Supabase zelf, met een echte link, echte mail en een echte browser. De klantpagina op een telefoon. Het verwerken tegen de echte database. Tot het testplan in SYSTEEM.md gelopen is heet dit niet werkend.

## v4.130.0 — Geldigheid van een verstuurde offerte verlengen zonder nieuwe link (2026-11-24)

Gebouwd op v4.129.1, live opgehaald van GitHub op 24-11-2026 bij de start van deze bouw en opnieuw vlak voor het afronden (2.175.600 bytes, beide keren identiek). De projectkopie stond op v4.128.0 en is niet gebruikt. Geen SQL, geen wijziging aan een Edge Function.

**Aanleiding**
- Gian 24-11: "Kan ik de termijn van een verzonden offerte voor de klant verlengen zonder een nieuwe link te hoeven maken?"
- Gelezen op 24-11-2026 in de Edge Functions zelf, opgehaald via de Supabase-koppeling:
  - `offerte-accord` (versie 43) toetst een offerte-link bij elke opening aan `calculaties.offerte_config.geldigTot` (functie `geldigTotVoor`), niet aan het snapshot. Een latere datum daar zet dezelfde link weer open.
  - `offerte-herinnering` (versie 29) rekent voor de herinnering, de verlopen-mail en de afsluittaak eerst met `snapshot.geldigTot` op de link en pas daarna met de calculatie.
  - `offerte-verzenden` (versie 38) haalt de zin "De offerte is geldig tot" uit `snapshot.geldigTot`, en wist bij opnieuw mailen van dezelfde link de vier opvolgstempels.
- Gelezen in de live `index.html` v4.129.1: het veld Geldig tot zit bij een verzonden calculatie op slot. De omweg via Concept gooit de bevroren tarieven weg en legt bij opnieuw vergrendelen de tarieven van die dag vast (`setCalcStatus`); bovendien bleef de automaat dan op de oude datum lopen.
- Besluiten Gian 24-11: de knop bouwen, met een mail naar de klant, alleen voor offertes. Tijdens de bouw: "geen beltaken meer na verlenging".

**Gebouwd**
- Venster Accordeerlink, bij een open link: een regel **Geldig tot** met de datum uit de calculatie (`_verlengRegelHtml`). Is die datum voorbij, dan staat er in rood "Verlopen op ... De klant kan niet meer akkoord geven." Na een verlenging staat eronder wanneer er verlengd is en wat de datum was.
- Knop **Geldigheid verlengen** (`_accordVerlengen`), onder de mailknop. Het venster vraagt een nieuwe datum; het voorstel is vandaag plus de norm van het klanttype (particulier 21, zakelijk 30, VvE 180 dagen), of de huidige datum plus die norm als dat later is.
- Verlengen (`_verlengUitvoeren`) doet in deze volgorde:
  1. de link vers lezen; staat hij niet meer open, dan stopt het en is er niets gewijzigd;
  2. `calculaties.offerte_config.geldigTot` zetten via `_offCfgGerichtZetten` (vers lezen, alleen dit veld, schrijven);
  3. op de link `snapshot.geldigTot` bijwerken, de verlenging noteren in `snapshot.verlengingen` (`op`, `van`, `tot`), de stempels `herinnering_op`, `verlopen_mail_op` en `afsluittaak_op` wissen, en `beltaak_op` gevuld houden of vullen;
  4. als het vinkje aan staat: mailen via de bestaande `offerte-verzenden`;
  5. na de mail `beltaak_op` terugzetten, omdat `offerte-verzenden` dat stempel bij elke verzending wist.
- **Geen beltaken meer na een verlenging** (besluit Gian). De automaat maakt een beltaak zolang `beltaak_op` leeg is. Na een verlenging is dat stempel altijd gevuld: stond het er al, dan blijft het; stond het er niet, dan komt het tijdstip van de verlenging erin en zet `snapshot.belVervalt` dat het geen echte beltaak was. Het schema in het venster toont dan bij Nabellen door Maud "vervalt na de verlenging" in plaats van "gedaan op". Een beltaak die al in de Takenapp staat blijft staan.
- Vinkje **Klant een mail sturen dat de offerte langer geldig is**, standaard aan, met een voorgevulde tekst die de nieuwe datum noemt en zegt dat de datum uit de mail geldt als in het document nog de eerdere staat. Wijzig je de datum en is de tekst nog de voorgestelde, dan gaat de datum in de tekst mee. Eigen tekst wordt niet overschreven.
- Het vinkje ontbreekt, met de reden erbij, als er geen e-mailadres in de link staat, als de offerte nog niet vanuit de app gemaild is, als er nog een verzending ingepland staat, of als de wachtrij niet gelezen kon worden.
- Meldingen na afloop zeggen wat gelukt is en wat niet (`_verlengMelding`): verlengd en gemaild; verlengd maar mail niet verstuurd; verlengd maar de opvolging niet bijgewerkt (dan gaat er geen mail uit, die zou de oude datum noemen); gemaild maar het stempel van de beltaak niet teruggezet (dan kan Maud toch een beltaak krijgen).
- Een datum in het verleden, dezelfde datum en een ongeldige datum worden geweigerd. Een datum vóór de huidige vraagt om bevestiging ("dat is inkorten").

**Ook gewijzigd**
- `_opvolgBlokHtml` toont bij Nabellen door Maud "vervalt na de verlenging" als `snapshot.belVervalt` gezet is en het stempel er staat (zie hierboven).
- `_opvolgBlokHtml` (het schema Automatische opvolging in het venster) las `c.offerte_config`. De calculatie in het geheugen heet `offerteConfig` (`_mapCalcHeaderFromDB`), dus het klanttype werd daar nooit gelezen. Bij een VvE toonde het venster daardoor datums voor de herinnering en de verlopen-mail, terwijl de automaat bij een VvE geen mails stuurt. Nu staat er "niet bij een VvE". Het schema voor een particuliere klant is letterlijk gelijk gebleven (test E1). Dit is alleen weergave in het venster; de automaat zelf deed het al goed.

**Keuzes Claude**
- De mail gaat via `offerte-verzenden` zoals die is. Gevolg: het onderwerp blijft "Offerte" met nummer en projectnaam, onder de tekst staan de knop "Offerte bekijken en akkoord geven" en de zin "De offerte is geldig tot" met de nieuwe datum, en de herinnering en de verlopen-mail beginnen opnieuw vanaf de dag van die mail. Een eigen onderwerpregel vraagt een wijziging van de Edge Function en is niet gebouwd.
- "Geen beltaken meer" is gebouwd door het stempel gevuld te houden, niet door de Edge Function te wijzigen. Het terugzetten na de mail gebeurt ook als de mail een fout meldt: de mail kan dan toch de deur uit zijn en het stempel gewist.
- Het stempel wordt na de mail teruggezet in een aparte schrijfronde. In de tussentijd kan de automaat geen beltaak maken: die draait alleen op werkdagochtenden en maakt een beltaak op zijn vroegst de maandag na de dag van mailen (gelezen in `offerte-herinnering` versie 29).
- De verlenging wordt genoteerd in het snapshot van de link en niet in een nieuwe kolom, zodat er geen SQL nodig is. `offerte-accord` stuurt het snapshot door naar de browser van de klant; er staan alleen datums in.
- De status van de calculatie, de offertedatum en de bevroren tarieven blijven ongemoeid.

**Niet gewijzigd (bewust)**
- Onderhoudsplannen en houtrot-opgaven: die hebben een eigen venster en een eigen bron voor de datum. `_verlengUitvoeren` weigert een link met een `onderhoudsplan_id` of `oplevering_id`.
- De PDF die de klant ziet. Die is bevroren bij het aanmaken van de link; staat daar een geldig-tot-datum in, dan blijft dat de oude. Het venster zegt dat.
- De Edge Functions en de database.

**Bekende beperkingen**
- Mail je na een verlenging dezelfde link opnieuw met de gewone knop **Offerte opnieuw mailen**, dan wist `offerte-verzenden` het stempel van de beltaak weer. Stond er voor deze calculatie nog nooit een beltaak in de tabel `taken`, dan maakt de automaat er de maandag daarna alsnog een (de index `taken_offerte_uniek`, gemeten 24-11-2026, laat er per calculatie één toe). Het venster toont in dat geval weer de geplande maandag.
- Knop Controleer meldt na een verlenging dat de geldigheid langer is dan de norm voor het klanttype. Dat klopt en is geen fout.
- Mislukt stap 3 (de link bijwerken) nadat stap 2 (de calculatie) gelukt is, dan is de link wel verlengd maar rekent de automaat nog met de oude datum. De melding zegt dat; opnieuw verlengen of de opvolging uitzetten lost het op.
- Wordt er verlengd zonder mail terwijl de nieuwe datum minder dan zeven dagen weg ligt, dan stuurt de automaat de eerstvolgende werkdagochtend een herinnering met de nieuwe datum.

**Getest**
- Poorten: het inline script parseert in Node; div-tags 1549 / 1552 tegen 1533 / 1536 in v4.129.1 (zestien erbij aan beide kanten); script-tags 6 / 6; CSS-accolades 931 / 931, ongewijzigd.
- `test_verlengen_v4.130.0.js` (nieuw), v4.129.1 naast v4.130.0, functies met acorn uit het bestand gesneden: 128 controles, alle goed. De losse functies (38), het verlengen tegen een nagebootste database met alle foutpaden (30), geen beltaken na een verlenging (17), de aansluiting op de regels van de drie Edge Functions zoals op 24-11 gelezen (6), het venster in jsdom (28), het opvolgblok oud naast nieuw (5) en wat niet mocht veranderen (4: veertien bestaande functies letterlijk gelijk, precies twee gewijzigd, precies tien nieuw, geen verdwenen).
- De test op de proef gesteld met drie opzettelijke fouten in een kopie (stempels niet wissen; de controle op een open link weghalen; het stempel van de beltaak na de mail niet terugzetten): alle drie gevonden.
- Gemeten in de live database op 24-11-2026: de policy op `offerte_accorderingen` staat een ingelogde gebruiker alles toe, dus de app mag `snapshot` en de stempels schrijven; 33 open offerte-links, waarvan 23 gemaild en 32 met een leesbare `snapshot.geldigTot`.
- Statische weergave van beide vensters met de echte opmaak, als schermafbeelding bekeken.

**Niet getest**
- In de echte app tegen de echte database, en de mail naar een echte klant. De Edge Functions zijn gelezen, niet aangeroepen. Tot het testplan in SYSTEEM.md gelopen is heet dit niet werkend.

## v4.129.1 — Opties: de optieregel oogt niet meer als vervallen, rode lijn, verschillen met de basis zichtbaar (2026-11-22)

Gebouwd op v4.129.0, live opgehaald van GitHub op 22-11-2026 bij de start van deze bouw (2.168.280 bytes, gelijk aan de levering van 22-11). Alleen weergave; geen SQL, geen andere berekening.

**Aanleiding**
- Gian 22-11, met twee schermafbeeldingen van een optie van de soort Extra bewerking: "de optie regel werkt niet goed bij een keuze voor een extra bewerking. Alleen de basis is aan te passen terwijl juist het optie verfbewerkingen schema een extra bewerking moet krijgen."
- Gelezen in de live v4.129.0: de optieregel was wel te bewerken. De opmaak maakte een niet-gekozen optieregel grijs (doorzichtigheid 0,55 op de bewerkingen) en doorgestreept, hetzelfde beeld als een vervallen regel; er zat geen blokkade in de opmaak en geen in `updRegelStap`, `addRegelStap`, `delRegelStap`. Gian heeft daarna bevestigd dat bewerken werkt ("werkt inderdaad"). Het beeld was dus de fout; het stamt uit v4.125.0.
- Besluiten Gian 22-11: geen blauwe rand maar een subtiel rood lijntje om de optie; de uitlegzin boven de bewerkingen; afwijkingen van de basisregel markeren (keuze b); het ruitje dikker en rood; een tekst bij de posten van een optie dat de omschrijving ze moet noemen.

**Gewijzigd**
- Een niet-gekozen optieregel is niet meer grijs en niet meer doorgestreept. Een basisregel die door een gekozen optie vervangen is blijft dat wel.
- Om een optieregel staat een dunne rode lijn in plaats van de blauwe rand links en de blauwe achtergrond.
- Boven de bewerkingen van een optieregel staat een uitlegzin (`_optRegelHintHtml`). Bij Extra bewerking: "Dit is de optie. Pas hier aan wat de klant extra krijgt; de basisregel erboven blijft de uitvoering zonder de optie." Is de kopie nog gelijk aan de basis, dan staat dat erbij. Bij Ander verfsysteem en bij Hele regel als optie een eigen zin.
- Bij de soort Extra bewerking (optieregel met hetzelfde verfsysteem als zijn basisregel) vergelijkt `_optStapVerschillen` de bewerkingen met die van de basisregel. Achter een bewerking die niet in de basis staat komt het label "extra"; achter een bewerking met een ander percentage, andere minuten, ander materiaal of ander verbruik komt "anders dan basis" met wat de basis heeft, bijvoorbeeld "basis 25%". Staat een bewerking wel in de basis en niet in de optie, dan noemt de uitlegzin die.
- Het ruitje ◇ op een regel en in de kop van een hoofdgroep of onderdeel is dikker en rood (klasse `opt-ruit`).
- Blok Opties voor de klant, bij "Posten bij deze optie": zodra er een post staat, de tekst "De klant ziet deze post niet apart op de offerte. Noem hem in de omschrijving hierboven, anders weet de klant niet dat hij in de meerprijs zit." Het venster van de post en de melding na het toevoegen zeggen hetzelfde.

**Keuzes Claude**
- De rode lijn en het niet meer grijs zijn geldt ook voor een hoofdgroep of onderdeel als optie. De regels daarin zijn net zo goed te bewerken, en twee soorten randen voor hetzelfde begrip zou verwarren.
- De vergelijking met de basis staat alleen bij Extra bewerking. Bij een ander verfsysteem wijkt elke bewerking af en zegt een label niets.
- Bewerkingen worden aan elkaar gekoppeld op de bewerking uit de bibliotheek (of op naam), eerst de exact gelijke en dan de eerste met dezelfde naam. Staat een bewerking twee keer in de regel, zoals Gronden in het voorbeeld van Gian, dan krijgt precies één van de twee het label.

**Niet gewijzigd (bewust)**
- Elke berekening, de database en de offerte voor de klant.
- Het blauwe label "OPTIE 1 · in plaats van · niet gekozen"; groen bij gekozen.

**Getest**
- Poorten: het inline script parseert in Node; div-tags 1533 / 1536 tegen 1531 / 1534 in v4.129.0 (twee erbij, gebalanceerd); script-tags 6 / 6; CSS-accolades 931 / 931 tegen 923 / 923.
- `test_optieregel_v4.129.1.js` (nieuw), v4.129.0 naast v4.129.1: 23 controles, alle goed. De vergelijking met de basisregel (gelijk, extra, anders met "basis 25%", ontbrekend, twee keer dezelfde bewerking), de uitlegzinnen, de labels in de weergave van een regel, de tekst bij de posten in enkelvoud en meervoud, en dat een gewone regel en de kop van een deel op het ruitje na gelijk zijn aan v4.129.0.
- v4.129.0 naast v4.129.1: 30 controles, alle goed (totaal, alle samenstellingen, documenten, werkbon, calculatieprint, Controleer, cijfers voor de link, plan-rekenpad).
- `test_posten_v4.129.0.js` tegen v4.127.0 en v4.129.1: 69 controles, alle goed. `test_keuzes_v4.128.0.js` tegen v4.127.0 en v4.129.1: 189 controles, alle goed.
- Statische weergave van een optieregel en een onderdeel als optie met de echte opmaak, als schermafbeelding bekeken: rode lijn, uitlegzin, labels en ruitje staan er.

**Niet getest**
- In een echte browser. Hoe dik het ruitje op het scherm van Gian uitvalt is een kwestie van smaak en van het lettertype op dat apparaat.

## v4.129.0 — Opties: vaste posten bij een optie (steiger, hoogwerker, container) (2026-11-22)

Gebouwd op v4.128.1, live opgehaald van GitHub op 22-11-2026 bij de start van deze bouw en opnieuw vlak voor het afronden (2.148.702 bytes, beide keren identiek). Dit is release 2 uit het ontwerpmemo "Keuzes voor de klant, online samenstellen" van 20-11-2026: stap B. Stap D (online kiezen door de klant) is niet gebouwd.

**Aanleiding**
- Besluit Gian 20-11 (memo): een vaste post zoals een steiger of hoogwerker moet bij een keuze kunnen horen; dat komt regelmatig voor.
- Gian 22-11, na de eerste test van v4.128.0 en v4.128.1 in echt gebruik: "Deze versie bevalt en je mag door."
- Besluiten Gian 22-11 op het voorstel: alleen een vast bedrag of aantal × prijs, geen post per dag of per week (keuze a); een post bij een optie wordt nooit verwerkt in de eenheidsprijs; geen percentageposten bij een optie.

**Database (eerst gedraaid)**
- `sql/opties_03_staart.sql`: kolommen `optie_id` en `optie_post` (text, niet verplicht) op `staart`, met de controle `staart_optie_post_bij_optie` (een post binnen een optie hoort bij een optie). Live gedraaid op 22-11-2026 via de Supabase-koppeling (`apply_migration`). Nagemeten: beide kolommen en de controle bestaan, 336 staartrijen, geen enkele met een waarde.
- v4.128.1 en ouder noemt de kolommen niet en merkt er niets van.

**Hoe het werkt**
- In het blok Opties voor de klant staat bij elke optie "Posten bij deze optie" met de knop + post. Het venster (`optPostOpen`) biedt de staartbibliotheek of een eigen post: naam, vast bedrag of aantal × prijs, BTW-tarief (volg calculatie, of 9% of 21% als derden-post) en het vinkje Materieel. Een template per dag of per week uit de bibliotheek komt als aantal × prijs met dag of week als eenheid; het aantal vul je zelf in. Percentage-templates, Afdekvilt en Kleinschaligheidstoeslag staan niet in de lijst.
- Zolang de optie niet gekozen is staat de post bij de optie zelf: `calculaties.offerte_config.opties[].posten` (lijst van `{id, naam, type: 'vast' of 'eenheid', bedrag, hoeveelheid, eenheid, btwPct, kostensoort}`). Niet in de tabel `staart`. De rekenkern, de basis, de staartlijst, de werkbon, de Yoobi-export en het onderhoudsplan zien hem dan niet.
- `_optMetStand` telt de posten mee in elke samenstelling waarin de optie aan staat. Ze zitten daardoor in de meerprijs en in de tabel van de accordeerlink. Op de offerte staat de post niet apart; de klant ziet één meerprijs.
- Keuze vastleggen (`_optSchrijfStaart`, ongewijzigd): de posten van de gekozen opties worden echte staartposten, met `staart.optie_id` en `staart.optie_post` gevuld. Calculatie, werkbon, planning en Yoobi-export rekenen er dan mee. Het offertedocument blijft de basis tonen (zonder die posten) met de keuze en het nieuwe totaal eronder.
- In de staartlijst draagt zo'n post het label van de optie en heeft hij geen knoppen; `editStaart` en `delStaart` weigeren. Wijzigen doe je bij de optie, na Keuze wissen.
- Keuze wissen haalt precies die rijen weer uit de staart; de posten blijven bij de optie staan. Leg je een andere keuze vast, dan houden de posten die blijven hun rij.
- Maximaal zes posten per optie (`OPT_POST_MAX`).

**Ook gewijzigd**
- Dupliceren: de posten bij een optie gaan mee met de optie (ze staan in `offerte_config.opties`); de echte staartposten van een vastgelegde keuze gaan niet mee, net als de keuze zelf.
- Een optie opheffen, of een deel met ↩ weer gewoon maken, neemt de posten bij die optie mee; de bevestiging noemt dat.
- Vangnet: staat er in de staart een post met een `optie_id` terwijl die optie niet gekozen is, dan meldt het blok dat als fout (het totaal is te hoog), wordt het offertedocument niet gemaakt, en ruimt Keuze wissen de post op. Bestaat de optie niet meer, dan heeft de post in de staartlijst het label "optie onbekend" en gewone knoppen.
- De namen "afdekvilt" en "kleinschalig" worden bij een optiepost geweigerd, omdat de app posten met die naam als de automatische post behandelt.

**Keuzes Claude**
- Een nieuwe post staat in het venster standaard op Materieel aangevinkt, omdat het meestal een steiger of hoogwerker is.
- Een optie die alleen posten heeft en geen regel of deel staat niet op de offerte (bestaande regel: "heeft geen regels of delen meer").
- De echte post houdt de waarden van de post bij de optie; die is de bron. Daarom is bewerken in de staartlijst afgesloten.

**Niet gewijzigd (bewust)**
- De rekenkern `_berekenOfferteCijfers`, `_optSimStaart` en `_optSchrijfStaart`.
- De klantpagina en de Edge Function `offerte-accord`.
- De offerte voor de klant: geen nieuwe regels of teksten.

**Bekende beperkingen**
- Geen post per dag of per week en geen percentage bij een optie (besluit). Een hoogwerker voor twee dagen is 2 × de dagprijs.
- De klant ziet de post niet apart. Moet hij weten dat er een steiger in de meerprijs zit, dan hoort dat in de omschrijving van de optie.
- De post telt niet mee in de werkdagen en wordt niet verwerkt in de eenheidsprijs.
- Het onderhoudsplan rekent met de staart van de calculatie: een post bij een niet-gekozen optie zit daar niet in, een post van een vastgelegde keuze wel.

**Getest**
- Poorten op het gepatchte bestand: het inline script parseert in Node; div-tags 1531 open / 1534 dicht tegen 1523 / 1526 in v4.128.1 (acht erbij, gebalanceerd); script-tags 6 / 6; CSS-accolades 923 / 923 tegen 918 / 918.
- `test_posten_v4.129.0.js` (nieuw), 69 controles, alle goed. De referentie is het echte v4.127.0, waar opties met delen en posten niet bestaan: elke stand is daar met de hand gezet, de posten als gewone staartposten, en de staart is bijgewerkt met de echte routines van de app. Proefcalculatie op 9% BTW met een steiger van derden op 21%, een hoogwerker van 2 dagen, een container en een post bij een "in plaats van"-optie.
  - Alle 256 samenstellingen zijn op de cent gelijk in bedrag exclusief, BTW en inclusief, en gelijk in werkdagen.
  - Posten toevoegen verandert de basis en de staart niet; alleen de meerprijs van de opties met een post stijgt.
  - Vastleggen: het totaal is de voorspelde samenstelling, de rijen staan met `optie_id` en `optie_post` in de database, de echte bijwerkroutines veranderen daarna niets, en de hele tabel van 256 is na het vastleggen nog dezelfde.
  - Andere keuze, wissen, dupliceren, post wijzigen en weghalen, optie opheffen, en het vangnet voor een post die niet bij een gekozen optie hoort.
- v4.128.1 naast v4.129.0 zonder posten: 30 controles, alle goed (totaal, alle samenstellingen, documenten, werkbon, calculatieprint, Controleer, cijfers voor de link, plan-rekenpad).
- `test_keuzes_v4.128.0.js` tegen v4.127.0 en v4.129.0: 189 controles, alle goed. Het bestand is bijgewerkt zodat het versienummer in voetregels niet meer meetelt.
- Statische weergave van het blok en het venster met de echte opmaak, als schermafbeelding bekeken.

**Niet getest**
- In een echte browser met de echte database. In de nagebootste pagina werkt het wisselen tussen "Vast bedrag" en "Aantal × prijs" (velden tonen en verbergen) niet; dat deel van het venster is alleen gelezen.
- De offerte-PDF als bestand en een echte accordeerlink met posten.
- Terugzetten uit de prullenbak van een staartpost met een `optie_id`.

## v4.128.1 — Opties: duidelijker namen op het scherm, het woord "erbij" verdwijnt (2026-11-22)

Gebouwd op v4.128.0, live opgehaald van GitHub op 22-11-2026 bij de start van deze bouw (2.146.913 bytes, gelijk aan de levering van 22-11). Alleen teksten op het scherm; geen SQL.

**Aanleiding**
- Gian 22-11, bij de eerste test van v4.128.0, met twee schermafbeeldingen: hij wilde "Gevelkozijnen omkleuren naar antraciet, een extra grondlaag" als optie en koos in het venster "Erbij". Daardoor stond de hele regel Gevelkozijnen en -ramen uit in de basis, met een meerprijs van € 5.774,79 voor al het kozijnwerk. Bedoeld was de middelste soort: dezelfde regel met een extra bewerking.
- Gian: "verwarrende term dan wel voor deze keuze. Dat blijf ik verwarren ben ik bang." "Erbij" las als "een bewerking erbij". Voorstel van Claude met drie namen, door Gian goedgekeurd op 22-11.

**Gewijzigd**
- Venster "Optie voor de klant" bij een regel (`optOpenMaak`), de drie rondjes:
  - "In plaats van: een ander verfsysteem op hetzelfde oppervlak" heet nu **Ander verfsysteem.** De klant kiest tussen het systeem van nu en een ander systeem op hetzelfde oppervlak.
  - "In plaats van: dezelfde regel met een extra bewerking" heet nu **Extra bewerking.** De klant kiest dezelfde regel zonder of met een extra laag of bewerking.
  - "Erbij: deze regel is extra werk en staat uit in de basis" heet nu **Hele regel als optie.** Dit werk staat uit in de basis; de klant kan het laten doen.
- Label op een regel: "OPTIE 1 · hele regel · niet gekozen" in plaats van "· erbij ·". De eerste twee soorten houden "in plaats van".
- Label in de kop van een deel: "OPTIE 3 · heel onderdeel · niet gekozen" of "· hele hoofdgroep ·".
- Blok Opties voor de klant, onder het nummer: `_optSoortLabel` (nieuw) noemt de optie naar wat ze omvat: in plaats van, hele regel, heel onderdeel, hele hoofdgroep, of bij een mengsel "hele delen en regels". Dezelfde naam staat in de lijst "Hoort bij" van het venster.
- De uitleg in het lege blok, de hulpteksten op de knoppen ◇ en twee alinea's van de welkomsttekst gebruiken dezelfde namen.

**Niet gewijzigd (bewust)**
- De waarde in de database: `offerte_config.opties[].soort` blijft `erbij` of `vervang`, en de rondjes houden hun waarden `systeem`, `kopie` en `erbij`. Bestaande opties veranderen niet.
- De offerte voor de klant: daar stond het woord niet.
- Elke berekening.

**Getest**
- Poorten: het inline script parseert in Node; div-tags 1523 / 1526, script-tags 6 / 6, CSS-accolades 918 / 918, alle drie gelijk aan v4.128.0.
- v4.128.0 naast v4.128.1 in het testharnas, voor een calculatie zonder opties, met regel-opties en met acht opties waaronder delen: 30 controles, alle goed. Totaal, alle samenstellingen, de meldingen in het blok, offertedocument (scherm en PDF), werkbon, calculatieprint, cijfers voor de accordeerlink, Controleer en het plan-rekenpad zijn gelijk, op het versienummer in de voetregel na.
- `test_keuzes_v4.128.0.js` (bijgewerkt, zelfde bestandsnaam) tegen v4.127.0 en v4.128.1: 189 controles, alle goed. Zes nieuwe voor de namen: de soort per optie in het blok, de drie namen in het venster, de ongewijzigde waarden achter de rondjes, en dat het woord "erbij" niet meer in het blok, de koppen en de regellabels staat.

**Niet getest**
- In een echte browser of op de iPad. Het venster is alleen als tekst gecontroleerd, niet als beeld.

## v4.128.0 — Een gevel, ruimte of onderdeel als keuze voor de klant, en acht opties per offerte (2026-11-22)

Gebouwd op v4.127.0, live opgehaald van GitHub op 21-11-2026 bij de start van deze bouw en opnieuw op 22-11-2026 vlak voor het afronden (2.120.034 bytes, beide keren identiek en gelijk aan de projectkopie). Dit is release 1 uit het ontwerpmemo "Keuzes voor de klant, online samenstellen" van 20-11-2026: stap A (delen als keuze) en stap C (acht keuzes). Stap B (vaste posten bij een keuze) en stap D (online kiezen) zijn niet gebouwd.

**Aanleiding**
- Besluiten Gian 20-11 (memo): de klant kan ook gevels, ruimtes of onderdelen erbij kiezen, alleen wat Gian klaarzet; basis klein, klant zet erbij; maximaal acht keuzes per offerte.
- Besluiten Gian 21-11 bij de start van de bouw: op de offerte heet alles "Optie" en nummert door in één lijst; kozijntekeningen van een gevel die als keuze wordt aangeboden staan wel in de offertebijlage; zonder de oude testbestanden verder (die staan niet in de repo, gemeten 21-11 in de repo-boom).

**Database (eerst gedraaid)**
- `sql/opties_02_delen.sql`: kolom `optie_id` (text, niet verplicht) op `hoofdgroepen` en op `onderdelen`. Live gedraaid op 21-11-2026 via de Supabase-koppeling (`apply_migration`), daarna een tweede keer als proef op idempotentie. Nagemeten: beide kolommen bestaan, 146 hoofdgroepen en 341 onderdelen, geen enkele met een waarde.
- Geen verwijssleutel en geen constraint, net als `calc_regels.optie_id`: de optie zelf staat in `calculaties.offerte_config.opties`.
- Prullenbak: `prullenbak_herstel` zet terug met `jsonb_populate_record` (gelezen 21-11); een bewaarde rij van vóór deze migratie krijgt een lege `optie_id` en blijft terug te zetten.
- v4.127.0 en ouder noemt de kolom niet en laadt met `select *`; die versies merken er niets van.

**Gebouwd: een deel als keuze (stap A)**
- Knop **◇** in de kop van een hoofdgroep of onderdeel (`optDeelMaak`): één klik, het deel staat uit in de basis (`actief = false`) en hangt met `optie_id` aan een nieuwe optie van de soort "erbij". De titel is de naam van het deel (bij een onderdeel "Hoofdgroep · Onderdeel"); titel en klanttekst pas je aan in het blok Opties voor de klant. Alleen in concept en zonder vastgelegde keuze, zoals bij regels.
- De koppeling staat op het deel, niet op de regels. Regels in het deel houden hun eigen vinkje; een regel die later in het deel komt hoort er vanzelf bij.
- Knop **↩** (`optDeelLos`): weer een gewoon deel, aan. Blijft de optie daardoor leeg achter, dan gaat die mee weg; staat er een klanttekst in, dan vraagt de app eerst om bevestiging.
- Het vinkje van een deel dat een keuze is, is niet met de hand om te zetten (`toggleHgActief`, `toggleOdActief`): het volgt de keuze, net als bij een optieregel.
- Niet nesten (`_optDeelBlokkade`, `_optAanbod`): een onderdeel in een hoofdgroep die zelf een keuze is, een hoofdgroep met een onderdeel-keuze erin, en een deel met een optieregel erin worden geweigerd met een melding. Bij een regel in een keuze-deel ontbreekt de knop ◇. Ontstaat zo'n stand toch (bijvoorbeeld via de prullenbak), dan doet het geneste item niet mee en meldt het blok waarom.
- `_optAanbod` kent nu naast regels ook delen. Een item heeft een tabel (`calc_regels`, `hoofdgroepen` of `onderdelen`); `_optMetStand` en `_optPasStandToe` zetten regels en delen op dezelfde manier om. Vastleggen en wissen van een keuze schrijven elk vinkje naar zijn eigen tabel.
- Een deel waarvan de optie niet meer bestaat krijgt het label "optie onbekend" met ↩, en het blok meldt het.
- Dupliceren: een deel dat een keuze is blijft dat in de kopie en staat daar uit (basis), ook als het in het origineel gekozen was. De vastgelegde keuze gaat niet mee (ongewijzigd).
- Verwijderen van een deel dat een keuze is wordt geweigerd zolang er een keuze is vastgelegd (zoals `delReg`).

**Gebouwd: uit door een keuze is niet vervallen**
- Nieuwe functie `_optDeelUit(deel)`: het deel heeft een `optie_id` en staat uit.
- Blok Oorspronkelijk volledig / Aangepast / Verschil (vervalt): `_optHeeftVervallen` en `_msHeeftVervallen` slaan zo'n deel en alles erin over; `_calcTotalForArchive(c, true)` en `(c, 'volledig')` tellen het niet mee. Het bevroren oorspronkelijke bedrag bij vergrendelen is daardoor de basis.
- `calcHoofdgroepTotalenOrigineel` en `calcProjectTotalenOrigineel` tellen een deel dat als keuze uit staat niet mee.
- Werkbon (`_werkbonHtml`): zo'n deel staat niet op de bon, ook niet doorgestreept bij een vergrendelde calculatie.
- Calculatie-PDF (`printCalc`): grijs, niet doorgestreept, met "(keuze voor de klant, niet gekozen)"; een gekozen deel krijgt "(gekozen optie)".
- Onderhoudsplan: `_ohpProjectRauw`, de gemiddelden bij per regel en per stap in `_ohpBeurtBasisBedrag`, en de twee invulschermen slaan zo'n deel over.
- Opmaak in de calculatie: blauwe rand links, grijs, niet doorgestreept (klasse `is-keuze`).

**Gebouwd: tekeningen van een aangeboden deel (besluit Gian 21-11)**
- `_kozijnenVoorOfferte(c)`: de kozijntekeningen voor de klantofferte, inclusief die van een deel dat als keuze wordt aangeboden. Gebruikt in de offerte-PDF, de doorlopende print en het vinkje Bijlage kozijnen. Bij de locatie staat het optienummer: "Buiten · Achtergevel · Optie 3" (`_optTekLabels`).
- Is er een keuze vastgelegd, dan staan alleen de tekeningen van wat gekozen is in de bijlage.
- Intern verandert niets: de losse kozijnen-print, het archief en de werkvoorbereiding naar Craft (`_kozijnenVoorDocument`) tonen alleen wat aan staat. Gebreken en deuronderkanten tellen alleen wat aan staat.
- Correctie op de vraag van 21-11: de klantofferte heeft als bijlage alleen kozijntekeningen en foto's, geen meetstaat (`offerte_config.bijlageKozijnen`, `bijlageFotos`). Er is dus alleen iets voor de tekeningen gebouwd. Voor een losse optieregel "erbij" verandert niets.

**Gebouwd: acht opties (stap C)**
- `OPT_MAX` van 4 naar 8: maximaal 256 samenstellingen.
- `_optBereken(c, wens)`: tot en met vier opties (`OPT_VOL_AUTO`) rekent het alles direct door, zoals in v4.125.0. Daarboven alleen de basis, elke optie los en de samenstelling die nu aan staat of in het blok is aangevinkt. `wens.volledig` rekent alle samenstellingen door; `wens.kies` rekent één samenstelling gericht mee.
- Alle samenstellingen worden doorgerekend bij Controleer (`_controleerVerzamel`), bij het maken van de accordeerlink (`_optTabelVoorLink`) en op de knop "Alle N samenstellingen doorrekenen" in het blok. Na die knop toont het blok hoeveel samenstellingen er zijn doorgerekend en in hoeveel tijd. De tabel verdwijnt bij de volgende wijziging, zodat hij altijd bij de stand van dat moment hoort.
- `optKiesToggle` en `optLegVast` rekenen niet meer alles door om alleen de vinkjes te lezen.
- Papier: ongewijzigd. Bij één of twee opties de tabel per samenstelling, daarboven alleen de losse meerprijzen.

**Keuzes Claude**
- Tot en met vier opties blijft het blok alles direct doorrekenen. Het memo stelde licht rekenen voor elke omvang voor; zo verandert er niets aan wat sinds v4.125.0 in gebruik is.
- De knoppen ◇ en ↩ op een deel houden de bewerking vast tot de automatische staartposten zijn bijgewerkt (`_optNaDeelWijziging`). Een tweede tik in die tijd wordt genegeerd. Zie Bijvangst.
- Wordt een deel verwijderd dat een keuze is, dan blijft de optie staan met de melding "heeft geen regels of delen meer" (zoals bij regels). Zo sluit het deel weer aan als het uit de prullenbak terugkomt.

**Niet gewijzigd (bewust)**
- De rekenkern `_berekenOfferteCijfers` en de staartsimulatie `_optSimStaart`.
- De zin onder de opties en de klantpagina: online akkoord geldt nog steeds voor de basis of voor een keuze die Gian heeft vastgelegd.
- De Edge Function `offerte-accord`.

**Bekende beperkingen**
- Rekentijd, gemeten in Node op 21-11 (niet in een browser, niet op de iPad): 256 samenstellingen kosten ongeveer 0,3 seconde op een calculatie van 15 regels en 2,9 seconden op een van 141 regels met 50 meetrijen. De rekenkern zelf kost op die grote calculatie 8,8 ms per keer. Bij Controleer en bij het maken van een link met acht opties op een groot werk staat het scherm dus even stil. Het blok toont de gemeten tijd na de knop.
- Boven vier opties controleert het maken van het offertedocument alleen de samenstellingen die het direct doorrekent. Of elke samenstelling te berekenen is, blijkt bij Controleer.
- Een keuze kan niet uit meerdere delen bestaan via de knop ◇: één klik is één deel is één optie. Een losse regel aan een bestaande optie "erbij" hangen kan wel (venster bij de regel).
- Een gekozen deel is op een vergrendelde calculatie niet met het vinkje uit te zetten; dat kan met Keuze wissen, of met de vinkjes van de onderdelen of regels erin.
- Gebrek-stippen op foto's hangen niet aan een hoofdgroep en tellen altijd mee (bestaand gedrag).
- "Oorspronkelijk volledig" rekent de staartposten met de waarden van nu (bestaande beperking uit v4.127.0).

**Bijvangst (niet gerepareerd)**
- Lopen twee rondes van `_syncGebrekToeslagen` door elkaar, dan kunnen ze allebei dezelfde ontbrekende gebrekpost toevoegen. Gemeten in het testharnas op 21-11 met twee rondes direct na elkaar: "Scheur / naad herstel" en "Kit vervangen herstel" stonden dubbel in de staart. De routine heeft geen bezig-vlag, anders dan `_syncAfdekvilt` en `_syncKleinschalig`. Of dit in gebruik voorkomt is niet gemeten; het vraagt twee wijzigingen binnen de tijd van één databaseronde. De routine is niet aangeraakt; alleen de twee nieuwe knoppen wachten op hun eigen ronde.

**Getest**
- Poorten op het gepatchte bestand: het inline script parseert in Node; div-tags 1523 open / 1526 dicht tegen 1520 / 1523 in v4.127.0 (drie erbij, gebalanceerd); script-tags 6 / 6; CSS-accolades 918 / 918 tegen 914 / 914.
- Testharnas `test_keuzes_v4.128.0.js` met `test_keuzes_laad.js` en `test_keuzes_fixture.js`: laadt alle functies uit het echte v4.127.0 en het echte v4.128.0 in een eigen omgeving, met een nagebootste database. 183 controles, alle goed. Onder meer:
  - Alle 256 samenstellingen van acht opties (twee regel-opties uit v4.125.0, vier onderdelen, één hoofdgroep, één losse regel) zijn op de cent en op de werkdag gelijk aan dezelfde stand met de hand gezet in v4.127.0, waarbij de echte bijwerkroutines van de app de staartposten zetten (gebrek-herstel, deuronderkant, afdekvilt, kleinschaligheid). In de proef zitten sprongen van 2 naar 3 en 4 werkdagen.
  - Zonder opties en met de regel-opties van v4.125.0 zijn totaal, vervallen-bedragen, werkbon, calculatie-PDF, offertedocument (scherm en PDF), Controleer, de cijfers voor de accordeerlink, de Yoobi-export en het plan-rekenpad gelijk aan v4.127.0, op het versienummer in de voetregel na.
  - Maken, vastleggen, wissen en terugdraaien van een hoofdgroep en twee onderdelen: het totaal na vastleggen is op de cent de voorspelde samenstelling, de echte bijwerkroutines veranderen daarna niets meer, en na terugdraaien zijn totaal en staart weer als aan het begin.
  - Werkbon en planbeurt (algemeen, per regel, per stap) van een calculatie met niet-gekozen delen zijn gelijk aan dezelfde calculatie waarin die delen niet bestaan.
  - Dupliceren met de echte functie tegen de nagebootste database.
- Statische weergave van de koppen en het blok met de echte opmaak, als schermafbeelding op 820 en 1180 pixels breed, naast dezelfde weergave van v4.127.0.

**Niet getest**
- De app in een echte browser, op de iPad, met de echte database. De eerste echte test is van Gian.
- De rekentijd op de iPad.
- De offerte-PDF als bestand (alleen de opbouw is vergeleken) en de werkvoorbereiding naar Craft.
- Terugzetten uit de prullenbak van een deel dat een keuze is (afgeleid uit de functie, niet uitgeprobeerd).


## v4.127.0 — Uitgezette meetrijen zichtbaar in de calculatie, de calculatie-PDF en de werkbon (2026-11-20)

Gebouwd op v4.126.0, live opgehaald van GitHub op 20-11-2026 bij de start van deze bouw en opnieuw vlak voor het afronden (2.112.131 bytes, beide keren identiek en gelijk aan de projectkopie).

**Aanleiding**
- Gian 20-11, met twee schermfoto's van calculatie Van Duren: "In de meetstaat heb ik twee meetregels uitgezet, dat geeft de app in de rekentabel in de calculatie niet aan, bij het uitzetten van onderdelen staat er netjes wel wat is vervallen."
- Gelezen in de live index.html v4.126.0 (niet in de browser nagespeeld): het blok Oorspronkelijk volledig / Aangepast / Verschil (vervalt) verscheen alleen via `_optHeeftVervallen`, die naar hoofdgroep, onderdeel en regel kijkt en niet naar meetrijen. `_calcTotalForArchive(c, true)` sloeg uitgezette meetrijen ook in de stand "alles meetellen" over. Op de calc-regel stond alleen "0,00 m¹ 📐 1 meting".
- Het is een gat uit v4.117.0 (meetrij aan/uit), geen rekenfout: de prijs klopte al.
- Besluiten Gian 20-11: blok, zichtbaar op de regel én de werkbon; elke uitgezette meetrij telt als vervallen, in elke status, net als bij onderdelen.

**Gebouwd**
- `_msRijRaw(ms, eenheid)`: totaal van één meetrij, los van de actieve calculatie (zelfde formule als `_meetstaatRijTotaal`).
- `_msRegelStand(c, r)`: per calc-regel het aantal meetrijen, hoeveel er uit staan, de som van wat aan staat, de som met alles aan en het verschil. Leest alleen.
- `_msHeeftVervallen(c)` en `_heeftVervallen(c)`: er is iets vervallen als er met de hand iets is uitgezet (zoals voorheen) of als een uitgezette meetrij de hoeveelheid van een regel verandert. Een uitgezette rij zonder maat telt niet. Een optieregel die niet gekozen is telt niet.
- `_calcTotalForArchive(c, 'volledig')`: nieuwe stand waarin ook uitgezette meetrijen meetellen. De volle hoeveelheid staat alleen in een lokale lijst; `r.hoeveelheid` blijft de som van wat aan staat. Een alternatief (optie) volgt ook hier zijn basisregel.
- Calculatie-tab, totalenkaart en calculatie-PDF: het vervallen-blok gebruikt `_heeftVervallen` en de stand `'volledig'`.
- Calculatie-tab, regel: badge "📐 3 metingen · 1 uit" met erachter "⊘ 17,00 m² vervalt"; staan alle metingen uit, dan "⊘ vervalt via meetstaat" en de regel grijs en doorgestreept (klasse `is-ms-uit`, zelfde beeld als `is-inactief`).
- Calculatie-PDF, regel: "(via meetstaat vervalt 17,00 m²)" of "(vervalt via meetstaat: 66,80 m¹)"; in het tweede geval staat de rij grijs.
- Werkbon (`_werkbonHtml`, dus ook de PDF naar Craft): een regel waarvan alle metingen uit staan is in concept en afspraak weg van de bon; bij een vergrendelde calculatie staat hij grijs en doorgestreept met zijn oorspronkelijke hoeveelheid, uren en materiaal en het label van v4.87.0. Staat een deel van de metingen uit, dan staat bij een vergrendelde calculatie onder de regel wat vervalt, met de omschrijvingen van die meetrijen.

**Niet gewijzigd (bewust)**
- De prijs. Uitgezette meetrijen telden sinds v4.117.0 al niet mee.
- Het bevroren oorspronkelijke bedrag bij vergrendelen (`calculaties.totaal_offerte_origineel`, aanroep `_calcTotalForArchive(c, true)`) rekent zoals voorheen, zonder uitgezette meetrijen. Die waarde wordt weggeschreven en in index.html nergens getoond; wie hem verder leest is niet nagegaan, dus niet aangeraakt.
- De klantofferte en de meetstaat-bijlage. De bijlage toont een uitgezette rij al doorgestreept met "(vervalt)" sinds v4.117.0.
- De subtotalen per onderdeel en hoofdgroep op de calculatie-PDF tellen het vervallen deel van een meetstaat niet mee; alleen het blok onderaan doet dat.

**Bekende beperking**
- "Oorspronkelijk volledig" rekent de staartposten met de waarden van nu. Een kleinschaligheidstoeslag die meeloopt (v4.126.0) of afdekvilt (v4.122.0) zou bij de volle hoeveelheid een ander percentage of aantal hebben. Dat gold al voor uitgezette onderdelen. Het verschil dat het blok toont is daardoor een benadering van wat vervalt, niet een tweede offerte.

**Getest**
- Poorten op het gepatchte bestand: het inline script parseert in Node; div-tags 1520 open / 1523 dicht tegen 1519 / 1522 in v4.126.0 (één blok erbij, gebalanceerd); script-tags 6 / 6; CSS-accolades 914 / 914.
- Node-harnas met functies die rechtstreeks uit het gepatchte bestand zijn gesneden, naast dezelfde functies uit v4.126.0; 40 controles, alle goed. Onder meer: zonder uitgezette rijen is het totaal op de cent gelijk aan v4.126.0 en is `'volledig'` gelijk aan het gewone totaal; met twee rijen uit (één regel helemaal, één regel deels) is het gewone totaal gelijk aan v4.126.0, is `'volledig'` gelijk aan het totaal met alles aan, en blijft `r.hoeveelheid` daarna 0 respectievelijk 1; de stand `true` is ongewijzigd; alternatief met basisregel; automatische rij volgt zijn kozijnrij; werkbon in concept en geaccepteerd, met div-balans.

**Niet getest**
- De weergave op het scherm (badge, grijze regel) en de labels op de calculatie-PDF: alleen geparseerd, niet gerenderd.
- De echte calculatie Van Duren, de iPad-weergave en de werkbon-PDF naar Craft.

## v4.126.0 — Kleinschaligheidstoeslag komt vanzelf, volgt de uren en loopt glijdend in plaats van in trapjes (2026-11-20)

Gebouwd op v4.125.0, live opgehaald van GitHub op 20-11-2026 bij de start van deze bouw en opnieuw vlak voor het afronden (2.098.752 bytes, beide keren identiek en gelijk aan de projectkopie).

**Aanleiding**
- Gian 20-11, tijdens het testen van de opties: "iedere keer opnieuw zet ik de kleinschaligheidstoeslag met het geadviseerde percentage. Kun je het ook automatisch en aanpasbaar maken?" Daarna: "kun je een voorstel maken om de trapjes geleidelijker te maken?"
- Besluiten Gian 20-11: de post komt vanzelf en weghalen blijft weg (zoals afdekvilt); bij opties loopt het percentage mee per samenstelling; de staffel blijft vast in de code; de lijn is glijdend en gemiddeld gelijk aan het normenboek; de toeslag loopt uit tot 175 uur.

**De glijdende lijn**
- Elke trede van het normenboek (`NORM_KLEIN_OBJ`, ongewijzigd) geldt in het midden van zijn urenvak: 5 uur 30%, 17,5 uur 25%, 37,5 uur 20%, 75 uur 15%, 125 uur 10%. Daartussen loopt het percentage in een rechte lijn. Tot 5 uur blijft het 30%. Na 125 uur loopt het af tot 0% bij 175 uur. `_ksAnkers` leidt de punten af uit de tabel, `_ksPct` geeft het percentage op twee decimalen.
- Grondslag: de uren schilderwerk van de regels die aan staan (`calcProjectTotalen().uren`), zonder uren uit staartposten. Dat is dezelfde grondslag als het richtwaardeblok al gebruikte; de toeslag beïnvloedt zichzelf daardoor niet.
- Dit wijkt af van het normenboek en van de regel "vanaf 150 uur is hij 0": tussen 125 en 150 uur is de toeslag lager dan voorheen, tussen 150 en 175 uur hoger.

**De automatische post**
- Zelfde patroon als het afdekvilt (v4.122.0): een gewone staartpost van het type percent, met een label in `staart.gebrek_type`. `kleinschalig` = de app houdt het percentage bij, `kleinschalig_hand` = eigen percentage. De rekenkern is niet gewijzigd.
- `_syncKleinschalig` loopt na elke herberekening (`_ksPlan` in `renderTotals`). Een post met het label `kleinschalig` krijgt het percentage van de lijn. Hij wordt nooit vanzelf verwijderd, ook niet bij 0%: zo blijft hij volgen als de uren weer zakken.
- In een calculatie die op of na 20-11-2026 is aangemaakt (`KS_AUTO_VANAF`) komt de post vanzelf zodra er uren zijn, uit de template "Kleinschaligheidstoeslag" in de staartbibliotheek (gemeten 20-11: percent, 0%, grondslag arbeid, in prijs verwerkt, telt mee in werkdagen).
- Haal je de post weg, dan blijft hij weg (`calculaties.kleinschalig_uit`). Terugzetten: de post opnieuw uit de bibliotheek kiezen.
- Vul je zelf een ander percentage in, dan wordt het een eigen percentage; de staartlijst toont eronder wat de app zou rekenen, met de knop "laat meelopen". Zet je het percentage gelijk aan de lijn, dan loopt het weer mee.
- Een vergrendelde offerte blijft onaangeroerd.
- Het richtwaardeblok toont het percentage dat de app rekent, de trede van het normenboek ernaast, en de punten van de lijn.

**Bestaande calculaties veranderen niet vanzelf (keuze Claude)**
- Gemeten 20-11 in de database: 94 posten "Kleinschaligheidstoeslag", alle zonder label, percentages van 10 tot 50; 14 calculaties in concept of afspraak, waarvan 11 zonder de post.
- Een bestaande post zonder label blijft staan zoals hij is en geldt als eigen percentage, tot je op "laat meelopen" klikt. Vooraf was afgesproken dat een post die gelijk staat aan de staffel vanzelf zou gaan meelopen; met de glijdende lijn zou dat de prijs van een open concept stil veranderen (20% wordt bijvoorbeeld 20,53%), dus dat is een knop geworden.
- In een calculatie van vóór 20-11-2026 komt de post niet vanzelf. Kies je hem daar uit de bibliotheek (de template staat op 0%), dan vult de app het percentage en houdt het bij.

**Opties (v4.125.0)**
- Elke samenstelling rekent met het percentage dat bij zijn eigen uren hoort (`_optStaartDoelen`, `_optSimStaart`). Bij het vastleggen van een keuze wordt het percentage meegeschreven, ook op een vergrendelde offerte (`_optSchrijfStaart` vergelijkt nu ook het bedrag van een post, niet alleen de hoeveelheid).
- Geldt alleen voor een post met het label `kleinschalig`. Met een eigen percentage rekent elke samenstelling met dat ene percentage, zoals in v4.125.0.

**Hersteld**
- De vinkjes bij "Doorlopende balkons / galerij" (richtwaardeblok klimtijd) en bij het vastleggen van een optiekeuze stonden los in het midden. Oorzaak: de algemene regel `input { width: 100% }` gold ook voor vinkjes. Opgelost met een gerichte regel voor `#normRefs`, `#optiesBlokBody` en `#optModal`. Bij de galerij was dit ouder dan v4.125.0.

**Database**
- `sql/kleinschalig_01_uit.sql`, live gedraaid op 20-11-2026 via de Supabase-koppeling (`apply_migration`, naam `kleinschalig_01_uit`): kolom `calculaties.kleinschalig_uit` (boolean, standaard false, leeg toegestaan). Nagemeten: 136 calculaties, geen enkele op true.
- Zonder de kolom werkt v4.126.0 ook, behalve dat de post dan niet vanzelf in een nieuwe calculatie komt.

**Bekende beperkingen**
- Het onderhoudsplan rekent een beurt met het percentage van de hele calculatie, niet met het percentage dat bij de uren van die beurt hoort.
- "Gemiddeld gelijk aan het normenboek" klopt als de klussen gelijk over elk urenvak verdeeld zijn. Dat is niet gemeten aan de echte calculaties.
- De post komt vanzelf in calculaties die op 20-11-2026 vóór deze versie zijn aangemaakt en nog geen post hebben (gemeten: 2 calculaties in concept van die dag). Dat gebeurt bij het openen, met een melding.
- Een post met 0% die je zichtbaar maakt op de offerte zou als regel van 0 euro verschijnen. De template is in de prijs verwerkt, dus standaard speelt dit niet.

**Bijvangst, niet opgelost**
- Gemeten 20-11: van de 11 calculaties in de prullenbak hebben er 10 geen sleutel `afdekvilt_uit` in hun bewaarde rij. `prullenbak_herstel` vult dan leeg in, en `calculaties.afdekvilt_uit` is een verplichte kolom. Afgeleid, niet uitgeprobeerd: het terugzetten van die 10 calculaties mislukt. De nieuwe kolom `kleinschalig_uit` is daarom leeg toegestaan.

**Getest**
- Alle scripts geparsed met acorn: geslaagd. Div-balans 1519/1522 (v4.125.0: 1513/1516, verschil in beide -3), scripttags 6/6, CSS-accolades in balans.
- 287 geautomatiseerde controles in Node (`test_opties_v4.126.0.js`), alle geslaagd. De 221 van v4.125.0 draaien nu met v4.125.0 als vergelijking en v4.126.0 als nieuw; daarbij 66 nieuwe:
  - De lijn: 19 punten nagerekend, de ankerpunten, en van 0 tot 200 uur in stappen van 0,1 uur stijgt werk plus toeslag altijd (kleinste stijging 0,65 uur per uur werk).
  - De post: vanzelf toegevoegd, tweede ronde verandert niets, volgt de uren, eigen percentage blijft staan, laat meelopen, boven 175 uur 0% en weer terug, weggehaald blijft weg, oude calculatie krijgt niets vanzelf, uit de bibliotheek gekozen gaat meelopen, bestaande post zonder label ongemoeid, vergrendeld ongemoeid.
  - Opties: acht samenstellingen, open en vergrendeld, elk op de cent gelijk aan een onafhankelijke berekening met het percentage van de eigen uren; vastleggen schrijft het percentage en het totaal klopt.
- Niet getest: de echte browser, het uiterlijk van de vinkjes na de opmaakregel, de echte database buiten de migratie.

---

## v4.125.0 — Opties voor de klant: basis met per optie één meerprijs, totaal per samenstelling, keuze vastleggen (2026-11-20)

Gebouwd op v4.124.0, live opgehaald van GitHub op 20-11-2026 bij sessiestart en opnieuw vlak voor het afronden (2.027.323 bytes, beide keren identiek en gelijk aan de projectkopie). Stap 1 uit het ontwerpmemo "Opties in de offerte volgens het automodel" van 19-11-2026. Stap 2 (de klant kiest online) is niet gebouwd.

**Aanleiding**
- Gian 19-11: klanten vragen bij de opname vaker een alternatieve prijs voor een onderdeel (wanden overschilderen, of na stucwerk door derden voorstrijken en 2x sauzen). Besluit: het automodel. De basis is de goedkoopste uitvoering, de klant kiest er opties bij, elke optie heeft één meerprijs. Gian 20-11: "ik laat het bouwen aan jou over, bouw maar".

**Wat er in de database veranderd is**
- `sql/opties_01_calc_regels.sql`, live gedraaid op 20-11-2026 via de Supabase-koppeling (`apply_migration`, naam `opties_01_calc_regels`). Twee kolommen op `calc_regels`: `optie_id` (text) en `alternatief_voor` (uuid), beide leeg toegestaan, plus de controle `calc_regels_alternatief_bij_optie`. Nagemeten na het draaien: 828 regels, 0 met een optie.
- Bewust geen verwijssleutel op `alternatief_voor`. Gelezen in `prullenbak_herstel`: rijen van dezelfde tabel gaan terug op volgorde van verwijderen; met een verwijssleutel kan het terugzetten van een onderdeel mislukken als de optieregel vóór zijn basisregel komt. De app bewaakt de koppeling.
- Titel, klanttekst, soort en volgorde van een optie staan in `calculaties.offerte_config.opties`, de vastgelegde keuze in `offerte_config.optiesKeuze`, de zin onder de opties in `offerte_config.optiesSlot`. Geen Edge Function gewijzigd.

**Hoe het werkt**
- Een optie is een gekoppelde regel die in de basis uit staat (kolom `actief`). "In plaats van": een optieregel met `alternatief_voor` = de basisregel, gemaakt met een ander verfsysteem of als kopie van de regel waar je een bewerking aan toevoegt. "Erbij": een bestaande regel die optie wordt. Een optie kan meerdere regels hebben. Maximaal vier opties, per basisregel één alternatief.
- De rekenkern (`_berekenOfferteCijfers`) is niet gewijzigd. `_optMetStand` zet in het geheugen de vinkjes van een samenstelling om, laat de kern rekenen en zet alles terug. `_optBereken` doet dat voor de basis en alle combinaties (2, 4, 8 of 16). De meerprijs van een optie is het verschil tussen twee zo berekende totalen.
- De hoeveelheid van een alternatief volgt de basisregel (`_optSyncHoeveelheden`, in het geheugen, zoals de meetstaat-som).
- Automatische staartposten (gebrek-herstel, deuronderkant, afdekvilt) rekenen per samenstelling mee (`_optSimStaart`): een post verandert alleen als de samenstelling zijn telling verandert en krijgt dan de waarde die `_syncGebrekToeslagen` en `_syncAfdekvilt` zouden geven. Een bestaande post houdt zijn eigen prijs.
- Meetrijen van een basisregel die door een gekozen optie vervangen is blijven meetellen (`_msTeltMee`): kozijntekeningen, gebrek-stippen en deuronderkanten verdwijnen niet.

**Wat je ziet**
- Bij elke gewone regel een knop ◇ om een optie te maken. Optieregels hebben een blauwe rand en een label ("OPTIE 1 · in plaats van · niet gekozen"); hun vinkje is niet met de hand om te zetten.
- Nieuw blok "Opties voor de klant" onder de regels (ook in de sectiebalk): titel en klanttekst per optie, meerprijs excl. en incl. BTW, alle samenstellingen met werkdagen (werkelijk → gefactureerd) en totalen, de zin onder de opties, en het vastleggen van de keuze.
- Offertedocument (scherm en PDF): het kostenoverzicht toont de basis ("Totaal basisuitvoering …"). Daaronder "Opties" met per optie titel, klanttekst en meerprijs. Bij één of twee opties ook "Totaal per samenstelling". Bij drie of vier alleen de meerprijzen, met de zin dat het exacte totaal bij de keuze wordt bevestigd.
- Na het vastleggen: het document toont de basis, daaronder "Uw keuze" met de gekozen opties, één gezamenlijke meerprijs en het nieuwe totaal.
- Knop Controleer: fouten bij opties zijn blokkerend, waarschuwingen staan onder controleer.

**Keuze vastleggen**
- `optLegVast` schrijft de vinkjes van de betrokken regels (alleen de kolom `actief`), werkt de automatische staartposten bij en bewaart de keuze in `offerte_config.optiesKeuze` (tijdstip, gebruiker, opties, totaal). Werkt ook op een vergrendelde offerte, net als de aan/uit-vinkjes sinds v3.11.0. Mislukt het schrijven van een regel, dan gaat alles terug.
- Na het vastleggen rekent de app het totaal opnieuw en vergelijkt het met het vooraf berekende bedrag; bij een verschil komt er een melding.
- Een accordeerlink bewaart voortaan de tabel met alle samenstellingen in de interne kolom `cijfers` (`_optTabelVoorLink`). Bij het vastleggen wordt het bedrag daarmee vergeleken; een verschil staat in de bevestigingsvraag.
- "Keuze wissen" zet de calculatie terug op de basis.

**Bestaand gedrag dat is aangepast, alleen voor calculaties met opties**
- Onderhoudsplan: `_ohpProjectRauw`, de schaalfactoren per regel en per stap en de twee invulschermen slaan een regel over die door een optie uit staat. Gemeten in v4.124.0: het plan-pad keek helemaal niet naar aan/uit; een niet-gekozen optie zou voor 100% meetellen. Een met de hand uitgezette regel telt in het plan nog steeds mee, zoals voorheen.
- "Oorspronkelijk volledig offertebedrag" (`_calcTotalForArchive(c, true)`, `calcOnderdeelTotalenOrigineel`), het blok "Oorspronkelijk / aangepast / vervalt" op het paneel en de calculatieprint, en de doorgestreepte regels op de werkbon van een vergrendelde calculatie: een regel die door een optie uit staat telt niet als vervallen (`_optRegelUit`, `_optHeeftVervallen`).
- Dupliceren van een calculatie: opties gaan mee (witte lijst `opties`, `optiesSlot`), de koppeling wordt omgezet naar de nieuwe regel-id's, optieregels staan in de kopie uit. De vastgelegde keuze gaat niet mee.
- Regels kopiëren naar andere onderdelen: optieregels gaan niet mee.
- Regel verwijderen: een basisregel neemt na een vraag zijn optieregel mee.
- `_mapRegelToDB` schrijft `optie_id` en `alternatief_voor` alleen bij een regel die bij een optie hoort. Een gewone regel raakt de kolommen nooit.

**Keuzes van Claude, niet vooraf aan Gian voorgelegd**
- Meerprijs excl. BTW met het bedrag incl. BTW eronder.
- Het vastleggen van een keuze hoogt de offerteversie niet op; dat doet de volgende accordeerlink.
- Een optie die goedkoper is dan de basis blokkeert het offertedocument. Automatisch wisselen is niet gebouwd.
- Na de keuze geen los bedrag per optie op het document, alleen de gezamenlijke meerprijs.
- Onder de opties staat standaard de zin "Uw digitale akkoord geldt voor de basisuitvoering. Kiest u een of meer opties, laat het ons dan weten; u ontvangt van ons een aangepaste bevestiging." Aanpasbaar per offerte.
- Opties maken en wijzigen kan alleen in Concept en zolang er geen keuze is vastgelegd.

**Bekende beperkingen**
- Online akkoord geldt voor de basis, of voor de keuze die Gian heeft vastgelegd. De klantpagina en de Edge Function `offerte-accord` weten niets van opties.
- Het percentage kleinschaligheidstoeslag is een handmatig ingevulde staartpost; het schuift niet mee als een optie het werk groter maakt.
- Is een automatische staartpost in de basis afwezig en komt hij pas door een optie, dan gebruikt hij de prijs uit de instellingen van dat moment. Wijzigt die prijs tussen versturen en vastleggen, dan verschilt het bedrag; de vergelijking met de link meldt dat.
- Wordt een basisregel aangepast nadat er een kopie met extra bewerking van gemaakt is, dan volgt de kopie alleen de hoeveelheid, niet de bewerkingen. Er is geen waarschuwing voor.
- De bijlage met kozijntekeningen volgt de stand van de calculatie: tekeningen van een niet-gekozen optie "erbij" staan er niet in.
- Het bijwerken van een bestaande staartpost bij het vastleggen wacht niet op antwoord van de database (bestaande functie `_updateStaartCalcDB`); een mislukte opslag daarvan komt als gewone foutmelding en niet in de controle na het vastleggen.

**Getest**
- Alle scripts geparsed met acorn: geslaagd. Div-balans 1513/1516 (v4.124.0: 1489/1492, verschil in beide -3), scripttags 6/6, CSS-accolades in balans.
- 221 geautomatiseerde controles in Node (`test_opties_v4.125.0.js`), met de functies uit het echte bestand en verzonnen testgegevens, alle geslaagd:
  - Geen neveneffect: zeven varianten van een calculatie zonder opties (alles aan, regel/onderdeel/hoofdgroep uit, vergrendeld, 9% BTW, binnen rayon zonder volle dagen) geven in v4.124.0 en v4.125.0 exact dezelfde uitkomst van de rekenkern, het archieftotaal, het oorspronkelijke bedrag, de gebrek- en deurtelling, het plan-rekenpad en de documentpoort.
  - Op de cent gelijk: drie opties (twee "in plaats van", één "erbij" met plafond en kozijn met stippen), acht samenstellingen, elk vergeleken met een onafhankelijke berekening door de rekenkern van v4.124.0 op een calculatie waaruit de niet-gekozen regels zijn verwijderd.
  - Keuze vastleggen en wissen, open en vergrendeld, vier keuzes achter elkaar: het totaal na het vastleggen is gelijk aan het vooraf berekende en aan de onafhankelijke referentie; de gewone bijwerkroutine verandert daarna niets.
  - Bewaking: optie goedkoper dan de basis, basisregel met de hand uit, oorspronkelijk bedrag, onderhoudsplan, afwijking met de verstuurde link.
  - Scherm en acties met een nagebootste database: optie maken (drie soorten), regelweergave, dupliceren, basisregel verwijderen, opheffen.
- Niet getest: de echte browser, het uiterlijk van blok en venster op de iPad, de PDF zelf (alleen de opbouw van de inhoud), de echte database buiten de migratie, een accordeerlink met opties, de schermen van het onderhoudsplan.

---

## v4.124.0 — Onderhoudsplan: deuronderkant telt de deuren van de beurt, en het veld Eigen aantal toont de uitkomst (2026-11-18)

Gebouwd op v4.123.0, live opgehaald van GitHub op 18-11-2026 bij sessiestart en opnieuw vlak voor het patchen (2.020.526 bytes, beide keren identiek en gelijk aan de projectkopie).

**Aanleiding**
- Gian 18-11, onderhoudsplan VvE Villa Banning: een beurt met 2 gevels waarin 3 deuren met "Onderkant behandelen" zitten (samen 105 euro). In de rekenverantwoording van de beurt 2037 stond bij Deuronderkant behandelen 3.675,00 met de uitleg "eigen aantal: 105 deur × € 35,00 · automatisch: € 57,27" (schermfoto van Gian).
- Gelezen in de live index.html v4.123.0: een eigen aantal rekent letterlijk aantal × brontarief (`_ohpBeurtBasisBedrag`, staartlus). Het getal 105 komt alleen uit het veld "Eigen aantal" in het bewerkvenster van de beurt of uit "Kopieer uit andere beurt"; geen code zet het automatisch. Aanname (niet gemeten in de database): er is 105 als bedrag getypt in een veld dat een aantal vraagt.
- Het automatische bedrag 57,27 is 105 × 54,5% (nagerekend uit de schermfoto: 57,27 / 105). Gelezen in de code: staartposten van het type eenheid schalen met `extraFactor`, het gemiddelde percentage van alle regels van de beurt. De app telde niet welke deuren in de beurt meedoen. Voor drie deuren die alle drie in de gekozen gevels zitten is 105 het juiste bedrag.

**Keuzes (Gian, 18-11: "A", daarna "1 B, 2A")**
- Beide bouwen: het veld verduidelijken en de deuren per beurt tellen.
- 1b: een deur telt mee naar rato van het percentage van zijn regel (regel op 15% geeft 15% van het deurbedrag), niet als hele deur zodra de regel meedoet.
- 2a: alleen de deuronderkant. De herstelposten uit gebrek-stippen (ook per stuk) blijven met het gemiddelde percentage schalen.

**Wat is er veranderd**
- Nieuw `_ohpDeurOnderkantTelling(calc, regelScaling, stapScaling, extraFactor)`: loopt de meetstaat van de bron-calculatie na op tekeningen met `deurOnderkanten`, met dezelfde telregel als de calculatie (`_msTeltMee`, vinkjes × aantal van de meetrij). Elke deur krijgt de factor van zijn regel (`calcRegelId`) in deze beurt. Bij de modus per stap is dat het gemiddelde van de stapfactoren van die regel (keuze van Claude, niet aan Gian voorgelegd).
- `_ohpBeurtBasisBedrag`: voor de staartpost met `gebrekType` 'deur_onderkant' is het automatische bedrag nu bronbedrag × (meetellende deuren / getekende deuren). Gerekend als aandeel van het bronbedrag, zodat een bron-post die niet meer gelijk loopt met de tekeningen de bron blijft volgen.
- Terugval op het gedrag van v4.123.0: geen meetstaat of geen getekende deur met het vinkje (hele post), deur zonder vindbare regel (die deur), een handmatige post zonder `gebrekType`.
- Een eigen aantal of "uit" op de post blijft voorgaan, zoals sinds v4.57.0. Bestaande ingrepen in plannen zijn niet aangeraakt; de 105 in het plan van Villa Banning moet Gian zelf op 3 of op Automatisch zetten.
- Rekenverantwoording: bij de deuronderkant staat "3 van 3 deuren in deze beurt · € 105,00 × 100%". Bij een eigen aantal dat hoger is dan het aantal in de bron-post staat erbij "let op: de calculatie telt er 3".
- Bewerkvenster van een beurt (`_ohpMbRenderStaart`): het keuzerondje heet "Eigen aantal deuren" (of dagen, weken, de eenheid van de post); achter het veld staat de uitkomst "× € 35,00 = € 105,00" die meeloopt bij het typen; bij een post per eenheid verschijnt een oranje regel als het aantal hoger is dan de calculatie telt. Nieuw `_ohpStEigenUitkomst` en `_ohpDeurTelTekst`.
- Vijf versieankers bijgewerkt. Geen SQL, geen Edge Function, geen nieuwe kolom.

**Gevolg voor bestaande plannen**
- Beurten zonder de post Deuronderkant behandelen rekenen hetzelfde.
- Beurten met die post en modus algemeen rekenen hetzelfde (elke regel heeft daar hetzelfde percentage).
- Beurten met die post en modus per regel of per stap krijgen een ander automatisch bedrag voor die ene post, tenzij er een eigen aantal of "uit" op staat. Niet gemeten: hoeveel bestaande plannen dit raakt en of vergrendelde plannen hun bedragen bevroren houden.

**Getest**
- Parse-test van het inline scriptblok met Node: geslaagd. Div-balans 1489/1492 (v4.123.0: 1488/1491, één div erbij voor de waarschuwing), scripttags 6/6, CSS-accolades 890/890.
- `test.js`, Node, de echte functies uit het gepatchte bestand gesneden, naast dezelfde functies uit v4.123.0: 14.032 controles groen.
  - Nagebouwd geval: 5 gevels, 3 deuren in 2 gevels, beurt met alleen die 2 gevels. v4.123.0 geeft 42,00 (105 × 40%), v4.124.0 geeft 105,00; het eindbedrag verschilt precies dat bedrag; hoogwerker, vaste post en houtrotpost zijn gelijk.
  - Naar rato: 2 deuren op 15% plus 1 op 100% geeft 45,50; beurt zonder deuren geeft 0; per stap met gemiddeld 25% geeft 52,50.
  - Terugval: geen meetstaat, deur zonder regel, bron-post met een ander aantal dan de tekening, uitgezette meetrij, handmatige post.
  - Eigen aantal 105 geeft 3.675,00, eigen aantal 3 geeft 105,00, uit geeft 0.
  - 4.000 willekeurige beurten (drie modi, volle dagen aan/uit, risico 0 of 8%): zonder de post letterlijk gelijk aan v4.123.0; met de post verschilt alleen die post, blijft hij tussen 0 en het bronbedrag en zijn de werkdagen gelijk.
- `test_dom.js`, jsdom, `_ohpMbRenderStaart` uit het gepatchte bestand: 9 controles groen (label, uitkomst en waarschuwing bij openen met 105, na wijzigen naar 3, terug naar Automatisch, hoogwerker per dag, vaste post ongewijzigd).

**Niet getest**
- Het echte plan van Villa Banning: de testcalculatie is nagebouwd, niet de echte. De echte gevelindeling en percentages zijn niet uitgelezen.
- De echte app in de browser, iPhone en iPad; de print en pdf van het onderhoudsplan (die gebruiken dezelfde rekenkern, maar zijn niet gedraaid).

## v4.123.0 — Offerte: subtotaal bijkomende kosten, en een leesbare bestandsnaam op de klantpagina (2026-11-16)

Gebouwd op v4.122.0, live opgehaald van GitHub op 16-11-2026 bij sessiestart en opnieuw vlak voor het klaarzetten (2.014.666 bytes, beide keren identiek).

**Aanleiding**
- Mail van mevrouw Joosten over offerte 260148 (door Gian geplakt, 16-11): "Er is geen subtotaal van de extra kosten te zien: €2.670,-." Nagerekend op de pdf van de derde offerte (door Gian geüpload): reiskosten 11,27 + scheurherstel 525,00 + klimtoeslag 313,07 + losse verf 450,00 + steiger 1.221,00 + hogedrukreiniger 150,00 = 2.670,34. Zij had het zelf opgeteld; de winterschilderpremie (-311,71) zat daar niet in.
- Gian 16-11, bij het uploaden van de pdf die de klant via de accordeerlink downloadt: het bestand heet `eb9f874702cf433c8e4b6e9011efff17mwfbz13n.pdf`. "De omschrijving van die download beschrijft niet netjes wat het is."
- Gelezen in de live index.html v4.122.0: `bouwBijkomendEnTotaal` (scherm) en `bijkomendEnTotaalContent` (pdf) zetten reiskosten en zichtbare staartposten als losse rijen onder de onderdelen, zonder kop en zonder subtotaal. De klantpagina (`_accordRender`, bij `docHtml`) zet de link uit het antwoord van de Edge Function ongewijzigd in de knop.
- Gelezen in de Edge Function `offerte-accord` versie 43 (opgehaald via de Supabase-koppeling, 16-11): de functie maakt bij elke opening een ondertekende link op `pdf_path`; het bestand heet in de opslag `{token}.pdf`. Die naam krijgt de klant.

**Keuzes (Gian, 16-11: "A1, B1")**
- De winterschilderpremie staat apart onder het subtotaal en telt er niet in mee; de korting blijft zo zichtbaar en het subtotaal is het bedrag dat de klant zelf uitrekende.
- Subtotaal en bestandsnaam in één versie.
- Niet gebouwd (voorstel Claude, door Gian niet tegengesproken): aantallen ramen in de prijstabel (kan door de regel te hernoemen) en het verdelen van de bijkomende kosten over gevel en houtwerk (steiger en klimtoeslag horen bij allebei).

**Wat is er veranderd**
- Nieuw `_offBijkomendSplits(cij)`: verdeelt reiskosten en zichtbare staartposten in kosten (bedrag 0 of hoger, reiskosten voorop) en kortingen (negatief bedrag), en telt de kosten op. Rekent niets om; de bedragen komen ongewijzigd uit `_berekenOfferteCijfers`. De rekenkern en de totalen zijn niet aangeraakt.
- `bouwBijkomendEnTotaal` en `bijkomendEnTotaalContent`: bij twee of meer kostenposten het kopje "Bijkomende kosten", de kostenposten, de regel "Subtotaal bijkomende kosten" (vet, lijn erboven, zoals de subtotalen per onderdeel) en daaronder de kortingen. Bij nul of één kostenpost blijft de lijst letterlijk zoals in v4.122.0.
- De volgorde verandert daardoor in één opzicht: een korting die tussen de kosten stond, staat nu onder het subtotaal.
- Geldt voor beide prijsweergaven (per regel en per onderdeel); het blok is gedeeld.
- Nieuw `_accordPdfNaam(res)`: "<Offerte|Onderhoudsplan|Houtrot-opgave> <nummer> - <projectnaam>.pdf"; tekens die niet in een bestandsnaam mogen worden een streepje, maximaal 120 tekens. Voorbeeld: "Offerte 260148 - M. Joosten - Binnen en buitenwerk.pdf".
- Nieuw `_accordDownloadUrl(pdfUrl, naam)`: hangt `download=<naam>` aan de link. De opslag van Supabase levert het bestand dan als download met die naam (opgezocht 16-11 in de Supabase-documentatie "Serving assets from Storage"; in de broncode van storage-js staat dat deze toevoeging ná het ondertekenen aan de link wordt gehangen, dus de ondertekening blijft geldig).
- De groene knop op de klantpagina heet nu "<Offerte> downloaden (PDF)" (was "openen of downloaden") en gebruikt die link; hij opent geen nieuw tabblad meer. Bekijken blijft in het venster eronder; de terugvallink "Open de offerte (PDF)" voor toestellen zonder pdf-venster is niet veranderd.
- Vier versieankers bijgewerkt. Geen SQL, geen Edge Function, geen nieuwe kolom.

**Getest**
- Parse-test van het inline scriptblok met Node: geslaagd. Div-balans 1488/1491 en scripttags 6/6, gelijk aan v4.122.0. CSS-accolades 890/890.
- `test.js`, Node, de echte functies uit het gepatchte bestand gesneden: 26.488 controles groen.
  - Joosten-bedragen uit de pdf: subtotaal 2.670,34, zes kostenposten boven en de premie onder het subtotaal, op scherm en in de pdf-opbouw; het eindtotaalblok is letterlijk gelijk aan dat van v4.122.0.
  - Zeven gevallen met nul of één kostenpost: uitvoer letterlijk gelijk aan dezelfde functies uit v4.122.0.
  - 3000 willekeurige lijsten (0 tot 6 staartposten, wel of geen reiskosten, wel of geen gemengd BTW-tarief): drempel, som, subtotaal plus kortingen = alle posten samen, elke post precies één keer, BTW-label behouden, eindtotaalblok gelijk aan v4.122.0.
  - Bestandsnaam: offerte, plan, houtrot, leeg antwoord, verboden tekens, lange naam. Link: ondertekend en openbaar, token en pad blijven heel, speciale tekens komen na decoderen gelijk terug, geen dubbele toevoeging, terugval bij een lege of niet-http-link.
- Pdf-proef: de uitvoer van `bijkomendEnTotaalContent` met de Joosten-bedragen door pdfmake 0.2.20 in Node gehaald en de tekst teruggelezen: kop, zes posten, subtotaal 2.670,34, premie, totalen 10.241,97 / 921,78 / 11.163,75.

**Niet getest**
- Of de opslag de downloadnaam bij een echte ondertekende link van dit project levert. De opslag is vanuit de bouwomgeving niet bereikbaar; dit steunt op de documentatie en de broncode van storage-js. Terugval als het niet werkt: de pdf opent of downloadt onder de oude naam, er gaat niets stuk.
- In de echte app met inlog: voorbeeld en pdf van een offerte met meerdere staartposten; een offerte met één staartpost; de klantpagina via een accordeerlink (Zelf bekijken), knop Downloaden op computer, iPhone en iPad.
- De weergave per onderdeel (`bouwPrijsPerOnderdeel`): het gedeelde blok is getest, de combinatie op papier niet bekeken.
- De paginaovergang in de pdf als het blok precies op een paginagrens valt (de kop heeft `headlineLevel: 1`, zoals de andere koppen).

**Bekende grenzen**
- Slaat de klant de pdf op vanuit het pdf-venster op de pagina (het downloadpijltje van de browser zelf) of via de terugvallink, dan houdt het bestand de oude codenaam. Alleen de groene knop geeft de nieuwe naam. Wil je het overal goed, dan moet het bestand in de opslag zelf anders gaan heten; dat raakt het aanmaken van de link en is niet gebouwd.
- Het subtotaal verschijnt pas bij twee kostenposten. Eén post plus een korting geeft geen subtotaal.
- Een verstuurde offerte verandert niet: de pdf achter een bestaande accordeerlink is bevroren. De nieuwe opbouw staat pas in een nieuwe link. De bestandsnaam werkt wel meteen voor bestaande links, want die ontstaat op de pagina.
- Bij calculaties die vóór v4.119.0 op slot gingen worden de bedragen onafgerond opgeteld en dan afgerond getoond, net als de subtotalen per onderdeel; het subtotaal kan daar een cent afwijken van de som van de getoonde bedragen.
- Het getekende exemplaar (na akkoord) had al een eigen naam ("<project> - getekend.pdf") en is niet veranderd.

## v4.122.0 — Afdekvilt rekent zichzelf uit: automatische staartpost, hele rollen, meters op de werkbon (2026-11-15)

Gebouwd op v4.121.0, live opgehaald van GitHub op 15-11-2026 bij sessiestart, opnieuw vlak voor het patchen en opnieuw voor het klaarzetten (2.000.693 bytes, alle keren identiek).

**Aanleiding**
- Gian 15-11: "Voor het bepalen van de hoeveelheid afdekvilt dat we moeten meenemen voor een binnenklus kijk ik altijd naar de aantal m2 plafond en vermenigvuldig dat met 1,3. Dat zou toch in een staartpost berekend kunnen worden." Het vilt is 1 meter breed en zit 25 meter op een rol.
- Gemeten in de database (15-11, via de Supabase-koppeling): de app kent geen plafondveld; 71 calc-regels hebben "plafon" in de naam, waarvan 62 gewone binnenplafonds, 5 gecombineerd ("plafond en wanden"), 3 buiten en 1 "betimmering balk plafond". De meeste plafonds (31) hangen onder het verfsysteem "Muurwerk overschilderen", dus het verfsysteem is geen bruikbaar kenmerk. De bibliotheek heeft de post "Afdekvilt" (eenheid, 1,02 per m²), 11 keer met de hand gebruikt.

**Keuzes (Gian, 15-11)**
- Herkenning op de regelnaam; waar dat te veel of te weinig geeft corrigeert hij zelf.
- De post komt er automatisch bij en is verwijderbaar.
- Naar boven afronden op hele rollen. Zo gebouwd dat ook de prijs over hele rollen gaat (zie Bekende grenzen).
- Het aantal meters en rollen op de werkbon.

**Wat is er veranderd**
- Nieuw blok "AFDEKVILT → AUTOMATISCHE STAARTPOST": `_afdekviltPlafondM2`, `_afdekviltDoel`, `_afdekviltPost`, `_afdekviltTemplate`, `_syncAfdekvilt`, `_afdekviltPlan`, `_afdekviltNaBewerken`, `_afdekviltZetUit`, `_afdekviltInfoHtml`, `_afdekviltHoevExtra`, `_afdekviltWerkbonHtml`. Zelfde patroon als de deuronderkant-post (v4.75.0): een gewone eenheid-post waarvan de app de hoeveelheid bijhoudt. De rekenkern (zes plekken waar staartposten worden uitgerekend) is niet aangeraakt.
- Plafond = actieve regel in een actieve hoofdgroep en actief onderdeel, locatie niet "buiten", eenheid m², "plafon" in de naam (dus ook "spackplafonds").
- Som: m² plafond × factor (1,3) = benodigd; naar boven op hele rollen (25 m); hoeveelheid van de post = rollen × rollengte. Voorbeeld: 52 m² → 67,6 m² → 3 rollen → 75 m².
- Prijs: bij het aanmaken overgenomen van de bibliotheekpost "Afdekvilt". Daarna blijft de prijs op de post staan; alleen de hoeveelheid wordt bijgehouden.
- `renderTotals` plant na elke rekenronde een afdekviltronde (`_afdekviltPlan`, buiten de rekenronde zelf). Een vlag voorkomt twee rondes tegelijk.
- Label op de post via de bestaande kolom `staart.gebrek_type`: `afdekvilt` (de app houdt bij) of `afdekvilt_hand` (eigen hoeveelheid). `saveStaart` zet het label na bewerken: wijkt de hoeveelheid af van de som, dan hand; is hij gelijk, dan weer automatisch.
- Een oude afdekviltpost zonder label met een hoeveelheid blijft ongemoeid. Een lege (net uit de bibliotheek gekozen) wordt gevuld en automatisch.
- `delStaart`: wordt de afdekviltpost weggehaald, dan gaat `calculaties.afdekvilt_uit` op true en blijft de post in die calculatie weg. Zelf Afdekvilt weer toevoegen zet hem terug op false.
- Vóór het toevoegen leest de app vers of de post er al staat of in een ander tabblad is weggehaald. Lukt dat lezen niet, dan wordt er die ronde niets toegevoegd. Twee automatische posten in één calculatie: alleen de eerste blijft.
- Staartlijst: onder de naam de som ("automatisch · 52 m² plafond × 1,3 = 67,6 m² → 3 rollen van 25 m") of, bij een eigen hoeveelheid, wat de app zelf zou rekenen; in de kolom hoeveelheid het aantal rollen.
- Werkbon: onder "Materiaal totaal voor project" een blokje "Afdekvilt meenemen: 75 m¹ — 3 rollen van 25 m", zonder bedrag. Leest de hoeveelheid van de post, dus een eigen hoeveelheid wint. De werkbon-PDF naar Craft gebruikt dezelfde opmaak.
- Instellingen: nieuw blok Afdekvilt met factor (1,3) en rollengte (25). Opgeslagen in `app_settings.data`, zoals de deuronderkantprijs.
- `_mapCalcHeaderFromDB` leest `afdekvilt_uit`; bewust niet in `_mapCalcHeaderToDB` (alleen gericht geschreven).
- Bevroren calculaties (alles behalve concept en afspraak) worden niet aangeraakt.

**Bekende grenzen**
- "Afronden naar boven voor hele rollen" is gelezen als: ook de prijs over hele rollen. De klant betaalt in het voorbeeld 75 m², niet 67,6. Bedoelde Gian alleen het aantal op de werkbon, dan is dat één regel in `_afdekviltDoel`.
- Een klus zonder geschilderd plafond (alleen wanden of houtwerk) geeft geen post: de app kent het vloeroppervlak niet. Zelf toevoegen en invullen.
- Gecombineerde regels ("plafond en wanden") tellen in hun geheel mee en geven dus te veel vilt. Zelf corrigeren; de app blijft daarna van de hoeveelheid af.
- Zet je alle plafondregels uit, dan verdwijnt een automatische post; zet je ze weer aan, dan komt hij terug met de prijs uit de bibliotheek. Een eigen prijs op de post is dan weg.
- Een prijswijziging in de bibliotheek loopt niet door in posten die er al staan.
- Dupliceren van een calculatie neemt "weggehaald" niet mee: de kopie krijgt de post weer.
- Niet nagekeken: of een Edge Function iets doet met `staart.gebrek_type`. De waarden `deur_onderkant` en de gebrektypes stonden er al.

**Getest**
- node --check op alle inline scripts, div-balans gelijk aan v4.121.0 (verschil -3 in beide), scripttagbalans 6/6, vijf versieankers.
- 41 controles op functies die uit het gepatchte bestand zijn gesneden, met een nagebootste database: som en afronding (ook precies een hele rol), herkenning (buiten, m¹, uitgezet, wanden), toevoegen, bijwerken, weghalen, eigen hoeveelheid en terug, oude post zonder label, verwijderd blijft weg (ook vanuit een ander tabblad), bevroren, bibliotheek zonder post of met prijs 0, mislukt lezen, dubbele post, drie rondes tegelijk, kapotte instellingen, werkbon.
- Gemeten in de database op 15-11: geen enkele open calculatie (concept of afspraak) heeft nu een plafondregel; de 12 calculaties met plafond zijn bevroren. Bij uitrol verandert er dus geen bestaande calculatie.
- Niet getest: de echte app in de browser, de werkbon op papier en in Craft.

**Proef in de echte app**
1. Nieuwe proefcalculatie, binnenregel "Plafond" met 52 m². Verwacht: melding "Afdekvilt toegevoegd: 75 m¹ (3 rollen)", post van 75 m² × 1,02, met de som eronder.
2. Hoeveelheid van de post op 60 zetten. Verwacht: "eigen hoeveelheid · de app rekent 75 m²"; plafond wijzigen verandert de 60 niet.
3. Post verwijderen, plafond wijzigen. Verwacht: post komt niet terug. Afdekvilt kiezen bij de staartkosten: post is terug en gevuld.
4. Werkbon afdrukken: blokje "Afdekvilt meenemen" onder het materiaal.

**SQL**: geen nieuw bestand. De kolom `calculaties.afdekvilt_uit` (boolean, niet leeg, standaard false) staat al op live: migratie `calculaties_afdekvilt_uit` van 15-11-2026 21:55 UTC via de Supabase-koppeling. Gemeten: alle 133 calculaties op false.

## v4.121.0 — Offerte-instellingen niet meer overschreven door een oud tabblad; "Verstuurd op" zichtbaar; geen dubbele offertemail (2026-11-15)

Gebouwd op v4.120.0, live opgehaald van GitHub op 15-11-2026 bij sessiestart en opnieuw vlak voor het patchen (1.986.638 bytes, beide keren identiek). Hoort bij Edge Function offerte-verzenden versie 38 (zelfde dag, al live).

**Aanleiding**
- Controlerapport 15-11-2026, bevinding 1 (Hoog). Proef door Gian op calculatie De Vreede: in tabblad B het e-mailadres gewijzigd, in tabblad A (dat al openstond, op het dashboard) de status op Verzonden gezet. Daarna stond in de database het oude adres. Gelezen in v4.120.0: `_afrondCentVastleggen`, de versieophoging bij een herziene link en "offertedatum naar vandaag" schreven alle drie het hele blok `offerte_config` uit het browsergeheugen terug.
- Gelezen in v4.120.0: het e-mailadres in een nieuwe accordeerlink (`snapshot.klantEmail`) komt uit het geheugen. Een oud tabblad maakte dus ook een link naar het oude adres. Niet in de app geprobeerd, alleen gelezen.
- Bevinding 3: valt de verbinding weg nadat de mail al verstuurd is, dan meldt de app "Mailen mislukt" en stuurt een tweede klik de offerte nog een keer.
- Gian 15-11, na de proef met offerte-verzenden versie 38: "Ik zag dat ik twee keer kon versturen binnen 2 minuten, niets wees erop dat ik al verstuurd had." Gemeten in het functielogboek: de tweede klik (8 seconden later) is door de rem tegengehouden, er ging één mail uit. De app liet dat alleen niet zien. Zijn voorstel: in het accordeerlink-venster "Verstuurd op ..." tonen.

**Keuzes (Gian, 15-11)**
- Reparatie plus een waarschuwing bij een tweede tabblad, niet een van de twee.
- De functie antwoordt bij een tweede klik binnen twee minuten met ok en de vlag "al verstuurd", niet met een fout.

**Wat is er veranderd**
- Nieuw: `_offCfgVersLezen`, `_offCfgGerichtZetten`, `_offCfgGeheugenGelijk`, `_offCfgVerschil`, `_offCfgStabiel`, `_offCfgWachtOpSave`. Zelfde patroon als bij onderhoudsplannen (v4.52.0): vers lezen, alleen de eigen velden zetten, schrijven, geheugen gelijkzetten. Mislukt het lezen of schrijven, dan wordt er niets overschreven en komt er een melding.
- `_afrondCentVastleggen`: zet alleen nog `afrondCent`.
- Versieophoging bij een herziene link: zet alleen `offerteVersie`, `offertedatum`, `geldigTot`.
- Offertedatum naar vandaag: zet alleen `offertedatum`, `geldigTot`; een mislukte opslag geeft nu een melding (was stil).
- `_accordNieuweLink`: haalt eerst de nieuwste offerte-instellingen op en zet het geheugen gelijk. Was er elders iets gewijzigd, dan meldt de app welke velden. Lukt het ophalen niet, dan wordt er geen link gemaakt.
- `_offCfgSave`: het opslaan zelf is ongewijzigd; er is alleen een teller bijgekomen (`_offCfgSaveLoopt`) zodat de gerichte rondes wachten tot een eigen wijziging in het Offerte-blok is opgeslagen (hooguit 5 seconden).
- Tabbladwaarschuwing: gele balk boven de calculatie als dezelfde calculatie in een ander tabblad van dezelfde browser openstaat (BroadcastChannel), met Herladen en Sluiten.
- Accordeerlink-venster (offerte en onderhoudsplan): "Verstuurd op 15 november om 11:53" in de opvolgtegel (was "Gemaild op 15 november"), dezelfde regel groen onder de mailknop, de knop heet dan "opnieuw mailen", en het mailvenster waarschuwt dat de offerte al verstuurd is.
- Antwoordt offerte-verzenden met `alVerstuurd`, dan meldt de app dat de offerte al verstuurd was en dat er geen tweede mail is gestuurd.

**Bekende grenzen**
- De tabbladwaarschuwing ziet alleen tabbladen in dezelfde browser op hetzelfde apparaat, en alleen als de calculatie in beide tabbladen openstaat. Een tabblad op het dashboard (zoals in de proef) of een ander apparaat geeft geen balk; daar is de gerichte schrijfronde het vangnet.
- Wie in een oud tabblad iets wijzigt in het Offerte-blok zelf, schrijft via `_offCfgSave` nog steeds het hele blok terug. Bewust niet in deze versie.
- Standaardwaarden die alleen in het geheugen zijn bijgevuld (`_offCfg`) gaan niet meer als bijvangst mee naar de database bij op slot zetten; ze worden opgeslagen zodra er iets in het Offerte-blok wordt gewijzigd, zoals vóór v4.119.0.
- De dubbele-mailrem werkt niet bij houtrot-opgaven (geen stempel `gemaild_op`) en niet bij twee klikken binnen dezelfde seconde.

**Getest**
- node --check op alle inline scripts, div-balans gelijk aan v4.120.0, scripttagbalans, vijf versieankers.
- Tests op functies die uit het gepatchte bestand zijn gesneden, met een nagebootste database: de proef van 15-11 (oud tabblad zet op slot, nieuw adres blijft staan), mislukt lezen (niets geschreven), wachten op een lopende opslag, vergelijking zonder vals alarm door sleutelvolgorde of standaardwaarden, de tabbladbeslissing, de tijdweergave.
- Niet getest: de echte app in de browser. Proef staat in de overdracht van 15-11 (klus 1) en hieronder.

**Proef in de echte app**
1. Proefcalculatie met status Concept. Tabblad A: dashboard. Tabblad B: calculatie open, e-mailadres wijzigen. Tabblad A: status op Verzonden. Verwacht: nieuwe adres blijft staan, `afrondCent` is true.
2. Dezelfde calculatie in twee tabbladen openen: gele balk in beide.
3. Accordeerlink-venster na het mailen: "Verstuurd op ... om ..." in de tegel en onder de knop.

**SQL**: geen.

## v4.120.0 — Herziene offerte: vergelijking met de vorige versie, versie automatisch (2026-11-13)

Gebouwd op v4.119.0 uit de projectknowledge. Live op GitHub stond op het moment van bouwen nog v4.118.2 (opgehaald 13-11); v4.119.0 gaat dus met deze versie mee de repo in.

**Aanleiding**
- Gian 13-11, offerte 260148 (M. Joosten). De klant wees zelf op een vergeten gevelkozijn (begane grond, binnen en buiten). In de herziene offerte stegen daarna alle onderdelen, en zij vroeg of dat een vergissing was. Vergeleken uit de twee pdf's en de database: excl. BTW van € 9.553,40 naar € 10.525,05. Twee hoeveelheden waren gewijzigd (Bg-kozijn 15,07 naar 30,14 m¹; buitenkozijnen circa 64,37 naar 72,98 m¹). Daardoor ging het werk van circa 5,19 naar 5,75 dag: boven de drempel van 0,55, dus 6 gefactureerde dagen in plaats van 5. De afrondingstoeslag (3,75 uur, € 281,25) werd over alle regels verdeeld, ongeveer 3,7% per regel. De 5,19 dag en de 64,37 m¹ zijn teruggerekend uit de oude pdf; de database bewaart geen oude hoeveelheden.
- Gelezen in index.html: het rekenpaneel toont de dagafronding wel, maar nergens wordt vergeleken met de vorige verstuurde versie. Van een verstuurde versie werden alleen het totaal (`bedrag`) en de pdf bewaard.
- Gian, zelfde dag: "Mij valt op dat steeds weer de versie ophoging niet werkt." Gemeten: drie verstuurde links bij Joosten, alle drie met nummer "260148", `offerteVersie` = 1. Gelezen in `_accordNieuweLink`: de versievraag kwam alleen als de klant via de accordeerlink had gereageerd (akkoord, afwijzing of vraag). Mevrouw Joosten reageerde per gewone mail.

**Keuzes (Gian, 13-11)**
- Waarschuwen, niet tegenhouden. Het venster komt altijd bij een herziening, niet alleen als er iets rood is.
- "Regel stijgt zonder wijziging" = hoeveelheid gelijk en eenheidsprijs meer dan 1 cent hoger.
- Alleen op het verzendmoment, niet ook in de offertecontrole.
- Versie automatisch ophogen zodra een eerdere versie bij de klant is geweest; zichtbaar in het venster, met een vinkje om het niet te doen.

**Afwijkingen van het voorstel, met reden**
- De cijfers staan in een eigen kolom `offerte_accorderingen.cijfers`, niet in `snapshot`. Vooraf gecontroleerd in de Edge Function `offerte-accord` v43 (zelf opgehaald): GET geeft de hele snapshot door aan de browser van de klant. Dagen en afrondingstoeslag zouden daar zichtbaar zijn. De select van die functie noemt haar kolommen bij naam, een nieuwe kolom gaat niet mee. Daardoor is er toch SQL nodig (`accord_05_cijfers.sql`); zonder die kolom werkt de app door met alleen de totaalvergelijking.
- "Bij de klant geweest" is ruimer dan "gemaild": gemaild vanuit de app, door de klant geopend, of beantwoord. Zo telt een link die buiten de app om is verstuurd mee zodra de klant hem opent (Zelf bekijken telt niet, dat regelt `offerte-accord` met `?intern=1`). Gemeten: 71 van de 110 offertelinks hebben `gemaild_op` gevuld.
- Is er alleen een proeflink die nooit bij de klant is geweest, dan komt het venster niet en blijft alles zoals het was (datumvraag van v4.77.0).

**Gebouwd**
- `_accordCijfersVoorLink(c)`: de cijfers van de offerte zoals ze nu de deur uit gaat, uit `_berekenOfferteCijfers` plus `_calcDays`: per regel id, onderdeel, naam, hoeveelheid, eenheid, eenheidsprijs en bedrag; zichtbare staartposten; reiskosten; dagen werkelijk en gefactureerd; afrondingsuren en -toeslag; totalen. `null` bij een regie-offerte of als er niets te rekenen valt.
- `_accordVergelijk(oud, nieuw, oudBedragIncl)`: zuivere functie. Koppelt regels op regel-id en geeft per regel: gewijzigd (hoeveelheid anders), meegestegen, meegedaald, gelijk, nieuw of vervallen. Staartposten en reiskosten op naam. `rood` als de gefactureerde dagen verschillen of minstens één regel is meegestegen. Zonder oude cijfers: `volledig: false` en alleen de totalen.
- `_accordBijKlantGeweest(r)` en `_accordNieuweVersieNr(huidig, aantalBijKlant, laatsteNummer)`: de nieuwe versie is de hoogste van (versie van de laatste verstuurde offerte + 1), (aantal versies bij de klant + 1) en het versieveld zelf. Joosten: drie keer zonder V verstuurd, de volgende wordt V4. Een mislukte poging telt niet dubbel; een met de hand hoger gezet versieveld blijft staan.
- `_accordVorigeLaden(calcId)`: eerdere offertelinks, nieuwste eerst; probeert met de kolom `cijfers`, valt terug zonder.
- `_accordVergelijkHtml` en `_accordVergelijkVenster`: het venster in de bestaande accordeer-overlay. Vorige versie met PDF-knop; versieblok met vinkje; rode of groene balk; regel "dagen werkelijk → gefactureerd, was … wordt …"; tabel Regel / Was / Wordt / Verschil; totalen excl. en incl. BTW; knoppen Doorgaan en link maken, Annuleren. Terugval (geen oude cijfers): gele balk, alleen totaal incl. BTW was/wordt/verschil. Regie-offerte: alleen het versieblok.
- `_accordNieuweLink`: het oude herzieningsblok (bevestigingsvraag bij een reactie via de link) is vervangen. Annuleren schrijft niets en gaat terug naar het linkbeheer. Kunnen de eerdere versies niet worden opgehaald, dan vraagt de app of je zonder vergelijking en zonder ophoging door wilt. Mislukt het opslaan van de nieuwe versie in de calculatie, dan volgt een melding. De nieuwe rij krijgt `cijfers`; weigert de database die kolom, dan een tweede poging zonder en een melding.
- `sql/accord_05_cijfers.sql`: kolom `cijfers jsonb` (leeg toegestaan), met projectguard, commentaar op de kolom en een controle.
- Vier versieankers bijgewerkt. Geen Edge Function gewijzigd. De planlinks (`_ohpAccordNieuweLink`) en de houtrot-opgaven zijn niet aangeraakt.

**Getest**
- Parse-test van het inline scriptblok met Node: geslaagd. Div-balans 1475/1478 (v4.119.0: 1466/1469; de negen erbij staan in balans in het nieuwe venster), scripttags 6/6.
- `test1.js`, Node, de echte functies uit het gepatchte bestand gesneden: 62 controles groen. Versienummer (acht gevallen), bij-klant-geweest, de vergelijking met de bedragen uit de twee Joosten-pdf's (rood, dagen verspringen, 5 regels meegestegen, 2 gewijzigd, regels plus posten tellen op tot € 971,65), drempel van 1 cent, daling, alleen een dagsprong, nieuwe en vervallen regels en posten, dubbele staartnamen, terugval, kapotte invoer, en de HTML van het venster in vier toestanden (rood, groen, terugval, regie) met balans en escapen.
- `test2.js`, Node, `_accordNieuweLink` als geheel met nagebootste database, pdf en scherm: 35 controles groen. Eerste link, proeflink, het Joosten-geval (venster met V4, niets geschreven zolang het venster open staat, daarna versie 4 opgeslagen en rij "260148 V4"), vinkje uit, Annuleren, volledige vergelijking, kolom ontbreekt, laden mislukt (beide antwoorden), versie opslaan mislukt, andere insertfout, regie-offerte, mislukte poging gevolgd door een tweede. Gecontroleerd dat er niets van de cijfers in `snapshot` terechtkomt.
- `accord_05_cijfers.sql` op een lokale Postgres 16: stopt op een database zonder `fin_werkvoorraad`; eerste keer GOED; tweede keer GOED (idempotent); bestaande rijen houden `null`, een nieuwe rij bewaart de jsonb.
- Gemeten in de database (13-11): tabelrechten voor authenticated en service_role, geen voor anon, geen afwijkende kolomrechten, geen view op de tabel, kolom `cijfers` bestaat nog niet.

**Niet getest**
- In de echte app met inlog. Testscript: (1) open calculatie Joosten → Accordeerlink → Nieuwe link maken; (2) er moet een venster Herziene offerte komen met "260148 V4" en een gele balk "Alleen het totaal is te vergelijken"; (3) kies Annuleren en controleer dat er niets veranderd is. Daarna op een proefcalculatie: link maken, mailen naar jezelf, een hoeveelheid wijzigen, nieuwe link maken: nu moet de tabel per regel verschijnen.
- De echte PostgREST-foutmelding bij een ontbrekende kolom is nagebootst (`Could not find the 'cijfers' column ...`); dat die melding zo luidt is een aanname, niet opgezocht en niet opgewekt tegen de live database. De terugval kijkt alleen of het woord cijfers in de foutmelding staat.
- De PDF-knop in het venster (zelfde route als de knop in Eerdere versies, niet apart gedraaid).
- De breedte van de tabel in het venster op de iPad.
- De Edge Functions `offerte-verzenden`, `offerte-herinnering` en `offerte-wachtrij` zijn niet gelezen. Ze worden niet geraakt: de nieuwe kolom staat buiten `snapshot` en deze functies zijn niet gewijzigd.

**Bekende beperkingen**
- De regelvergelijking werkt pas vanaf de eerste offerte die met v4.120.0 (en met de kolom) is verstuurd. Bij alles wat eerder de deur uit ging: alleen het totaal.
- Het venster waarschuwt, het houdt niets tegen.
- De offerte die nu bij mevrouw Joosten ligt blijft "260148" zonder V.
- Een link die buiten de app om is verstuurd en die de klant nog niet heeft geopend, telt niet als versie. Het versieveld bij Offerte-instellingen blijft met de hand aan te passen.
- Wordt een regel verwijderd en opnieuw aangemaakt, dan krijgt hij een nieuw id en staat hij er als "vervallen" plus "nieuw".
- Sluit je het venster met het kruisje, dan gebeurt er niets (geen link, geen ophoging).

## v4.119.0 — Offerte na te rekenen tot op de cent (2026-11-13)

**Aanleiding**
- Gian 13-11, schermfoto van een offerte-pdf met hoeveelheden en eenheidsprijzen (v4.118.2). Nagerekend op de schermfoto: Daklijsten 16,54 m² x € 92,19 = € 1.524,82, er stond € 1.524,64; de vier regels van Achtergevel tellen op tot € 12.632,41, er stond € 12.632,40; subtotalen plus reiskosten en klimtoeslag geven € 14.079,81, er stond € 14.079,82.
- Gelezen in de live index.html v4.118.2, drie oorzaken:
  1. De som van de meetstaat wordt onafgerond de regelhoeveelheid (`_meetstaatSomVoorRegel`, en dezelfde som inline in `_calcTotalForArchive`). De offerte toont twee decimalen; de kolom `calc_regels.hoeveelheid` is `numeric` met twee decimalen (gemeten in `information_schema.columns`, 13-11).
  2. `_berekenOfferteCijfers` stap 7: `toonRegelTotaal = toonprijs * hoeveelheid`, onafgerond; subtotalen en totaal tellen die onafgeronde bedragen op.
  3. Reiskosten en zichtbare staartposten gaan onafgerond het totaal in.
- De 16,538 m² bij Daklijsten is teruggerekend uit de schermfoto (1.524,64 / 92,19), niet opgezocht in de calculatie.

**Keuzes (Gian, 13-11: "alles akkoord")**
- Alle drie afronden.
- Alleen voor calculaties die nog niet op slot staan; wat verstuurd is blijft rekenen zoals het verstuurd is.
- De Yoobi-export gaat mee.

**Gebouwd**
- `_r2(n)`: rekenkundig afronden op twee decimalen, zonder de ruis van drijvende-kommagetallen (1,005 wordt 1,01). `_ceilCent(n)`: naar boven op de cent zonder dat ruis een cent toevoegt.
- `_afrondCent(c)`: geldt de nieuwe afronding? Ja als de calculatie niet op slot staat (status afspraak of concept), of als `offerte_config.afrondCent` waar is.
- `_afrondCentVastleggen(c)`: zet die vlag en schrijft alleen de kolom `offerte_config`. Aangeroepen in `setCalcStatus` op het moment dat een calculatie op slot gaat (vóór het totaal bevroren wordt) en in `_accordNieuweLink` bij het maken van een accordeerlink. Reden voor de vlag: een calculatie die met de nieuwe afronding verstuurd is moet daarna, op slot, hetzelfde blijven rekenen; de status kan ook buiten de app om veranderen (akkoord van de klant).
- Hoeveelheid: `_meetstaatSomVoorRegel` en de inline som in `_calcTotalForArchive` ronden af op twee decimalen als `_afrondCent` geldt.
- `_berekenOfferteCijfers` en de eigen rekenroute van `printOfferteYoobi`, als `_afrondCent` geldt: eenheidsprijs = regelbedrag gedeeld door de hoeveelheid op twee decimalen, naar boven op de cent; regelbedrag = hoeveelheid x prijs, op de cent; reiskosten en elke zichtbare staartpost op de cent; totaal excl. BTW = som van die bedragen; BTW per tarief op de cent over een grondslag op de cent; totaal incl. = excl. plus de BTW-regels.
- Geldt `_afrondCent` niet (op slot vóór v4.119.0), dan loopt alles door de oude formules.
- Vier versieankers bijgewerkt. Geen SQL, geen Edge Function, geen nieuwe kolom (de vlag staat in de bestaande jsonb-kolom `offerte_config`).

**Getest**
- Parse-test van het inline scriptblok met Node: geslaagd. Div-balans 1466/1469 en scripttags 6/6, gelijk aan v4.118.2.
- `test2.js`, Node, de echte functies uit het gepatchte bestand gesneden met nagebootste rekenkern: 247.890 controles groen. Onderdelen: `_r2`, `_ceilCent`, `_afrondCent`; meetstaatsom (concept 16,54, op slot 16,538); 3000 willekeurige calculaties, elk drie keer:
  - op slot zonder vlag: uitkomst bit-voor-bit gelijk aan dezelfde functie uit v4.118.2 (alle regels, reis, staart, totalen);
  - concept, en op slot mét vlag: elke hoeveelheid twee decimalen, elk bedrag op de cent, hoeveelheid x prijs = regelbedrag, totaal excl. = som van de regels, reis en staart, grondslagen tellen op tot het totaal, BTW = percentage over de grondslag, totaal incl. = excl. + BTW. Ook met gemengd BTW-tarief (derden-posten).
- `test3.js`, 13 controles groen: de inline som in `_calcTotalForArchive` (concept en afspraak afgerond, op slot zonder vlag onafgerond, op slot met vlag afgerond, regel zonder meetstaat ongemoeid); `_afrondCentVastleggen` schrijft alleen `offerte_config`, behoudt de bestaande instellingen, schrijft geen tweede keer en geeft een melding als opslaan mislukt.
- Gemeten (`meet.js`, 5000 nagebootste calculaties van 3 tot 14 regels): het totaal incl. BTW verschilt in 90% van de gevallen minder dan € 0,46 van de oude uitkomst, uitersten € 3,00 lager en € 1,92 hoger. Het verschil komt vooral doordat de eenheidsprijs naar boven op de cent gaat en een cent verschil op een regel met een grote hoeveelheid (184 m¹) al € 1,84 is.

**Niet getest**
- In de echte app met inlog: een conceptcalculatie openen, pdf met hoeveelheden maken en narekenen; een calculatie op slot zetten en controleren dat scherm en pdf gelijk blijven; een calculatie van vóór vandaag die al op slot staat openen en controleren dat het bedrag niet verandert.
- `setCalcStatus` en `_accordNieuweLink` als geheel (alleen de aangeroepen functie is getest; de twee aanroepen zijn in de code nagelezen).
- `printOfferteYoobi`: krijgt dezelfde tekstvervangingen als `_berekenOfferteCijfers` (elke vervanging is op precies twee plekken toegepast), maar is niet apart gedraaid.
- Onderhoudsplannen: rekenen met de regelhoeveelheid van de bron-calculatie en schuiven dus mee met de afronding van de meetstaat; niet nagerekend.
- iPad.

**Bekende beperkingen**
- Een bedrag kan anders uitkomen dan vóór deze versie: meestal centen, soms een paar euro (zie de meting). Dat geldt voor elke calculatie die niet op slot staat, zodra je haar opent.
- Het verschil tussen het offertetotaal en het rekenkundige totaal (de regel "Afronding" in de Yoobi-export) bestond al en blijft: de eenheidsprijs gaat naar boven op de cent.
- Mislukt het vastleggen van de vlag (geen verbinding) terwijl de calculatie op slot gaat, dan rekent ze na opnieuw laden met de oude formules en kan het scherm centen afwijken van de pdf. De app geeft daar een melding van; zet de status dan opnieuw.
- Een calculatie die vóór v4.119.0 op slot ging en teruggezet wordt naar concept, rekent vanaf dat moment met de nieuwe afronding.

## v4.118.2 — Offerte: kolom Verfsysteem uit de prijstabel (2026-11-13)

**Aanleiding**
- Gian 13-11, schermfoto van "Prijsweergave in offerte" met het vinkje "Hoeveelheden en eenheidsprijzen tonen": "Bij het aanvinken toont de app in de offerte ook de tekst van het verfsysteem. Dat hoeft niet en is alleen voor intern gebruik."
- Gelezen in de live index.html v4.118.1: met het vinkje aan bouwen `bouwPrijsPerRegel` (voorbeeld op scherm) en `prijsPerRegelContent` (pdf) vijf kolommen: Omschrijving, Verfsysteem, Hoeveelheid, Eenheidsprijs, Totaal. Zo gebouwd in v3.72.0; geen bug maar een ontwerpkeuze van toen.

**Gebouwd**
- Kolom Verfsysteem weg uit beide functies. Met het vinkje aan: Omschrijving, Hoeveelheid, Eenheidsprijs, Totaal. De subtotaalrij en de kolombreedtes van de pdf-tabel zijn daarop aangepast (vier in plaats van vijf kolommen).
- Vinkje uit: ongewijzigd (daar stond het verfsysteem al niet).
- Uitlegtekst bij v3.72.0 in de app aangepast. Vier versieankers bijgewerkt (welkomstkop, welkomsttekst, `APP_VERSION`, `RELEASE_HIGHLIGHTS`).
- Niet aangeraakt: calculatieprint (`printCalc`), werkbon en Yoobi-export (`printOfferteYoobi`); daar blijft het verfsysteem staan. Dat de Yoobi-export alleen intern is, is een aanname; Gian heeft er op 13-11 niet op gereageerd.
- Geen SQL, geen Edge Function.

**Getest**
- Parse-test van het inline scriptblok met Node: geslaagd. Div-balans 1466/1469 en scripttags 6/6, gelijk aan v4.118.1.
- Runtime-test in Node (`test.js`) op de twee functies, uit het gepatchte bestand gesneden, met verzonnen regels: 120 controles groen in drie standen (vinkje aan, instelling ontbreekt, vinkje uit). Gecontroleerd: geen kop Verfsysteem, geen systeemnaam en geen "onbekend" in scherm of pdf; elke rij heeft evenveel kolommen als de kop; subtotaal klopt. Tegenproef: dezelfde test op v4.118.1 geeft 64 fouten.
- Pdf-proef: de uitvoer van `prijsPerRegelContent` door pdfmake 0.2.23 in Node gehaald (de app laadt 0.2.20 in de browser); de pdf wordt gebouwd en de tekst toont vier kolommen.

**Niet getest**
- In de echte app met inlog: een offerte met het vinkje aan, voorbeeld en pdf openen. Ook de pdf die via de accordeerlink bij de klant komt.
- iPad.

**Bekende beperkingen**
- Reeds verstuurde offertes met de kolom Verfsysteem veranderen niet; een opgeslagen pdf blijft zoals hij was.
- Staat een regel zonder eigen naam op de offerte, dan toont de omschrijving een streepje; de systeemnaam vulde dat eerder zichtbaar aan. De offertecontrole (punt 8) waarschuwt al voor regels zonder naam.

## v4.118.1 — Naar Yoobi: naamcontrole zoekt op achternaam (2026-11-13)

**Aanleiding**
- Gian 13-11, schermfoto van het venster Naar Yoobi bij de boeking "Mevr. M. Rongen": geel "dit e-mailadres hoort al bij relatie 10306 (Mevrouw M. Rongen)" en daaronder groen "✓ Naam niet gevonden in Yoobi". "Deze melding klopt niet."
- Gelezen in Edge Function `yoobi-klant` versie 40 (opgehaald via de Supabase-koppeling): `actieAanmaken` zoekt met `searchCustomers(leesToken, b.klant)`, dus op de hele boekingsnaam inclusief aanhef en voorletter, en alleen bij actieve relaties (`&status=active`).
- Gemeten in `yoobi_klanten` (query 13-11): `naam ilike '%rongen%'` geeft één rij, code 10306, naam "Mevrouw M. Rongen", actief. De tekst "Mevr. M. Rongen" komt in die naam niet voor.
- Vermoeden, niet gemeten: Yoobi vergelijkt `name=` als "bevat". Steun: de zoekopdrachten `?q=sluis` en `?q=Kuijpers` van 07-11 gaven treffers op een deel van de naam.
- Gevolg: zodra er een aanhef of voorletter in de boekingsnaam staat, vindt de naamcontrole vrijwel nooit iets. Bij een klant met een ander e-mailadres dan in Yoobi staan er dan twee groene regels en ontstaat een dubbele relatie.

**Gebouwd**
- `_yoobiNaarNaamcontrole(d)`: na de controle-aanroep doet de app een eigen zoekslag via de bestaande route `?q=` op de achternaam uit het venster en vervangt daarmee `dubbel.opNaam`. De zoekterm komt mee als `dubbel.naamTerm`.
- `_yoobiNaarZoekterm(achternaam)`: laat voorop staande tussenvoegsels weg ("van der Berg" wordt "Berg").
- `_yoobiNaarTeken`: de relatie die al via het e-mailadres gevonden is, staat niet nog eens in de naamlijst; de kop noemt de zoekterm; bij meer dan zes treffers staat erbij hoeveel er nog zijn; het groene vinkje voor de naam verschijnt alleen als ook het e-mailadres niets opleverde.
- Mislukt de zoekslag, dan staat er "Naamcontrole niet gelukt (…)" en geen vinkje. Is er geen achternaam van minstens twee tekens, dan blijft het antwoord van de functie staan (oude gedrag).
- Vijf versieankers bijgewerkt. Geen SQL, geen wijziging in de Edge Function: die blokkeert het aanmaken alleen op het e-mailadres, de naamlijst is alleen om te tonen.

**Getest**
- Parse-test van het inline scriptblok met Node: geslaagd. Div-balans 1466/1469 (v4.118.0: 1465/1468, één div erbij in een tekststring), scripttags 6/6.
- Runtime-test in Node op de functies uit het gepatchte bestand gesneden, met een nagebootste zoekroute, 24 controles groen (`test.js`): het geval Rongen (geel blijft, geen groen vinkje, relatie niet dubbel), ander e-mailadres (naamtreffer met link koppelen), niets gevonden, zoekslag mislukt, `ok:false`, acht treffers, lege achternaam, al gekoppeld, tekens ontsnapt.

**Niet getest**
- In de echte app met inlog: het venster bij de boeking Rongen openen. De echte zoekroute `?q=Rongen` is op 13-11 niet aangeroepen; dat Yoobi daar relatie 10306 op teruggeeft is afgeleid uit `yoobi_klanten`, niet gezien.
- iPad.

**Bekende beperkingen**
- Alleen actieve relaties. Een gearchiveerde relatie met dezelfde achternaam wordt niet gevonden.
- Een veelvoorkomende achternaam geeft een lange lijst; de app toont er zes.
- Pas je de achternaam in het venster aan, dan draait de controle niet vanzelf opnieuw; sluit en open het venster.
- De naamcontrole in de Edge Function zelf is niet aangepast en zoekt nog op de hele boekingsnaam; de app gebruikt die uitkomst alleen nog als er geen achternaam is.

## v4.118.0 — Regie-offerte: kosten als tekst in plaats van een prijstabel (2026-11-10)

**Aanleiding**
- Gian 10-11: "Kan ik via de calculatie app ook een offerte uitbrengen met alleen tekst en geen maten of verfsystemen? Het gaat dan om een offerte waarin ik alleen een afspraak maak in de tekst over regiewerk."
- Gelezen in de live index.html v4.117.0: dat kon niet. `_berekenOfferteCijfers` geeft `null` terug zonder regel met hoeveelheid, stappen en verkoop boven 0, en de drie documentbouwers stopten dan met "Deze calculatie bevat geen regels met inhoud". De sectie `prijsopgave` is `type: 'auto'` en had geen aan/uit. Het woord regie kwam in de code niet voor.
- Vooraf nagekeken wat er verder aan het bedrag hangt. Edge Functions `offerte-accord` (v43) en `offerte-verzenden` (v37), opgehaald via de Supabase-koppeling: geen van beide gebruikt het bedrag in de logica. Trigger `offerte_taken_sync` (functietekst uit `pg_proc`): noemt geen bedrag of totaal. De accordeerpagina laat het bedrag al weg als het leeg is (zo werken planlinks sinds 29-08-2026).

**Keuzes (Gian, 10-11)**
- Lichte variant: tekst in plaats van de prijstabel, geen apart formulier met velden.
- Het is het een of het ander: een offerte heeft een prijstabel of een kostentekst, niet beide.
- Standaardtekst: EUR 75,- per uur per schilder exclusief 9% btw, reistijd en reiskosten inbegrepen, materiaal tegen de geldende verkoopprijs, richtprijs met de 10%-zin erin (per offerte weg te halen).

**Gebouwd**
- `OFFERTE_SECTIES`: nieuwe tekstsectie `prijstekst` ("Kosten als tekst (regie)", kop "Wat zijn de kosten?") vlak voor `prijsopgave`, met de vlaggen `standaardUit` en `alleenOfferte`. `_offCfg` zet een sectie met `standaardUit` op uit; een bestaande offerte zonder de sleutel in de opgeslagen config krijgt hem dus uit.
- `_offKostenAlsTekst(cfg)`: de ene plek die bepaalt of een offerte een regie-offerte is. `_offKostenTekst(cfg)`: de tekst van de sectie met gevulde invulvelden.
- `_offCijfersVoorDocument(c, cfg)`: één poort voor `_bouwOfferteDocHtml` en `_bouwOfferteDocDef` (en via die laatste `_bouwOfferteCompleetDocDef` en de accordeerlink). Regie aan en geen regels: lege cijferset `_offCijfersLeeg`. Regie aan zonder tekst: melding, geen document. Regie uit en geen regels: de oude melding, aangevuld met de verwijzing naar de nieuwe sectie.
- Beide documentbouwers slaan `prijsopgave` over als de regiesectie aan staat; de tekst loopt mee als gewone tekstsectie.
- Accordeerlink (`_accordNieuweLink`): bij regie blijft `bedrag` leeg, ook als er regels in de calculatie staan. De klant tekent dan voor de afspraak in de tekst.
- Controleer (`_controleerVerzamel`): bij regie vervalt "Er is niets gecalculeerd", het punt over de prijsweergave en "De staart is leeg". Nieuw: blokkerend bij een lege kostentekst en bij een open invulplek zoals `[bedrag]`; controleer-punten als de betalingstekst een aanbetaling of totaalbedrag noemt, als Prijsbepalingen of Opmerkingen onder de prijs aan staan, en als er naast regie ook regels gecalculeerd zijn.
- Offerte-blok en voorbeeldvenster: de regel Prijsopgave meldt "vervalt" zodra de regiesectie aan staat.
- Planbrief: de regiesectie staat niet in het instelscherm en komt niet in het document (`alleenOfferte`).
- Vijf versieankers bijgewerkt. Geen SQL-migratie, geen Edge Function.

**Database (door Claude via de Supabase-koppeling, 10-11)**
- Twee rijen in `offerte_teksten`: sectie `prijstekst`, naam "Regie particulier" (standaard voor particulier) en sectie `betaling`, naam "Regie | betaling achteraf" (geen standaard). `on conflict (sectie, naam) do nothing`. De tabel heeft geen beperking op sectienamen (gemeten in `pg_constraint`: alleen de primaire sleutel en uniek op sectie + naam).

**Getest**
- Parse-test van het inline scriptblok met Node: geslaagd. Div-balans 1465/1468, details 9/9 en CSS-accolades gelijk aan v4.117.0.
- Runtime-test in Chromium (Playwright) op het hele bestand, met v4.117.0 ernaast en synthetische gegevens, 45 controles groen (`test_regie.js`):
  1. gewone offerte met regels, regie uit: PDF-opbouw, HTML-document en controlepunten zijn letterlijk gelijk aan v4.117.0;
  2. lege calculatie, regie uit: geen document, melding, controle blokkeert;
  3. lege calculatie, regie aan: document gebouwd, kop "Wat zijn de kosten?" precies één keer, tekst erin, geen prijstabel of totaal, en de complete PDF met voorwaarden is echt gemaakt (4 pagina's) en bekeken;
  4. eigen tekst zonder invulplek: geen blokkade;
  5. regie aan zonder tekst: geen document, melding, controle blokkeert;
  6. regels én regie aan: geen prijstabel, controle waarschuwt, bedrag voor de link leeg; regie uit: bedrag gevuld;
  7. bij een lege regie-calculatie zonder fout: offerte-blok, voorbeeldvenster, tekstenbibliotheek, werkbon (HTML en PDF), `_calcTotaalGetoond` en de planbrief-config;
  8. bestaande offerte zonder de sleutel in de config: regie uit.

**Niet getest**
- In de echte app met inlog: de sectie aanzetten, de accordeerlink aanmaken (opslag in `accord-pdf` en de rij in `offerte_accorderingen`), mailen, en het akkoord van de klant tot en met de taak voor Maud. De keten is gelezen, niet doorlopen.
- De accordeerpagina met een leeg bedrag bij een offerte-link. Gelezen in `_accordFormHtml`: het bedrag valt weg uit de akkoordzin als het leeg is; bij planlinks is dat de dagelijkse praktijk.
- De Craft-overdracht met een lege calculatie. De werkbon-PDF komt er zonder fout uit (alleen de kop), wat Craft met de lege inhoud doet is niet geprobeerd.
- iPad.

**Bekende beperkingen**
- Een regie-opdracht heeft geen bedrag: in de overzichten staat 0 of een streepje en er is geen uren- of materiaalbudget voor Yoobi.
- De knop Yoobi-print (`printOfferteYoobi`) weigert een lege calculatie nog steeds; bij regie valt daar niets te printen.
- De standaardteksten Betaling ("aanbetaling 25%") en Prijsbepalingen ("prijzen staan vast") blijven bij een nieuwe particuliere offerte aan staan. De app zet ze niet vanzelf om; Controleer waarschuwt.
- De invulplek-controle zoekt naar tekst tussen rechte haken in de kostentekst. Een bewust gebruikte haak geeft dus ook een blokkerend punt.

## v4.117.0 — Meetrij aan/uit en slot op de Meetstaat-tab (2026-11-09)

**Aanleiding**
- Gian 09-11: "De verfsystemen, onderdelen en zelfs hoofdgroepen kun je aan en uitzetten, dezelfde logica zou ik op meetstaat onderdelen wensen."
- Gelezen in de live index.html v4.116.0: een meetrij had geen aan/uit-stand en aantal 0 werd bij opslaan weer 1 (`_mapMeetstaatToDB`: `parseInt(ms.aantal) || 1`). Het enige middel was verwijderen.
- Bijvangst bij het lezen: de vergrendeling gold alleen op de tabs Calculatie en Onderhoudsplan (CSS `#calculatie.is-locked`, `#onderhoud.is-locked`); `updMeetstaat`, `addMeetstaat`, `delMeetstaat` en `saveKozijnTekenaar` keken niet naar de status. In een verzonden of geaccepteerde offerte kon je dus maten wijzigen en liep het bedrag mee. Gelezen in de code, niet in de browser nagespeeld. Gian: "kan niet zo bedoeld zijn, moeten we repareren".

**Keuzes (Gian, 09-11)**
- Elke meetrij apart een vinkje (geen vinkje per onderdeel).
- Bij een vergrendelde offerte blijft het vinkje bedienbaar, zoals bij hoofdgroep, onderdeel en regel sinds v3.11.0.
- In de meetstaat-bijlage staat een uitgezette rij doorgestreept met "(vervalt)".
- Oranje waarschuwing als een regel negatief uitkomt.
- Slot op de Meetstaat-tab nu meenemen; alleen het vinkje blijft open.

**Database (door Claude gedraaid via de Supabase-koppeling, 09-11)**
- `meetstaat_02_actief.sql`: `alter table public.meetstaat add column if not exists actief boolean default true`, met projectguard. Bewust NULL toegestaan: `prullenbak_herstel()` zet terug met `jsonb_populate_record(null::public.meetstaat, rij)` (functietekst opgehaald uit `pg_proc`); een rij die vóór de migratie is weggegooid heeft de sleutel niet en krijgt NULL, wat op een NOT NULL-kolom zou mislukken. Er stonden 33 meetstaat-rijen in de prullenbak. De app leest NULL als aan.
- Gemeten na het draaien: kolom `boolean / nullable=YES / default=true`; 1720 rijen, alle 1720 aan.

**Gebouwd**
- `_msIsAan(ms, lijst)`: een rij staat aan als zijn eigen vinkje aan staat en, voor een automatische rij (`vulling_auto`, `roeden_auto`), ook de kozijnrij in `bronMeetstaatId`. De stand van een auto-rij wordt afgeleid en niet weggeschreven, omdat `_syncVullingMeetstaat` bij een vergrendelde offerte stilstaat.
- Rekenkern, beide sompaden: `_meetstaatSomVoorRegel` en de inline som in `_calcTotalForArchive` (dashboard, bedragen-cache, bevroren bedrag) tellen alleen rijen die aan staan. `_meetstaatAantalVoorRegel` telt bewust alle rijen, zodat een regel met alleen uitgezette rijen op 0 komt en niet terugvalt op een oud handmatig getal.
- `_msTeltMee` begint met `_msIsAan`. Daardoor volgen zonder verdere wijziging: de kozijntekeningen in bijlage, accordpagina en doorlopende PDF (`_kozijnenVoorDocument`) en de telling van gebrekstippen en deuronderkanten (`_telGebreken`, `_telDeurOnderkanten`).
- Meetstaat-tab: vinkje vooraan elke handmatige rij (`toggleMsActief`), uitgezette rij grijs en doorgestreept met het label "uit"; auto-rijen hebben geen vinkje en volgen hun kozijn. `toggleMsActief` schrijft alleen de kolom `actief` en zet het vinkje terug met een melding als de database een fout geeft of nul rijen raakt.
- Overzichten: "Totalen per calc-regel" telt alleen wat aan staat en meldt "n uit"; "Project-totaal per regel-type" idem; uitgezette tekening gedimd in "Getekende kozijnen".
- Waarschuwing: `_msNegatieveRegels` / `_msNegBannerHtml`, oranje balk boven de tabel en ⚠ bij het regeltotaal; ververst ook bij het intikken van maten.
- Meetstaat-PDF (`printMeetstaat`): uitgezette rij doorgestreept met "(vervalt)"; telling "met meetdetail" en "n metingen" tellen alleen rijen die aan staan.
- Slot: `_msOpSlot()` in `addMeetstaat`, `updMeetstaat`, `delMeetstaat`, `saveKozijnTekenaar` en `dupliceerKozijn`; `msKey` doet niets bij slot. In de tab zijn de velden `disabled`, de knoppen + Regel en × weg, en staat er een slotbalk. Een tekening openen om te bekijken kan nog.
- `_mapMeetstaatFromDB` / `_mapMeetstaatToDB` dragen `actief`. Bij het dupliceren van een calculatie gaat de stand mee (`...ms`); bij "Rijen overnemen uit…", kozijn kopiëren en kozijn dupliceren komt de nieuwe rij aan binnen.
- Vijf versieankers bijgewerkt. Geen Edge Function.

**Getest**
- `node --check` op het inline scriptblok: geslaagd. Div-balans 1465/1468 (v4.116.0: 1462/1465, drie nieuwe div's open en dicht), scripttags 6/6, CSS-accolades 678/678.
- Runtime-test in Node op functies die rechtstreeks uit het gepatchte bestand zijn gesneden, naast dezelfde functies uit v4.116.0, 41 controles groen:
  1. alles aan: beide sompaden geven op 60 regels exact dezelfde hoeveelheden als v4.116.0; `true` en `NULL` tellen als aan;
  2. één rij uit scheelt precies het totaal van die rij, in beide paden;
  3. alle rijen van een regel uit: hoeveelheid 0;
  4. kozijn uit: m¹ van het kozijn, m² van de deur en m¹ van de roeden vallen weg, tekening uit het document, `_msTeltMee` false, de auto-rij zelf niet weggeschreven; weer aan: alles terug;
  5. 50 willekeurige calculaties met 35% rijen uit: pad 1 en pad 2 gelijk;
  6. opslag-mapping (NULL, ontbrekend, false);
  7. negatieve regel: gevel uit en aftrekrij aan geeft -2 m² en een waarschuwing, beide aan geeft geen waarschuwing;
  8. vinkje: schrijft alleen `{actief}`, herrekent, gaat terug bij databasefout en bij nul geraakte rijen, doet niets op een auto-rij, werkt bij status verzonden;
  9. slot: bij verzonden, gereed, planbasis, geaccepteerd en verloren wijzigen `updMeetstaat`, `addMeetstaat` en `delMeetstaat` niets en schrijven niets; bij concept en afspraak werkt alles nog.
- Rooktest: `renderMeetstaat` en `printMeetstaat` echt uitgevoerd met stubs, 11 controles groen (vinkjes, markering, waarschuwing, slotbalk, velden disabled, vinkjes niet disabled, drie keer "(vervalt)" in de print).

**Niet getest**
- In de browser en op de iPad: het vinkje aantikken, de kaartweergave op een staande iPad (het vinkje staat daar links van het rijnummer), de slotbalk, en of het cijferblok dicht blijft op een vergrendeld veld.
- De PDF-weergave van "(vervalt)" op papier en de bijlagen zonder de uitgezette tekening.
- `saveKozijnTekenaar`, `dupliceerKozijn` en `msKey` onder slot: de bewaking is dezelfde `_msOpSlot`-regel als in de geteste functies, maar deze drie zijn niet afzonderlijk uitgevoerd.
- Het gedrag van het bevroren offertebedrag wanneer je in een vergrendelde offerte een meetrij uitzet. Het loopt via dezelfde weg als het vinkje op een regel (`_syncCalcTotalToDB`), niet apart nagemeten.

**Bekende beperkingen**
- Bij een vergrendelde offerte volgen de automatische staartposten voor gebreken en deuronderkanten een uitgezet kozijn niet, omdat `_syncGebrekToeslagen` daar stilstaat. Dat was al zo bij het uitzetten van een gevel (v4.75.0).
- Een aftrekrij is een losse rij. De app zet hem niet vanzelf mee uit; de waarschuwing meldt het als de regel daardoor negatief wordt, niet als hij alleen te laag uitkomt.

## v4.116.0 — Offerte-sectie Onderdelen stapelbaar (binnen én buiten in één offerte) (2026-11-09)

**Aanleiding**
- Gian 09-11, met schermafbeelding van het Offerte-blok: bij een gecombineerde binnen- en buitenofferte moeten onder Onderdelen twee blokken kunnen staan, één voor buiten en één voor binnen. Hij herinnerde zich dat dit eerder vandaag besproken was; in de doorzoekbare chats en in deze CHANGELOG was er niets over vastgelegd.
- Oorzaak in de live index.html v4.115.0: `OFFERTE_SECTIES` had voor `onderdelen` de vlag `stapelbaar: false` (r. 5485, zo gezet in v3.57.0 en nooit gewijzigd), terwijl `werkzaamheden` `stapelbaar: true` heeft (r. 5486). De knop + Blok verschijnt alleen bij `sec.stapelbaar` (r. 6470), dus Onderdelen kon maar één tekst dragen.

**Keuze (Gian akkoord, 09-11: "Graag")**
- Alleen de vlag omzetten. Geen tussenkopje per blok in het document: beide blokken komen onder de ene kop "Welke onderdelen worden behandeld?", en de bibliotheektekst zelf begint met "Buiten:" of "Binnen:" (zelfde werkwijze als bij Werkzaamheden, waar de tekst met "- Houtwerk dekkend: …" begint). Een apart tussenkopje raakt beide documentbouwers en komt pas aan de orde als dit in de praktijk niet voldoet.

**Gebouwd**
- `OFFERTE_SECTIES`: `onderdelen` → `stapelbaar: true`. Daarmee werken + Blok (`_offCfgBlokAdd`) en × (`_offCfgBlokDel`, minimaal één blok blijft) voor deze sectie, zoals sinds v3.58.0 voor Werkzaamheden.
- Verder niets: de HTML-voorbeeldweergave (r. ±16530) en de PDF-bouwer (r. ±16783) lopen al over alle blokken van een sectie; bestaande offertes houden hun ene blok (`_offCfg` vult `blokken` alleen aan als de lijst leeg is). Geen wijziging aan de rekenkern, de database of Edge Functions. Vijf versieankers bijgewerkt (APP_VERSION, welkomstkop, welkomstalinea, RELEASE_HIGHLIGHTS, CHANGELOG).

**Wat Gian zelf doet**
- In de tab Offerteteksten onder Onderdelen twee bibliotheekvarianten aanmaken, bijvoorbeeld "Onderdelen buiten" en "Onderdelen binnen", elk met als eerste regel "Buiten:" resp. "Binnen:" en daaronder de opsomming met streepjes.

**Getest**
- `node --check` op alle inline scriptblokken: geslaagd. Div- en scriptbalans gelijk aan v4.115.0 (1462/1465, 6/6).
- Runtime-test (Node, 7 controles) op de uit het bestand geëxtraheerde `OFFERTE_SECTIES`, `_offCfgBlokAdd`, `_offCfgBlokDel` en `_offTekstNaarHtml`: onderdelen stapelbaar, bevindingen ongewijzigd, zes stapelbare secties (vijf oud + onderdelen), blok toevoegen/verwijderen met behoud van minimaal één blok, en een tekst "Binnen:\n- Plafonds\n- Wanden" wordt "Binnen:" gevolgd door een bulletlijst.

**Niet getest**
- In de browser/op de iPad: de knop + Blok onder Onderdelen in het Offerte-blok, het kiezen van twee varianten en de weergave in Voorbeeld en PDF. Controleer op een testcalculatie na upload.

## v4.115.0 — Rekenpaneel Calculatie-tab: inkoop materiaal en staartposten per regel (2026-11-09)

**Aanleiding**
- Gian 09-11, met schermafbeelding van het rekenpaneel: "We hadden toch geregeld dat in dit paneel voor Maud de inkoopprijzen getoond zouden worden van materiaal en ik zie in dit paneel de steiger niet apart benoemd terug die als toeslag is berekend met vaste prijs. Is dit misschien met een verkeerde versie-upload verloren gegaan?"
- Gemeten in de live index.html v4.114.0 (`renderTotals`, r. ±23520–23600) en de volledige CHANGELOG: niets verloren gegaan, het heeft in dít paneel nooit gezeten. Inkoop voor Yoobi is in v4.107.0 gebouwd in het Σ-paneel van een planbeurt (`_ohpVerHtml`) en in het blok "Totaal per bewerking" (v4.98.0). Het rekenpaneel toonde alleen "Materiaal verkoop" en één somregel "Staartkosten"; alleen staartposten met het vinkje "telt in werkdagen" stonden apart, en dan als uren-regel (v3.16.1). Een steiger als vast bedrag zonder dat vinkje zat onzichtbaar in de som.

**Keuzes (Gian akkoord, 09-11: "Beide")**
- Inkoopbedrag klein grijs achter "Materiaal verkoop", zoals in het Σ-paneel.
- Elke staartpost apart onder "Staartkosten", met 🏗️ bij `kostensoort === 'materieel'` (vinkje uit v4.107.0) en het label "derden" bij een post met eigen btw-tarief (v4.76.0).
- Erbij, op initiatief van Claude en consistent met de keuze van 02-11 (materiaal voor Yoobi = inkoop + klein materiaal): een grijze regel "voor Yoobi: inkoop + klein mat." onder "Totaal materiaal incl. toeslagen". Zelfde grondslag als `tr.opslagen.kleinMat` in de trace (`t.matVerkoop × kleinMat%`, r. 10313).

**Gebouwd**
- `renderTotals`: `t.matInkoop` uit `calcProjectTotalen()` (bestond al, werd in dit paneel niet gelezen) achter Materiaal verkoop; nieuwe regel voor Yoobi; `data.calc.staart.map(...)` met `calcStaart(p)` per post onder Staartkosten (posten met het vinkje "telt in werkdagen" staan nu dus twee keer: als uren bovenaan en als euro's hier — bedoeld, het zijn twee gezichtspunten op dezelfde post).
- Geen wijziging aan de rekenkern, aan de offerte-PDF, aan de database of aan Edge Functions. Vijf versieankers bijgewerkt (APP_VERSION, welkomstkop, welkomstalinea, versiegeschiedenis, CHANGELOG).

**Getest**
- Node parse-test op het volledige scriptblok: groen. Div-balans 1462/1465 (live 1460/1463, verschil van 3 bestond al). Ankers coherent.
- `renderTotals`, `calcStaart`, `calcStaartTotaal`, `_isDerdenPost`, `_derdenTotaal` en `_extraUrenUitStaart` direct uit het gepatchte bestand gesneden en in Node gedraaid met stubs en vier staartposten (steiger vast + materieel, klimtoeslag 13% telt in werkdagen, glaszetter derden 21%, container per dag): 10 van 10 groen — inkoop € 280,50 getoond, Yoobi-regel 280,50 + 28,90 = 309,40, steiger met 🏗️, glaszetter met "derden", container 25 × 4 dagen = 100, klimtoeslag als uren én als euro's, Staartkosten 2.370,56 = 1.500 + 320,56 + 450 + 100, geen undefined/NaN, lege staart geeft geen regels en geen fout.
- Het paneel met de echte CSS in Chromium gerenderd en bekeken: regels staan op hun plek, grijze tekst leesbaar.
- **Niet getest in de echte omgeving.** Test op de live app: (1) calculatie met steiger als vaste staartpost openen; onder Staartkosten hoort "+ Steiger 🏗️" te staan als het vinkje Materieel aanstaat, anders zonder icoon; (2) inkoopbedrag achter Materiaal verkoop vergelijken met de kolom "Mat. inkoop" in het blok Totaal per bewerking (horen gelijk te zijn, dat blok rekent zonder staart en afronding); (3) regel "voor Yoobi" vergelijken met "Materiaal inkoop + klein materiaal" in het Σ-paneel van een 100%-beurt van dezelfde calculatie.

**Niet gewijzigd**
- Offerte-PDF, Σ-paneel planning, blok Totaal per bewerking, rekenkern.

## Backup v7 — Voorraad mee in de nachtelijke backup, oplever-fotos gespiegeld (2026-11-08, Edge Function backup-dump, SQL voorraad_backup_01_functies)

**Aanleiding**
- Taak "Vervolg op backup test" (Gian): het project schilder-voorraad had geen enkele backup; de gespiegelde bakken gaan niet naar Drive. Gian koos om Voorraad vandaag te doen. Gemeten vooraf: 14 tabellen (niet 9 zoals in de taaktekst), 1,8 MB op schijf, 5.452 rijen, geen bakken, pg_cron uit, geen hulpfuncties. Bijvangst uit backup-dump v6: `oplever-fotos` (21 bestanden, 7,4 MB) en `personeel` (leeg) stonden niet in de spiegellijst.

**Keuzes (Gian, 08-11)**
- Alles in één keer: voorraaddump + schema_dump in het voorraadproject + oplever-fotos, 60 dagen bewaren, deploy via de koppeling. Spiegel naar Drive (punt 1b) blijft een aparte taak: hangt op de Workspace-ruimte (bronbakken samen ~754 MB).
- Sleutel: de nieuwe `sb_secret_`-sleutel van Voorraad, niet de legacy service_role (Supabase trekt legacy-sleutels begin 2027 in).

**Gebouwd**
- `voorraad_backup_01_functies.sql` (project schilder-voorraad, migratie `voorraad_backup_01_functies`, door Claude live gedraaid): `backup_tabellen()`, `backup_dump_tabel(text)` (kopie van schilders-calc) en `schema_dump()` (kopie, met het cronblok voorwaardelijk omdat pg_cron daar uit staat, en een kopregel voor schilder-voorraad). Execute alleen voor service_role; anon en authenticated ingetrokken.
- Edge Function `backup-dump` **v7** (functieversie 24, via de koppeling gedeployd, Verify JWT uit): nieuwe stap `voorraadBackup` tussen schema en Drive — via PostgREST (`/rest/v1/rpc/…`, secrets `VOORRAAD_URL` en `VOORRAAD_SERVICE_KEY`) tabellenlijst, per tabel de inhoud en het schema ophalen; `backup-voorraad-JJJJ-MM-DD.json` in de hoofdmap van de bak en `schema-voorraad-JJJJ-MM-DD.sql` in `schema/`; eigen opruiming op 60 dagen (bak en Drive), schema 30 dagen. `driveBackup` neemt de voorraadbestanden mee onder hetzelfde token; opruimpatroon uitgebreid. Mislukt de voorraadstap → hoofdbackup loopt door, directe mail "Voorraadbackup MISLUKT". Maandagmail krijgt een regel Voorraad en "plus voorraad" bij Drive. Spiegellijst + `oplever-fotos`, `personeel`. Nieuwe testaanroep `?voorraad=test` (alleen voorraad + Drive, geen mail).

**Getest**
- SQL lokaal in Postgres 16 op een nagebouwd schema (idempotent, lijst, dump van lege tabel `[]`, schema 16 kB met cronblok "staat niet aan", anon nee / service_role ja). Live na migratie: 14 tabellen, history 4.081 rijen, schema 49.564 tekens, JSON 1,56 M tekens, rechten alleen postgres/service_role.
- Edge Function: Node-harnas met nep-Supabase, nep-PostgREST en nep-Drive, 21 van 21 groen: testroute, nachtelijke route, voorraad kapot (hoofd ok + mail), voorraadschema kapot (geen mail), Drive kapot (mail), secret ontbreekt (502 met naam), verkeerde sleutel (401), opruimen in bak en Drive raakt alleen de juiste namen, maandagmail noemt voorraad.
- **Getest in de echte omgeving (08-11, 14:05):** eerste `?voorraad=test` gaf "Secret VOORRAAD_SERVICE_KEY ontbreekt" (secret was verkeerd ingevoerd; Gian opnieuw gezet). Tweede run: 200, 14 tabellen, 5.452 rijen (gelijk aan de telling in de voorraaddatabase), JSON 1.420.140 bytes en schema 49.566 bytes in de bak (gecontroleerd in `storage.objects`), beide op Drive (bestand-id 1JLU18NR7IlazjaAEn9CdU-nMSaZO9G2J). Daarmee bewezen: een `sb_secret_`-sleutel werkt in `apikey` én als Bearer op PostgREST.
- **Nog te zien:** de maandagmail van 09-11 met de regel Voorraad en de eerste spiegeling van oplever-fotos.

**Open (taken aangemaakt)**
- Spiegel naar Drive (~754 MB eerste lading; Workspace-ruimte nagaan).
- Overstap van alle Edge Functions en apps naar de nieuwe Supabase-sleutels vóór begin 2027.

## v4.114.0 — Wissel verfsysteem en Bewerkingen toepassen: vervanging in één transactie (2026-11-08)

**Aanleiding**
- Controlerapport 2026-11-08, bevinding 3. Gelezen in index.html v4.113.0: `wisselRegelSysteem` (v4.65.0) en `stappenToepassen` (v4.108.0) deden per regel drie losse netwerkcalls: nieuwe stappen invoegen in `calc_regel_stappen`, oude wissen op id, regel bijwerken; bij een mislukte delete een vierde call om de nieuwe weer te wissen. Tussen call 1 en 2 had de regel beide sets. Viel de verbinding weg of liep de delete in de 30 s-timeout van `_sbQuery`, dan bleven beide staan en toonde de regel na herladen dubbele uren en dubbel materiaal, dus een verkeerd offertebedrag.
- Gemeten 08-11 op de live database: 0 regels met dubbele `volgorde` per `calc_regel_id`. Nooit gebeurd; preventieve reparatie.
- Bijvangst uit dezelfde meting: 305 losse stappen in de `prullenbak`, waarvan 89 bij een regel die nog bestaat (afkomstig van wisselen/toepassen/stap verwijderen). Onzichtbaar in de app (`prullenbak_overzicht` toont alleen calculaties, hoofdgroepen, onderdelen, regels) en na 90 dagen opgeruimd. Bestaand gedrag, niet gewijzigd.

**Keuzes (Gian akkoord, 08-11)**
- Databasefunctie (RPC) in plaats van alleen een controle-bij-laden met opruimknop: voorkomen in plaats van achteraf repareren.
- De regel-update blijft een aparte call ná de RPC: `_updateRegelDBAwait` wordt op veel plekken gebruikt en de regelvelden verschillen per aanroep (wisselen wijzigt systeemvelden, toepassen niet). Mislukt die update na een geslaagde vervanging, dan staan hooguit oude systeemnaam-velden op de regel, geen dubbele uren; de app herlaadt dan (bestaand gedrag).
- Timeout op de RPC wordt niet als "mislukt" behandeld: de transactie kan aan de serverkant wél zijn afgerond. De app herlaadt de calculatie en meldt dat, in plaats van een aanname te tonen.
- Ontbreekt de RPC (SQL niet gedraaid), dan een duidelijke melding met de bestandsnaam en stoppen. Geen stille terugval op de oude route.

**Gebouwd**
- `calc_regel_stappen_vervangen.sql` (nieuw bestand, door Claude live gedraaid als migratie `calc_regel_stappen_vervangen`): functie `calc_regel_stappen_vervangen(p_regel_id uuid, p_stappen jsonb) returns setof calc_regel_stappen`, plpgsql, `security invoker`, `search_path = public`. Controleert regel-id, array-type en bestaan van de regel; `delete` op `calc_regel_id`, daarna `insert … select from jsonb_array_elements with ordinality` met dezelfde kolommen als `_mapStapToDBSnapshot`; `volgorde` uit de jsonb of anders uit de positie. `revoke … from public, anon`, `grant … to authenticated`. Idempotent (`create or replace`). De prullenbak-trigger op `calc_regel_stappen` vuurt gewoon binnen de functie.
- index.html: nieuwe hulpfunctie `_stappenVervangenDB(regelId, stappen, label)` (bij `_mapStapToDBSnapshot`): bouwt de jsonb uit `_mapStapToDBSnapshot` zonder `calc_regel_id`, roept `_sb.rpc('calc_regel_stappen_vervangen', …)` aan via `_sbQuery`, classificeert het antwoord als `ok` / `ontbreekt` (PGRST202, 42883 of "could not find the function") / `timeout` / `fout` en sorteert de teruggegeven stappen op `volgorde`. `wisselRegelSysteem` en `stappenToepassen` gebruiken deze functie; de insert/delete/terugdraai-calls op `calc_regel_stappen` zijn uit beide functies weg. Bij `timeout`: toast en `openCalc` (bij toepassen ook venster dicht en stoppen). Bij `ontbreekt`: stoppen (bij toepassen venster dicht). Bij `fout`: wisselen meldt "er is niets gewijzigd"; toepassen telt de regel bij "mislukt bij …" en gaat door met de volgende.
- Restpunt 1 van de overdracht: `_toast(… 'aangemaakt in Yoobi', 'ok')` en `_toast('Gekoppeld aan Yoobi-relatie …', 'ok')` — waren rood sinds v4.112.0.
- Vier versieankers bijgewerkt (APP_VERSION, welkomstkop, welkomstalinea, versiegeschiedenis).

**Getest**
- SQL lokaal in Postgres 16 (bouwomgeving) op een nagebouwd schema met de prullenbak-trigger, 7 proeven: migratie twee keer gedraaid (idempotent); 3 oude → 2 nieuwe met prullenbak 3 rijen; **geforceerde fout halverwege** (ongeldige uuid in de tweede stap) → oude 2 stappen staan er nog, prullenbak niet gegroeid, dus de hele transactie teruggedraaid; `volgorde` weggelaten → 0,1,2 uit positie; lege array → regel zonder stappen; onbekende regel → fout; geen array → fout; rechten authenticated ja / anon nee (eerste versie gaf anon nog toegang via het standaardrecht voor public; hersteld met `revoke from public`).
- App: Node-harnas met nep-Supabase op de echte functies uit work.html (14 van 14 groen): wisselen geslaagd (1 rpc, juiste argumenten, geen `calc_regel_id` in de jsonb, stappen gesorteerd, regel bijgewerkt); rpc-fout → niets gewijzigd; PGRST202 → melding met bestandsnaam; timeout → herladen zonder update; toepassen met 2 doelen waarvan 1 faalt → 1 bijgewerkt, 1 genoemd als mislukt, rode toast; timeout bij toepassen → stoppen, herladen, venster dicht; `_sb.from()` in geen enkele proef meer aangeroepen door deze functies.
- Node parse-test groen; div-balans 1460/1463, gelijk aan v4.113.0.
- **Getest in de echte omgeving (Gian, 08-11): geslaagd.** ⧉ en 🔄 op een testcalculatie, na hard herladen één set stappen. Controlequery daarna door Claude: 0 regels met dubbele `volgorde`, 0 weesstappen (stappen zonder regel), 15 oude stappen van de test in de `prullenbak` van de afgelopen twee uur (de trigger werkt binnen de functie).
- Restpunt 6 van de overdracht (rolinstructie verwijst naar `docs/`) bleek al opgelost: r.43 van de live `rolinstructie_controleur.md` zegt root, en alle vijf bestanden staan in de root (HTTP 200; `docs/` geeft 404). Niets gewijzigd.
- SYSTEEM.md aangevuld: versietabel (index.html stond nog op v4.68.0), kopje 3.2 (29 functies gemeten, incl. een niet-beschreven `bright-endpoint` van 29-10), datumsecties 7 en 8 november.

**Niet gewijzigd**
- `_insertRegelDB`, `dupRegel`, losse stap toevoegen/wijzigen/verwijderen: die hebben geen tussentoestand met twee sets en blijven zoals ze waren.
- De prullenbak-SQL en de view `prullenbak_overzicht`.

## v4.113.0 — Naar Yoobi: slot tegen dubbel aanmaken, koppelknop bij terugschrijffout, naamontleding (2026-11-08)

**Aanleiding**
- Controlerapport 2026-11-08, bevindingen 7, 8 en 13. Nagelopen in de bron van `yoobi-klant` v37: de `al_gekoppeld`-controle kijkt naar `yoobi_relatienummer`, dat pas ná de POST naar Yoobi gevuld wordt; twee gelijktijdige verzoeken (venster sluiten en heropenen, tweede browser, collega) kwamen er dus allebei doorheen, en Yoobi controleert zelf niet op dubbelen (Vincent, 07-11). Bevinding 8 echt gedraaid op de v4.112.1-code: `van Duren` → "V. Duren", `Jan Willem de Vries` → "J. Willem de Vries", `Dhr. en mevr. Jansen` → "Dhr. E. mevr. Jansen".

**Keuzes (Gian, 08-11)**
- Echtpaar: aanhef "Dhr. en mevr." zónder initialen ("Dhr. en mevr. Jansen"). Onderbouwing uit `yoobi_klanten`: 342 relaties "Familie X. Achternaam", de twee bestaande "Dhr. en mevrouw …"-relaties hebben geen initialen.
- Echtpaar: contactpersoon zonder voornaam, alleen achternaam (zoals Maud); voornaam eventueel handmatig in de notities.
- Dubbele voornaam → twee initialen ("Jan Willem de Vries" → "J.W. de Vries"): aanname van Claude, veld blijft overtypbaar.

**Gebouwd**
- Migratie `yoobi_bezig_op_opname_boekingen` (door Claude live gedraaid, 08-11): kolom `opname_boekingen.yoobi_bezig_op timestamptz`.
- Edge Function `yoobi-klant` **v38**: vóór de POST naar Yoobi één atomaire PATCH die het slot zet, alleen als er nog geen relatienummer én geen vers slot (< 2 min) staat (`slotZetten`, PostgREST-filter `yoobi_relatienummer=is.null&or=(yoobi_bezig_op.is.null,yoobi_bezig_op.lt.<grens>)`, `Prefer: return=representation` om de rijen te tellen). 0 rijen → boeking herlezen: `al_gekoppeld` of status `bezig` (HTTP 409). Slot wordt gewist bij succes (in `schrijfRelatienummerTerug`, ook bij `koppelen`), bij een Yoobi-fout en bij `aangemaakt_zonder_nummer`. Nieuw: status `aangemaakt_niet_teruggeschreven` (502) mét `relatienummer` als Yoobi de relatie wél heeft aangemaakt maar het terugschrijven mislukt. Een vers slot blokkeert ook `alleen_controle` (409 bezig). Leesroutes ongewijzigd.
- index.html: `_yoobiPost` met 60 s timeout (AbortController) en doorlating van de statussen `bezig`/`aangemaakt_niet_teruggeschreven`/`aangemaakt_zonder_nummer` als object. `_yoobiNaarLopend[boeking_id]` houdt het lopende verzoek vast, los van het venster: `_yoobiNaarOpen` toont bij een lopend verzoek "⏳ loopt nog" zonder nieuwe controle of knop en werkt zichzelf bij als het klaar is; `_yoobiNaarAanmaken` weigert een tweede verzoek, tekent alleen in het venster als dat nog bij dezelfde boeking hoort, en toont bij `aangemaakt_niet_teruggeschreven` een knop **Koppel relatie <nr>** in plaats van Aanmaken. `_yoobiNaarOntleed` herschreven: tussenvoegsels (`YOOBI_TUSSENVOEGSELS`), meerdere voornamen → initialen (`_yoobiInitialen`), echtpaar-herkenning ("X en Y Achternaam", "Dhr./De heer en mevr./mevrouw …") → aanhef Dhr. en mevr., geen initialen, achternaam vanaf het eerste tussenvoegsel of het laatste woord.
- Vier versieankers bijgewerkt.

**Getest**
- Edge Function: Node-harnas met nagemaakte database en Yoobi (11 controles, alle groen): twee gelijktijdige verzoeken → één POST, één 409 bezig; tweede verzoek na afloop → al_gekoppeld; terugschrijven mislukt → 502 met relatienummer en slot los; POST mislukt → slot los; controle bij vers slot → 409; verlopen slot (3 min) wordt overgenomen; koppelen wist slot. `deno check` niet beschikbaar in de bouwomgeving.
- Naamontleding: 17 gevallen in Node, alle volgens verwachting (o.a. van Duren → "van Duren" zonder initiaal; J.W. de Vries; Dhr. en mevr. Jansen; Dhr. en mevr. van Dijk; A. van den Broek; K. 't Hart).
- Venstergedrag: Node-harnas met DOM-stub (7 van 8 controles groen; de achtste eiste een toast waar geen knop bestaat): aanmaken → sluiten → heropenen toont "loopt nog" zonder tweede verzoek; na afloop sluit het venster en ververst de lijst; koppelknop bij terugschrijffout; bezig-melding met Opnieuw controleren.
- Node parse-test groen; accolades in balans; div-verschil met v4.112.2 precies de toegevoegde blokken.
- **Getest in de echte omgeving (Gian, 08-11, 11:44):** testrij "Peter en Ingrid van Testdijk" (door Claude aangemaakt). Venster toonde aanhef Dhr. en mevr. en relatienaam "Dhr. en mevr. van Testdijk", voornaam leeg, achternaam "van Testdijk". Aanmaken → relatie **2610910** in Yoobi; in de database `yoobi_relatienummer` 2610910, `yoobi_aangemaakt_op` gezet, `yoobi_bezig_op` leeg (slot gezet en losgelaten; daarmee zijn de PostgREST-filterschrijfwijze en het gateway-gedrag bewezen). Bijvangst: de toast "Relatie … aangemaakt in Yoobi" kleurt rood (regel uit v4.112.0 geeft geen `'ok'` mee) — cosmetisch, voor de volgende versie.
- **Open na deze test:** Gian kon door een 2FA-probleem na een iOS-update niet in Yoobi; testrelatie 2610910 moet nog in Yoobi verwijderd worden, daarna de testrij (id 4a8d7e03-…) in `opname_boekingen` weg. Besluit Gian 08-11: bij een echtpaar blijft de voornaam van de contactpersoon leeg (zoals Maud het doet); een voornaam zet hij desgewenst zelf in de notities. Huidig gedrag van v4.113.0 is dus goed. Dubbelproef (Slow 3G, sluiten, heropenen) nog niet in de browser gedaan; in Node wel.
- Domeinregel (Gian, 08-11): ook in de offerte is de aanhef bij een echtpaar "Dhr. en mevr.".
- Schema-exports vernieuwd (controlerapport bevinding 1): Kolommen.csv (834 kolommen, 73 tabellen, incl. `yoobi_bezig_op`) en FKS.csv (44 verwijssleutels binnen public; de 4 sleutels naar `auth.users` vallen buiten het bestand, zoals voorheen) door Claude uit de live database gegenereerd en per deel met md5 tegen de database geverifieerd. Gian plaatst ze in de repo-hoofdmap en de projectkennis.
- Oorspronkelijke aannames vóór de echte test: de PostgREST-schrijfwijze van het `or=(…)`-filter; het 409-antwoord door de Supabase-gateway heen. Testscript: testrij in `opname_boekingen` (als 07/08-11), Naar Yoobi, aanhef, Aanmaken → relatie aangemaakt, `yoobi_bezig_op` leeg, ✓ Yoobi in de lijst; daarna testrelatie in Yoobi verwijderen. Dubbeltest: tweede testrij, netwerk op "Slow 3G", Aanmaken, ✕, Naar Yoobi opnieuw → "⏳ loopt nog", daarna sluit het venster zichzelf met de toast; in Yoobi precies één relatie.

## v4.112.2 — Wachtrij: geen dubbele mail, eerlijke meldingen (2026-11-08)

**Aanleiding**
- Controlerapport 2026-11-08 (eerste geplande run van de kwaliteitscontroleur), bevindingen 4, 5, 9 en 10 over het uitgesteld versturen van v4.110.0. Vooraf nagelopen in de echte omgeving: Edge Function `offerte-wachtrij` staat live (v4) en de cron `offerte-wachtrij-5min` draait met status 200 (bevinding 2 vervalt); `offerte-verzenden` mailt een nog open link een tweede keer gewoon opnieuw (bron gelezen), dus een niet-ingetrokken rij ging echt dubbel de deur uit.

**Gebouwd (alleen index.html)**
- **Nu versturen** (bevinding 5): volgorde omgedraaid. Eerst een eventuele geplande verzending intrekken, dan pas `offerte-verzenden` aanroepen. Mislukt het intrekken, dan stopt de knop met de melding dat er niets verstuurd is. Mislukt daarna het mailen terwijl er wél iets ingetrokken was, dan zegt de melding dat erbij en ververst het venster.
- **Intrekken** in het accordeervenster en op het dashboard (bevinding 4): `_wachtrijIntrekken()` geeft nu het aantal geraakte rijen terug (`.select('id')` op de update). Bij 0 rijen geen "Verzending ingetrokken" meer, maar "Er stond geen geplande verzending meer" plus de laatste stand uit `_wachtrijLaatsteStatus()` (al verstuurd op …, al ingetrokken, al mislukt).
- **Leesfout zichtbaar** (bevinding 10): `_wachtrijLaden()` onthoudt de fout in `_wachtrijCache.fout`; `_wachtrijBlokHtml()` toont dan een waarschuwing in het venster in plaats van niets. `_wachtrijDashRender()` zet bij een leesfout een waarschuwingsblok op het dashboard in plaats van stil te verdwijnen.
- **Tekstgrens** (bevinding 9): Inplannen én Nu versturen houden een begeleidende tekst langer dan 5000 tekens tegen met een melding (voorheen knipte Inplannen stil af; `offerte-verzenden` knipt zelf óók op 5000, bron gelezen, dus Nu versturen kwam ook afgekapt aan).
- Vier versieankers bijgewerkt.

**Niet gewijzigd**
- `_wachtrijIntrekkenVoorCalc()` bij Nieuwe link maken (bevinding 6): de Edge Function weigert zelf elke rij waarvan de link niet meer `open` is en maakt dan een taak aan (bron gelezen); het vangnet bestaat, dus hier geen ingreep.
- Geen Edge Function, geen SQL.

**Getest**
- Node parse-test van het scriptblok groen; accolades in balans; div-verschil met v4.112.1 precies de twee toegevoegde blokken.
- Runtime-test met nagemaakte Supabase-client: `_wachtrijIntrekken` geeft 1 bij een geraakte rij, 0 bij geen rij, gooit bij een databasefout, 0 zonder token; `_wachtrijLaatsteStatus` geeft "De wachtrij heeft hem al verstuurd (zo 8 nov, 07:00)."
- **Getest in de echte omgeving (Gian, 08-11, ~11:20):** (a) Inplannen gevolgd door Nu versturen op testcalculatie 125 naar eigen adres: één mail ontvangen, groene melding "… (de ingeplande verzending is ingetrokken)". (b) Rij door Claude via SQL op `verstuurd` gezet, daarna Intrekken zonder verversen: rode melding dat er niets meer in te trekken was; rij in de database onaangeroerd (gecontroleerd). Testrij daarna op `ingetrokken` gezet. (c) Leesrecht op `offerte_verzendwachtrij` door Claude tijdelijk ingetrokken (`revoke select … from authenticated`): dashboard toonde het gele waarschuwingsblok en het accordeervenster het rode blok, beide met "permission denied for table offerte_verzendwachtrij"; recht daarna teruggezet (gecontroleerd). Alle drie de testen geslaagd.
- Oorspronkelijk testscript: (1) offerte inplannen op nu+10 min, daarna in Supabase `update offerte_verzendwachtrij set status='verstuurd' where token='…'`, dan zonder verversen op Intrekken: verwacht rode melding "Er stond geen geplande verzending meer. De wachtrij heeft hem al verstuurd." (2) Inplannen, dan Nu versturen: één mail, groene melding met "(de ingeplande verzending is ingetrokken)", rij op `ingetrokken` met fout "direct verstuurd". (3) Netwerk-tab: request op `offerte_verzendwachtrij` blokkeren, accordeervenster openen: waarschuwingsblok i.p.v. leeg.

## v4.112.1 — Relatienaam volgens de Yoobi-naamregel (2026-11-08)

**Aanleiding**
- Gian 08-11, direct na de eerste echte aanmaak: zijn particuliere relaties in Yoobi heten aanhef + initialen + achternaam (Dhr. A.J.M. Kuijpers, Mevrouw D.I. Kuijpers, Familie R.J.A.M. Kuijpers); de knop stuurde de boekingsnaam letterlijk (Edwin Bierman).

**Keuzes (Gian, 08-11)**
- Aanheffen afgekort: Dhr., Mevr., Fam., Dhr. en mevr. (hoofdletter aan het begin: aanname, veld is overtypbaar).
- Geslacht is niet uit de boeking af te leiden, dus Gian kiest de aanhef zelf; zonder aanhef geen aanmaak.
- Geen voornaam in de boeking → geen initialen. Tussenvoegsels blijven bij de achternaam (Dhr. B. van Duren).

**Gebouwd**
- index.html: in het venster Naar Yoobi een keuzelijst Aanhef en een veld Relatienaam in Yoobi. `_yoobiNaarOntleed()` haalt een aanhefwoord vooraan uit de boekingsnaam (mevrouw/mevr/mw → Mevr.; dhr/de heer/meneer → Dhr.; familie/fam → Fam.), maakt initialen uit de voornaam (bestaande initialen zoals A.J.M. blijven staan) en houdt de rest als achternaam. `_yoobiNaarRelatienaamBouw()` zet aanhef + initialen + achternaam in het veld en loopt mee als de aanhef wisselt. Aanmaken stuurt `relatienaam` mee; zonder aanhef of lege naam wordt het geblokkeerd. De regel "Relatienaam" in het venster heet nu "Naam in boeking". Vier versieankers bijgewerkt.
- Edge Function `yoobi-klant` versie 37 (live 08-11): `bouwYoobiVerzoek` neemt `body.relatienaam` (max 120 tekens) als `name`, anders de boekingsnaam zoals voorheen. Verder ongewijzigd.

**Getest**
- `node --check` groen; eenheidstest van de ontleding op acht namen uit de echte boekingen: Edwin Bierman → E. Bierman; Mevrouw Kuijpers → Mevr. Kuijpers; Bert van Duren → B. van Duren; Familie Troost → Fam. Troost; de heer J. Jansen → Dhr. J. Jansen; A.J.M. Kuijpers → A.J.M. Kuijpers; Kuijpers → Kuijpers.
- **Getest in de echte omgeving (08-11, 00:30)** op een tijdelijke testrij "Bert van Testduren" (daarna verwijderd): met aanhef Dhr. maakte de knop relatie 2610909 "Dhr. B. van Testduren" aan, met contactpersoon "Bert van Testduren" (voor- en achternaam apart), categorie Particuliere prospect, adres en contactgegevens compleet (schermfoto Gian). Testrelatie door Gian in Yoobi verwijderd.

## v4.112.0 — Nieuwe klant vanuit een boeking in Yoobi zetten (2026-11-07)

**Aanleiding**
- Gian 05-11: nieuwe klanten komen via de Google-boekingspagina binnen (tabel `opname_boekingen`) en worden door Maud handmatig in Yoobi overgetypt. Vraag: dat domme werkje veilig automatiseren.

**Onderzoek (05-11 t/m 07-11)**
- Mail aan Vincent (Yoobi) 06-11, antwoord 07-11: aanmaken kan met POST op `customers` (alleen naam verplicht), rechten zijn per endpoint én per werkwoord instelbaar voor een aparte koppeling, Yoobi controleert zelf níet op dubbele relaties, bij 429 geldt `Retry-After`.
- OpenAPI-spec (`docs.json`, Yoobi OpenAPI 2.0.0, geleverd door Gian 07-11): `POST /api/v2/customers` neemt `contactpersons[]` in dezelfde aanroep mee (eerste wordt primair), `createOnly=true` werkt nooit bij (409 bij bestaande code), antwoord bevat `resultID` en `returnVars.customerCode`; `POST /getCustomerByEmail` matcht exact, geeft lege velden bij geen treffer. Valkuil uit de spec: een onbekende relatiecategorie wordt stilzwijgend aangemaakt.
- Relatiecategorieën in Yoobi (schermfoto Gian 07-11): Prospects, Klanten, Particuliere prospect, Particuliere klant, Algemene relatie, Leverancier. Nieuwe klant = **"Particuliere prospect"** (niet "Prospect particulier" zoals eerst gezegd; daarom vaste lijst in de code).

**Keuzes (Gian, 07-11)**
- Alleen aanmaken, nooit bijwerken of verwijderen; altijd na bevestiging in een venster; geen achtergrondautomaat.
- Aparte Yoobi-koppeling (API v2) met uitsluitend POST op `/customers` en `/getCustomerByEmail`; `yoobiernes2` blijft alleen-lezen. Secrets `YOOBI_SCHRIJF_CLIENT_ID` / `YOOBI_SCHRIJF_CLIENT_SECRET` door Gian gezet.
- Categorie kiesbaar in het venster: "Particuliere prospect" (standaard) of "Prospects"; de andere vier niet.
- Knop vrij voor iedereen die ingelogd is; of Maud drukt beslist Gian met haar.
- Variant B: knop in de open lijst én een regel "Nog niet in Yoobi" voor boekingen die al een calculatie hebben maar nog geen relatienummer, beperkt tot boekingen van 2026-11-07 of later (`YOOBI_NAAR_START`), zodat de oude boekingen van augustus niet terugkomen.

**Gebouwd**
- SQL (migratie `yoobi_relatienummer_boekingen_calculaties`, **gedraaid 07-11 via de Supabase-koppeling**, nagekeken): `opname_boekingen.yoobi_relatienummer text`, `opname_boekingen.yoobi_aangemaakt_op timestamptz`, `calculaties.yoobi_relatienummer text`. Alleen toevoegen.
- Edge Function `yoobi-klant` versie 35 (Verify JWT aan, bestaande routes `?q=` en `?code=` ongewijzigd): nieuwe routes `?email=` (dubbelcontrole), `POST {actie:"aanmaken"}` en `POST {actie:"koppelen"}`. Schrijfroutes eisen een ingelogde gebruiker (token gecontroleerd tegen `/auth/v1/user`; de anon-sleutel wordt geweigerd). Aanmaken: boeking uit de database (service-rol), dubbelcontrole op e-mail (schrijfkoppeling) en naam (leeskoppeling), verzoek opbouwen (naam, categorie, omschrijving, bezoekadres, contactinfo, contactpersoon met e-mail en telefoon), `createOnly=true`, 429 één keer wachten volgens `Retry-After`, relatienummer uit `returnVars` terugschrijven op boeking en calculatie. `alleen_controle` geeft alleen de dubbelcontrole en het verzoek terug. **Droogloop-poort:** zolang secret `YOOBI_SCHRIJF_AAN` niet "1" is, wordt niets naar Yoobi gestuurd en komt het verzoek terug ter controle. Komt er wél een relatie maar geen nummer terug, dan status 502 `aangemaakt_zonder_nummer` met de ruwe respons, nooit stil doorgaan.
- index.html: knop **Naar Yoobi** per open boeking (of groen `✓ Yoobi <nr>` als hij er al staat), regel **Nog niet in Yoobi (n)** onder de open lijst, venster `yoobiNaarModal` met relatienaam, bezoekadres, e-mail, telefoon, voor-/achternaam contactpersoon (aanpasbaar, standaard eerste woord / rest), categorie, uitkomst dubbelcontrole (e-mailtreffer met knop "Dit is dezelfde, koppelen"; naamtreffers met koppellink), knop Aanmaken (of "Toch als nieuwe relatie aanmaken" na een e-mailtreffer, met confirm). Droogloop toont het verzoek als JSON in het venster. `_opnameMaakCalc` neemt een al aanwezig relatienummer mee naar de nieuwe calculatie. Select van `_opnameVerversen` uitgebreid met de twee nieuwe kolommen. Vier versieankers bijgewerkt.

**Getest**
- `node --check` op het inline scriptblok groen; functie-bron parse-test groen.
- Functie: na deploy van v34 twee echte zoekopdrachten uit de app (`?q=sluis`, `?q=Kuijpers`) met 200 in het logboek; Gian bevestigde Klant uit Yoobi intact. v35 voegt alleen `alleen_controle` toe.
- **Getest in de echte omgeving (07-11, 23:40–00:00)** op twee tijdelijke testrijen in `opname_boekingen` (daarna verwijderd):
  1. Droogloop (poort dicht) met het e-mailadres van een bestaande klant: de dubbelcontrole vond via `getCustomerByEmail` relatie 2610907 met contactpersoon, de naamcontrole gaf terecht niets, de confirm bij "Toch als nieuwe relatie aanmaken" verscheen, en het venster toonde het verzoek; het verzoek klopte met de spec.
  2. Echte aanmaak (`YOOBI_SCHRIJF_AAN=1`) met Gians eigen gegevens: Yoobi maakte relatie 2610908 aan; het nummer stond direct op de boeking (`yoobi_aangemaakt_op` 22:56 UTC) en als groen `✓ Yoobi 2610908` in het blok. In Yoobi gecontroleerd (schermfoto Gian): categorie Particuliere prospect, bezoekadres met land Nederland (standaard van de organisatie), telefoon en e-mail op de relatie, contactpersoon met e-mail en telefoon als Werk, notitie met herkomst. Alle drie de aannames bewezen: GET-veldnamen worden door de POST geaccepteerd, Yoobi genereert het relatienummer, `returnVars` bevat `customerCode`. Testrelatie 2610908 door Gian in Yoobi verwijderd.
- Bijvangst: Gians eigen e-mailadres bleek in Yoobi bij relatie 10390 (Mevrouw van Loo) te staan; de dubbelcontrole vond dat. Opschonen in Yoobi is aan Gian.

**Open**
- Klant uit Yoobi (`_yoobiVulIn`) zet het relatienummer nog niet op `calculaties.yoobi_relatienummer`; kan in een volgende versie.
- Telefoonnummer gaat als `phone`; een mobiel nummer als `mobile` herkennen is niet gebouwd.

## v4.111.0 — Sectiebalk en gekleurde sectiekoppen op de Calculatie-tab (2026-11-07)

**Aanleiding**
- Gian 07-11 (screenshot iPad, lange buitencalculatie): alle tekst op de Calculatie-tab lijkt op elkaar; hij veegt omhoog en omlaag zonder te zien waar hij moet zijn. Vraag: makkelijker naar de secties navigeren.

**Keuzes (Gian, 07-11)**
- Richting 1 + 2 samen: een vaste sectiebalk om te springen én herkenbare, gekleurde sectiekoppen om te zien waar je bent. Niet gekozen: een springknop rechts (richting 3).
- Overal, dus iPad én iMac; niet alleen op het aanraakscherm.

**Gebouwd**
- `#calcSectieBalk` direct onder `<nav>`, buiten `#calculatie` zodat de iPad-zoom van v4.30.0 (`#calculatie { zoom: 1.3 }`) de sticky-positie niet verstoort. Sticky op `top: var(--nav-h)`; `--nav-h` wordt door JS gemeten (ResizeObserver op de nav). Zichtbaar via `body.calc-actief`, gezet door een MutationObserver op de class van `#calculatie`, omdat de tab op meer dan één plek wordt gewisseld (klik-handler, `openCalc`).
- Zeven knoppen uit `CALC_SECTIES`: Klant (`sec_kop`) · Notities (`notitiesPaneel`) · Regels (`sec_regels`) · Staart (`sec_staart`) · Per bewerking (`bewerkingBlok`) · Totalen (`.totals`) · Offerte (`offerteBlok`). `calcSectieGa()` rolt naar de sectie, onder tabbalk + sectiebalk, en klapt de twee `<details>`-blokken open. `_calcSectieMarkeer()` (scroll-spy, via requestAnimationFrame) kleurt de knop van de sectie die bovenin staat; secties met een verborgen knop doen niet mee.
- Nieuwe sectiekoppen `.calc-sectiekop` met kleurstreep links (`--sc`): "Klant en project" boven de drie kopblokken, "Regels" boven de klapbalk, "Staartkosten" vervangt de kale `<h3>`. `#bewerkingBlok`, `#offerteBlok` en `.totals` krijgen dezelfde streep in hun kleur. Kleuren als `--sec-*` in `:root`; het bolletje in de knop heeft dezelfde kleur.
- Notities-rood (border, lichtrode kop, rode titel) stond alleen in de iPad-mediaquery en staat nu ook daarbuiten, dus overal.
- Breed scherm (>1100px, waar `.totals` sticky rechts staat): knop Totalen verborgen. Print: balk verborgen.
- Vijf versieankers bijgewerkt. Geen SQL, geen Edge Function.

**Getest**
- `node --check` op het inline scriptblok groen; CSS-accolades 672/672; div-balans 1429/1432 tegenover live 1425/1428 (zelfde verschil van 3, vier nieuwe divs); scripttags 6/6; vijf ankers op v4.111.0.
- 13 jsdom-tests op de code rechtstreeks uit het gepatchte bestand: zeven knoppen, `--nav-h` gemeten, body-class volgt de tab via MutationObserver, scroll-spy markeert de juiste sectie en precies één knop, springen rekent `scrollY + top − (nav + balk) − 10` en niet onder 0, Per bewerking klapt open, onbekende sectie geeft geen fout, en op een breed scherm telt het sticky Totalen-paneel niet mee (bug gevonden door de test: zonder die uitsluiting stond Totalen op de iMac altijd gemarkeerd).
- **Niet getest: in de echte omgeving.** Open aannames: (1) `getBoundingClientRect()` binnen de gezoomde `#calculatie` geeft op Safari/iPad schermpixels terug, zodat het springen onder de balk uitkomt; (2) de sectiebalk hangt op de iPad precies onder de tabbalk. Te controleren op de iPad: tik elke knop, de kop van de sectie moet net onder de balk verschijnen; veeg door de calculatie, de knop moet meekleuren. Daarna op de iMac: Totalen-knop afwezig, markering wisselt van Regels naar Staart naar Offerte bij scrollen.

## v4.110.0 — Offerte op een later moment laten versturen (2026-11-06)

**Aanleiding**
- Gian 06-11: werkt vaak 's avonds en in het weekend; een offerte die dan de deur uit gaat, draagt dat tijdstip in de mail. Vraag: uitgesteld verzenden.

**Keuzes (Gian, 06-11)**
- Eigen wachtrij in Supabase, niet Resends `scheduled_at`: alles blijft in het eigen systeem, zichtbaar en intrekbaar in de app, en `offerte-verzenden` blijft de enige plek met mailkennis.
- Vrij datum en tijd kiezen, standaard de eerstvolgende werkdag 08:00.
- Geen nieuwe calc-status: "Ingepland" is een badge uit de wachtrij-tabel, de calc blijft op Gereed (al bevroren sinds v3.7.0) en gaat pas op Verzonden als de mail echt weg is. Zo blijven de zes statuslijsten en de slotlogica in `setCalcStatus` ongemoeid.
- Cron elke 5 minuten, dag en nacht; zonder rijen doet de functie niets.

**Gebouwd**
- SQL `uitgesteld_01_wachtrij.sql`: tabel `offerte_verzendwachtrij` (accord_id → offerte_accorderingen, token, calculatie_id, tekst, gepland_op, status gepland/verstuurd/ingetrokken/mislukt, verstuurd_op, fout, aangemaakt_door), unieke index op token zolang status gepland, RLS authenticated alles, cronjob `offerte-wachtrij-5min` (`*/5 * * * *`, sleutel uit `vault.aftap_secret`, header `x-aftap-key`). Project-guard, idempotent. **Gedraaid 06-11 via de Supabase-koppeling** in twee stappen (tabel+RLS als migratie `uitgesteld_01_wachtrij_tabel`, cron apart); vijf controles GOED.
- Nieuwe Edge Function `offerte-wachtrij` (Verify JWT UIT, deur via `AFTAP_SECRET`): leest rijen met status gepland en `gepland_op <= now()`, controleert dat de accordeerlink nog open is, roept `offerte-verzenden` aan met de service-rol als Bearer, zet de rij op verstuurd en de calc (of bij een planlink het plan) van gereed naar verzonden. Bij een fout of een dichte link: rij op mislukt met reden, taak voor Gian (bron offerte, kenmerk `wachtrij-mislukt-<id>`, vandaag 09:00). Droogloop met `{"droog": true}`. Rapportregel in de logs per ronde. `offerte-verzenden` zelf ongewijzigd; het stempel `gemaild_op` wordt dus op het echte verzendmoment gezet en de opvolgautomaat rekent daarmee (beltaak Maud op de maandag ná de echte verzenddag).
- index.html: in het venster Offerte mailen een veld Verstuur op (`datetime-local`, standaard `_wachtrijVolgendeWerkdag08()`) met knop Inplannen naast Nu versturen. Inplannen zet een calc op afspraak/concept eerst via `setCalcStatus` op gereed (bevriest tarieven en bedrag als altijd) en schrijft de rij. Nu versturen trekt een eventuele geplande verzending in; Nieuwe link maken ook (`_wachtrijIntrekkenVoorCalc`). Accordeerlink-venster: blok "Ingepland voor …" met Intrekken, of de laatste mislukte verzending met reden zolang er daarna niet gemaild is. Dashboard: blok "Ingeplande verzendingen" (alle geplande, mislukte van 7 dagen) met Openen en Intrekken, onder het reacties-blok. Vier versieankers bijgewerkt.

**Getest**
- SQL: pglast parse groen; na het draaien vijf controles GOED (tabel, RLS, policy, unieke index, cronjob).
- Edge Function: `deno check` groen; 16 mocktests (`test.ts` met `sbstub.ts`): sleutel, lege ronde, toekomstige rij blijft liggen, geslaagde verzending (aanroep met token+tekst en service-bearer, rij verstuurd, calc gereed→verzonden, geen taak), droogloop, mislukte verzending (rij mislukt, taak gian met kenmerk, calc ongemoeid), dichte link, planlink, dubbele taak 23505 geen fout.
- index.html: `node --check` op alle scriptblokken groen; div-balans 1425/1428 tegenover live 1416/1419 (zelfde verschil van 3), scripttags 6/6; 18 Node-tests op functies rechtstreeks uit het gepatchte bestand (volgende werkdag vanaf vrijdagavond/dinsdag 07:30/zaterdag, inputwaarde heen en terug, rommel, inplannen vanuit concept en gereed, niet-open link, 23505-melding, gereed mislukt → geen insert, intrekken per token en per calc, blok-html gepland/mislukt/ge-escaped/verdwijnt na mailen).
- **Niet getest: in de echte omgeving.** Open aanname: `offerte-verzenden` (Verify JWT aan) accepteert de service-rol-JWT als Bearer. Te controleren na deploy: één proefofferte naar een eigen adres inplannen op 5 minuten vooruit → mail komt, rij op verstuurd, calc op Verzonden, "Gemaild op" in het venster, en in de logs van `offerte-wachtrij` het rapport met `verstuurd: 1`. Daarna Intrekken testen en de taak bij een bewust dichtgezette link.
- Deploy van `offerte-wachtrij` via de koppeling kreeg tweemaal geen goedkeuring; de broncode staat in `offerte-wachtrij/index.ts` om in Studio te plakken (Verify JWT UIT). Tot de deploy krijgt de cron elke 5 minuten een 404; dat doet verder niets.

## v4.109.0 — Nieuwe calculaties starten op prijsweergave Regels zonder hoeveelheden (2026-11-05)

**Aanleiding**
- Gian 05-11: de standaard prijsweergave in de offerte op Regels zetten, met hoeveelheden en eenheidsprijzen uit. De norm van de knop Controleer (v4.16.0) zei dat al; de terugval in `_offCfg()` stond nog op `onderdeel` + hoeveelheden aan.

**Keuze**
- Gian koos aanpak B: alleen nieuwe calculaties, bestaande ongemoeid. De terugval in `_offCfg()` loopt namelijk ook op oude calculaties zonder opgeslagen waarde (config wordt pas geschreven bij een gebruikerswijziging); omzetten daarvan zou een al verstuurde offerte bij het heropenen anders tonen.

**Gebouwd**
- Nieuwe functie `_offCfgNieuwStandaard()` → `{ prijsWeergave: 'regels', prijsRegelsHoeveelheden: false }`, elke aanroep een vers object.
- `_insertCalcDB` schrijft die standaard als `offerte_config` mee in de insert. Dekt alle vijf aanmaakroutes (nieuwe calculatie, eerste calculatie bij lege state, nieuw vanuit klant, dupliceren, vanuit Yoobi-offerte). `_mapCalcHeaderToDB` blijft `offerte_config` bewust niet bevatten (v3.58.0).
- Dupliceren (`_dupCalcUitvoeren`): standaard als onderlaag, witte-lijstwaarden van het origineel eroverheen. Een kopie van een oude calculatie zónder opgeslagen waarde krijgt dus de nieuwe standaard; mét opgeslagen waarde volgt de kopie het origineel.
- Yoobi-route: `cfg` start vanaf de standaard in plaats van `{}`, zodat de gerichte config-update de standaard niet wist.
- Terugval in `_offCfg()` ongewijzigd. Vier versieankers bijgewerkt (APP_VERSION, welkomsttitel, welkomsttekst, in-app versielijst). Geen SQL, geen Edge Function, SYSTEEM.md ongewijzigd.

**Getest**
- `node --check`: groen. Div- en scripttagbalans gelijk aan het live bestand (1416/1419, 6/6).
- Node-testbank met functies rechtstreeks uit het gepatchte bestand (`_offCfgNieuwStandaard`, `_insertCalcDB`, `_offCfg`, `_dupCfgWitteLijst`) tegen een nagebouwde Supabase, 10 controles: insert schrijft beide waarden, headervelden intact, teruggemapte calc heeft de standaard, `_offCfg` laat expliciete waarde staan, oude calc zonder waarde blijft onderdeel + aan, oude calc met expliciet onderdeel blijft, dup zonder/met bronwaarde, vers object per aanroep.
- Niet getest: in de echte omgeving. Te controleren na deploy: nieuwe calculatie aanmaken → Offerte-instellingen tonen Regels met vinkje uit; een oude calculatie openen → ongewijzigd.

## v4.108.0 — Bewerkingen van één regel toepassen op andere regels met hetzelfde verfsysteem (2026-11-05)

**Aanleiding**
- Gian 05-11: bij de opname alle gevels/kamers ingevuld; op kantoor de percentages van het verfsysteem op één gevel goed gezet en dat moet ook op de andere regels met hetzelfde systeem. Elke calc-regel heeft een eigen momentopname van het systeem (`calc_regel_stappen`), dus dat moest tot nu toe regel voor regel.

**Gebouwd**
- Knop ⧉ in de regelkop, naast 🔄. Opent een venster met alle andere regels in de open calculatie met hetzelfde `systeemId` (pad Hoofdgroep › Onderdeel › Regel). Standaard aangevinkt; regels waarvan de stappen al gelijk zijn aan de bron staan uit; regels met eigen afwijkingen (percentage ≠ 100 of ander aantal stappen) krijgen een oranje waarschuwing.
- Per doelregel: bron-stappen kopiëren naar `calc_regel_stappen` met eigen ids, oude stappen wissen (bij fout de nieuwe weer weg), regel bijwerken. Zelfde patroon en terugval als `wisselRegelSysteem` (v4.65.0). Naam, hoeveelheid, toeslag, aan/uit, volgorde en meetstaat blijven; systeemvelden ongewijzigd, dus geen eenheidsconflict.
- Vergrendelde calculatie geweigerd. Eén query vooraf op per-stap-percentages in een onderhoudsplan voor alle gekozen doelen samen; waarschuwing, geen blokkade. Mislukt een doelregel, dan gaan de andere door en noemt de melding welke.
- Gian 05-11 (iPad): kopieersymbool is een waas. Nieuwe CSS-klasse `.kopieer-ico` (blauw, 700, 1.05rem, zoals het ⧉ op de onderdeel-balk al had) op alle zes afwijkende kopieersymbolen: ⧉ op de regel, ⎘ regel dupliceren, ⎘ bewerking dupliceren, ⎘ calculatie dupliceren, ⧉ in "Rijen overnemen uit…", en het kozijngalerij-kopieerknopje (dik en groter, kleur was al blauw).
- Vijf versieankers bijgewerkt. Geen SQL, geen Edge Function, SYSTEEM.md ongewijzigd (geen infra-wijziging).

**Getest**
- `node --check`: groen. Div- en scripttagbalans gelijk aan het live bestand.
- Node-testbank met code rechtstreeks uit het gepatchte bestand (`openStToepModal`, `stappenToepassen`, `_stToepSignatuur`, `_regelHeeftPerStapPlan`, mappers) tegen een nagebouwde Supabase en DOM, 25 controles: doelselectie (zelfde systeem, niet de bron, ander systeem valt af), labels gelijk/afwijkend, kopie met nieuwe ids, bron en niet-gekozen regels ongemoeid, regelvelden ongewijzigd, terugdraai bij mislukte delete zonder wezen in de database, foutmelding met regelnaam, geen doelen, niets aangevinkt, onderhoudsplan-waarschuwing.
- Niet getest: in de browser. Controle na deploy: open een calculatie met meerdere gevels op hetzelfde systeem, zet op één regel een percentage, druk ⧉, controleer dat de doelregels na toepassen dezelfde bewerkingen tonen en dat de hoeveelheid en meetstaat staan; daarna de calculatie hard verversen en nogmaals kijken.

## v4.107.3 — Reparatie op v4.107.2: offerte-PDF kon niet meer worden gemaakt (2026-11-03)

**Aanleiding**
- Gian 03-11, direct na uploaden van v4.107.2: geen offerte-PDF meer aan te maken.

**Oorzaak (bevestigd in Node met pdfmake 0.2.20)**
- In v4.107.2 kregen de koppen Kozijn-tekeningen en Foto-bijlage dezelfde `id: 'bijlageKop'`. pdfMake eist unieke node-ids (docPreprocessor gooit "Node id 'bijlageKop' already exists") en bouwt dan geen PDF. Dit raakt elke offerte met zowel kozijntekeningen als foto's, dus vrijwel alle offertes. Mijn Node-test van v4.107.2 had twee verschillende ids en ving dit niet; de test week daarmee af van de code die ik leverde.

**Gebouwd**
- `id: 'kozijnKop'` en `id: 'fotoKop'`; `pageBreakBefore` toetst op beide. Verder niets gewijzigd. Versieankers bijgewerkt. Geen SQL, geen Edge Function.

**Getest**
- `node --check`: groen.
- Node-nabouw (pdfmake 0.2.20) met exact deze ids en toets: 360 varianten, 0 lege vellen, beide koppen altijd bovenaan een eigen pagina; de dubbele-id-fout van v4.107.2 is in dezelfde nabouw gereproduceerd.
- Niet getest: in de browser. Controle na deploy met offerte 260142: Offerte + bijlagen opent weer een PDF, 7 pagina's, voet "Offerte 260142 · pagina x van y"; ook het losse offertedocument controleren.

## v4.107.2 — Geen los vel meer tussen offerte en kozijntekeningen/foto's (2026-11-03)

**Aanleiding**
- Gian 03-11: de offerte-PDF (knop Offerte + bijlagen) heeft meestal een leeg vel tussen de offerteteksten en de kozijntekeningen. Uit zijn PDF (offerte 260142, 8 pagina's): pagina 4 eindigt met de slotzin, pagina 5 bevat alleen de regel "Offerte 260142 · Ernes schilders · 3 november 2026", pagina 6 begint met Kozijn-tekeningen.

**Oorzaak (uit index.html, bevestigd door de PDF)**
- `_bouwOfferteDocDef()` sloot het offertedocument af met de regel `Offerte nr · Ernes schilders · datum` (14 pt marge erboven), een overblijfsel van de HTML-print. Als ondertekening en slotzin de pagina net vullen, schuift die ene regel alleen naar een nieuw vel, waarna de harde `pageBreak: 'before'` van de kop Kozijn-tekeningen een volgende pagina afdwingt. Omdat de vaste offerteteksten bijna altijd even lang zijn, valt het einde vaak precies daar.
- Tweede, zeldzamer mechanisme (gereproduceerd in Node met pdfmake 0.2.20, 2 van 360 varianten): vult het laatste onsplitsbare kozijnblok een pagina exact, dan maakt pdfMake zelf al een nieuwe pagina én dwingt de harde sprong vóór Foto-bijlage er nog een af: een écht leeg vel.

**Gebouwd**
- De afsluitende regel is geschrapt (geldt ook voor het losse offertedocument). Het offertenummer staat nu in de paginavoet: "Offerte 260142 · pagina 4 van 8", in beide PDF-routes (`_bouwOfferteDocDef` en `_bouwOfferteCompleetDocDef`, met `offNr` via `_offerteNummer(c)`).
- De koppen Kozijn-tekeningen en Foto-bijlage hebben geen harde `pageBreak` meer maar `id: 'bijlageKop'`; `pageBreakBefore` in `_bouwOfferteCompleetDocDef` dwingt de sprong alleen af als de kop niet al op de bovenmarge (64 pt) staat. Een toets op `previousNodesOnPage` bleek níet te werken: het onsplitsbare blok ervoor registreert ook een positie op het lege vel.
- Versieankers bijgewerkt. Geen SQL, geen Edge Function.

**Getest**
- `node --check` op het scriptblok: groen.
- Nabouw in Node (pdfmake 0.2.20, zelfde paginamarges en pagebreak-regels) met 360 combinaties van tekstlengte, aantal kozijnen, tekeninghoogte, infoteksten en legenda: vóór de fix 2 lege vellen, na de fix 0; beide koppen beginnen in alle gevallen bovenaan een eigen pagina.
- Niet getest: in de browser met een echte calculatie. Controleer na deploy met offerte 260142: (1) Offerte + bijlagen moet 7 pagina's geven in plaats van 8, zonder vel met alleen een offerteregel; (2) paginavoet toont "Offerte 260142 · pagina x van y"; (3) kozijntekeningen en fotoblad beginnen elk bovenaan een eigen pagina; (4) het losse offertedocument eindigt zonder losse regel; (5) de AV-pagina's zitten er nog zonder kop/voet achteraan.

## v4.107.1 — Mailadres in het zoekveld van Onderhoudsplannen, tweede poging (2026-11-02)

**Aanleiding**
- Gian 02-11, screenshot met v4.105.1 live: nog steeds administratie@ernes.nl in het zoekveld, met Chrome's lichtblauwe autofill-kleur. Beide lagen uit v4.105.1 hielpen niet; laag 2 kon ook niet helpen, want Chrome vult pas in nádat `renderDashboard()` klaar is.

**Oorzaak (aanname op basis van de DOM-volgorde in index.html, past precies)**
- Het venster Wachtwoord wijzigen (`#cpCurrent`, `autocomplete="current-password"`) had geen gebruikersnaamveld. Chrome koppelt dan het dichtstbijzijnde zichtbare tekstveld vóór het wachtwoordveld als gebruikersnaam. Alle velden daartussen staan op verborgen tabs; het laatste zichtbare is `#planZoek` op het dashboard. Daarom wel plannen, niet calculaties (`#calcZoek` staat er net voor).

**Gebouwd**
- `#cpUsername` in het wachtwoordvenster: `type="text"`, `autocomplete="username"`, readonly, buiten beeld (niet `display:none`, anders telt het voor Chrome niet mee). `openChangePasswordModal()` is nu async en vult het met het sessie-mailadres.
- `#calcZoek` en `#planZoek`: `readonly` tot `onfocus`; alleen-lezen velden worden niet ingevuld. Typen werkt gewoon na klikken.
- Laag 2 uit v4.105.1 blijft staan. Versieankers bijgewerkt. Geen SQL, geen Edge Function.

**Getest**
- `node --check`: groen. Browser: niet getest; autofill is niet na te bootsen in Node. Test: dashboard openen in Chrome, zoekveld moet leeg zijn; klikken en typen moet werken; Wachtwoord-venster openen, Chrome mag het adres daar (onzichtbaar) invullen maar het venster moet er hetzelfde uitzien.

## v4.107.0 — Rekenverantwoording planbeurt klaar voor Yoobi (2026-11-02)

**Aanleiding**
- Gian 02-11: in het Σ-paneel van een planbeurt stond geen totaal uren, alleen materiaalverkoop (Yoobi wil inkoop) en materieel (steiger, hoogwerker) was niet te onderscheiden van materiaal en uren. Keuzes: alles in één versie; materiaal voor Yoobi = inkoop + klein materiaal; totaal uren = schilderwerk + staartposturen én afrondings- en reisuren.

**SQL (uitgevoerd door Claude via de Supabase-koppeling, migratie `staart_kostensoort_materieel`)**
- `staart` en `staart_lib`: kolom `kostensoort text`, NULL = overig, check-constraint alleen 'materieel'. Bestaande rijen blijven NULL.

**Gebouwd**
- Mappers (`_mapStaartFromDB`, `_mapStaartToDB`, `_mapStaartCalcToDB`) en de bibliotheek→calculatie-kopie dragen `kostensoort` mee.
- Staartpost-venster (calculatie én bibliotheek): vinkje "Materieel (steiger, hoogwerker, lift)". Alleen een label.
- Trace in `_ohpBeurtBasisBedrag`: `totalen.matInkoop`, `afronding.uren`, `reis.uren` (alleen buiten rayon), `kostensoort` per staartpost.
- Σ-paneel (`_ohpVerHtml`): urenblok telt op naar "Totaal uren incl. toeslagen (als in de calculatie)" en naar "Totaal uren voor Yoobi"; inkoop naast verkoop in de optelling; vinkje materieel per staartpost in het paneel zelf (`_ohpVerZetMaterieel`, schrijft via `_updateStaartCalcDB` op de bron-calculatie en tekent het paneel opnieuw; het paneel staat buiten `#onderhoud`, dus werkt bij vergrendeld plan en vergrendelde Planbasis); nieuw blok "Overname naar Yoobi" met uren, materiaal inkoop + klein materiaal, materieel en overige staart, op prijspeil én geïndexeerd naar het beurtjaar.
- Niet gedaan: print, OHP-offerte, VvE-bijlage en de calculatie-tab zelf zijn ongewijzigd. Geen Edge Function.

**Getest**
- `node --check`: groen. `_ohpVerHtml` in Node gedraaid met een nagebouwde trace: urentotalen (110 u / 124,5 u), inkoop + klein materiaal (860), materieel (1.500) en overig (450) plus de indexering (factor 1,1255) kloppen. Browser: niet getest. Test op de live app: (1) staartpost openen in een calculatie, vinkje zetten, herladen, vinkje moet blijven staan; (2) Σ van een beurt openen, vinkje bij een staartpost zetten, paneel moet hertekenen en de post onder Materieel tonen; (3) "Totaal uren incl. toeslagen" in het Σ-paneel moet bij een 100%-beurt gelijk zijn aan dezelfde regel in het rekenpaneel van de bron-calculatie.

## v4.106.0 — Kolom Geïndexeerd (excl. BTW) in de beurtentabel (2026-11-02)

**Aanleiding**
- Gian 02-11, screenshot van het detail Onderhoudsplannen: de beurtentabel toonde Basis (excl. BTW) en Geïndexeerd (incl. BTW), maar niet het geïndexeerde bedrag zonder BTW. Keuze: alleen in deze tabel, volgorde basis excl → geïnd. excl → geïnd. incl.

**Gebouwd**
- `_ohpRenderBeurtenLijst()`: extra kolomkop en cel met `geindExBtw` (basis × indexfactor), dat daar al werd berekend voor de incl.-kolom. Niet vet, zodat incl. BTW het eindbedrag blijft.
- Print, OHP-offerte en VvE-bijlage bewust ongewijzigd. Versieankers bijgewerkt. Geen SQL, geen Edge Function.

**Getest**
- `node --check`: groen. Browser: niet getest. Test op de live app: onderhoudsplan openen, controleren dat de nieuwe kolom per beurt gelijk is aan "Geïndexeerd excl. BTW" in de Σ-verantwoording en dat incl. = excl. × BTW-factor.

## v4.105.1 — Mailadres in het zoekveld van Onderhoudsplannen (2026-11-02)

**Aanleiding**
- Gian 02-11, screenshot: in het zoekveld van de plannenlijst op het dashboard staat bij het openen steeds administratie@ernes.nl. De app zet daar niets in (`_dashPlanZoek` start leeg); dit is browser-autofill op een `type="search"`-veld zonder `autocomplete`. Dat het alleen bij plannen en niet bij calculaties gebeurt is browsergedrag dat ik niet heb kunnen herleiden (aanname: Safari).

**Gebouwd**
- `#calcZoek` en `#planZoek`: `autocomplete="off"` en een `name` zonder mail/user erin.
- Terugval `_dashZoekvelenOpschonen()`, aangeroepen aan het begin van `renderDashboard()`: staat er iets in een zoekveld terwijl de bijbehorende zoekterm in de app leeg is, dan is het niet getypt en wordt het veld leeggemaakt. Een door de gebruiker getypte zoekterm blijft staan.
- Versieankers bijgewerkt. Geen SQL, geen Edge Function.

**Getest**
- `node --check`: groen. Browser: niet getest; autofill laat zich niet in Node nabootsen. Test op de live app: dashboard openen, zoekveld Onderhoudsplannen moet leeg zijn; iets typen, naar een andere tab en terug, zoekterm moet blijven staan.

## v4.105.0 — Nieuwe calculatiestatus Planbasis (2026-11-02)

**Aanleiding**
- Gian 02-11, na v4.104.2: "binnen een jaar weet Maud niet meer dat dat een basiscalculatie is en deze vervuilt de verzonden selectie." Bevestigd in de database (query 02-11): Trilsbeek-God Buitenwerk stond op Verzonden, telde als uitgebrachte offerte in de win-ratio en had via de trigger `offerte_taken_sync` een "Offerte uitbrengen"- en een "Stukken in Yoobi bij verkoop zetten"-taak gekregen, voor een calculatie die nooit een offerte was.
- Alternatieven overwogen en afgewezen: een vinkje op de calculatie (twee dingen bepalen dan samen de plek) en basiscalcs op Gereed laten staan (niet vergrendeld, vermengt met wachtende offertes).

**Gebouwd (index.html)**
- Status `planbasis`, label "Planbasis", kleur #0f766e, in de vier calculatie-`STATUS_LABELS`-sets (offertedocument, Yoobi-overzicht, slotbanner, dashboard), `STATUS_COLORS`, `STATUS_ORDER` (tussen gereed en verzonden) en `_dashCollapsed`. De statuskeuzelijst op het dashboard volgt uit de labels.
- `_isCalcLocked` sluit al alles behalve concept/afspraak; de slotbanner krijgt bij Planbasis de extra zin "Dit is de basis van een onderhoudsplan, geen offerte; het plan rekent erop."
- Win-ratio: `_uitgebracht` blijft verzonden/geaccepteerd/verloren; tooltip noemt planbasis als niet-meetellend.
- OHP-bronkiezer: vinkje Planbasis, standaard aan (`_ohpFilter.status.planbasis = true`).
- Deadline-controle op het dashboard (op tijd / +n dg) kijkt alleen naar verzonden/geaccepteerd, dus Planbasis valt er al buiten; niet gewijzigd.
- Buiten index.html leest niets de calculatiestatus: taken.html, planning.html, financieel.html, klanten.html nul treffers; oplevering.html gebruikt "verzonden" alleen voor opgaven (repo opgehaald 02-11).
- Versieankers bijgewerkt.

**Database — `sql/calc_01_planbasis.sql`**
- `calculaties_status_check` opnieuw aangemaakt met `planbasis` erbij.
- `offerte_taken_sync` ongemoeid: elke tak toetst op expliciete statuslijsten zonder planbasis, dus de functie doet bij Planbasis niets (geen uitbreng-taak, geen Yoobi-verkoop-taak, geen heropening op de terugweg).
- Nieuwe kleine trigger `trg_planbasis_taken` → `planbasis_taken_sync()`: bij de wissel naar planbasis vervallen open taken met bron offerte en kenmerk uitbrengen, nabellen of opvolg-bel voor die calculatie. Plan-taken (kenmerken met -plan) blijven staan.

**Bewust niet**
- Automatisch Planbasis zetten zodra er een plan aan hangt: een calculatie kan ook offerte én planbron tegelijk zijn. Gian kiest zelf.

**Getest**
- `node --check`: groen. Migratie 02-11 via de Supabase-koppeling toegepast en met een query gecontroleerd (constraint en drie triggers). Proeftest in een teruggedraaide transactie op Trilsbeek-God: status geaccepteerd, geen nieuwe offertetaken, plantaken ongemoeid; de vervallen-tak van de nieuwe trigger is daarbij niet geraakt (alle offertetaken waren al afgevinkt). Live bevestigd door Gian op 02-11: "Werkt".

## v4.104.2 — Openen op een planreactie ging naar het verkeerde venster (2026-11-02)

**Aanleiding**
- Gian 02-11: plan God 2026-2036 geaccordeerd door Nicolle God. Openen in het dashboardblok opende de calculatie Trilsbeek-God Buitenwerk met het offerte-accordeervenster: "Er is nog geen accordeerlink voor deze offerte" plus een groene aanmaakknop. "Dat is raar!" Zelfde familie als v4.102.1: `accordMeldingOpen` riep altijd `accordLinkBeheer()` (offerte) aan, ook bij een planreactie; de plan-vlag werd wel getekend (grijze pil) maar niet aan de knop doorgegeven.

**Besluit (Gian, 02-11)**
- Bij een planreactie: alleen naar de Onderhoudsplan-tab met het plan geladen, geen venster. Offertereacties ongewijzigd (calculatie + accordeervenster, daar bestaat de link wél).
- Calculatiestatus niet aanraken: een basiscalculatie voor een plan is iets anders dan een offerte.
- Vervolgstap apart: nieuwe status "Planbasis" voor calculaties die alleen als basis voor een onderhoudsplan dienen (vervuilen nu het bakje Verzonden, de win-ratio en staan standaard uit in de OHP-bronkiezer).

**Gebouwd**
- `_accordMeldingenRender`: de knop Openen geeft `it.plan` mee als tweede argument.
- `accordMeldingOpen(calcId, isPlan)`: bij `isPlan === true` → bestaande `openPlan(calcId)`; staat daarna geen plan voor die calc in `_ohpState`, dan een toast "Het onderhoudsplan bij deze calculatie is niet gevonden."
- Vijf versieankers bijgewerkt. Geen SQL, geen Edge Function.

**Getest**
- `node --check`: groen. Live getest door Gian op 02-11: Openen op de God-melding komt op de Onderhoudsplan-tab uit met het plan in beeld, zonder venster.

## v4.104.1 — Vragen en afwijsreden per eerdere versie (2026-11-01)

**Aanleiding**
- Gian 01-11, na installatie van v4.104.0: "Als er zoals bij Willems meerdere vragen op rij worden gesteld, worden die ook niet onthouden he?" Ze worden wél bewaard (offerte-accord voegt elke vraag toe aan de lijst `vragen` op de regel), maar het lijstje Eerdere versies toonde ze niet. "Dat zou het wel af maken."

**Gebouwd**
- `_accordEerdereLaden`: kolommen `vragen` en `notitie` mee in de select.
- `_accordEerdereHtml`: onder elke oudere versie de vragen (❓ tekst, naam, datum) en bij status afgekeurd de reden uit `notitie`, ingesprongen onder de regel.
- Vijf versieankers bijgewerkt. Geen SQL, geen Edge Function.

**Getest**
- `node --check`: groen. Rooktest in Node: vervangen regel met één vraag en afgewezen regel met reden geven de verwachte regels. Niet getest in de browser.

## v4.104.0 — Eerdere offerteversies bewaard en inzichtelijk (2026-11-01)

Gebouwd op v4.102.1. Vervangt de nooit-geïnstalleerde v4.103.0 (30-10); beide stappen zijn hier samengevoegd.

**Aanleiding**
- Gian 30-10-2026, na de vraag van mevrouw Willems over offerte 260139 V3: "Wat ik mis is dat ik nergens in de calculatie eerdere versies kan inzien." Gelezen in index.html: `accordLinkBeheer` haalde met `limit(1)` alleen de nieuwste regel uit `offerte_accorderingen`; `_accordNieuweLink` wiste bij een nieuwe link alle oude regels met status `open` van dezelfde calculatie, dus onbeantwoorde versies verdwenen. Bij Willems stond daardoor alleen V3 nog in de database (query 31-10); V1 en V2 zijn niet terug te halen (PDF heet `token.pdf`, zonder calculatie-id).

**Vooraf gecontroleerd (zelf opgehaald via de Supabase-koppeling, 31-10)**
- `offerte-accord`: POST weigert elke reactie op een regel met status ≠ open (409); GET geeft bij een onbekende status geen document en `afwijzen_mogelijk: false`. Ongewijzigd.
- `offerte-herinnering` v24: selecteert `.eq("status","open")`; een vervangen regel valt buiten de nachtelijke opvolging. Ongewijzigd.
- Constraint `offerte_accorderingen_status_check` liet alleen open/akkoord/afgekeurd toe → SQL nodig.
- Bak `accord-pdf` staat op privé (`storage.buckets.public = false`) → geen publieke links, download via de ingelogde SDK.

**Gebouwd**
- SQL `accord_04_vervangen.sql`: constraint opnieuw met `vervangen` erbij. Gedraaid en geverifieerd op 31-10.
- `_accordEerdereLaden(calcId, huidigId)`: laadt alle offerte-regels van de calculatie (zonder planlinks, zonder de kolom `snapshot`; alleen `snapshot->>pdf` en `snapshot->>offertenummer`), gecachet in `_accordEerdereCache` per calculatie. Mislukt de query, dan ontbreekt alleen het lijstje.
- `_accordEerdereHtml(c)` + `_accordEerdereWire(body, c)`: blok **Eerdere versies** onderaan `_accordBeheerRender`, onder Nieuwe link maken. Per oudere regel offertenummer/V (of "zonder nummer"), datum, bedrag, status in woorden (geaccordeerd/afgewezen door … op …, vervangen door een nieuwere versie zonder reactie, zonder reactie) en knop ⬇️ PDF: `storage.download(pdf_path)` + `_pdfBytesDownload`, bestandsnaam `<offertenummer> - <calcnaam>.pdf`. Regels zonder `pdf_path` (vóór v3.79.0) tonen "geen PDF bewaard".
- `_accordNieuweLink`: `delete` van oude open offerteregels vervangen door `update { status: 'vervangen' }`. Mislukt die update, dan wordt de nieuwe link niet aangemaakt (anders twee open links naast elkaar). Planlinks (`_ohpAccordNieuweLink`) ongewijzigd.
- Klantpagina: nieuwe `_accordRenderVervangen` bij status `vervangen`: kopregel "Offerte vervangen", rode banner, uitleg met mailto info@ernes.nl, geen knoppen (de Edge Function weigert ook een vraag). Voorheen toonde de pagina bij een onbekende status wél Akkoord/Afwijzen, die op 409 stukliepen.
- Vijf versieankers bijgewerkt. Geen Edge Function gewijzigd, geen SYSTEEM.md-wijziging.

**Niet gewijzigd (bewust)**
- Vragen op een inmiddels vervangen regel blijven op het dashboard onder Reacties op offertes staan tot Gezien: ze zijn echt gesteld.

**Getest**
- `node --check` op het inline scriptblok: groen. Rooktest in Node met nepgegevens: lijst met vervangen en geaccordeerde regel, PDF-knop (download-route, bestandsnaam, knop weer vrij), vervangen-pagina zonder knoppen, lege lijst bij andere calculatie. Constraint in de database geverifieerd. Patch van 30/31-10 op v4.102.1 toegepast: alleen de drie versieankers moesten handmatig; de v4.102.1-fix (dashboard houtrotmelding) is intact.
- Niet getest in de browser. Testscript: (1) calculatie Willems → Accordeerlink → Nieuwe link maken; (2) lijstje moet "260139 V3 … vervangen" tonen en de PDF-knop een bestand geven; (3) de oude V3-link uit de mail in een privévenster: "Offerte vervangen" zonder knoppen.

## v4.102.1 — Melding van een houtrotopgave opende een verkeerd venster (2026-11-01)

**Aanleiding**
- Gian 01-11-2026, schermafbeelding: de melding "(naamloos) — Afgewezen door Roel Durlinger" opende bij Openen het Accordeerlink-venster van Bierman | Binnenwerk. Het gaat om een opgave uit de opleverapp. Wens: geen onzinvenster van ander werk bij een klik op een melding van een andere klant.

**Oorzaak (gemeten)**
- `oplevering.html` schrijft een opgave-link in `offerte_accorderingen` met `oplevering_id` gevuld en `calculatie_id: null` (regel 1347).
- `_accordMeldingenRender` selecteerde `oplevering_id` niet en kende alleen calculaties en plannen: geen naam, dus "(naamloos)".
- `accordMeldingOpen(null)`: `openCalc(null)` stopt stil (geen calc gevonden), waarna `accordLinkBeheer()` het venster van de toevallig actieve calculatie opende.

**Gewijzigd**
- Select haalt nu ook `oplevering_id` en, uit het bevroren snapshot van dezelfde rij, `snapshot->>projectnaam` en `snapshot->>aanhef` (aliassen `opgave_project`, `opgave_klant`). Geen extra query en geen afhankelijkheid van RLS op `opleveringen`.
- Melding: "Houtrotopgave <project>" · klant, oranje pil **opgave** naast de grijze pil **plan**.
- Knop: bij een opgave geen Openen maar een link **Opleverapp** (`oplevering.html`, nieuw tabblad). Die app kent nog geen diep-link naar één opgave; dat is bewust niet gebouwd (Gian: niet nodig).
- `accordMeldingOpen`: stopt met een toast als er geen calculatie bij de melding hoort, en opent `accordLinkBeheer` alleen als `openCalc` de bedoelde calculatie ook echt actief heeft gemaakt.

**Getest**
- node --check op alle inline scriptblokken, div-balans, scripttagbalans, vijf versieankers; jsdom-test op `_accordMeldingenRender` met een nep-Supabase: opgave-rij toont naam, klant en pil, geen Openen-knop; calc-rij ongewijzigd; `accordMeldingOpen(null)` roept `accordLinkBeheer` niet aan.
- **Niet getest in de echte omgeving:** de arrow-notatie `snapshot->>projectnaam` in `select()` tegen de live PostgREST (opgezocht in de Supabase-documentatie, niet live gedraaid). Faalt die, dan geeft de query een fout en toont het dashboard geen blok (bestaand gedrag bij een fout). Controle: na upload moet het blok met Durlinger de naam van de opgave tonen.

## v4.102.0 — Aanvraag onderaannemer: ook timmerman, glaszetter en installateur (2026-10-29)

**Aanleiding**
- Gian 28-09-2026: "We hebben mogelijk gemaakt om binnen de voorcalculatie een mail aan de steigerbouwer te sturen. Kan dat dan ook naar andere bedrijven zoals de timmerman, glaszetter en installateur of electricien?" Besluiten: één vaste partij per vakgebied; dezelfde inhoud als de steigeraanvraag (werkadres, tekst, foto's); één knop met keuze in het venster in plaats van vier knoppen. Op 28-09 ontworpen, op 29-10 gebouwd; de live stand was intussen v4.101.2.

**Nieuw**
- Knop **Aanvraag onderaannemer** (`oaKnop`, `onderaannemerAanvragen()`) vervangt Steiger aanvragen. In het venster (`oaModal`) kies je bovenaan het vakgebied: steigerbouwer 🧱, timmerman 🪚, glaszetter 🪟, installateur/elektricien 🔌. Per vakgebied staat eronder "✅ dd-mm" van de laatste aanvraag, "nog niet aangevraagd" of "geen adres ingesteld" (dan niet te kiezen). Wisselen van vakgebied vervangt de standaardtekst zolang je er niet zelf in hebt getypt; aangevinkte foto's blijven staan.
- Standaardtekst per vakgebied (`_oaStandaardtekst`): aanhef met de bedrijfsnaam als die is ingevuld, "offerte voor steigerwerk / timmerwerk / glaswerk / installatiewerk", en een passende fotozin.
- De knop wordt groen met per vakgebied de datum: "✅ Aanvragen: 🧱 26-09 · 🪟 28-10"; de tooltip noemt elke aanvraag met tijdstip en adres.
- Instellingen → sectie **Onderaannemers** (voorheen Steigerbouwer): per vakgebied bedrijfsnaam en e-mailadres (`steigerNaam`, `steigerEmail` (bestond), `timmerNaam`, `timmerEmail`, `glasNaam`, `glasEmail`, `installatieNaam`, `installatieEmail`; allemaal via `updSettingText`).
- Tabel `calculatie_aanvragen`: één rij per verstuurde aanvraag (vakgebied, naar, naar_naam, tekst, aantal foto's, verstuurd_op, verstuurd_door, taak_gemaakt). Geladen in `_loadCalcBody` (zevende parallelle fetch, `c.aanvragen`), ververst in `openCalc` voor een al geladen calc (`_herlaadAanvragen`, naast `_herlaadTodos`). De drie bestaande steigerstempels zijn door de SQL overgenomen; een stempel zonder rij telt in de app nog als steigeraanvraag (`_oaAanvragen`).
- Opvolgtaak per aanvraag in de Takenapp: bron `onderaannemer`, `bron_kenmerk` `<vak>-opvolging`, onderwerp "Offerte timmerman <project> al binnen?" (steiger: "Steigerofferte … al binnen?"), gian, +7 dagen 09:00, `projectnaam` gevuld.

**Technisch**
- Nieuwe Edge Function **`onderaannemer-aanvraag`** (Verify JWT AAN), zelfde opbouw als `steiger-aanvraag`, plus `vakgebied` in de body; onbekend vakgebied → 400 vóór enig netwerkverkeer. Ontvanger server-side uit `app_settings.data.<vak>Email`; bij `steiger` wordt de oude kolom `steiger_aangevraagd_op` nog meegezet voor een oudere app-versie. Antwoord: `{ ok, vakgebied, naar, naar_naam, aangevraagd_op, fotos, aanvraag_id, log, taak }`. `verstuurd_door` komt uit de Bearer van de app (`auth.getUser`), leeg als dat mislukt. De oude functie `steiger-aanvraag` wordt niet meer aangeroepen en kan weg.
- SQL `onderaannemers_01_aanvragen.sql` (gedraaid 29-10, 7× GOED): tabel + RLS (authenticated alles, zoals calculaties) + index; overname steigerstempels; `taken_bron_check` uitgebreid door de bestaande lijst uit `pg_constraint` te lezen (`array_append`, want `array || 'tekst'` leest plpgsql als array-literal — gevangen door de lokale test); policies `taken_lezen`, `taken_bijwerken`, `taken_verwijderen` herschreven naar de pg_policies-uitvoer van 29-10 met `onderaannemer` erbij. Geen prullenbak-trigger: logboek, geen inhoud.
- taken.html hoeft niet mee: alleen `yoobi` en `offerte` krijgen daar een label (gemeten), een nieuwe bron valt onder de gewone weergave.
- Oude functies `_steiger*`, `STEIGER_FN_URL`, `steigerModal` verwijderd; `steigerAangevraagdOp` blijft in `_mapCalcHeaderFromDB` (terugval). Eén knop in de calc-kop, net als voorheen.

**Getest**
- SQL in lokale Postgres 16 met nabootsing van `calculaties`, `taken` (constraint + vijf policies), `app_settings`: eerste run 7× GOED, tweede run idempotent, cascade bij verwijderen calculatie, projectguard stopt op een lege database. Live gedraaid door Gian: 7× GOED, drie steigerrijen overgenomen.
- Edge Function: `deno check` en 8 mock-tests (nep-fetch voor Supabase REST, Auth en Resend): weigeringen zonder netwerk, geen adres → 400 zonder mail, onvolledig adres, gelukte timmer-aanvraag (mail, logrij, taak, geen steigerstempel), steiger zet de oude kolom, Resend-fout → 502 zonder logrij/taak, taakfout → `taak=false` met logrij.
- App: node-parse van het scriptblok, CSS-braces 856/856, div-balans 406/406 (live 399/399), vier versieankers, 12 jsdom-runtime-tests (mapper, terugval oude stempel, knoptekst, standaardteksten, toasts bij ontbrekend adres/werkadres, vakkeuze met disabled knoppen, wisselen met behoud van tekst en vinkjes, versturen met payload/lokale rij/toast, bevestiging bij herhaling, serverfout).
- **Niet getest in de echte omgeving:** het rendergedeelte in Safari/iPad, de Edge Function tegen de echte Resend en database, en of `auth.getUser` met het token van de app `verstuurd_door` vult (anders blijft die kolom leeg; verder geen gevolg). Eerste echte test: één aanvraag aan een vakgebied met het eigen adres van Gian als ontvanger.

**Vereist** SQL `onderaannemers_01_aanvragen.sql` (gedaan) en deploy van `onderaannemer-aanvraag` met Verify JWT aan, vóór het uploaden van deze index.html.

## v4.101.2 — Regel dupliceren (⎘) faalde stil bij een half volgnummer (2026-10-25)

**Aanleiding**
- Gian 25-10-2026 (schermafbeelding Algemeen-onderdeel): "waarom kan ik de deuren dekkend niet kopieren? Met de deurkozijnen lukte het net wel." Gelezen in index.html v4.101.1: `dupRegel` (v3.50.0) zet de kopie op het gemiddelde van de volgorde van het origineel en de regel erna. De kolom `calc_regels.volgorde` is `integer NOT NULL` (Kolommen.csv). Bevestigd met een query van Gian op de live database: "Deuren dekkend - dekkend" stond op 15, de regel erna op 20, dus 17,5; PostgREST weigert dat als integer. De kozijnen (20, met 30 erna) gaven 25 en gingen wel goed. `_sbQuery` zet een database-fout alleen in de console, dus de knop leek niets te doen.

**Gebouwd**
- `dupRegel`: het gemiddelde wordt met `Math.floor` een heel getal; na het invoegen van de kopie roept de functie `_hernummerRegels(od)` aan.
- Nieuw `_hernummerRegels(od)`: zet de volgorde van alle regels in het onderdeel op 10, 20, 30… in de huidige schermvolgorde en schrijft alleen de gewijzigde rijen naar `calc_regels` (parallel, `Promise.all`). Mislukt een update, dan blijft het scherm kloppen en komt er een melding dat de volgorde na herladen kan afwijken. Bestaande scheve nummers (zoals 15 en 25 in de calculatie van de aanleiding) worden bij de eerstvolgende kopie in dat onderdeel vanzelf rechtgetrokken.
- `_insertRegelDB`: een geweigerde insert van de regel of van de stappen toont nu `_toast('Regel opslaan — fout: …')` resp. `'Regel-stappen opslaan — fout: …'`. Timeouts meldt `_sbQuery` al zelf en worden niet dubbel gemeld. Dit raakt ook de andere aanroepers (+ Regel, kopieer regels, meetstaat-rijen overnemen, dupCalc): die zwegen tot nu toe ook bij een database-weigering.
- Vijf versieankers bijgewerkt (APP_VERSION, welkomst-h2, introalinea, RELEASE_HIGHLIGHTS, deze entry). Geen SQL, geen Edge Function, geen SYSTEEM.md-wijziging.

**Niet gewijzigd**
- Andere plekken die een volgorde toekennen (+ Regel, kopieer regels, overnemen) doen al max+10 en konden niet op een half getal komen.
- Het verfsysteem-dupliceren op de Verfsystemen-tab (v3.48.0) staat hier los van.

**Getest**
- node --check op alle scriptblokken; div-balans (1379/1382) en scripttagbalans (6/6) gelijk aan live v4.101.1; vijf versieankers 1× aanwezig.
- Niet getest: in de browser. Controleer na deploy in de calculatie van de aanleiding: ⎘ bij "Deuren dekkend - dekkend" geeft nu "Regel gedupliceerd" en de kopie staat direct eronder; na herladen staat ze er nog; de query uit de diagnose toont daarna 10, 20, 30… voor het hele onderdeel. Druk daarna nog eens op ⎘ bij dezelfde regel: moet weer lukken.

## v4.101.1 — Waarschuwing "die staart is onverzekerd" weg uit het onderhoudsplan (2026-10-25)

**Aanleiding**
- Gian 25-10-2026 (schermafbeelding Resultaat-blok): "Deze tekst moet als waarschuwing eruit bij onderhoudsplannen omdat we toch hebben omschreven dat er afgerekend dient te worden als er een open saldo is bij opzeggen. Klant moet ten allen tijde betalen van wat er is uitgevoerd." Gemeten in index.html v4.101.0: de tekst stond alleen op het scherm (één vindplaats, functie die het Resultaat-blok rendert, tak `_ei.jaar > _laatsteBeurt`, uit v4.45.0). De bijlage zegt onder "Altijd opzegbaar" (sinds v4.46.0/v4.50.0) al dat bij een abonnement de balans wordt opgemaakt en de klant het verschil afrekent; de schermtekst sprak dat tegen. Besluit (ask_user_input): helemaal weg.

**Gebouwd**
- De oranje "Let op: … die staart is onverzekerd"-tak is verwijderd; de `if/else if` is nu één `if (_ei.jaar < _laatsteBeurt)` voor het blauwe seintje "klant betaalt vooruit", dat ongewijzigd blijft. Commentaar bij de code legt uit waarom.
- Vijf versieankers bijgewerkt (APP_VERSION, welkomst-h2, introalinea, RELEASE_HIGHLIGHTS, deze entry). Geen SQL, geen Edge Function, geen SYSTEEM.md-wijziging.

**Niet gewijzigd**
- Offerte, bijlage (`_opzegTekst`) en PDF: daar stond de waarschuwing niet in.
- De welkomsttekst van v4.45.0 noemt het seintje nog als geschiedenis; bewust laten staan.

**Getest**
- node --check op alle scriptblokken; div-balans en scripttagbalans gelijk aan live; vijf versieankers 1× aanwezig; "onverzekerd" komt in het rendergedeelte van het Resultaat-blok niet meer voor (alleen nog in de welkomsttekst van v4.45.0 en in de uitleg bij deze versie).
- Niet getest: in de browser. Controleer na deploy: open een abonnementsplan waarvan de betalingen na de laatste beurt doorlopen (zoals op de schermafbeelding, laatste beurt 2036, betalingen t/m september 2037) en kijk dat onder "Per maand" alleen nog de periode staat, zonder oranje blok; en een plan waarvan de betalingen eerder stoppen toont nog het blauwe "Ter info"-blok.

## v4.101.0 — Meetstaat-rijen en kozijntekeningen overnemen, ook uit een andere calculatie (2026-10-24)

**Aanleiding**
- Gian 24-10-2026: "Kan ik in een meetstaat bepaalde regels en kozijntekeningen kopiëren binnen een calculatie en ook naar een andere calculatie? Ik ben nu met grotere projecten bezig waarin dat veel tijdwinst betekent." Stand vóór deze versie (gelezen in index.html v4.100.0): kozijntekening dupliceren aan dezelfde regel (v3.37.0) en ⧉ naar het actieve onderdeel (v3.52.0); calc-regels kopiëren (v3.13.0, v3.50.0) maar beide bewust zonder meetstaat; gewone meetstaat-rijen helemaal niet te kopiëren; naar een andere calculatie alleen via de hele calculatie dupliceren. Besluiten (ask_user_input): beide richtingen in één bouw; maten + tekening mee, gebrekstippen niet; ontbrekende calc-regel automatisch aanmaken met verfsysteem.

**Gebouwd**
- Meetstaat-tab: knop **⧉ Rijen overnemen uit…** naast + Regel (niet bij vergrendelde offerte). Venster `#msOvernemenModal`: bron (deze calculatie, of een andere; zelfde klant bovenaan, patroon v4.93.0 `_fotoOvernemenOpen`), doelonderdeel (optgroup per hoofdgroep, voorgezet op het onderdeel van de onderste handmatige rij, zelfde geheugen als + Regel en v3.52.0), lijst van handmatige rijen gegroepeerd per bron-onderdeel met groepsvinkje, miniatuur, maten en status: `→ regel` (bestaat in het doel), `+ regel` (wordt aangemaakt) of `zonder regel`. Bij een tekening staan ook de vulling-/roedenregels die aangemaakt gaan worden. Vinkjes blijven staan bij wissel van doel; de knop telt mee ("Overnemen (N)").
- `_msOvernemenStart()`: per rij `vindOfMaak(bronRegelId)` — naam-match (lowercase, trim) in het doelonderdeel, anders `_insertRegelDB` met naam, systeem-snapshot, toeslag, actief en stappen-snapshot (payload zoals `executeKopieerRegels`), hoeveelheid 0 omdat de meetstaat die vult; cache zodat dezelfde bronregel maar één keer wordt aangemaakt. Tekening: diepe JSON-kopie, `markeringen = []`, regel-id's in verdeling (recursief), `roedenRegelId` en `vlakkenM2PerRegel` hergemapt via dezelfde vindOfMaak; wat niet matcht op '' met leeg label (zoals v3.52.0). Rij via `_insertMeetstaatDB` achteraan; daarna `_touchCalc`, `renderMeetstaat`, `renderCalcStructuur`, `renderTotals`, `_syncVullingMeetstaat` (auto-rijen komen zo vanzelf). Auto-rijen (`_isAutoMs`) worden niet getoond en niet gekopieerd. Een andere calculatie wordt zo nodig geladen met `_loadCalcBody` zonder hem te openen (zelfde loader als dupCalc). Melding noemt rijen, tekeningen, aangemaakte regels, "nog koppelen" en mislukte rijen. Stopt stil als intussen een andere calculatie is geopend.
- CSS `.msov-*` naast `.kozijn-galerij-copy`. Welkomsttekst, intro-h2 en RELEASE_HIGHLIGHTS bijgewerkt. Geen SQL, geen Edge Function, geen SYSTEEM.md-wijziging (geen infrastructuur geraakt).

**Niet gewijzigd**
- Geen bestaande functie aangeraakt behalve één regel in `renderMeetstaat` (de knop). dupCalc, kopieerKozijnNaarActief en executeKopieerRegels ongewijzigd.
- Bewust niet: kopiëren naar meerdere doelonderdelen tegelijk (open het venster nog eens), en gebrekstippen.

**Getest**
- node --check op het scriptblok; div-balans 1380/1383 tegen live 1363/1366 (zelfde verschil van 3); scripttags 6/6; vijf versieankers 1× aanwezig.
- Runtime-test met stubs op code gesneden uit het gepatchte bestand (36 controles, alle goed): bronvolgorde (deze, zelfde klant, rest); doel voorgezet op actief onderdeel; auto-rij niet in de lijst; statuslabels → / + / zonder regel, naam-match ongeacht hoofdletters en spaties; vinkjes bewaard bij doelwissel; groepsvinkje; twee rijen op dezelfde bronregel → één nieuwe regel (hoeveelheid 0, toeslag, systeem, 2 stappen, actief mee, volgorde 10/20); tekening: markeringen leeg, verdeling incl. geneste vakken, roeden en vlakken hergemapt naar de nieuwe regels, label behouden, bron ongewijzigd; wees-rij komt binnen zonder regel en wordt gemeld; volgorde achteraan; sync/touch/render 1×; modal dicht; bestaande regel hergebruikt zonder nieuwe aan te maken; andere calculatie lazy geladen; vergrendeld geweigerd; mislukte insert gemeld.
- Niet getest: in de browser. Controleer na deploy: (1) knop staat naast + Regel en verdwijnt bij een verzonden offerte; (2) bron "Deze calculatie" toont alle handmatige rijen per onderdeel, een andere calculatie laadt zonder dat je ernaartoe springt; (3) na Overnemen staan de rijen achteraan in de meetstaat, hangen aan de juiste regel, en de kozijntekening opent zonder gebrekstippen met deuren/panelen gekoppeld; (4) in de Calculatie-tab staat de nieuwe regel in het doelonderdeel met het verfsysteem van de bron en de hoeveelheid uit de meetstaat; (5) de auto-rijen (vulling/roeden) verschijnen onder de gekopieerde tekening; (6) op de iPad is de lijst in het venster goed te bedienen.

**Vermoeden, niet onderzocht (buiten scope)**
- `_dupCalcUitvoeren` stap 5 kopieert `ms.tekening` zonder de regel-id's erin (vullingen, roeden, vlakken) naar de nieuwe regels te vertalen; die blijven naar de bron-calculatie wijzen. Te meten: dupliceer een calculatie met een kozijntekening met deur en kijk of de auto-m²-rij in de kopie aan een regel hangt. Deze versie doet het hermappen wél.

## v4.100.0 — Gekoppelde PDF's selectief meesturen in de offerte (2026-10-22)

**Aanleiding**
- Gian 22-10-2026: "Kan ik ervoor kiezen om bijlagen die gekoppeld zijn aan de calculatie via de documenten koppel functie selectief mee te zenden met de offerte?" Antwoord was nee: de documenten (bucket `calculatie-documenten`, tabel `calculatie_documenten`, v3.24.4) kenden alleen uploaden, openen en verwijderen; `c.documenten` werd nergens in de offerte-opbouw gelezen. Voorbeelden van Gian: steigerplattegrond of offerte van de steigerbouwer, offerte van een onderaannemer.
- Afgewogen: (1) in de offerte-PDF, (2) losse mailbijlagen via `offerte-verzenden`, (3) downloads op de klantpagina. Advies en besluit Gian: alleen route 1. Een plattegrond hoort bevroren in het accordeer-exemplaar; een derden-offerte die de klant zelf moet afhandelen is een uitzondering die Gian zo nodig zelf nastuurt. Route 2 pas als dat vaak genoeg voorkomt. Beveiliging erbij omdat een per ongeluk aangevinkte inkoopofferte onherroepelijk in het bevroren exemplaar staat: vinkje standaard uit, zichtbaar in het Offerte-blok, genoemd op de Controle-tab (besluit Gian: ja op beide).

**Gebouwd**
- SQL `documenten_01_meesturen.sql` (project-guard op calculatie_documenten/calculaties/offerte_accorderingen, idempotent): kolom `meesturen boolean NOT NULL DEFAULT false` op `calculatie_documenten`. Door Gian gedraaid 22-10: 51 documenten, 0 aan.
- `_mapDocFromDB`/`_mapDocToDB`: veld `meesturen`. Nieuwe `setDocMeesturen(id, aan)`: schrijft direct naar de kolom, zet het vinkje terug met een toast als het opslaan mislukt, rendert het notitiepaneel en het Offerte-blok. Nieuwe `_docsVoorOfferte(c)`: de aangevinkte documenten in uploadvolgorde.
- Notitiepaneel: per documentrij een label "in offerte" met vinkje (CSS `.doc-mee`, aangevinkt blauw/vet).
- Offerte-blok, kader "Bijlagen in PDF": regel "Documenten (N): naam, naam — vóór de AV; let op inkoopprijzen van derden", of "Documenten: geen aangevinkt" met de plek van het vinkje.
- Controle-tab, punt 12b: check-melding "N documenten gaan als bijlage mee in de offerte-PDF (vóór de voorwaarden): ... Controleer dat hier geen inkoopprijzen of voorwaarden van derden in staan."
- `_voegDocumentenInOffertePdf(blob, docs, avPaginas)`: neemt de pdfmake-PDF, kopieert met pdf-lib alle pagina's behalve de laatste `avPaginas`, dan elk document volledig (download uit `calculatie-documenten`, `PDFDocument.load` met `ignoreEncryption`), dan de AV-pagina's; titel en auteur van de offerte blijven. Elke fout (niet op te halen, geen leesbare PDF, nul pagina's, pagina's niet over te nemen, pdf-lib niet geladen) is een Error met de documentnaam erin; de aanroeper stopt. Het aantal AV-pagina's dat werkelijk in de docdef zit, wordt door `_bouwOfferteCompleetDocDef` in `_offAvPaginasLaatst` gezet (0 als de AV-beelden niet laadden).
- `printOfferteCompleet` (knop Offerte + bijlagen): zonder aangevinkte documenten ongewijzigd (`pdfMake.open()`). Met documenten: tabblad synchroon openen vóór de eerste await (tegen de pop-upblokkering, zelfde truc als `openDoc`), `getBlob` → invoegen → blob-URL in dat tabblad; bij een fout het tabblad sluiten en een toast met de reden. In de HTML-terugval (pdfmake niet geladen) een toast dat de documenten dan niet meegaan.
- Accordeerlink aanmaken: na de pdfmake-blob en vóór de upload naar `accord-pdf` de documenten invoegen, met voortgangstekst in het venster. Mislukt het: geen link, zelfde regel als v4.69.0, melding via `_accordGeenPdfMelding`. `const blob` werd `let blob`.
- Paginanummering: "pagina x van y" staat al op de offertepagina's en blijft kloppen; de documenten en de AV tellen niet mee.
- Welkomsttekst, intro-h2, RELEASE_HIGHLIGHTS bijgewerkt. Geen Edge Function.

**Niet gewijzigd**
- Dupliceren neemt documenten niet mee (v4.48.0), dus ook geen vinkjes. Planbijlage/Offerte OHP en de onderhoudsplan-accordeerlink zijn niet geraakt: die hebben een eigen opbouw. `offerte-verzenden` krijgt nog steeds alleen `{ token, tekst }`.

**Getest**
- SQL op lokale Postgres 16: guard stopt in een leeg project zonder te wijzigen; echte run geeft `meesturen | boolean | NO | false`; tweede run alleen een NOTICE.
- Node-parse van het scriptblok; div-balans 1363/1366 tegenover 1362/1365 live (zelfde verschil -3); scripttags 6/6; accolades gelijk; vijf versieankers op v4.100.0.
- Runtime-tests met echte pdf-lib 1.17.1 op code gesneden uit het gepatchte bestand (18 gevallen, allemaal goed): basis 3+2 AV met twee documenten van 2 en 1 pagina's → 8 pagina's in de volgorde offerte, doc1, doc2, AV (gecontroleerd op paginaformaat); 0 AV-pagina's → documenten achteraan; avPaginas groter dan de telling afgetopt; geen documenten → zelfde blob terug; document niet in storage, geen PDF, geen opslagpad, pdf-lib afwezig → fout met de documentnaam; `_docsVoorOfferte` filtert en is null-veilig; `setDocMeesturen` schrijft de juiste rij en rendert beide panelen, zet terug bij DB-fout, doet niets bij onbekend id. Offerte-blok-regel en Controle-melding apart getest (leeg, één, twee documenten; naam met < > geëscaped).
- Niet getest: in de browser. Controleer na deploy: (1) vinkje "in offerte" bij elk document, standaard uit, blijft staan na herladen; (2) Offerte-blok toont de aangevinkte namen; (3) Controle-tab noemt ze; (4) Offerte + bijlagen opent een PDF met de documentpagina's na de foto's en vóór de AV, paginanummering van de offerte ongewijzigd; (5) Accordeerlink: de PDF in het linkbeheer bevat de documenten; (6) een echte steigerbouwer-PDF (vaak uit een printdriver, soms met owner-wachtwoord) laadt — AANNAME dat `ignoreEncryption` dat afvangt, bij een fout staat de naam in de melding; (7) op de iPad/Safari opent het nieuwe tabblad met de PDF en geen lege pagina.

## v4.99.0 — Op de iPad telt de tijd altijd als Opname (2026-10-22)

**Aanleiding**
- Gian 22-10-2026: "Ik vergeet het schuifje op opname te setten, kan de app niet zelf detecteren als ik mijn iPad in de hand heb?" Schermfoto: L en M Willems-Janssen | Binnenwerk, Opname 0 min · Uitwerking 1u03. Oorzaak (aanname, past bij de foto): op de iPad wordt tijdens de opname in de tab Calculatie gewerkt, en `_tijdVoorzetStand` koos dan Uitwerking; bovendien onthield localStorage een eerdere keuze per calc per apparaat.
- Besluit (ask_user_input): hard — de iPad is altijd Opname, een keuze wordt daar niet onthouden; en bestaande iPad-blokken terugwerkend omzetten.

**Gebouwd**
- `_tijdVoorzetStand`: begint met `if (_tijd.apparaat === 'ipad') return 'opname';`. Het apparaat werd sinds v4.95.0 al bepaald door `_tijdApparaat()` (iPad-UA, of Macintosh-UA met meer dan één aanraakpunt) en per blok weggeschreven in `calculatie_tijd.apparaat`, maar nergens gebruikt voor de voorzet.
- `_tijdZetStand`: schrijft op de iPad niet meer naar localStorage. Een tik op Uitwerking splitst het lopende blok wel (zoals altijd), maar het volgende blok begint weer op Opname. iMac en iPhone ongewijzigd: eigen keuze blijft per calc staan, anders Meetstaat/foto's = Opname.
- Knoptitel in de kop noemt de iPad-regel. Welkomsttekst, intro-alinea en RELEASE_HIGHLIGHTS bijgewerkt.
- Nieuw `tijd_02_ipad_opname.sql`: telling per apparaat en stand (alleen kijken), daarna `update calculatie_tijd set stand='opname' where apparaat='ipad' and stand='uitwerking'`, daarna controle. Kolomnamen afgeleid uit de insert in de app, niet uit een opgehaald tabelschema.

**Niet gewijzigd**
- Geen rekenfunctie, geen tabelstructuur. De 10-minutenregel, flush om de 2 minuten en de weergave in kop en lijst zijn hetzelfde. iPhone volgt de zachte regel (bewust: niet gevraagd).

**Getest**
- Node-parse van het scriptblok OK. Runtime-test met stubs op de tijdmodule gesneden uit het gepatchte bestand: iPad → voorzet opname ongeacht localStorage en tab; iPad + tik Uitwerking → lopend blok splitst, localStorage blijft leeg, nieuw blok na stilte is weer opname; desktop → localStorage wint, anders Meetstaat = opname, Calculatie = uitwerking.
- Niet getest: in de browser, en of `apparaat` op jouw iPad daadwerkelijk als `ipad` wordt weggeschreven. Controleer na deploy: (1) stap 1 van de SQL laat rijen met `apparaat = 'ipad'` zien — zo niet, dan herkent de app je iPad niet en moet `_tijdApparaat` erbij; (2) open op de iPad een calc in de tab Calculatie: knop Opname is rood/aan en het stipje telt onder Opname; (3) tik Uitwerking, laat 11 minuten liggen, raak aan: staat weer op Opname; (4) op de iMac gedraagt het zich als voorheen; (5) de lijst toont voor Willems-Janssen na de SQL de 1u03 onder Opname.

**Terugvalweg**
- De SQL-update is omkeerbaar zolang je weet welke rijen het waren; wil je zekerheid, draai eerst `create table calculatie_tijd_backup_20261022 as select * from calculatie_tijd;`. De app-wijziging is twee regels; terugzetten naar v4.98.1 kan via GitHub.

## v4.98.1 — Alle klantmail komt van info@ernes.nl (2026-10-20)

**Aanleiding**
- Gian 20-10-2026: "veel mails van ons via voorcalculatie en planning komen in de spammap van de klanten", gemengd over mailproviders.

**Metingen (bron: schermfoto's van Gian, 20-10-2026)**
- mail-tester.com op de offertemail: 10/10. SPF, DKIM en DMARC pass, geen zwarte lijst, SpamAssassin schoon. Oranje: 28% tekst (de rest is opmaak en handtekening-afbeeldingen) en geen List-Unsubscribe (hoort niet bij een offerte).
- DMARC ernes.nl (EasyDMARC-lookup): `p=reject; sp=none; adkim=s; aspf=r`, rapporten naar postmaster@ en dmarc@ernes.nl en Flowmailer. Strikte DKIM-uitlijning; Resend tekent met ernes.nl zelf (afgeleid uit 10/10 onder adkim=s). DNS is dus in orde, Ed hoeft niets te doen.

**Besluit**
- De techniek was niet het probleem. Wat overbleef als waarschijnlijkste oorzaak: `offerte@ernes.nl` en `planning@ernes.nl` zijn afzenders die geen klant ooit eerder in zijn inbox had; `info@ernes.nl` kennen ze wel (opname-afspraak, visitekaartje). Gian koos voor alleen de afzender omzetten (optie 1), alles naar info@ inclusief de interne seintjes, en ook de opvolgautomaat mee.

**Gebouwd (Edge Functions, geen SQL, geen app-gedrag)**
- `offerte-verzenden`, `offerte-accord`, `offerte-herinnering`, `planning-kennisgeving`: in elk bestand één regel, `MAIL_FROM` van `offerte@`/`planning@` naar `info@ernes.nl`. Reply-To blijft info@, bcc administratie@ blijft. Diff per bestand: exact één regel, parse-test (esbuild) OK.
- index.html v4.98.1: welkomsttekst, intro-alinea, RELEASE_HIGHLIGHTS. Oude changelogteksten over offerte@ (v3.95/v3.96) blijven staan als geschiedenis.
- planning.html 0.21.1: hint bij het kennisgevingsvenster en commentaar noemen info@.
- SYSTEEM.md 2.5 en de kennisgevingsparagraaf bijgewerkt; DMARC-stand vastgelegd.

**Getest (door Gian, live)**
- Test 1: offertemail naar mail-tester met nieuwe afzender: 10/10, correct geverifieerd. Resend accepteert info@ (anders had `offerte-verzenden` 502 gegeven).
- Test 2: offertemail naar eigen adres: inbox, afzender Ernes Schilders <info@ernes.nl>.
- Test 3: akkoord via de link: bevestiging aan klant en seintje aan info@, beide van info@; planningskennisgeving naar mail-tester OK.
- Niet getest: `offerte-herinnering` draait morgenochtend; controleer het rapport in de Supabase-logs op `mislukt: 0`.

**Terugvalweg**
- Per functie de `MAIL_FROM`-regel terugzetten en deployen; de oude regel staat in het commentaar erachter.

**Geparkeerd**
- Offertemails sturen geen platte-tekstversie mee (de planningsmail wel); 28% tekst is het resterende spamsignaal. Twee regels per functie als Gian dat wil.
- Nog niet nagekeken of open/click-tracking in Resend aanstaat (Domains → ernes.nl).
- `sp=none` in DMARC: subdomeinen onbeschermd. Niet urgent, ooit aan Ed melden.
- Komt het dagelijkse seintje "Offerte-opvolging" (van info@ aan info@) in de spam van info@, dan alleen de interne verzendingen terug op offerte@.

## v4.98.0 — Totaal per bewerking, dwars door alle ruimten (2026-10-20)

**Aanleiding**
- Gian 20-10-2026: "als ik nu van het repareren van alle ruimten in de calculatie de totalen wil zien, hoe doen we dat?" Er waren totalen per regel, onderdeel en hoofdgroep (`calcRegelTotalen` → `calcProjectTotalen`), maar nergens een totaal per bewerking over alle regels heen. Besluit (ask_user_input): op de calc-tab én de werkbon; ook verkoop (zonder staartposten); uitklapbaar per ruimte/regel.

**Gebouwd**
- Nieuwe helper `_aggregeerPerBewerking(c)`: loopt alle actieve hoofdgroepen → onderdelen → regels, pakt elke snapshot-stap en groepeert op `bewerkingId` (terugval op de naam voor oude snapshots zonder id). Per stap dezelfde rekenweg als `calcSnapshotStep` + `calcRegelTotalen`: uren, arbeid, materiaal inkoop/verkoop, kostprijs en verkoop (arbeid + materiaal verkoop + klein mat + afval + ARBO + risico), × hoeveelheid × staat-toeslag (toeslag niet op materiaal, identiek aan de regel-rekening). Twee lagen van dezelfde bewerking in één systeem tellen in één rij. Volgorde: de laagste positie die de bewerking in een verfsysteem heeft (voorbehandeling bovenaan, afwerking onderaan), bij gelijke positie op naam — besluit Gian 20-10: "dat is het meest logisch" voor het aflezen tijdens de uitvoering. Per bewerking blijft de lijst regels bewaard (regelnaam, hoofdgroep › onderdeel, hoeveelheid, toeslag, bedragen).
- Calc-tab: inklapbaar blok `#bewerkingBlok` ("🧮 Totaal per bewerking") in de linkerkolom onder de staartkosten, met in de kop het aantal bewerkingen en het urentotaal. Tabel: Bewerking · Uren · Arbeid · Mat. inkoop · Mat. verkoop · Kostprijs · Verkoop, met totaalregel; klik op een bewerking klapt de regels eronder open (`_bwToggle`, open-stand blijft staan bij herrenderen). Toelichting in het blok: verkoop is zonder reis, staartposten, afronding volle dagen en btw. `renderBewerkingTotalen()` wordt aangeroepen aan het einde van `renderTotals()` en ook in het lege-calc-pad.
- Werkbon: nieuw blok "Uren per bewerking" direct na "Uren totaal project", vóór "Materiaal totaal voor project". Alleen uren (× de productieve-uren-factor, net als de rest van de bon), geen bedragen — bewuste keuze, de werkbon is het uitvoeringsdocument. Doel volgens Gian: na het voorbehandelen meteen zien of de ploeg binnen de uren blijft. Onder "Uren totaal project" staat nu een regel dat alle uren op de bon productieve uren zijn, na de aftrek voor indirecte uren (percentage uit de instelling), zodat niemand de bon voor de begroting aanziet.
- CSS `.bw-tabel` e.d. naast `.calc-layout`. Welkomsttekst, intro-h2 en RELEASE_HIGHLIGHTS bijgewerkt. Geen SQL, geen Edge Function.

**Niet gewijzigd**
- Geen enkele bestaande rekenfunctie is aangeraakt; de nieuwe helper leest alleen. Offerte en Yoobi-overzicht ongewijzigd.

**Getest**
- Node-parse van het scriptblok; div-balans gelijk aan live (1356/1359 → 1361/1364, zelfde verschil); details-tags 9/9.
- Runtime-test met stubs op code gesneden uit het gepatchte bestand (15 gevallen, allemaal goed): som per bewerking is op zes velden exact gelijk aan `calcProjectTotalen`; inactieve regel, onderdeel en hoofdgroep tellen niet mee; staat-toeslag 10% op uren maar niet op materiaal; twee lagen zelfde bewerking → één rij; volgorde volgt de stappositie en de laagste positie over alle systemen wint; snapshot zonder `bewerkingId` valt terug op de naam; lege calc → lege lijst; verkoopopbouw per stap gecontroleerd met de hand. Rendertest met DOM-stub: tabel met 5 subregels en totaalregel, leeg-melding bij lege calc.
- Niet getest: in de browser. Controleer na deploy: (1) blok staat onder de staartkosten, standaard dicht, kop toont "N bewerkingen · X u", bewerkingen in stapvolgorde; (2) de totaalregel Uren is gelijk aan "Uren schilderwerk" in het paneel rechts, en Arbeid gelijk aan "Arbeid" daar wanneer er geen afrondingstoeslag is; (3) klikken op een bewerking klapt de regels open, en blijft open na een wijziging in een regel; (4) Archiveren → Werkbon toont de toelichting over productieve uren onder het projecttotaal en daarna "Uren per bewerking", waarvan de som gelijk is aan "Uren totaal project"; (5) op een oude calculatie (snapshot zonder bewerkingId) verschijnen de bewerkingen op naam.

## v4.97.0 — Aanspreekvorm ook in de t.a.v.-regel (2026-10-19)

**Aanleiding**
- Gian 19-10-2026, offerte 260134 Hesi: adresblok toonde "t.a.v. I. Kockelkoren" terwijl de aanhef "Geachte heer Kockelkoren," zei. Oorzaak: `_offContactVol` (v3.71.0) plakte alleen voorletters + tussenvoegsel + achternaam en keek niet naar de aanspreekvorm; `_offAdresNaam` (v4.25.0) deed dat wel, maar alleen voor de particuliere klantnaam, niet voor de contactpersoon.

**Gebouwd**
- `_offContactVol` zet bij aanspreekvorm `heer` nu "de heer " en bij `mevrouw` "mevrouw " voor de volledige naam. Bij `zakelijk`, `echtpaar`, `familie` of leeg blijft het de kale naam (geslacht contactpersoon onbekend). Werkt door op de drie plekken die de functie gebruiken: HTML-offerte, voorbeeldweergave en PDF.
- Welkomsttekst en RELEASE_HIGHLIGHTS bijgewerkt.

**Test**
- `node -e` parse-test op het scriptblok: OK.
- Unit-test van `_offContactVol` met heer/mevrouw/zakelijk/leeg/echtpaar, tussenvoegsel en ontbrekende achternaam: OK.
- Nog niet getest in de live omgeving (offerte Hesi opnieuw renderen).

Geen SQL nodig.

## v4.96.0 — Prullenbak: verwijderde calculaties en onderdelen 90 dagen terug te zetten (2026-10-19)

**Aanleiding**
- Amkreutz, 10-10-2026: binnen-onderdelen van een opname definitief uit de database verdwenen (FK CASCADE, geen vangnet, logs verlopen). Gian 19-10: prullenbak gewenst, terugzetten in de calculatielijst en niet onder Instellingen, naam intypen bij het verwijderen van een hoofdgroep met inhoud.

**Database (door Gian gedraaid, alle controles GOED)**
- `prullenbak_01_tabellen.sql`: tabel `prullenbak` met RLS/rechten naar sjabloon; dertien `before delete`-triggers (`<tabel>_prullenbak`) die de rij als JSON kopiëren vóór het verwijderen en het verwijderen nooit blokkeren; `prullenbak_herstel(id)` zet de rij en alles wat in dezelfde verwijderactie eronder hing terug, ouders eerst, en weigert als de ouder ontbreekt of de rij al terug is; `prullenbak_opruimen(dagen)` plus cronjob `prullenbak-opruimen` (maandag 03:15 UTC, 90 dagen); view `prullenbak_overzicht` met alleen de bovenste rijen (calculatie, hoofdgroep, onderdeel, regel).
- `prullenbak_02_externe_posten.sql`: trigger op `onderhoudsplan_externe_posten` (bleek te cascaden; stond niet in de FKS-lijst van de projectkennis).
- `prullenbak_03_calculatie_tijd.sql`: trigger op `calculatie_tijd` (nieuw in v4.95.0).
- Gemeten (FK-query door Gian): alles onder `calculaties` cascadet; `offerte_controle_log` en `opname_boekingen` staan op SET NULL en raken bij verwijderen alleen hun koppeling kwijt. Na terugzetten blijft die leeg; bewust geaccepteerd.

**Gebouwd (index.html)**
- Blok PRULLENBAK vóór `renderCalculatiesArchief`: `_pbItems`, `_pbLaad` (view `prullenbak_overzicht`), `_pbVervers` (herladen zonder te wachten, bij start in `loadData` en na elk verwijderpad: `delCalc`, `delHg`, `delOd`, `delReg`), `_pbRenderRow`, `pbHerstel` (rpc `prullenbak_herstel`; daarna calculatie-header ophalen of body herladen via `__loaded = false` + `_loadCalcBody`; groene toast met aantal rijen; `renderDashboard` en zo nodig `renderCalcStructuur`).
- Calculatielijst: inklapbare groep "🗑 Prullenbak (n)" als laatste, standaard dicht (`_dashCollapsed` krijgt `'prullenbak'`), alleen als er iets in zit. Per rij: soort + naam, "in <calculatie>", verwijderd dd-mm-jjjj uu:mm, "+ n rijen eronder", knop ↩ Terugzetten (grijs met uitleg als de calculatie zelf ook weg is). Zoeken zoekt mee op omschrijving en calculatienaam; de lege-staat verschijnt pas als ook de prullenbak niets oplevert.
- `delHg`: hoofdgroep met onderdelen → `prompt` met aantallen, naam intypen (hoofdletter- en spatie-ongevoelig), bij afwijking toast en niets verwijderd; lege hoofdgroep → gewone bevestiging. Teksten van `delOd` en `delCalc` verwijzen naar de prullenbak in plaats van "kan niet ongedaan worden gemaakt".
- Welkomsttekst, RELEASE_HIGHLIGHTS, APP_VERSION. SYSTEEM.md bijgewerkt (3.1, 3.3, 4.6, datumsectie).

**Getest**
- SQL lokaal (Postgres 16, nagebouwd schema met cascade): idempotentie; hoofdgroep weg/terug 9 rijen met kozijn-JSON; calculatie weg/terug 20 rijen; dubbel terugzetten en terugzetten zonder ouder geweigerd; schema-drift; opruimen; verwijderen gaat door als de prullenbak-tabel ontbreekt.
- Node-parse; div-balans 1356/1359 (ongewijzigd); vijf ankers v4.96.0. 18 proeven met nep-Supabase (laden, rijweergave, rpc-aanroep, body herladen, header toevoegen zonder dubbel, Postgres-fout in toast, naamdrempel goed/fout/annuleren, lege hoofdgroep). 6 proeven op de lijst (groep dicht/open/leeg, zoeken alleen in prullenbak, zoeken nergens).
- Niet getest: in de browser en op de iPad. Controleer na deploy: (1) lijst toont onderaan "🗑 Prullenbak" alleen als er iets in zit (de testverwijderingen van vandaag staan erin); (2) onderdeel verwijderen → verschijnt in de prullenbak zonder herladen; (3) Terugzetten → onderdeel staat terug in de calculatie en de rij is uit de prullenbak; (4) hoofdgroep met inhoud verwijderen vraagt de naam, verkeerde naam doet niets; (5) foto-rij terugzetten na een verwijderde calculatie: controleer of de foto zichtbaar is (bestand kan weg zijn).

## v4.95.0 — Tijdregistratie per calculatie: Opname / Uitwerking (2026-10-17)

**Aanleiding**
- Gian 17-10-2026: kan de app meten hoe lang hij aan de opname en de uitwerking van een calculatie werkt? Besluiten (filosofeerronde): elke stilte telt voor maximaal 10 minuten mee, op elk apparaat; schakelaar Opname/Uitwerking met automatische voorzet (manier 3); alleen totalen per calculatie, geen dagoverzicht; geen terugwerkende kracht; nooit op een klantdocument. Ik heb genoteerd dat de 10-minutenstaart de cijfers bewust wat ruim maakt (een koffiepauze van een half uur levert 10 minuten op); Gian kiest dat voor eenvoud.

**Gebouwd**
- Blok "TIJDREGISTRATIE PER CALCULATIE" (constanten `TIJD_STILTE_MS` = 10 min, `TIJD_FLUSH_MS` = 2 min, `TIJD_CALC_TABS` = calculatie, meetstaat, onderhoud) met state `_tijd`.
- Meten: `pointerdown` en `keydown` op document (capture, passive) → `_tijdActiviteit()`. Telt alleen met een geopende calculatie op een calc-tab. Lopend blok en stilte ≤ 10 min: `laatste` bijwerken. Anders: vorige blok sluiten op `laatste + 10 min` en nieuw blok starten (`_tijdStartBlok`: insert met `calculatie_id`, `user_id` uit de sessie, `stand`, `begin`, voorlopig `einde`, `apparaat`). Insert is asynchroon; een race met een snelle wissel wordt afgevangen via `blokPending` en vergelijking op `begin`.
- Wegschrijven: `_tijdFlush` zet `einde = laatste + 10 min` als dat veranderd is, om de 2 min (`setInterval`), bij tab-wissel (haak in de nav-handler), bij `visibilitychange` → hidden en bij `pagehide`. Het blok blijft logisch open; komt de gebruiker binnen 10 min terug, dan loopt het door.
- Stand: knoppen Opname/Uitwerking in de kop (`#tijdKop` naast het actief-label). Voorzet `_tijdVoorzetStand`: bewaarde keuze per calculatie in localStorage, anders Opname als de Meetstaat-tab actief is of het foto-markeerscherm (`#fmkOverlay`) open staat, anders Uitwerking. `_tijdZetStand` splitst het lopende blok op dit moment (geen staart) en start een nieuw blok in de andere stand.
- Tonen: `_tijdTotaalVoor(calcId)` telt afgesloten blokken (uit DB bij het laden via `_tijdLaadTotalen`, plus lokaal bijgehouden in `_tijd.blokken`) en het lopende blok op, alles afgetopt op nu; zo is het scherm altijd gelijk aan wat een herlaad zou tonen. Kop: `⏱ 1u40 / 2u15` met rood stipje tijdens meten; lijst: regel onder de klantnaam `⏱ Opname … · Uitwerking …`, alleen als er iets gemeten is (≥ 30 s). Weergave `_tijdFmt`: "45 min", "1u40".
- Laden: na de calc-headers in `loadData`, zonder te wachten; de lijst ververst zelf als de totalen binnen zijn.
- CSS `.tijd-knoppen`, `.tijd-knop(.aan)`, `.tijd-totaal`, `.tijd-live`. Welkomsttekst, RELEASE_HIGHLIGHTS, APP_VERSION.

**SQL (vereist, door Gian te draaien, vóór deploy)** — `sql_v4.95.0_calculatie_tijd.sql`: tabel `calculatie_tijd` (id, calculatie_id → calculaties on delete cascade, user_id, stand check opname/uitwerking, begin, einde, apparaat, aangemaakt), index op calculatie_id, RLS aan met policy "authenticated alles" naar het patroon van `planning_01_tabellen.sql`. Zonder de tabel mislukt het aanmaken van blokken stil (console-waarschuwing), de app werkt verder gewoon.

**Niet gewijzigd / bewust niet**
- Klantdocumenten, accordeerlink, bevroren document: ongemoeid. Geen dagoverzicht. Geen terugwerkende kracht.
- Totalen zijn alle gebruikers samen; `user_id` wordt wel opgeslagen voor later.
- `sendBeacon` is niet gebruikt (supabase-js kan dat niet met auth); verlies bij hard afsluiten is hooguit 2 minuten, plus wat er na de laatste flush op `visibilitychange`/`pagehide` nog niet is weggeschreven.

**Getest**
- Node-parse; div-balans 1356/1359 (ongewijzigd).
- Runtime-test met bestuurbare klok en nep-Supabase, 17 proeven groen: blok start bij eerste activiteit met juiste velden; activiteit na 5 min blijft hetzelfde blok; lopend totaal; flush schrijft laatste+10; stilte van 30 min sluit het blok (5 werk + 10 staart) en start een nieuw; stand-wissel splitst zonder staart en bewaart de keuze; dashboard-tab telt niet; andere calculatie start nieuw blok met voorzet Opname op de Meetstaat; totalen direct na sluiten tonen alleen verstreken tijd en 20 min later de volle staart (staart hangt aan laatste aanraking, niet aan sluitmoment); laden uit DB topt een toekomstig einde af op nu; kop rendert knoppen en totaal.
- Niet getest: in de browser, en de iPad-herkenning (`apparaat`, alleen indicatief). Controleer na SQL + deploy: (1) open een calculatie: knoppen Opname/Uitwerking en `⏱ 0 min / 0 min` in de kop; tik ergens → rood stipje; (2) na 2–3 min werken: in Supabase één rij in `calculatie_tijd` met `einde` ≈ laatste tik + 10 min; (3) ga naar Dashboard en kom terug binnen 10 min: zelfde rij groeit, geen nieuwe; (4) Meetstaat openen op een calculatie zonder bewaarde stand: voorzet Opname; (5) stand omzetten: nieuwe rij, oude rij eindigt op het wisselmoment; (6) lijst toont de tijd onder de klantnaam na herladen; (7) iPad wegleggen en 15 min later terugpakken: nieuwe rij bij de volgende tik.

## v4.94.0 — Scherpe foto's, per foto te kiezen (2026-10-17)

**Aanleiding**
- Gian 17-10-2026: foto's uit de iPad Pro 11" (4e gen.) zijn niet scherp; zou een nieuwe iPad helpen? Uit index.html: `_resizeImageToBlob(file, maxEdge = 1600, quality = 0.8)` verkleint elke foto bij uploaden tot 1600 px; de camera levert 12 MP (opgezocht: Apple-specificaties 4e gen. en M4 allebei 12 MP wide), dus een nieuwe iPad verandert niets. Gian: scherpte is vooral nodig bij het zelf opnieuw beoordelen van een detailfoto; de meeste foto's zijn goed zoals ze zijn. Besluit: per foto kiezen, klantdocumenten niet zwaarder maken.

**Gebouwd**
- Constanten `FOTO_STD_MAX = 1600, FOTO_STD_Q = 0.8`, `FOTO_SCHERP_MAX = 2800, FOTO_SCHERP_Q = 0.85`, `FOTO_DOC_MAX = 1600`.
- `_uploadFoto(file, calcId, idx, scherp)` kiest de verkleining; `addFotos(inputEl, scherp)`; tweede verborgen `<input id="fotoInputScherp">` met knop **+ Scherpe foto's** naast + Foto's in de Foto's-tab. Mappers `_mapFotoFromDB`/`_mapFotoToDB` dragen `scherp`; daardoor gaat de vlag ook mee in de fotokopie van v4.93.0 zonder extra code.
- Miniatuur: label `scherp` rechtsonder (`.foto-scherp`), naast de bestaande gebrekchip linksonder.
- Aftopping klantdocumenten op `FOTO_DOC_MAX`:
  - `_fotoNaarDataUrl` (offerte-met-bijlagen via pdfmake en het bevroren document achter de accordeerlink, regel ~16324): canvas wordt geschaald vóór het branden van de stippen; stipgrootte volgt de geschaalde maat. Standaardfoto's (≤1600) blijven ongewijzigd (schaal 1).
  - `printFotoBijlage`: nieuwe `_fotoDocUrl(f, maxDim)` levert voor scherpe foto's een verkleinde data-URI (zonder stippen; de stippen legt `_bouwFotoHtml` als spans eroverheen) en voor standaardfoto's gewoon de eigen link; de print gebruikt een kopie van de fotolijst met die links. Mislukt het, dan de originele link (liever zwaar dan leeg).
  - Craft-export verkleinde al zelf naar 1600 (`_craftFotoDataUrl`), ongewijzigd.
- Welkomsttekst, RELEASE_HIGHLIGHTS, APP_VERSION.

**SQL (vereist, door Gian te draaien)** — `sql_v4.94.0_foto_scherp.sql`: `alter table calculatie_fotos add column if not exists scherp boolean not null default false`. Zonder de kolom mislukt elke foto-upload (de insert noemt de kolom), dus **eerst SQL, dan deployen**.

**Niet gewijzigd / bewust niet**
- Bestaande foto's zijn al verkleind en zijn niet scherper te maken; de vlag staat daar op false.
- Het markeerscherm en de lightbox tonen de foto op volle resolutie; daar is de scherpte voor bedoeld. Het schermvoorbeeld van de offerte met bijlagen (regel ~16510, `_bouwFotoHtml` op scherm) toont scherpe foto's ook op volle resolutie; dat is alleen op scherm en geen bestand.
- Opslag: een scherpe foto wordt grofweg 1–1,5 MB in plaats van 250–400 KB (schatting, niet gemeten).

**Getest**
- Node-parse; div-balans 1356/1359 (ongewijzigd t.o.v. v4.93.0: geen nieuwe div's).
- Runtime-test met stubs, 6 proeven groen: standaard → 1600/0,8 en `scherp=false` in de rij; scherp → 2800/0,85 en `scherp=true`; zonder argument standaard; mapper rond (true/false blijft behouden); `_fotoDocUrl` geeft bij een standaardfoto de eigen link en bij ontbrekende link null.
- Niet getest: in de browser, en de canvas-aftopping (vereist een echte afbeelding). Controleer na SQL + deploy: (1) + Foto's werkt nog en de miniatuur heeft geen label; (2) + Scherpe foto's → upload lukt, label *scherp* op de miniatuur, in de lightbox duidelijk scherper bij inzoomen; (3) Supabase Storage: het bestand van de scherpe foto is zichtbaar groter; (4) print de fotobijlage en de offerte met bijlagen van een calculatie met één scherpe foto: de PDF-grootte moet in dezelfde orde liggen als voorheen en de stippen moeten op hun plek staan; (5) kopieer de foto's naar een andere calculatie: het label gaat mee; (6) Craft-export ongewijzigd.

## v4.93.0 — Foto's kopiëren naar een andere calculatie (2026-10-17)

**Aanleiding**
- Gian 17-10-2026: bij het kopiëren van een calculatie gaan de foto's niet mee; kan hij die alsnog in de kopie krijgen? Opnieuw uploaden kan vaak niet: een foto die rechtstreeks in de app is gemaakt staat niet in de iPad-bibliotheek (iOS-gedrag, niet getest) en de app heeft geen downloadknop per foto. Besluit: beide manieren bouwen, overnemen mag ook als er al foto's staan (achteraan).
- Geverifieerd in het npm-pakket `@supabase/storage-js` 2.118.0 (v2-lijn, de app laadt `@supabase/supabase-js@2` via CDN, regel 2346): `storage.from(bucket).copy(fromPath, toPath)` bestaat en kopieert server-side; vereist RLS `insert` + `select` op `objects`, wat de app al heeft omdat uploaden en tonen werkt. Welke exacte subversie de CDN levert is niet bekend; aanname dat `copy` daarin zit (zit al jaren in v2).
- Fotomarkeringen zijn kale coördinaten (`{fx, fy, type, notitie}`, `_mapFotoFromDB`), geen id-verwijzingen, dus geen vertaalstap zoals bij v4.92.1 nodig.

**Gebouwd**
- Kern `_dupFotosNaarCalc(bronCalcId, doelCalcId, startVolgorde)`: leest `calculatie_fotos` van de bron op volgorde, per foto `copy` naar `doel-id/uid.ext` (extensie behouden, kleine letters), dan insert via `_mapFotoToDB` met bijschrift, markeringen, meetel-vlag en doorlopende volgorde. Mislukt de rij, dan wordt het gekopieerde bestand verwijderd (patroon van `_uploadFoto`). Bestanden worden nooit gedeeld (`_deleteFotoDB` wist het bestand). Retourneert `{ bron, gelukt, mislukt, fotos }`; `_dupFotosTekst(r)` maakt de melding.
- Dupliceer-venster: blok `dupCalcFotoWrap` met vinkje `dupCalcMetFotos` (standaard aan) en het aantal; alleen zichtbaar als de bron foto's heeft (telling via `select('id', { count: 'exact', head: true })`). `_dupCalcStart` geeft `metFotos` door; `_dupCalcUitvoeren(id, metKlant, metPlan, metFotos)` kopieert in stap 7 en zet `fresh.fotos`. Toast rood als niet alles meeging.
- Foto's-tab: knop **Foto's overnemen uit…** naast + Foto's, uit tijdens uploaden/overnemen. Modal `fotoOvernemenModal` met keuzelijst van alle andere calculaties (zelfde klant bovenaan, hoofdletter- en spatie-ongevoelig; daarna op naam), bij keuze telt de app de foto's en schakelt de knop Overnemen alleen in bij ≥1 (of als tellen mislukt). `_fotoOvernemenStart` kopieert achteraan (`startVolgorde = data.calc.fotos.length`), tekent signed links, zet de foto's in de state alleen als de gebruiker nog in dezelfde calculatie staat, roept `_touchCalc` en rendert.
- Welkomsttekst, RELEASE_HIGHLIGHTS en APP_VERSION bijgewerkt.

**Niet gewijzigd**
- Geen SQL, geen Edge Function: alle kolommen van `calculatie_fotos` bestaan (Kolommen.csv). Documenten (PDF's) gaan níet mee bij dupliceren; dat is bewust buiten scope gelaten.

**Terugval**
- Mislukt het kopiëren bij dupliceren, dan is de kopie van de calculatie er gewoon zonder foto's (gedrag van vóór v4.93.0). Mislukt één foto, dan gaan de andere door en telt de melding de missers. Mislukt de rij na een geslaagde copy, dan wordt het bestand weer verwijderd zodat er geen wezen in Storage komen.

**Getest**
- Node-parse; div-balans 1356/1359 (+6/+6 t.o.v. v4.92.1, klopt met de nieuwe blokken).
- Runtime-test kern met nep-Supabase, 14 proeven groen: 3 foto's gekopieerd naar de doelmap met behouden extensie, volgorde loopt door vanaf startVolgorde, bijschrift/markeringen/vlag/calculatie_id in de rij, nieuw pad in de rij, teruggegeven foto-objecten gemapt, meldingstekst; copy-fout op één foto geteld en de rest gaat door; insert-fout → bestand weer verwijderd; geen bron; bron = doel doet niets.
- Runtime-test keuzelijst: eigen calculatie weg, zelfde klant eerst (ook met andere hoofdletters en een spatie), daarna op naam; knop Overnemen start uitgeschakeld; modal gaat open.
- Niet getest: in de browser. Controleer na deploy: (1) open je bewerkte kopie → Foto's-tab → Foto's overnemen uit… → origineel staat bovenaan en toont het juiste aantal; (2) Overnemen → foto's verschijnen achteraan met bijschriften en gebrekstippen, en zijn te openen (signed links); (3) verwijder één foto in de kopie en controleer dat het origineel zijn foto nog heeft; (4) ⎘ op een calculatie met foto's toont het vinkje met aantal, zonder foto's niet; (5) dupliceren met vinkje aan → kopie opent met de foto's; (6) in Supabase Storage staan de kopieën onder de map van de nieuwe calculatie-id.

## v4.92.1 — Fix: beurt-percentages gaan mee bij dupliceren (2026-10-16)

**Aanleiding**
- Gian 16-10-2026, direct na het testen van v4.92.0 in de browser: "de onderhoudsbeurten van het gekopieerde plan zijn niet hetzelfde als het origineel, geen bewerkingen van de beurten meegekopieerd". Fout van mij in v4.92.0: de beurt-scaling hangt aan id's van de bron-calculatie (`scaling.regels[regel-id]`, `scaling.stappen[stap-id]`, `scaling.staart[staartpost-id]`; regels 11505, 11642, 11743). Dupliceren geeft regels, stappen en staartposten nieuwe id's, dus de gekopieerde scaling verwees naar niets en elke regel/stap viel terug op de standaard 100% (regels 9644, 9656). Modus `algemeen` (`scaling.pct`) was wel goed.

**Gebouwd**
- `_dupCalcUitvoeren` bouwt naast de bestaande `regelIdMap` nu ook `stapIdMap` (oude stap-id → nieuwe; koppeling op `volgorde`, die bij de kopie gelijk is aan de positie in `r.stappen`, terugval op index) en `staartIdMap` (uit het resultaat van `_insertStaartCalcDB`). Alle drie gaan als `idMaps` mee naar `_dupOhpNaarCalc`.
- Nieuwe `_dupOhpVertaalScaling(scaling, idMaps, teller)`: diepe kopie van de scaling, vertaalt de sleutels van `regels`, `stappen` en `staart`; `pct` en overige sleutels ongewijzigd. Niet-vertaalbare id's (wezen, bijv. van een eerder verwijderde regel) vervallen en worden geteld in `uit.wezen`; een leeg geworden object wordt verwijderd zodat de beurt op de standaard valt in plaats van op een leeg object.
- Toast meldt het aantal weggelaten wees-instellingen.

**Niet gewijzigd**
- Geen SQL, geen Edge Function. Plan-, beurt- en externe-postmapping ongewijzigd.

**Getest**
- Node-parse, div-balans gelijk aan v4.92.0 (1350/1353).
- Runtime-test met stubs, 11 proeven groen: algemeen-pct ongewijzigd, per-regel vertaald inclusief 0%, staartingreep vertaald, per-stap vertaald, wees geteld en weggelaten, null-scaling → {}, zonder idMaps een losse diepe kopie, alleen-wezen → sleutel weg en pct blijft. Aparte test: stapIdMap koppelt correct op volgorde ook als Supabase de rijen door elkaar teruggeeft.
- Niet getest: in de browser. Controleer na deploy: (1) dupliceer de verzonden calculatie met plan; (2) open in de kopie een beurt in modus per regel: de percentages per regel gelijk aan het origineel; (3) idem per stap; (4) staartingreep (uit/aantal/bedrag) gelijk; (5) het beurtbedrag in de beurtenlijst gelijk aan het origineel (bij gelijke instellingen); (6) de toast noemt geen wezen, tenzij het origineel instellingen had voor regels die niet meer bestaan.

## v4.92.0 — Dupliceren neemt het onderhoudsplan mee (2026-10-16)

**Aanleiding**
- Gian 16-10-2026: "Ik heb een onderhoudsplan verzonden en wil een alternatief aanbieden zonder alles opnieuw te hoeven maken, op dit moment kan ik geen onderhoudsplan kopiëren he?" Klopte: een plan hangt één-op-één aan een calculatie (`_fetchOhpByCalc` met `maybeSingle`) en `dupCalc` raakte de plantabellen niet aan. Besluit (ask_user_input): dupliceer de calculatie mét plan (optie 1), niet meerdere plannen per calculatie (optie 2). Vinkje in de modal, standaard aan. Verschil in het alternatief zit alleen in het plan (looptijd, beurten, betaalmodel).

**Gebouwd**
- Dupliceer-venster: nieuw blok `dupCalcPlanWrap` met vinkje `dupCalcMetPlan` (standaard aan). `dupCalc` is async geworden en toont het blok alleen als de bron een rij in `onderhoudsplannen` heeft; de modal opent direct, de query loopt erachteraan. `_dupCalcStart` geeft `metPlan` door (alleen true als het blok zichtbaar was én het vinkje aanstaat).
- `_dupCalcUitvoeren(id, metKlant, metPlan)`: stap 6 na de meetstaat roept `_dupOhpNaarCalc(orig.id, fresh.id)` aan. De toast meldt het aantal beurten en externe posten dat meeging; rood als het plan niet meekwam.
- Nieuwe `_dupOhpNaarCalc(bronCalcId, doelCalcId)`: leest het bronplan via `_fetchOhpByCalc`, schrijft de kopie via `_saveOhpParams` met `id: null`, `status: 'concept'`, `settingsSnapshot: null`, `ligging: null`, `naam` + " (kopie)" als er een eigen naam stond (anders leeg, valt terug op de calc-naam die al "(kopie)" heeft). Daarna beurten via `_addBeurt` met `ingepland: false`, externe posten via `_addExtern`. Planbrief-keuzes: gerichte update van `offerte_config` met alleen de sleutel `brief` (witte lijst, diepe JSON-kopie); `nummer`, `geldigTot` en `offertedatum` gaan bewust niet mee.
- Welkomsttekst, RELEASE_HIGHLIGHTS en APP_VERSION bijgewerkt.

**Niet gewijzigd**
- Datamodel: één plan per calculatie blijft. Geen SQL, geen Edge Function; alle geschreven kolommen zitten al in `_mapOhpToDB`/`_mapBeurtToDB`/`_mapExternToDB`.
- Liggingsfoto gaat niet mee: `_ohpLiggingVerwijder` wist het storage-bestand, twee plannen die hetzelfde pad delen zouden elkaar kapotmaken.
- De gedupliceerde calculatie is concept en rekent live; het plan erbij ook (geen eigen snapshot). Dat is het bestaande gedrag van dupliceren.

**Terugval**
- Mislukt het aanmaken van het plan, dan bestaat de kopie van de calculatie gewoon (gedrag van vóór v4.92.0) en zegt de toast dat het plan niet meeging. Mislukt een losse beurt of externe post, dan gaan de andere door en telt de toast de missers.

**Getest**
- Node-parse van het scriptblok; div-balans +1/+1 t.o.v. live (1350/1353 vs 1349/1352).
- Runtime-test `_dupOhpNaarCalc` met stubs, 17 proeven groen: status/snapshot/ligging/calculatieId gereset, naam leeg blijft leeg en "Plan A" wordt "Plan A (kopie)", beurten met ingepland=false en id/planId gereset, externe post mee, offerte_config-update bevat alleen `brief` en richt zich op het nieuwe plan-id, geen bronplan → bron=false, plan aanmaken mislukt → geen beurten geprobeerd, één mislukte beurt geteld, zonder `_sb` niets.
- Niet getest: in de browser. Controleer na deploy: (1) ⎘ op een calculatie zonder plan toont géén vinkje; (2) ⎘ op de verzonden calculatie met plan toont het vinkje aan; (3) na "Zelfde klant" meldt de toast "Onderhoudsplan meegenomen als concept (N beurten …)"; (4) open de kopie, Onderhoudsplan-tab: status Concept, beurten en externe posten aanwezig, ligging leeg, planbrief-keuzes gelijk aan het origineel; (5) het origineel staat nog op Verzonden met zijn beurten; (6) vinkje uit → kopie zonder plan.

## v4.91.0 — Klimtoeslag alleen over hoofdgroep Buiten (of Binnen) (2026-10-14)

**Aanleiding**
- Gian 14-10-2026: "Ik heb een nieuwbouw calculatie en ik wil alleen op het buitenwerk klimtoeslag rekenen? Kan dat nu al?" Dat kon niet: een percent-staartpost rekende altijd over de arbeid van het hele project. Besluit (ask_user_input): grondslag op basis van de hoofdgroep die 'Buiten' heet, niet op de locatie van het verfsysteem.

**Gebouwd**
- Twee nieuwe grondslagen voor percent-staartposten: `arbeid_buiten` en `arbeid_binnen`, in het keuzemenu als "Arbeid — alleen hoofdgroep Buiten/Binnen". Een hoofdgroep telt mee als zijn naam het woord buiten resp. binnen bevat (hoofdletterongevoelig, `_hgIsLocatie`). Een hoofdgroep met beide woorden telt in beide mee.
- Doorgetrokken naar alle vijf rekenplekken: `calcStaart` (calc-tab, via nieuwe helper `_calcArbeidHoofdgroepen`, alleen actieve hoofdgroepen), `_extraUrenUitStaart` (werkdagen; `_calcDays` geeft nu `arbeidBuiten/arbeidBinnen` mee), `_ohpProjectRauw` + `_ohpStaartPost` (onderhoudsplan, inclusief regel-schaling), en de twee percent-plekken in `_calcTotalForArchive` (dashboard/archief/bevroren origineel).
- Nieuwe helper `_grondslagLabel` zet de tekst '% over …' op offerte, Yoobi-overzicht, staartlijst en bibliotheek om naar "arbeid buiten" / "arbeid binnen"; bestaande grondslagen onveranderd.
- Knop Controleer: zwaarte "controleer" als een percent-post over Buiten/Binnen rekent terwijl er geen actieve hoofdgroep met dat woord in de naam is (de post is dan € 0).
- Welkomsttekst en RELEASE_HIGHLIGHTS bijgewerkt.

**Niet gewijzigd**
- Bestaande staartposten en de bibliotheek (Klimtoeslag blijft standaard grondslag `arbeid`; keuze per post). Geen SQL: `grondslag` is een vrije tekstkolom in `staart` en `staart_lib` volgens de datadictionary. Geen Edge Function.
- Het onderhoudsplan-pad telde al nooit op actief-status van hoofdgroepen (het schaalt per regel); dat is zo gebleven.

**Getest**
- Node-parse van het scriptblok, div-balans gelijk aan live (1349/1352).
- Runtime-test met stubs (12 gevallen, allemaal goed): calc-tab 10% over 1600 arbeid = 160, alleen buiten = 100, alleen binnen = 60, inactieve hoofdgroep "Buiten garage" telt op de calc-tab niet mee; werkdag-uren over buiten-arbeid; onderhoudsplan inclusief regel-schaling 0,5; oude `t` zonder de nieuwe velden geeft 0 in plaats van een fout.
- Niet getest: in de browser. Controleer na deploy: (1) staart-venster toont de twee nieuwe opties; (2) op de nieuwbouw-calc klimtoeslag op "Arbeid — alleen hoofdgroep Buiten" zetten en het bedrag vergelijken met 10% van het arbeidstotaal van de hoofdgroep Buiten; (3) offerte-PDF toont "10% over arbeid buiten"; (4) dashboardtotaal gelijk aan het totaal op de kaart; (5) opslaan slaagt (als Supabase een CHECK-constraint op `grondslag` zou hebben, faalt het opslaan met een melding — dat is niet uit de datadictionary af te leiden).

## v4.90.0 — Houtrot-tarieven onder Instellingen (2026-10-12)

**Aanleiding**
- Gian 12-10-2026: tijdens de uitvoering houtrot tegenkomen, per foto kwantificeren en als opgave met foto's en bedrag per foto naar de klant, met akkoord. Besluit (ask_user_input): buitendienst vult het bedrag zelf in op de steiger; verzenden via de app met accordeerlink; vaste tarieflijst, overschrijfbaar; btw per opgave instelbaar (9/21). Bouwvolgorde in vier stappen; dit is stap 1.

**Gebouwd**
- Nieuwe tabel `houtrot_tarieven` via `sql/houtrot_01_tarieven.sql` (naam uniek, omschrijving, eenheid stuk/cm/dm/m/uur, prijs excl. btw, actief, volgorde; RLS en rechten volgens sjabloon; projectcontrole op het bestaan van `calculaties`; startlijst van vijf methodes met prijs 0; zes controleregels). Door Gian gedraaid, 6× GOED.
- Blok "Houtrot-tarieven" onder Instellingen, tussen Gebrek-prijzen en Data Beheer: tabel met per rij volgorde, naam, klanttekst, eenheid, prijs, actief en verwijderknop; elke wijziging gaat direct naar Supabase (`houtrotTariefWijzig`), met terugdraaien en melding bij een fout. Lege of dubbele naam wordt geweigerd. "+ Methode toevoegen" maakt een rij "Nieuwe methode" met volgorde max+10 en zet de cursor in het naamveld. Verwijderen vraagt bevestiging en adviseert niet-actief zetten. Laadt bij het openen van de Instellingen-tab, met Ververs-knop; ontbreekt de tabel dan staat de reden in het blok.
- Welkomsttekst en RELEASE_HIGHLIGHTS bijgewerkt.

**Niet gewijzigd**
- Berekeningen, offerte, de bestaande gebrek-prijs voor houtrot (v3.39.0) bij de stippen; die staat hier los van. Geen Edge Function. `oplevering.html` nog niet aangeraakt.

**Getest**
- SQL: pglast-parse; lokaal Postgres 16: projectcontrole stopt zonder `calculaties`, eerste run 6× GOED, tweede run idempotent (5 rijen blijven 5), `updated_at`-trigger, check-constraint op eenheid, anon permission denied, authenticated lezen/schrijven.
- App: node --check op het scriptblok, css-accolades 822/822, div-balans +6/+6 t.o.v. live (1349/1352), versie 4× aanwezig plus commentaaranker. Runtime in Node met mock Supabase en DOM, op code direct uit het gepatchte bestand gesneden: laden, renderen, prijs wijzigen, lege en dubbele naam geweigerd, niet-actief dimmen, toevoegen met unieke naam en volgorde, DB-fout terugdraaien, verwijderen, cache bij herladen, escaping van namen.
- Niet getest: in de browser zelf. Controleer na deploy dat het blok onder Instellingen de vijf startmethodes toont en dat een prijswijziging na Ververs blijft staan.

**Volgende stappen**
- Stap 2: houtrot-opgave en punten in `oplevering.html` (SQL `houtrot_02_opgaven.sql`), PDF downloaden. Stap 3: accordeerlink en mail (Edge Functions `offerte-accord` en `offerte-verzenden`, soort `houtrot`). Stap 4: klantpagina en bevestigingsmails.

## v4.89.0 — Calculatielijst standaard op Opname, eerstvolgende datum bovenaan (2026-10-08)

**Aanleiding**
- Gian 08-10-2026: "Kun je ervoor zorgen dat de lijst met calculatie gesorteerd wordt standaard op opname en dan de eerstvolgende datum bovenaan?" Besluit (ask_user_input): gewoon oplopend, verstreken datums óók bovenaan; geldt binnen elke statusgroep.

**Gebouwd**
- `_dashSort` startwaarde `{ key: 'opname', dir: 'asc' }` (was `{ key: 'gewijzigd', dir: 'desc' }`). De bestaande comparator zet lege opnamedatums al onderaan, dat is ongewijzigd. Kolomkoppen blijven klikbaar zoals voorheen.
- Welkomsttekst en RELEASE_HIGHLIGHTS bijgewerkt.

**Niet gewijzigd**
- Berekeningen, offerte, meetstaat, archieflijst per jaar. Geen SQL, geen Edge Function.

**Getest**
- Node-parse van het scriptblok, div-balans gelijk aan live (1343/1346), versie 5× aanwezig. Comparator runtime-getest met de nieuwe default: 6 okt > 10 okt > 14 okt > 24 okt > zonder datum.
- Niet getest: in de browser zelf — controleer na deploy dat het pijltje bij Opname op ↑ staat bij het openen van het dashboard.

## v4.88.0 — Naar Craft stuurt de werkbon mee als PDF onder het kopje Documenten (2026-10-05)

**Aanleiding**
- Gian 05-10-2026: "kunnen we de werkbon exporteren samen met de foto's en kozijntekenaar naar Craft in 1 druk op de knop?" en "kunnen we de pdf dan ook laten landen onder het kopje Documenten?" Eerder besluit (zelfde dag, ander gesprek): werkbon als los PDF-bestand, niet als tekst in het Craft-document.

**Gebouwd — app**
- `printWerkbon` gesplitst: `_werkbonHtml(c)` bouwt de HTML, `printWerkbon` print hem. Archiveren → Werkbon gedraagt zich hetzelfde.
- `_werkbonPdfBlob(c, voortgang)`: rendert de werkbon-HTML in een eigen onzichtbaar iframe met de echte `@media print`-regels (via `_accordPrintCss`), breekt te hoge wikkels (Materiaal totaal, Verf per verfsysteem, opbouw) open tot bouwstenen, stapelt die greedy op A4-vellen (1,5 cm marge, 3% speling), rastert elk vel met html2canvas (schaal 2, JPEG 0,85) en bundelt met pdf-lib. Eigen iframe omdat de print-CSS `body > header … display:none` bevat en in het hoofddocument de app zou wegklappen. Geeft Blob of null, gooit nooit, ruimt het iframe op.
- `craftNaarCraft`: derde stap na tekst en afbeeldingen. PDF > 8 MB wordt niet verstuurd (melding). Payload `{ documentId, bestanden: [{ base64, mime: 'application/pdf', fileName, kopje: 'documenten' }] }`. Bestandsnaam via `_werkbonPdfNaam`: "Werkbon <projectnaam> <dd-mm-jjjj>.pdf", zonder `\ / : * ? " < > |`. Slotmelding krijgt "· werkbon in Craft" / "· werkbon geweigerd door Craft" / "· werkbon-PDF kon niet gemaakt worden" / "· werkbon verstuurd, geen bevestiging van Craft" (oude Edge Function). Bij problemen een venster met de stappen die Craft terugmeldde. Mislukt de werkbon, dan zijn tekst en afbeeldingen al binnen en wordt de export toch gestempeld.
- Nieuwe helpers `_werkbonPdfNaam`, `_blobNaarDataUrl`, `_craftWerkbonMelding`, `_craftWerkbonProbleem`.

**Gebouwd — Edge Function `craft-werkvoorbereiding` v4** (los bestand `craft-werkvoorbereiding_v4_index.ts`, deployen via Supabase Dashboard → Edge Functions)
- Nieuw payloadveld `bestanden`; `vulBestanden` zoekt het kopje dat begint met het opgegeven woord (standaard "documenten") en plaatst het bestand erachter.
- Route A: `POST /upload` met de Content-Type van het bestand, zoals de foto's; daarna `PUT /blocks { id, fileName }` om de naam te zetten.
- Route B als A faalt: `POST /upload-link { fileName, contentType }` → `PUT` bytes naar de upload-URL → `POST /blocks { type: 'file', url, fileName, mimeType, position }`. Meerdere veldnamen voor de URL's worden geprobeerd.
- Elke stap meldt zijn status terug in `stappen` (upload, uploadLink, s3, blok, fileName), inclusief het ruwe Craft-antwoord bij falen, zodat uit één mislukte poging blijkt welke route werkt. Antwoord krijgt `versie: 4`.
- `norm()` strijkt nu ook een eventueel `#`-kopteken weg; bestaande matches veranderen niet.
- Tekst- en fotostappen ongewijzigd; het sjabloon blijft geweigerd.

**Niet gewijzigd**
- Berekeningen, offerte, meetstaat, Archiveren → Werkbon. Geen SQL.

**Getest**
- App: Node-parse, CSS 610/610, div-balans gelijk aan live, vijf ankers; 20 werkbon-runtime-tests (nu via `_werkbonHtml`) en 13 tests op naam en meldingen. `_werkbonPdfBlob` écht gedraaid in headless Chromium met de app-CSS en lokaal gehaalde html2canvas 1.4.1 / pdf-lib 1.17.1: 11 vellen uit een grote testcalc in 21 s zonder GPU, 2,2 MB, vellen bekeken (opmaak intact, vervallen delen grijs, breuken op bouwsteengrenzen), app-header na afloop ongemoeid.
- Edge Function: tsc-typecheck (alleen Deno-globals en een Uint8Array/BodyInit-typeklacht die ook op de ongewijzigde fotocode slaat); 7 tests op `vulBestanden` tegen een nagemaakte Craft-API: route A, route A faalt → route B, standaardkopje, kopje ontbreekt, kapotte base64, `norm`.

**Niet getest — en dat is de kern**
- Tegen de echte Craft-API. Of `/upload` een PDF accepteert, of `fileName` via PUT gezet kan worden en wat `/upload-link` precies verwacht en teruggeeft zijn AANNAMES uit de openbare Craft-API-documentatie. Eerste test na deploy: Naar Craft op een testduplicaat, slotmelding lezen; bij "geweigerd" het venster met `stappen` hierheen plakken.
- Snelheid en geheugen op de iPad bij een werkbon van 15+ vellen.

## v4.87.0 — Werkbon: vervallen delen van een vergrendelde calculatie blijven zichtbaar, doorgestreept met label (2026-10-05)

**Aanleiding**
- Gian 05-10-2026, als vervolg op v4.86.0: "geldt dus niet voor reeds geaccordeerde calculaties hè?" Gemeten in de code: de aan/uit-vinkjes blijven bewust werken op een vergrendelde calculatie (CSS-uitzondering `#calculatie.is-locked input.actief-toggle`, v3.11.0, "onderhandel-scenario's in geaccepteerde offertes"). Sinds v4.86.0 verdween een uitgezet deel daardoor ook van de werkbon van een geaccordeerde calc, zonder spoor. Gians keuze: niet de vinkjes op slot, maar de werkbon toont ze als vervallen.

**Gebouwd**
- `printWerkbon`: is de calculatie vergrendeld (`_isCalcLocked`: elke status behalve concept/afspraak), dan blijven uitgezette hoofdgroepen, onderdelen en regels op de bon staan, volledig (kop, hoeveelheid, uren, materiaaltabel) maar grijs en doorgestreept, met label "⊘ vervallen na akkoord" bij status geaccepteerd en "⊘ uitgezet, niet in offerte" bij gereed/verzonden/verloren. In concept/afspraak blijven uitgezette delen weg, zoals in v4.86.0.
- Vervallen delen tellen nergens mee: niet in uren per onderdeel en project, niet in materiaal per onderdeel en project, niet in "Verf per verfsysteem" en niet in "Verfsystemen — opbouw". Een vervallen onderdeel krijgt geen uren-/materiaalsubtotaal.
- Nieuwe print-CSS: `.wb-vervallen`, `.wb-strike`, `.wb-verval-label`.

**Niet gewijzigd**
- De vinkjes zelf en hun effect op het dashboardbedrag (`_syncCalcTotalToDB`). Offerte, calculatie-PDF, meetstaat. Geen SQL, geen deploy.

**Getest**
- Node-parse, CSS 610/610, div-balans gelijk aan live, scripttags 6/6, vijf ankers coherent. 20 runtime-tests op code uit het gepatchte bestand: concept/afspraak/geen status → weg en geen label; geaccepteerd/gereed/verzonden → zichtbaar met juist label, drie labels, totalen ongewijzigd (3,400 ltr), geen subtotaal voor vervallen onderdeel, recept-opbouw zonder vervallen groep; verloren → label uitgezet; geaccepteerd zonder uitgezette delen → geen label of wrapper. Daarnaast de werkbon-HTML met de echte app-CSS gerenderd in headless Chromium (print-media) en de screenshot bekeken: doorstreping, grijs en labels kloppen.

**Niet getest**
- Op de iPad/printer vanuit de app zelf (Archiveren → Werkbon op een geaccordeerde calc met een uitgezette regel).

## v4.86.0 — Werkbon: verf per verfsysteem per hoofdgroep, aan/uit-vinkjes tellen nu ook op de werkbon (2026-10-04)

**Aanleiding**
- Gian 04-10-2026: wil op de werkbon per hoofdgroep de totaal benodigde verf per verfsysteem zien, zodat hij bij de groothandel makkelijk per verfsysteem kan bestellen. De werkbon had materiaal per regel, per onderdeel en als projecttotaal per materiaalgroep, maar nergens de sleutel verfsysteem en nergens het niveau hoofdgroep (`printWerkbon`, live regel 16376–16514 van v4.85.1).
- Bijvangst, eerst als vermoeden uit code lezen en daarna gemeten met een Node-test op de code uit het live bestand: `printWerkbon` en `_aggregeerMateriaalVerbruik` controleerden niet op `_isActief`, en de uren gebruikten `calcOnderdeelTotalenOrigineel`/`calcProjectTotalenOrigineel` die alles meetellen. Synthetische calc met één uitgezette regel, één uitgezet onderdeel en één uitgezette hoofdgroep: projecttotaal grondverf 13,900 ltr waar 3,400 hoort, en de uitgezette hoofdgroep stond op de bon. De offerte filterde al sinds v3.84.2; de bestellijst op de werkbon kwam dus te hoog uit.

**Gebouwd**
- Nieuw blok "Verf per verfsysteem" onderaan de werkbon, tussen "Materiaal totaal voor project" en "Verfsystemen — opbouw". Per hoofdgroep: elk verfsysteem met totale hoeveelheid in de systeemeenheid, het aantal regels, en daaronder per materiaal het verbruik. Grootste systeem eerst. Basisverbruik zonder staat-toeslag, identiek aan de bestaande materiaaltabellen.
- Nieuwe helper `_aggregeerVerfPerSysteem(hoofdgroepen)`. Sleutel per systeem = `systeemId` + recept-handtekening van de stappen (bewerking, percentage, materiaalId, verbruik), zodat een regel met overschreven materiaal of percentage een eigen variant wordt, zoals bij `_groepeerUniekeVerfsystemen`. Regels met hoeveelheid 0 of zonder stappen tellen niet mee; een systeem zonder gekoppeld materiaal krijgt de melding "Geen materiaal aan de stappen gekoppeld".
- Werkbon volgt nu de aan/uit-vinkjes: uitgezette hoofdgroepen, onderdelen en regels staan er niet meer op en tellen niet mee in materiaal (per onderdeel, projecttotaal, nieuw blok) en uren (nu `calcOnderdeelTotalen`/`calcProjectTotalen`). Het blok "Verfsystemen — opbouw" volgt vanzelf, want dat wordt gevuld uit dezelfde loop.
- Keuzes van Gian: alleen een projecttotaal onderaan (niet ook een blok na elke hoofdgroep); bestaande materiaaltabellen per regel en onderdeel blijven staan.

**Niet gewijzigd**
- Berekening van verbruik, uren en prijzen. Calculatie-PDF, offerte, meetstaat (incl. "Project-totaal per regel-type"). Geen SQL, geen deploy.

**Getest**
- Node-parse van het inline script, CSS 607/607, div-balans gelijk aan live (verschil +3, als voorheen), scripttags 6/6, vijf ankers coherent. 13 runtime-tests op code direct uit het gepatchte bestand met synthetische calc: uitgezette hg/od/regel weg van de bon; grondverf projecttotaal 3,400; twee hoofdgroepen in volgorde; totalen per systeem (30 m² → 3,000/2,400 ltr; 40 m² → 10 ltr); sortering grootste eerst; variant bij afwijkend percentage; systeem zonder materiaal; lege calc; hoeveelheid 0; uren per onderdeel alleen actieve regels.

**Niet getest**
- In de browser/op papier: lay-out en pagina-afbreking van het nieuwe blok op een echte calculatie. Dat is de eerste stap na uitrol: Archiveren → Werkbon op een project met twee hoofdgroepen en één uitgezette regel.

## v4.85.1 — Naar Craft: beeldresultaat zichtbaar in de slotmelding, venster bij mislukte afbeeldingen (2026-10-02)

**Aanleiding**
- Gian 02-10-2026: de foto's komen niet in Craft aan. Na Naar Craft zag hij alleen "Werkvoorbereiding naar Craft gestuurd", niets over afbeeldingen. Oorzaak van die blindheid: `_toast` overschrijft de vorige melding meteen, dus "X van Y afbeeldingen in Craft" verdween binnen een milliseconde achter de slotmelding. Of de foto's wel of niet door Craft zijn aangenomen was daardoor niet vast te stellen. De PDF "Offerte compleet" van dezelfde calc toont de foto's wél, dus laden/omzetten in de browser werkt (zelfde `crossOrigin`, zelfde links).

**Gebouwd**
- Eén slotmelding met het beeldresultaat: "Tekst in Craft · 4 van 4 foto's, 2 van 2 kozijnen in Craft", of bij problemen "… (3 mislukt)", "geen afbeeldingen kunnen maken (5 in dossier, 5 mislukt)", "afbeeldingen verstuurd, geen bevestiging van Craft". Rood als er iets mis is, groen als alles klopt.
- `alert`-venster zodra niet alles lukt: per foto de reden uit de app (laadfout, geen link) en per afbeelding de status die Craft teruggaf, met eventuele foutmelding uit het antwoord. Zo is het op de iPad leesbaar zonder console.
- `_craftBouwFotos(c, diag)` vult een diagnose-object en haalt vlak voor het versturen álle fotolinks vers op (was: alleen de ontbrekende), zodat een verlopen link (1 uur geldig) geen stille oorzaak meer kan zijn.
- Nieuwe helpers `_craftBeeldStatussen`, `_craftBeeldMelding`, `_craftBeeldProbleem`.

**Niet gewijzigd**
- De verzending zelf (payload, Edge Function `craft-werkvoorbereiding`, stempel `craft_geexporteerd_op`). Geen SQL, geen deploy. De steigerroute gebruikt `_craftBouwFotos` niet en is ongemoeid.

**Getest**
- Node-parse, CSS 819/819, div-balans gelijk aan live (1332/1335), tien runtime-tests op de drie helpers (alles goed, Craft weigert, omzetten mislukt, leeg dossier, geen lijst terug, gemengd, kale getallen i.p.v. objecten).

**Niet getest**
- In de browser tegen Craft. Dat is precies de volgende stap: één keer Naar Craft drukken en de slotmelding of het venster lezen.

## v4.85.0 — Materiaalaandeel als stoplicht: groen ≤ 20%, oranje ≤ 30%, rood erboven (2026-10-02)

**Aanleiding**
- Gian na v4.84.0: het signaal krijgt te weinig aandacht. Gewenst: altijd zichtbaar, groen onder de 20%, oranje tussen 20 en 30, rode letters boven de 30%.

**Gebouwd**
- Constante `MAT_AANDEEL_KRITIEK = 0.30` en helper `_matAandeelKlasse` (is-ok / is-hoog / is-kritiek) naast `_matAandeel`.
- Regelkop toont het percentage altijd, gekleurd; ⚠ alleen bij oranje en rood. Totaalpaneel: dezelfde drie kleuren, vet.
- Grensgevallen: precies 20% is groen, precies 30% is oranje.

**Niet gewijzigd**
- Rekenbasis uit v4.84.0. Geen SQL, geen deploy.

**Getest**
- Node-parse, CSS 819/819, div-balans gelijk aan live, runtime-test van de drie standen (15,8 / 20,0 / 27,3 / 30,0 / 33,3%).

## v4.84.0 — Materiaalaandeel-check: ⚠ boven de 20% per regel en in het totaalpaneel (2026-10-02)

**Aanleiding**
- Vakregel uit de schilderspraktijk (Gian, 02-10-2026): van arbeid plus materiaal is hooguit 20% materiaal; in negen van de tien klussen klopt dat. Zit een regel erboven, dan is dat meestal een calculatiefout (eenheid, rendement, hoeveelheid). Eerste prijsgevoel-controle uit `controle_calculatie_offerte_spec.md` (laag 3), bewust los van de Controleer-knop.

**Gebouwd**
- Breuk materiaal verkoop / (arbeid + materiaal verkoop), grens `MAT_AANDEEL_MAX = 0.20` als constante. Helpers `_matAandeel` en `_matAandeelTitel` naast `calcRegelTotalen`.
- Regelkop: oranje `⚠ 27%` naast `mat. € …` zodra de regel boven de 20% zit; aanraken toont de rekenbasis. Arbeid per regel is incl. uurloon en staat-toeslag (zoals `calcRegelTotalen` al rekent), materiaal toeslagvrij.
- Totaalpaneel: regel "Materiaalaandeel (vakregel ≤ 20%)" onder Totaal materiaal, grijs eronder en oranje vet met ⚠ erboven. Arbeid incl. afrondingstoeslag zoals het paneel toont; alleen actieve regels via `calcProjectTotalen`.
- Buiten de breuk: opslagen klein materiaal, afval en ARBO, reis en staart. Geen ondergrens in bedrag. Niets wordt opgeslagen.

**Niet gewijzigd**
- Rekenkern, offerte, Controleer-lijst. Geen SQL, geen deploy.

**Getest**
- Node-parse, CSS 814/814, div-balans gelijk aan live, runtime-test breuk (6 gevallen). Praktijktest op iPad/iPhone door Gian.

## v4.83.0 — Betaalwijze altijd op de akkoordbevestiging van een onderhoudsplan (2026-10-01)

**Aanleiding**
- Plan Geurden 2026-2036 (betaalmodel Maandelijks), digitaal geaccordeerd 01-10-2026. Op de Akkoordbevestiging ontbrak de rij Betaling. Oorzaak: `_bouwGetekendePdfBytes` toonde de rij alleen bij een gevulde `betaalkeuze`, en die wordt uitsluitend gevuld als de klant moest kiezen (betaalmodel Beide). Bij Contant of Maandelijks bleef het vel stil. Ontwerpgat uit v4.51.0/v4.63.0, geen bug.
- Bij het lezen van de Edge Function `offerte-accord` bleek dat de GET sinds v4.51.0 al `betaalmodel` van het plan teruggeeft; de app las het nooit. Geen deploy nodig.

**Gewijzigd**
- Nieuw `_accordEffectieveKeuze(betaalkeuze, snapshot, planBetaalmodel)`: klantkeuze → in de snapshot bevroren betaalmodel → betaalmodel van het plan → niets. Alleen `contant`/`abo` tellen; `beide` zonder keuze geeft zoals voorheen niets.
- Aanmaken planlink (`_ohpAccordMaak`): `betaalmodel` gaat mee in `snapshot`, zodat een latere wijziging van het plan de bevestiging van een al getekend akkoord niet verandert.
- Klantpagina: banner "is geaccordeerd … met …", `_accordCtx.betaalkeuze` en de bedankzin direct na akkoord gebruiken de effectieve keuze (doorgegeven als `opts.betaalweg` aan `_accordWireActies`/`_accordVerstuur`). Terugval op `res.betaalmodel` uit de Edge Function dekt oude links, ook na de 30 dagen waarin de snapshot nog meekomt.
- App: archiefquery in het documentenvenster leest ook `snapshot`; archiefdownload, downloadknop en statuszin in het Accordeerlink-venster vallen terug op `plan.betaalmodel`.
- `_bouwGetekendePdfBytes` ongewijzigd; krijgt de effectieve keuze als `info.betaalkeuze`.
- Welkomstkop, in-app changelogparagraaf, `APP_VERSION`, `RELEASE_HIGHLIGHTS` en `SYSTEEM.md` (sectie 1 oktober 2026) bijgewerkt.

**Bewust niet**
- Geen SQL voor bestaande planlinks (besluit Gian 01-10-2026); de terugval op het plan dekt ze. Op het vel geen onderscheid tussen "klant koos" en "plan schreef voor".
- Akkoorden buiten de link om (mondeling/mail) hebben nog geen bevestiging.

**Getest**
- Node: parse van het scriptblok, CSS brace-balans (811/811), div-balans gelijk aan live (1331/1334). Acht runtime-tests op `_accordEffectieveKeuze` met synthetische `betaalkeuze`/`snapshot`/`betaalmodel` (klantkeuze gaat voor, bevroren snapshot, oude link met plan contant/abo, beide zonder keuze, snapshot `null` na 30 dagen, alles leeg, ongeldige waarden) plus de vel-regel. Niet getest in de echte omgeving: Geurden opnieuw downloaden en een nieuwe planlink aanmaken is aan Gian.

**Voor Gian**
- Geurden: plan openen → Accordeerlink → getekend exemplaar opnieuw downloaden; de rij Betaling "per maand" hoort er nu op te staan.

## v4.82.0 — Beurtnamen letterlijk in de offerte-bijlage van het onderhoudsplan (2026-10-01)

**Aanleiding**
- Plan van Gessel, gesplitste woning: beurt 2028 "Achter- en linkergevel" en 2031 "Voor- en rechtergevel". In de bijlage stond bij 2028 "Startonderhoudsbeurt", zodat de klant niet kon zien welk deel in welk jaar aan de beurt is. Oorzaak: twee bewuste keuzes uit v3.25.0 in `_renderOhpBijlage` — de eerste beurt kreeg altijd het label "Startonderhoudsbeurt" (`_labelVoor`), en `_ohpTypeLabel` zette namen met "controle"/"herschilder"/"tussen"/"inspectie" om naar een vast type en kapte de rest af op 22 tekens.

**Gewijzigd**
- `_labelVoor(b)`: de ingevoerde naam (getrimd) is leidend. Leeg naamveld → "Startonderhoudsbeurt" voor de eerste beurt, anders "Onderhoudsbeurt".
- `_ohpTypeLabel(naam)`: alleen nog terugval "Onderhoudsbeurt" bij een lege naam; geen typeherkenning, geen afkappen.
- Nieuw `_ohpKort(label, max=22)`: afkappen met "…", uitsluitend toegepast in de horizontale tijdlijn (smalle kolommen). Jaar-blokken §01, de eenmalig-zin in de hero, de jaartabel en de kozijnbijlage tonen de volledige naam.
- Welkomstkop, in-app changelogparagraaf, `APP_VERSION` en de versielijst bijgewerkt.

**Getest**
- Node: parse van het scriptblok, CSS brace-balans (811/811), div-balans gelijk aan live (1331/1334). Zeven runtime-tests op `_labelVoor`/`_ohpTypeLabel`/`_ohpKort` met synthetische beurten, waaronder lege naam op start- en latere beurt en een naam van 36 tekens.
- Niet getest: het rendergedrag van lange namen in de tijdlijn en jaar-blokken op iPad/print. Dat is aan Gian bij het plan van Gessel (2028 moet "Achter- en linkergevel" tonen).

**Niet meegenomen (apart)**
- Kop "Onderhoudsplan 2027-2032" versus "2026 — 2032" rechts op dezelfde pagina.

**Geen SQL, geen Edge Function.**

## v4.81.0 — Kozijntekening op een m²-regel wordt gesignaleerd (2026-09-27)

**Aanleiding**
- Simons | Binnenwerk: rij "Voordeurpui" (9,99 m¹ kozijnhout) hing aan `BG · Binnendeuren (m²)`. Een tekening-rij heeft `hCm = 0`, dus `_meetstaatRijTotaal` gaf 0,00 m² en het hout telde nergens mee. Daardoor had een loze onderdorpel geen prijseffect. Geen rekenfout in de tekenaar (`_kozijnOmtrekCm` getest: 1100 → 800 cm bij 300×250 met loze dorpel), maar een koppelfout die de app toeliet zonder melding. Ontstaat doordat `addMeetstaat` de calc-regel van de vorige rij overneemt.

**Nieuw**
- Helpers `_msRegelEenheid(ms)`, `_msTekeningOpNietM1(ms)` en `_msTekeningFoutTekst(ms)`: een rij mét tekening (niet auto) waarvan de regel geen m¹ is. Ontbrekende `systeemEenheid` geldt als m², net als in `_meetstaatRijTotaal`. Onbekende regel-id: geen melding.
- `renderMeetstaat`: zo'n rij krijgt class `ms-tek-fout` (oranje), een ⚠ met tooltip achter het totaal, en boven de tabel een banner met het aantal en de rijnummers. De regel-dropdown van een rij met tekening toont alleen m¹-regels; de huidige regel blijft erbij met "— telt niet mee" als hij fout staat.
- Tekenaar: `_kozijnRegelWaarschuwing(ms)` vult `#kozijnRegelWaarschuwing` bovenin het venster bij openen, ook voor een verse rij zonder tekening. `saveKozijnTekenaar` geeft bij Klaar een toast als de rij fout hangt; Klaar blokkeert niet (bewuste keuze, geen optie 3).
- Auto-regels (`vulling_auto`, `roeden_auto`) uitgezonderd: die horen op m².

**Getest**
- CSS brace-check, JS-parse van alle scriptblokken, div-balans (zelfde +2/+2 als de toegevoegde banner-divs), zeven runtime-tests op de helpers in Node met synthetische regels. Niet getest: het rendergedrag in de browser en op de iPad; dat is aan Gian bij Simons | Binnenwerk (rij 22 moet oranje worden, rij 23 niet).

**Geen SQL, geen Edge Function.**

## v4.80.1 — Fout bij taak opslaan zichtbaar; fix bron_ref (2026-09-26)

**Gerepareerd**
- De spiegel-trigger gaf `column "bron_ref" is of type uuid but expression is of type text` (live getest door Gian): `taken.bron_ref` is een uuid, de functie gaf hem als text. `calctaken_02_fix_bron_ref.sql` vervangt alleen de functie en vult de mislukte todo alsnog; `calctaken_01_spiegel.sql` is met dezelfde fix bijgewerkt voor wie het script later nog eens draait.
- `_updateTodoDB` slikte een databasefout in (`_sbQuery` waarschuwt alleen in de console). Nu een toast "Taak opslaan mislukt: …". Daardoor was de triggerfout in de app onzichtbaar.

**Getest**
- SQL opnieuw in lokale Postgres, nu met `bron_ref uuid` en `crmtaskid` in de nabootsing: spiegel, afvinken beide kanten, cascade, herhaald draaien.
- Les: mijn nabootsing had `bron_ref text`, dus de test kon deze fout niet vangen. De kolomtypes van `taken` zijn nu wel bekend voor bron_ref (uuid) en bron_kenmerk (text).

## v4.80.0 — Calculatie-taken gespiegeld naar de Takenapp (2026-09-26)

**Nieuw**
- Elke taak in het blok Notities, taken en foto's met tekst krijgt een spiegelrij in `taken` (`bron='calculatie'`, Gian, vandaag 09:00). Tekst wijzigen, afvinken, heropenen en verwijderen werken door; afvinken in de Takenapp werkt terug naar de calculatie. Lege taken worden niet gespiegeld; bestaande taken van vóór de SQL ook niet (besluit Gian).
- Kopje "Taken — staan ook in de Takenapp" in het blok.

**Technisch**
- De koppeling zit volledig in de database (`calctaken_01_spiegel.sql`): trigger `trg_todo_spiegel` op `todos` (functie `todo_spiegel_naar_taken`, SECURITY DEFINER) en trigger `trg_taak_spiegel` op `taken` (functie `taak_spiegel_naar_todo`). Sleutel is `(bron='calculatie', bron_kenmerk = todo-id)`, `bron_ref` = calculatie-id; geen aanname over het type van `taken.id`. Beide kanten schrijven alleen bij een echt verschil.
- `taken_bron_check` en de policies lezen/bijwerken/verwijderen krijgen `calculatie`; `taken_aanmaken` niet (spiegels komen uit de trigger).
- App: `_herlaadTodos(c)` in `openCalc` voor een al geladen calc, zodat vinkjes uit de Takenapp direct zichtbaar zijn.

**Getest**
- SQL in lokale Postgres 16: leeg → geen spiegel; tekst → spiegel; tekst wijzigen; afvinken en heropenen in beide richtingen; leegmaken → spiegel weg en terug; todo verwijderen; cascade via calculatie; script herhaald.
- App: parse/braces/div-balans, runtime-test `_herlaadTodos`.
- Nog niet in de echte omgeving: de exacte kolomset van `taken` (klantnaam, vandaag, voltooid_op) is uit `taken.html` en `offerte-herinnering` afgeleid, niet uit een query. Faalt de insert, dan zegt de foutmelding bij het typen van een taak in de app welke kolom.

## v4.79.0 — Kopblokken inklapbaar, bcc op de offertemail (2026-09-26)

**Nieuw**
- Project en planning, Klant en adres en Offerte-instellingen hebben een klikbare kop met pijltje en samenvatting (project: naam · opname · deadline; klant: naam · woonplaats · klanttype; offerte: nummer · offertedatum · geldig tot). Dicht bij het openen van een calculatie, open bij een nieuwe calculatie zonder naam en klant. Binnen dezelfde calculatie blijft de gekozen stand staan, ook na een re-render.
- Edge Function `offerte-verzenden`: elke offerte- en planmail gaat in bcc naar administratie@ernes.nl (`MAIL_BCC`). Eén regel in `sendMail`; verder ongewijzigd.
- Edge Function `offerte-herinnering`: de herinnering en de verlopen-mail (offerte én plan) gaan ook in bcc naar administratie. `sendMail` kreeg een vierde parameter `bcc` (standaard uit); het interne seintje naar info@ blijft zonder bcc.

**Technisch**
- Inklappen via CSS (`.kblok-wrap.dicht > .kblok { display:none }`), niet door de inhoud weg te laten: de projectvelden staan als vaste HTML en worden elders op id gelezen en gevuld. Het projectblok is statisch omhuld met `#kw_project`; Klant en adres en Offerte-instellingen krijgen hun wrap in `renderOfferteBlok` via `_kblokKopHtml` en `_kblokWrap`.
- Stand in `_kblokDicht` (sessie), reset per calculatie-id in `_kblokResetVoorCalc` (aangeroepen in `renderCalcStructuur`). `kblokToggle`, `_kblokToepassen`, `_kblokSamenvattingen` (leest `data.calc` en `offerteConfig`, niet de velden), `_kblokDatumKort`. Een losse `change`-listener ververst de projectkop na blur.
- Geen SQL.

**Getest**
- CSS-braces, node-parse, div-balans. Runtime met stub-DOM: bestaande calc dicht en samenvattingen exact, toggle blijft staan bij re-render, nieuwe calc open, wissel naar andere calc weer dicht, geen calc leeg.
- `offerte-verzenden` en `offerte-herinnering`: `deno check`. Nog niet in de echte omgeving: of de bcc daadwerkelijk aankomt (te zien bij de eerstvolgende offertemail resp. herinnering).

## v4.78.0 — Steigeraanvraag vanuit de calculatie (2026-09-26)

**Nieuw**
- Knop **Steiger aanvragen** in de calc-kop naast Naar Craft. Venster met werkadres ter controle, aanpasbare standaardtekst en de foto's uit het klusdossier als aanvinkbare thumbnails (standaard uit, link "Alles aanvinken"). Blokkeert met een melding als het steigerbouweradres of het werkadres (straat, huisnummer, postcode, woonplaats) ontbreekt. Werkt in elke status.
- Na versturen wordt de knop groen met datum en tijd (`calculaties.steiger_aangevraagd_op`); opnieuw sturen vraagt eerst bevestiging.
- Instellingen: nieuwe sectie **Steigerbouwer** met het e-mailadres (`data.settings.steigerEmail`).
- Nieuwe Edge Function `steiger-aanvraag`: leest ontvanger en calculatie server-side, mailt via Resend met bcc administratie@ernes.nl en de foto's als bijlage, stempelt de calculatie en zet een taak `bron='steiger'` voor Gian op +7 dagen 09:00.

**Technisch**
- Functies: `steigerAanvragen`, `_steigerRender`, `_steigerThumbsLaden`, `_steigerVerstuur`, `_steigerCall`, `_steigerWerkadres`, `_steigerStandaardtekst`, `_steigerKnopBijwerken`, `closeSteigerModal`; constante `STEIGER_FN_URL`. Foto's via `_signFotoUrls` + `_craftFotoDataUrl` (gebrekstippen erop), base64 zonder data-prefix.
- `_mapCalcHeaderFromDB` leest `steiger_aangevraagd_op`; bewust niet in `_mapCalcHeaderToDB`.
- SQL `steiger_01_kolom_en_bron.sql`: kolom + uitbreiding `taken_bron_check` (leest de bestaande lijst uit `pg_constraint`). `steiger_02_policies.sql`: `taken_lezen`, `taken_bijwerken`, `taken_verwijderen` met `steiger`; `taken_aanmaken` bewust niet (alleen Edge Function). Lokaal getest met RLS aan.

**Getest**
- Node-parse, CSS-braces, div-balans. Runtime: werkadres zakelijk/particulier/onvolledig, standaardtekst, render met en zonder foto's en met eerdere verzending.
- Edge Function: `deno check` + mocktest (zeven gevallen). SQL: lokale Postgres 16, idempotent.
- Nog niet in de echte omgeving: Resend-bijlagen en het invoegen in `taken` door de functie.

## v4.77.0 — De offertedatum vraagt om vandaag bij het aanmaken van een link

### Wat er nu kan

Aanleiding: offerte 260112 (De Vreede-Ernes). De accordeerlink werd op 23 september gemaakt, maar het document droeg de offertedatum 11 september, de dag waarop de calculatie was begonnen. De offertedatum wordt éénmalig gezet en schuift daarna niet mee; alleen bij een herziening (versievraag sinds v4.14.3) ging hij naar vandaag.

Nu kijkt de app bij het aanmaken van een **eerste** accordeerlink of de offertedatum gelijk is aan vandaag. Zo niet, dan komt er een vraag met de huidige datum, de datum van vandaag en de nieuwe geldig-tot erbij. OK zet de offertedatum op vandaag en geldig-tot op de norm voor het klanttype (particulier 21, zakelijk 30, VvE 180 dagen). Annuleren laat alles staan. De aanpassing gebeurt vóór het bouwen van de PDF, zodat het bevroren exemplaar en de snapshot (geldigTot voor de opvolging) de nieuwe datums dragen. Is de herzieningsvraag gesteld, dan komt deze vraag niet: OK daar zet de datum al op vandaag, Annuleren daar is expliciet "datum ongewijzigd".

Let op: een handmatig ingekorte of verlengde geldig-tot springt bij OK terug naar de norm, net als bij een herziening.

### Hoe het onder de kap zit

- Nieuwe functie `_accordOffertedatumNaarVandaag(c, vraagFn, vandaagIso)` vlak boven `_accordNieuweLink`. Past `c.offerteConfig` in het geheugen aan en geeft `true` terug bij een wijziging; `vraagFn`/`vandaagIso` zijn injecteerbaar voor de test (standaard `confirm` en `_offIsoVandaag`).
- In `_accordNieuweLink`: vlag `_herzieningGevraagd` wordt `true` in de bestaande `_gereageerd`-tak. Na het herzieningsblok, als de vlag `false` is: aanroep, bij `true` opslaan in `calculaties.offerte_config` en `renderOfferteBlok()`; alles in try/catch zodat een storing de linkaanmaak niet blokkeert.
- Test: Node-parsecheck en div-telling (gelijk aan v4.76.0); logica in isolatie met zes gevallen (al vandaag → geen vraag; OK consument/zakelijk/VvE; Annuleren laat staan; lege config). Nog niet in de echte omgeving getest op het moment van schrijven.
- Geen SQL, geen Edge Function, geen RLS-wijziging.

## v4.76.0 — BTW-tarief per calculatie en per staartpost (werk van derden)

### Wat er nu kan

Aanleiding: het restaurant van de Bokkerijder. Het schilderwerk aan een pand dat niet (voor meer dan de helft permanent) bewoond wordt valt onder 21% BTW, terwijl de instelling op 9% staat voor woningen ouder dan twee jaar. Tot nu toe was er één globaal percentage; de enige uitweg was de instelling tijdelijk omzetten, met alle niet-vergrendelde calculaties als bijvangst.

Nu staat bij **Klant en adres** een keuze **BTW-tarief**: Volg instelling (toont het actuele percentage), 9% woning, of 21% niet-woning/zakelijk. De keuze gaat op slot bij een vergrendelde calculatie, net als de andere prijsbepalende velden.

Daarnaast kan een **staartpost een eigen tarief** krijgen (in het bewerkvenster van de post en van een template in de bibliotheek). Zo'n post is werk van derden, bijvoorbeeld een onderaannemer die ander werk doet dan schilderen. Gians regel: het bedrag gaat één-op-één in de offerte, zonder risico-opslag, en draagt zijn eigen BTW. De opslag rekent over de rest zoals altijd. In de staartlijst staat "BTW 21%" achter de naam; op het Yoobi-hulpdocument staat "(derden, BTW 21%)".

Staan er twee tarieven in één calculatie, dan tonen de kaart, het interne print, de klantofferte (HTML en PDF) en het Yoobi-hulpdocument per tarief een BTW-regel met de grondslag erbij ("BTW 9% over € 11.550,00", "BTW 21% over € 1.000,00"). Op de klantofferte krijgt de derden-regel het tarief tussen haakjes. Bij één tarief blijft de weergave exact zoals voorheen.

Een derden-post kan niet "in prijs" worden verwerkt: het vinkje gaat uit en op slot zodra een tarief gekozen is, en de rekenroutes en DB-mappers dwingen dat ook af voor oude data.

### Hoe het onder de kap zit

- Drie nullable kolommen, zie `calculaties_btw_01_kolommen.sql`: `calculaties.btw_pct_override`, `staart.btw_pct`, `staart_lib.btw_pct`. Null = volg het niveau erboven. Mappers `_mapCalcHeaderFromDB/ToDB`, `_mapStaartFromDB` (gedeeld), `_mapStaartToDB` (lib), `_mapStaartCalcToDB` (calc).
- Rekenkern (nieuw blok vóór `calcStaart`): `_calcBtwPct(c, sett)` (override vóór instelling, terugval 21), `_isDerdenPost(p)`, `_derdenTotaal(staart, bedragFn)`, `_btwVerdeling(exBtw, c, sett, staart, bedragFn)` → `{ basisPct, regels[{pct, grondslag, btw}], btw, totaal, gemengd, derdenTot }`. Basisgrondslag = exBtw min derden-posten; een derden-post op hetzelfde tarief als de calculatie versmelt in één regel.
- Vijf rekenroutes gaan door die kern en rekenen identiek: `renderTotals` (kaart), `printCalc` (intern), `_berekenOfferteCijfers` (klantofferte, prijstabel HTML `bouwBijkomendEnTotaal` en pdfmake `bijkomendEnTotaalContent`, en via `_calcTotaalGetoond` het lijstbedrag), `printOfferteYoobi`, `_calcTotalForArchive`. In elke route: `winst = (directe − derdenTot) × winst%`; zichtbare derden-rij = `calcStaart(p) × 1` in plaats van `× winstFactor`.
- `_berekenOfferteCijfers` geeft extra terug: `btwPct`, `btwRegels`, `btwGemengd`; `staartZichtbaarRows[].btwPct`. `_calcTotaalGetoond` geeft `btwRegels` door aan de kaart.
- UI: dropdown in `_renderKlantAdres`-blok (klasse `lock-keep`), `updBtwOverride(v)`; select `#staartBtw` in het staartvenster, `updateStaartFields()` schakelt `#staartVerstop` uit bij een tarief, `saveStaart()` zet `verstopInEenheidsprijs=false` bij een tarief, `addStaartFromTpl()` neemt `btwPct` van het template over.
- Onderhoudsplan: `_ohpBronCalcBtw()` gebruikt nu `_calcBtwPct(calc, sett)`, dus de calculatie-override komt door in het plan. De beurtberekening kent echter nog één BTW-factor per beurt (`_ohpBtwFactor`); een derden-post op een afwijkend tarief wordt daar nog niet apart belast. **Bekend gat**, aparte chat.
- Test: Node-parsecheck, brace/tag-balans, rekenkern in isolatie met vijf gevallen (alles 9, alles 21, mix, zelfde tarief, twee derden-tarieven) plus invarianten (grondslagen sommeren tot exBtw; geen opslag over derden). Nog niet in de echte omgeving getest op het moment van schrijven.
- Geen wijziging aan RLS: de tabellen volgen "ingelogd mag alles".

## v4.75.0 — Deuronderkant behandelen, plus fix gebrek-telling bij uitgezette gevels

### Wat er nu kan

Het normenboek zegt niets over de onderkant van deuren, terwijl dat apart werk is (deur uit de hengsels, kale of aangetaste onderkant behandelen, terughangen). Boven- en zijkanten zitten vermoedelijk in de m²-minuten van de deur. Daarom, in de lijn van de gebrek-herstelposten: in Instellingen staat nu bij de gebrek-prijzen een vast bedrag "Deuronderkant behandelen (€ / deur)". In de kozijn-tekenaar krijgt elk vak van het type Vulling een vinkje "Onderkant behandelen (deur)", met het ingestelde bedrag erachter. Vink je het aan, dan verschijnt automatisch de staartpost "Deuronderkant behandelen" (aantal deuren × bedrag), die meetelt in de werkdagen. Het aantal is de som van de vinkjes × het aantal van het kozijn, alleen voor kozijnen in gevels die aan staan. Vinkjes weg of bedrag op 0 → post weg. De voet van de tekenaar en de kozijnen-PDF vermelden "Onderkant behandelen: n deuren". Werkt voor buiten- en binnendeuren; het ronde raam heeft geen vinkje.

Fix erbij: de gebrek-herstelposten (houtrot, scheur, kit, loszittende verf) telden stippen van álle tekeningen, ook van uitgezette gevels. Nu tellen alleen tekeningen mee in gevels die aan staan, en de aan/uit-knoppen werken de posten meteen bij.

### Hoe het onder de kap zit

- Instellingen: `data.settings.deurOnderkantPrijs` (default 0, gaat mee in het JSON-blok van `app_settings`), veld `#setDeurOnderkantPrijs`, `updDeurOnderkantPrijs()`.
- Tekenaar: vinkje in het vak-vulblok, `_kozijnSetOnderkant(path, aan)` zet `node.onderkant`; `_kozijnDeurOnderkanten()` telt vullingen met vinkje; tekening krijgt `deurOnderkanten` (per kozijn, zonder aantal). Deep copy bij dupliceren en kopiëren neemt het vinkje mee.
- Staart: `_telDeurOnderkanten()` (× aantal, met `_msTeltMee`) en `_syncDeurOnderkantPost()`, aangeroepen uit `_syncGebrekToeslagen()`. Post: `type 'eenheid'`, `eenheid 'deur'`, `teltInWerkdagen true`, gemerkt met `gebrekType 'deur_onderkant'` in de bestaande kolom `gebrek_type`. Geen SQL.
- `_telGebreken()` slaat tekeningen over waarvoor `_msTeltMee()` false is. `toggleHgActief`, `toggleOdActief` en `toggleRegelActief` roepen `_syncGebrekToeslagen()` aan.
- PDF (html en pdfmake): regel "Onderkant behandelen: n deur(en)" onder de vullingen.
- Getest (node, synthetische data): dubbele deur met één vinkje → tekening 1, voet "2 deuren" bij aantal 2; paneel toont vinkje met prijs, per vak apart; sync: houtrot 2×30 en onderkant 2×45 (uitgezette gevel telt niet), ongewijzigd = 0 db-acties, gevel aan → beide 3, prijs 0 → post verwijderd. Niet getest: browser.

### Wat je moet doen

1. `index.html` en `CHANGELOG.md` uploaden.
2. Instellingen → Gebrek-prijzen: bedrag per deur invullen.
3. In een testcalculatie een deur tekenen (vak type Vulling, gekoppeld aan een m²-regel), "Onderkant behandelen" aanvinken, Klaar: controleer de staartpost (aantal × bedrag), dat de werkdagen stijgen, en dat de post verdwijnt als je het vinkje uitzet of de gevel uitzet. Bij Troost: kijk of de houtrotpost nu lager is dan voorheen (de stippen van de uitgezette gevels vallen weg).

## v4.74.1 — Fix: kozijn-tekeningen volgen de aan/uit-knoppen

### Wat er nu kan

Zet je een gevel (onderdeel) of hoofdgroep uit met de rode knoppen, dan liet het klantdocument die gevel al weg, maar de bijlage "Kozijn-tekeningen" toonde nog alle tekeningen, ook van de uitgezette gevels. Dat vertroebelde voor de klant wat wel en niet in de prijs zit (gemerkt bij de offerte Troost). Nu tellen in de bijlage, de accordpagina, het Archiveren-venster en de doorlopende PDF alleen kozijnen mee waarvan de calc-regel, het onderdeel en de hoofdgroep aan staan. Zet je de gevel weer aan, dan komen de tekeningen terug. De telling in de kop van de bijlage klopt weer. Je eigen Meetstaat-tab toont alles. Een kozijn zonder regelkoppeling, of met een regel die niet meer bestaat, blijft zichtbaar: daar valt niets over te oordelen en stil verbergen is erger.

### Hoe het onder de kap zit

- Nieuw `_msTeltMee(c, ms)` naast `_isActief()`: zoekt de calc-regel van de meetregel in de meegegeven calculatie en eist `_isActief` op hoofdgroep, onderdeel en regel. `_kozijnenVoorDocument(c)` combineert dat met "heeft een tekening".
- Toegepast op de zes verzamelplekken: `renderOfferteBlok` (vinkje), `_craftBouwKozijnen` (accordpagina), `openArchiveerModal`, `printKozijnen`, `_bouwOfferteCompleetDocDef`, `printOfferteCompleet`. Het Meetstaat-overzicht "Getekende kozijnen" is bewust ongewijzigd.
- Geen SQL.
- Getest (node): filter met acht meetregels over een uitgezet onderdeel, een uitgezette regel, een uitgezette hoofdgroep, ongekoppeld, verwijderde regel en een regel zonder tekening: precies de vier verwachte tekeningen blijven over. Niet getest: browser.

### Wat je moet doen

`index.html` en `CHANGELOG.md` uploaden. Bij Troost: kozijnen-PDF of Offerte + bijlagen openen en controleren dat alleen de twee aangezette gevels erin staan en de telling in de kop klopt. Voor een bestaande accordeerlink even een nieuwe maken; het snapshot van de oude bevat nog alle tekeningen.

## v4.74.0 — Diktekanten van draairamen volgens het normenboek

### Wat er nu kan

Het Tijdnormenboek (blz. 34) telt bij een draairaam de diktekanten: draait het raam naar de schilder toe, dan boven-, onder- en één zijkant; draait het van de schilder af, dan alleen één zijkant. De tekenaar deed dat tot nu toe grof: draai buiten telde de hele omtrek dubbel, draai binnen kreeg niets extra. Nu telt elk raamtype 1× de omtrek als raamhout en komen de diktekanten er als eigen deel bij: naar de schilder toe = omtrek min één zijkant, van de schilder af = één zijkant (de langste rechte zijkant van het vak). Of de schilder buiten of binnen staat volgt uit de hoofdgroep van de calc-regel waar het kozijn aan hangt (naam bevat "binnen" → binnenwerk, anders buitenwerk); geen schakelaar per tekening. Een rond draairaam is een kantelraam: halve omtrek, ongeacht de kant. Vaste ramen, vast glas en vullingen krijgen geen diktekanten. De voet toont "diktekanten x,xx" en "buitenwerk/binnenwerk (uit hoofdgroep)"; regel en kozijnen-PDF tonen de uitsplitsing. Bestaande tekeningen veranderen pas bij openen en Klaar; een draai-buiten-raam van 100×150 gaat dan van 10,00 naar 8,50 m¹ raamhout+kanten, een draai-binnen-raam van 5,00 naar 6,50.

### Hoe het onder de kap zit

- `_kozijnRamenCm()` en `_kozijnRondRamenCm()`: draai_buiten van 2× naar 1× omtrek.
- Nieuw `_kozijnGeschilderdVan()` (hoofdgroepnaam via `_allCalcRegels()` van de calc-regel van `data.calc.meetstaat[_kozijnEditIdx]`), `_kozijnZijkantCm(pts)` (langste rand met |dx| ≤ 2% van |dy|, terugval bbox-hoogte; punten zijn `[x, y]`), `_kozijnDiktekantenCm()`.
- `_kozijnTotaalCm()` telt diktekanten mee; tekening krijgt `m1Delen.diktekanten` en `geschilderdVan`; voet, PDF (html en pdfmake) tonen het deel.
- Geen SQL.
- Getest (node, synthetische data): rechthoek 100×150 in vier combinaties (draai buiten/binnen × buiten-/binnenwerk: 3,50 / 1,50 / 1,50 / 3,50), vast en glas 0, schuin enkel (omtrek 4,14 − zijkant 1,20 = 2,94), boog (4,97 − 1,20 = 3,77), gesplitst kozijn met één draaivak (3,00), rond Ø70 kantelraam 1,10, tekening-JSON en voettekst. Niet getest: in de browser.

### Wat je moet doen

`index.html` en `CHANGELOG.md` uploaden. Controleer in een testcalculatie: een draairaam onder hoofdgroep Buiten toont "diktekanten" in de voet met "buitenwerk (uit hoofdgroep)", hetzelfde raam onder een hoofdgroep met "binnen" in de naam wisselt van 3 naar 1 kant, en de kozijnen-PDF toont het deel.

## v4.73.0 — Roeden naar een eigen regel in de kozijn-tekenaar

### Wat er nu kan

Glasroeden hebben in het Tijdnormenboek (blz. 37) een eigen kolom met minuten per meter, die afwijkt van raamhout. Tot nu toe telden roeden gewoon mee in het kozijntotaal, tegen het tarief van de kozijn-regel. Nu kun je in de tekenaar bij de roeden een m¹-regel kiezen ("Roeden naar regel", bijvoorbeeld een regel met het verfsysteem Glasroeden buiten). De roedenmeters gaan dan uit het kozijntotaal en verschijnen als automatische regel "… · roeden (auto)" direct onder het kozijn in de meetstaat, gekoppeld aan die regel, net als de deur-m². Aantal en factor van het kozijn werken door. Kruis en spaken van het ronde raam zijn ook glasroeden en volgen dezelfde keuze (ze heten in de voet nu "roeden" in plaats van "tussenwerk"; het totaal is gelijk). Zonder keuze verandert er niets: roeden blijven in het kozijntotaal, met een grijze melding in de voet. Voet, galerij, kozijnen-PDF en accordpagina tonen het kozijn-m¹ en de roeden als twee posten naast elkaar, met de naam van de roeden-regel. Dupliceren en kopiëren naar een andere gevel nemen de koppeling mee (op regelnaam, zoals bij vullingen). Bestaande tekeningen veranderen pas als je ze opent, een regel kiest en op Klaar tikt.

### Hoe het onder de kap zit

- `_kozijnRoedenCm()` telt nu ook rond (kruis 2×d, spaken n×r); `_kozijnMembersCm()` geeft voor rond 0. `_kozijnTotaalCm()` laat roeden weg als `_kozijnRoedenRegelId()` een geldige m¹-regel oplevert.
- Nieuw: `_kozijnM1Regels()`, `_kozijnRoedenRegelId()`, `_kozijnSetRoedenRegel()`, `_kozijnRoedenRegelSelectHtml()`. Keuzelijst in het vak-roedenblok (als het vak roeden heeft) en in het rond-paneel (bij kruis/spaken).
- Tekening krijgt `roedenRegelId` en `roedenM1` (excl. aantal); `omtrekM1` en b-veld zijn zonder roeden als gekoppeld; `m1Delen.roeden` blijft de fysieke lengte.
- `_vullingDoelenPerTekening()` levert nu ook doelen `bron:'roeden_auto'` (hCm 0, bCm = roedenM1 × 100 × aantal × factor); `_syncVullingMeetstaat()` en `_herordenVullingMeetstaat()` werken generiek via nieuwe `_isAutoMs()`. Alle plekken die `bron === 'vulling_auto'` toetsten gebruiken `_isAutoMs`.
- `kopieerKozijnNaarActief()` hermapt `roedenRegelId` op regelnaam. PDF (html en pdfmake) en galerij tonen roeden als eigen post bij een gekoppelde tekening.
- Geen SQL: constraint-query op `meetstaat` toonde alleen PK en twee FK's, geen check op `bron`.
- Getest (node, synthetische data): rechthoek 100×150 met 2×3 roeden (3,50 m¹ roeden, totaal 8,50 → 5,00 gekoppeld), ongeldige m²-regel wordt genegeerd, rond Ø70 kruis (1,40 roeden), tekening-JSON, voet met en zonder regel, rond-paneel toont keuzelijst, sync: aanmaken, ongewijzigd = 0 db-acties, aantal 2→3 geeft bCm 280→420, koppeling weghalen verwijdert de auto-regel. Niet getest: in de browser.

### Wat je moet doen

1. Verfsystemen "Glasroeden buiten" en "Glasroeden binnen" (m¹) aanmaken met de minuten van blz. 37 en als calc-regel in de calculatie zetten.
2. `index.html` en `CHANGELOG.md` uploaden.
3. Een kozijn met roeden openen, "Roeden naar regel" kiezen, Klaar: controleer dat het kozijntotaal daalt met de roedenmeters, dat er een grijze auto-regel onder staat met dezelfde meters × aantal, en dat de kozijnen-PDF beide posten toont.

## v4.72.0 — Compacte meetregels op de iPad

### Wat er nu kan

In de kaartweergave (schermen smaller dan 1024 px, dus de staande iPad) was elke meetregel zes stroken hoog met een hoofdletterlabel boven elk veld. Nu zijn het twee stroken: bovenaan nummer, calc-regel, omschrijving en de knoppen; daaronder b, h, aantal en factor met een klein label ernaast, en rechts het totaal. Het veld Opmerking is verborgen als het leeg is en verschijnt als derde strook na een tik op het 💬-knopje (dat kleurt als er een opmerking staat). Minder vulling om en tussen de kaarten. Desktop (tabel) ongewijzigd; de zoom van 1,3 blijft.

### Hoe het onder de kap zit

- CSS-blok `@media (max-width: 1024px)` voor `table.meetstaat-tbl` herschreven: `order` per cel, `td.ms-break` (100% breed, hoogte 0) als regelovergang, `td.ms-getal::before` als inline label, `td[data-label="Opmerking"]` alleen zichtbaar bij `tr.ms-opm-open`.
- `renderMeetstaat()`: klasse `ms-getal` op de vier getalcellen, `ms-acties` op de knoppencel, 💬-knop (`.ms-opmbtn`, buiten de media query `display:none`), placeholders op omschrijving en opmerking, `ms-opm-open` op de rij als de opmerking gevuld is.
- Nieuw `msToggleOpm(idx)` en `_msOpmSync(inp)` (alleen DOM-klassen, geen data).
- `msKey()`: Enter op factor met verborgen Opmerking (`offsetParent === null`) roept direct `addMeetstaat()` aan. De numpad-knop "Volgende" ging al buiten Opmerking om.
- Geen SQL, geen Edge Function.
- Getest: parse-test scriptblok (node), rij-HTML gerenderd met synthetische data en gecontroleerd op klassen/knop, td-telling per rij, vier versieankers gelijk. Niet getest: het uiterlijk op de iPad zelf.

### Wat je moet doen

`index.html` en `CHANGELOG.md` uploaden. Op de staande iPad controleren: (1) past strook 2 op één regel of breekt hij, (2) 💬 opent en sluit het opmerkingveld en kleurt bij inhoud, (3) numpad "Volgende" op factor van de laatste regel maakt nog een nieuwe regel.

## v4.71.0 — Meetstaat opent bij de laatste meetregel

### Wat er nu kan

Bij het wisselen van Calculatie naar Meetstaat op de iPad moest je elke keer helemaal naar beneden vegen om bij de laatste meetregel en de knop "+ Regel" te komen. Nu springt de pagina bij het openen van de Meetstaat-tab (via de navigatie en via de sprong vanuit Calculatie) naar de laatste meetregel, zodat die en de knop samen in beeld staan. Daarnaast staat "+ Regel" ook bovenaan in de kop van de Meetstaat. Volgorde, nummering en Enter-gedrag zijn niet veranderd.

### Hoe het onder de kap zit

- Nieuw `_meetstaatScrollNaarEind()` vlak na `renderMeetstaat()`: na 60 ms `scrollIntoView({ block: 'center' })` op de laatste `#meetstaatLijst tbody tr`. Zonder regels gebeurt niets. Aangeroepen in de nav-handler voor `meetstaat` en aan het eind van `goToMeetstaat()`.
- Extra knop in `.panel-actions` van `#meetstaat`, zelfde `addMeetstaat()` als de knop onder de tabel.
- Geen SQL, geen Edge Function.
- Getest: parse-test van het scriptblok (node), tagbalans, vier versieankers gelijk. Niet getest: het scrollgedrag op de iPad zelf.

### Wat je moet doen

`index.html` en `CHANGELOG.md` uploaden. Daarna op de iPad: Calculatie → Meetstaat wisselen bij een calculatie met veel meetregels en kijken of je onderaan uitkomt.

## v4.70.1 — Eigen icoon op het iPhone-beginscherm

### Wat er nu kan

Wie Calculatie op het beginscherm van de iPhone zet, krijgt het Ernes-logo met een blauwe band "Calculatie" in plaats van de grijze letter S die iOS zelf maakt. Elke app in de suite krijgt dezelfde dag een eigen kleur (planning groen, financieel paars, oplevering oranje, taken zwart), zodat ze op het beginscherm en in meldingen uit elkaar te houden zijn. Een icoon dat er al staat moet eenmalig verwijderd en opnieuw toegevoegd worden.

### Hoe het onder de kap zit

- Eén regel in de head: `<link rel="apple-touch-icon" href="./apple-touch-icon-calc.png">`. Nieuw bestand `apple-touch-icon-calc.png` (180×180) in de hoofdmap van de repo, gemaakt uit `erneslogo.png`.
- Geen `apple-mobile-web-app-capable` toegevoegd: Calculatie opent op de telefoon dus nog gewoon in Safari, met adresbalk. Dat is bewust; de app is voor de computer gebouwd.
- Getest: HTML-parse van het scriptblok (node), tagbalans, de vier versieankers gelijk (APP_VERSION, welkomsttekst, RELEASE_HIGHLIGHTS, CHANGELOG). Niet getest: iPhone.

## v4.70.0 — Het planvenster toont het opvolgschema

### Wat er nu kan

Bij een gemailde planlink stond in het Accordeerlink-venster een vaste zin ("De opvolgautomaat volgt dit plan zodra je het hieronder naar de klant mailt"), ongeacht of er al gemaild was en wat de automaat deed. Bij een offerte stond op dezelfde plek al het hele schema. Nu ook bij een plan: gemaild op, nabellen door Maud (eerste maandag na het mailen), herinneringsmail (zeven dagen voor geldig-tot, niet vóór het nabellen), verlopen-mail (tien dagen erna) en taak om af te sluiten (twintig dagen erna), elk met de geplande datum of "gedaan op". Bij een VvE alleen het nabellen, als altijd.

Nieuw ten opzichte van het offerteblok: staat het plan na het mailen niet op Verzonden, dan zegt het venster in rood dat de opvolging stilstaat, welke status het plan wel heeft, en dat de status bovenaan de Onderhoudsplan-tab rechtgezet moet worden. Aanleiding: God 2026-2036 is op 3 september gemaild en geopend, maar stond daarna niet meer op Verzonden. De automaat meldde dat elf dagen lang correct in zijn rapport (`poort_status_niet_verzonden: 1`), maar het venster liet niets zien. Op 14 september is de status met de hand rechtgezet.

### Hoe het onder de kap zit

- Nieuw `_ohpOpvolgBlokHtml(plan, rij)`, vlak na `_opvolgBlokHtml`. Zelfde rekenregels en dezelfde hulpfuncties (`_opvolgEersteMaandagNa`, `_opvolgYmdPlus`, `_opvolgRegel`). Verschillen, gelijk aan de plan-tak van `offerte-herinnering` v4.51.0: geldig-tot uit `rij.snapshot.geldigTot` met `plan.offerteConfig.geldigTot` als tweede bron; VvE via `plan.ontvangerType`; de stilstand-regel kijkt naar `plan.status !== 'verzonden'`.
- `_ohpAccordBeheerRender` roept het blok aan in plaats van de vaste tekst. De knop houdt id `ohpAcOpvolg`; de bestaande handler (aan/uit zetten van `automaat_uit`) is niet aangeraakt. Ook in de toestanden "nog niet gemaild" en "automaat uit" staat de knop er, zoals voorheen.
- Geen extra query: `ohpAccordLinkBeheer` haalt de rij al op met `select('*')` en `plan` komt uit `_ohpState.plan`.
- Geen SQL, geen Edge Function.
- Getest: parse-test op het volledige script; runtime-test in node van `_ohpOpvolgBlokHtml` in acht scenario's (God op Concept met stilstand-regel, God op Verzonden, Geurden met gedaan-stempel op de beltaak, VvE, geen geldig-tot, nog niet gemaild, automaat uit, link al akkoord). De datums kloppen met de rekenregels van de Edge Function. Niet getest in de browser.

### Wat je moet doen

1. `index.html` uploaden (samen met v4.69.0, dit bestand bevat beide).
2. Open het Accordeerlink-venster van God 2026-2036: er hoort "Gemaild op 3 september" te staan met het schema, zonder rode regel (status is Verzonden). Na de run van 15-09 06:30 hoort bij Nabellen "gedaan op 15 september" te staan.
3. Open dat van Geurden 2026-2036: "Gemaild op 14 september", nabellen 21 september.
4. Zet op een proefplan met gemailde link de status even op Concept en open het venster: de rode regel hoort te verschijnen. Daarna terugzetten.

## v4.69.0 — Accordeerlinks bewaren alleen nog de PDF

### Wat er nu kan

Bij elke accordeerlink, voor een offerte of een onderhoudsplan, ging naast de PDF ook een complete HTML-kopie van het document in de database: tekst, logo's, handtekening en bij een plan het liggingsplaatje, alles als tekst in de kolom `snapshot`. De klantpagina toonde die kopie nooit zodra er een PDF was. Ze woog wel 200 kB per offertelink en ruim 1 MB per planlink, en liet de nachtelijke backup binnen zes weken van 8,4 MB naar boven de 15 MB groeien (gemeten 14-09-2026: 47 rijen, 13 MB, waarvan 11,7 MB snapshot).

Voortaan gaat alleen de PDF mee. Mislukt het maken of opslaan van de PDF, dan komt er geen link en geen rij: het venster zegt waarom en een knop Terug brengt je bij het linkbeheer. Voorheen ging een offertelink in dat geval stil door met alleen de HTML (de klant zag een webpagina en kon niets downloaden) en een planlink met een waarschuwing.

Bestaande links veranderen niet: rijen met HTML houden hun HTML, oude links zonder PDF blijven via de HTML werken en de knop *PDF alsnog maken uit de momentopname* (v4.62.0) blijft voor die oude planlinks bestaan.

### Hoe het onder de kap zit

- `_accordNieuweLink`: de opbouw van `volledigHtml` (`_bouwOfferteDocHtml`, `_bouwKozijnenHtml`, `_accordFotoHtmlLang`, `_bouwVoorwaardenHtml`) is weg. De PDF-stap gooit bij ontbrekende pdfmake, lege blob of upload-fout een fout; die wordt gevangen door `_accordGeenPdfMelding(body, e, false)` en de functie stopt vóór de `delete`/`insert`. Een `null` uit `_bouwOfferteCompleetDocDef` (melding al getoond) rendert het beheervenster opnieuw, als voorheen. `snapshot` bevat nog `pdf, v, op, offertenummer, aanhef, klantEmail, geldigTot`.
- `_ohpAccordNieuweLink`: de aanroep van `_ohpAccordSnapshotHtml` is weg (de functie zelf blijft staan, wordt nu door niets meer aangeroepen). Een lege blob uit `_ohpPlanPdfBlob` of een upload-fout gaat naar `_accordGeenPdfMelding(body, e, true)`; geen `delete`/`insert`. De toast "Link aangemaakt zonder PDF" is weg omdat die toestand niet meer kan ontstaan. `snapshot` bevat nog `v, op, offertenummer, aanhef, klantEmail, geldigTot`.
- Nieuw: `_accordGeenPdfMelding(body, e, isPlan)`, één melding voor beide, met knop Terug naar `accordLinkBeheer` of `ohpAccordLinkBeheer`.
- Edge Function `offerte-accord` ongewijzigd: hij geeft `snapshot` door zoals hij is en vervangt `pdf` door een verse ondertekende link. Zonder `html` erin toont de klantpagina de PDF (regel `docHtml = pdfUrl ? ... : iframe`). De klantpagina-code is niet aangeraakt.
- Getest: parse-test op het volledige script; runtime-test in node met nagebouwde `_sb`, `pdfMake` en `document` in acht scenario's (offerte: PDF lukt, pdfmake ontbreekt, upload mislukt, lege PDF, docdef null; plan: PDF lukt, blob null, upload mislukt). Bij succes bevat de insert geen `html` en een gevulde `pdf_path`; bij elke mislukking is er geen insert en toont het venster de reden, en Terug roept het juiste beheervenster aan. Niet getest in de echte browser: dat is stap 2 en 3 hieronder.

### Wat je moet doen

1. `index.html` uploaden. Geen SQL, geen Edge Function.
2. Maak bij een testcalculatie een nieuwe accordeerlink. Het venster hoort "Bezig met aanmaken… PDF opbouwen" te tonen en daarna de gewone linkstand met de knop *Bevroren PDF downloaden*. Open de klantlink via *Zelf bekijken*: de PDF hoort te verschijnen.
3. Zelfde bij een onderhoudsplan.
4. Controleer in de SQL Editor dat de nieuwe rij klein is:
   `select pg_size_pretty(pg_column_size(snapshot)::bigint), pdf_path from offerte_accorderingen order by aangemaakt_op desc limit 2;`
   De nieuwste rij hoort onder de 1 kB te zitten.
5. De 44 bestaande offerterijen mét PDF bevatten 8,5 MB HTML die nooit meer getoond wordt. Opruimen is een aparte stap; wil je die, dan komt daar een SQL met projectcheck en telling vooraf voor.

## v4.68.0 — Nabelverslag van Maud bij de offerte

### Wat er nu kan

Belt Maud een klant na en schrijft ze bij het afvinken in de takenapp op wat de klant zei, dan kwam dat alleen per mail bij Gian terecht. Voortaan staat het ook in het Accordeerlink-venster van de calculatie, in een blok *Nabellen door Maud*: per beltaak of er gebeld is (door wie en wanneer), of hij nog openstaat (met de geplande datum) of vervallen is, en de melding zelf. De vragen die de klant via de offertelink stelt stonden daar al onder *Vragen van de klant*.

Naast de calculatienaam bovenin de Calculatie-tab verschijnt een 💬-knopje zodra er een nabelmelding of een klantvraag ligt ("💬 1 nabelmelding van Maud · 2 vragen van de klant"). Klikken opent het Accordeerlink-venster. Is er niets, dan is er ook geen knopje. Het knopje werkt ook op een vergrendelde calculatie.

De app leest alleen uit de takenlijst; afvinken en bewerken blijft in de takenapp.

### Hoe het onder de kap zit

- `_nabelTakenOphalen(calcId)`: `taken` met `bron = 'offerte'`, `bron_ref = calculatie-id`, `bron_kenmerk in ('opvolg-bel', 'nabellen')`, nieuwste eerst op `gepland_op`. `select('*')` en defensief lezen, zodat een ontbrekende kolom geen fout geeft. Bij een fout `[]` en een `console.warn`; het venster opent dan gewoon zonder het blok.
- `_nabelBlokHtml(nabel)`: bouwt het blok in de bestaande `.acb-vragen`-stijl. Melding via `_accordEsc` (HTML in een melding wordt als tekst getoond), regelovergangen blijven staan (`white-space: pre-wrap`).
- `accordLinkBeheer` haalt de taken op na de accordering en geeft ze als vierde parameter aan `_accordBeheerRender(body, c, rij, nabel)`. Het blok staat zowel bij een bestaande link (na de klantvragen) als in de tak zonder link.
- Badge: `<span id="calcSignaal">` naast `calcActieveLabel`. `renderCalcStructuur` roept `_calcSignaalLaden()` aan; die werkt met een cache per calculatie van vijf minuten en een bezig-vlag, zodat het vaak aangeroepen `renderCalcStructuur` niet telkens de database raakt. Het venster vernieuwt de cache meteen (`_calcSignaalVernieuw`). De knop heeft `lock-allowed`.
- Rechten: leespolicy `taken_lezen` geeft rol `alles` alles; het administratie-account staat op `alles` (query van Gian, 14-09-2026). Geen SQL.
- Getest: parse-test op het volledige script; runtime-test in node met een nagebouwde database (drie beltaken: gebeld met melding, vervallen, nog open; één klantvraag): filters van de query kloppen, drie standen renderen goed, HTML in een melding wordt geëscaped, badge toont "1 nabelmelding van Maud · 1 vraag van de klant", cache voorkomt een tweede ophaalronde, wisselen van calculatie leegt de badge, geen meldingen en geen vragen geeft geen badge, databasefout geeft `[]` zonder crash. Niet getest in de echte gebruiksomgeving.

### Wat je moet doen

1. `index.html` uploaden. Geen SQL, geen Edge Function.
2. Open een calculatie waarvan Maud de beltaak met een opmerking heeft afgevinkt (de mails van `taak-afvinkmelding` vertellen welke). Bovenin hoort 💬 te staan; klik erop en controleer dat het blok *Nabellen door Maud* haar tekst toont.
3. Open een calculatie zonder beltaak: geen 💬, en het Accordeerlink-venster ziet er uit als voorheen.

## v4.67.0 — Het slot zit alleen nog op de prijs

### Wat er nu kan

Een verzonden of geaccepteerde calculatie zette tot nu toe alles in de Calculatie-tab op slot, ook velden die de prijs niet raken. Voortaan blijven op een vergrendelde calculatie bewerkbaar: klantnaam, aanspreekvorm, contactpersoon, e-mail, telefoon, werkadres (postcode, huisnummer, straat, woonplaats en de knop Zoek straat en woonplaats), briefadres, het notitiepaneel (notities, taken, foto's, documenten), projectnaam, opnamedatum en deadline.

Dicht blijft alles wat de prijs bepaalt: regels, staart, aantal schilders, uren per werkdag, reisafstand met de knop Afstand ophalen, klanttype (stuurt geldigheid, aanhef en voorwaarden) en het volledige Offerte-blok (datums, nummer, versie, garantiejaren, prijsweergave, bijlagen, teksten). De gele banner benoemt nu wat wel en niet open is.

Wat de klant al ontvangen heeft verandert hier niet door: de accordeerlink bewaart een momentopname en sinds v4.61.0 een bevroren PDF. Print je de offerte opnieuw vanuit de app, dan staan de gewijzigde klantgegevens er wel op; dat is bedoeld.

### Hoe het onder de kap zit

- Het slot blijft CSS: de bestaande regels op `#calculatie.is-locked` krijgen `:not(.lock-open *)` erbij, zodat ze niets meer raken binnen een blok met klasse `lock-open`. Binnen zo'n blok zet `.lock-keep` een element alsnog op slot (zelfde uiterlijk als het gewone slot).
- `lock-open` staat op: het kblok *Project en planning* (statische HTML), `#klantAdresBlok` en `#notitiesPaneel` (containers; de inhoud wordt door JS gerenderd en erft de uitzondering).
- `lock-keep` staat op: `#calcSchilders`, `#calcUurDag`, `#calcReis`, de select Klanttype en de knop Afstand ophalen (de laatste drie in de template van `renderOfferteBlok`).
- De uitzondering voor `input.actief-toggle` (v3.11.0) en voor `.calc-lock-banner button` staan ongewijzigd in aparte regels met `!important`.
- Er waren geen JS-borgen (`_isCalcLocked`) op deze velden; de change-listener voor de kopvelden en de `_offCfg*`-functies schrijven gewoon weg. De borgen die er wel zijn (verfsysteem wisselen, kozijn kopiëren, gebrek- en vullingsync) blijven staan.
- Complexe selectors in `:not()` worden ondersteund sinds Safari 9, Chrome 88 en Firefox 84 (opgezocht op caniuse.com, 14-09-2026).
- Getest: parse-test op het volledige script, en een selectortest in jsdom met 17 representatieve elementen (open: projectnaam, deadline, klant, e-mail, Zoek-knop, notitietekst, fotoknop, Voorbeeld, Controleer; dicht: schilders, klanttype, Afstand ophalen, reis, geldig-tot, regelhoeveelheid, aan/uit-vinkje via zijn eigen regel, offertetekst). Alle 17 zoals bedoeld. Niet getest in de echte gebruiksomgeving.

### Wat je moet doen

1. `index.html` uploaden. Geen SQL, geen Edge Function.
2. Open een verzonden calculatie. Pas een telefoonnummer of de achternaam van de contactpersoon aan, herlaad de pagina en controleer dat het is bewaard.
3. Controleer dat schilders, uren per dag, reisafstand, klanttype, de regels en het Offerte-blok nog steeds grijs en onaanraakbaar zijn.

## v4.66.0 — App en offerte tonen hetzelfde totaal

### Wat er nu kan

Maud merkte op dat het totaal in de app centen afweek van het totaal op de offerte. Oorzaak: de prijstabel op de offerte rondt elke eenheidsprijs naar boven af op de cent en vermenigvuldigt daarna met de hoeveelheid; de app toonde het rekenkundige totaal zonder die afronding. Het verschil was dus structureel en nooit een fout in de prijstabel. Bij grote hoeveelheden kon het oplopen tot euro's.

Voortaan toont de Calculatie-tab onder *Totaal incl.* het bedrag zoals de klant het op de offerte ziet (excl. BTW, BTW en incl. zijn alle drie het offertecijfer). Daaronder staat klein het rekenkundige totaal en het verschil ("afronding eenheidsprijzen"). Het dashboardbedrag en het invulveld `{totaal_incl}` in de offerteteksten gebruiken hetzelfde offertetotaal. Aan de prijstabel zelf en aan het bedrag op de accordeerlink verandert niets; die gebruikten dit totaal al. Een calculatie zonder regels toont het rekenkundige totaal zoals voorheen.

Bijvangst: `{totaal_incl}` was al langer kapot en gaf "€ [object Object]" in plaats van een bedrag (de vorige code gaf een object aan de geldopmaak). Hersteld.

### Hoe het onder de kap zit

- Nieuwe helper `_calcTotaalGetoond(c)`: geeft `{ totaal, exBtw, btw, rekenkundig, overschot, bron }`. `bron` is `'offerte'` als `_berekenOfferteCijfers(c)` een resultaat geeft en `c === data.calc && c.__loaded`; anders `'rekenkundig'` met de uitkomst van `_calcTotalForArchive(c)`. De beperking tot de actieve calc is nodig omdat de offerte-rekenkern via `calcProjectTotalen()` en `_calcDays()` op `data.calc` leest.
- `_syncCalcTotalToDB` en de payload in `_touchCalc` gebruiken de helper voor `totaal_incl_btw`. Vergrendel je een calculatie vanuit het dashboard zonder hem open te hebben, dan wordt op dat moment het rekenkundige totaal gecachet; bij de eerstvolgende keer openen wordt het via `_syncCalcTotalToDB` stil vervangen door het offertetotaal (bestaand zelfherstel uit v3.56.1).
- `renderTotals`: bij `bron === 'offerte'` toont het eindblok `exBtwFinal`, `btwBedrag` en `totaalIncl`, plus een regel "rekenkundig €… · +€… afronding eenheidsprijzen" (het overschot incl. BTW, alleen als het groter is dan een halve cent). Het scenario-blok (oorspronkelijk volledig vs. aangepast) blijft op rekenkundige basis, want `totaal_offerte_origineel` is dat ook.
- `_offVulVelden`: `{totaal_incl}` leest nu `.totaal` van het helper-object.
- Getest: parse-test op het volledige script (`new Function`), en een rekentest in node met de uitgeknipte rekenkern (25 functies) op een nagebouwde calculatie van drie regels, reis en een staartpost: getoond totaal is exact gelijk aan `totaalIncl` van de prijstabel (3204,7576 tegen rekenkundig 3204,6879), het verschil is exact het overschot incl. BTW, en de terugval werkt voor een niet-actieve en een lege calculatie. Niet getest in de echte gebruiksomgeving; dat is stap 2 hieronder.

### Wat je moet doen

1. `index.html` uploaden. Geen SQL, geen Edge Function.
2. Open een verzonden calculatie met veel m² en vergelijk *Totaal incl.* in de Calculatie-tab met het totaal onderaan het Offertedocument (knop 📄). Die moeten nu tot op de cent gelijk zijn. Kijk ook of het dashboardbedrag na het openen meebeweegt.
3. Controleer in het Offerte-voorbeeld een tekst met `{totaal_incl}`: daar hoort nu een bedrag te staan.

## v4.65.2 — Versie-geschiedenis weer één zin per versie

### Wat er nu kan

Het blok *Versie-geschiedenis* belooft "1 zin per versie", maar vanaf v3.33.0 (6 juni 2026) waren de regels uitgegroeid tot technische verslagen van 300 tot 2.800 tekens met functienamen, tabellen en rollback-volgorde. Dat hoort in dit CHANGELOG onder *Hoe het onder de kap zit*, en daar stond het ook al. Alle 207 regels langer dan 300 tekens zijn herschreven naar één zin in gewone taal (maximaal 159 tekens), plus twee kortere regels die nog CSS-namen bevatten (v3.72.1 en v4.65.1). Aan de CHANGELOG-teksten is niets veranderd; de techniek is dus nergens verloren.

De oude regels van vóór v3.33.0 (in de oude stijl, 2 tot 3 zinnen) zijn ongemoeid gelaten.

**Afspraak voortaan:** de regel in de app is één zin voor Gian, zonder functienamen of tabelnamen, maximaal circa 150 tekens. Techniek gaat alleen in CHANGELOG.md.

### Hoe het onder de kap zit

- Alleen de `h`-teksten in `RELEASE_HIGHLIGHTS` zijn gewijzigd; versienummers, datums en volgorde zijn gelijk (339 regels voor en na, geen dubbelen, gecontroleerd door de array in node uit te voeren).
- Bestand kromp van 1.795.209 naar circa 1.609.000 bytes.
- Nakijklijst oud → nieuw meegeleverd als `nakijklijst_versiegeschiedenis.md` (niet voor de repo).

### Wat je moet doen

1. `index.html` uploaden. Geen SQL, geen Edge Function.
2. Steekproef in de app: open Versie-geschiedenis en lees een paar regels na; of gebruik de nakijklijst.

## v4.65.1 — Versie-informatie voor v4.64.0 alsnog toegevoegd

### Wat er nu kan

Niets nieuws in de werking. Bij v4.64.0 was in de app alleen de kop van het welkomstblok opgehoogd; de regel in de versiegeschiedenis (`RELEASE_HIGHLIGHTS`) en de alinea in de welkomsttekst ontbraken. Die staan er nu. De datum bij de 4.64.0-regel (2026-09-10) is de aanleidingsdatum uit de CHANGELOG, niet de commitdatum — die kon ik niet ophalen (GitHub API rate-limit).

### Wat je moet doen

1. `index.html` uploaden. Geen SQL, geen Edge Function.
2. Controleren: welkomstblok toont v4.65.1 met de 🔒-alinea van v4.64.0; het versie-overzicht toont regels voor 4.65.1, 4.65.0 en 4.64.0.

## v4.65.0 — Verfsysteem wisselen op een calc-regel

### Wat er nu kan

Naast de systeemnaam in de kop van een calc-regel staat een knop **🔄**. Die opent dezelfde zoeklijst als *Regel toevoegen*, met de titel *Verfsysteem wisselen*. Kies je een systeem, dan vervangt de nieuwe momentopname de oude: systeemnaam, eenheid, ondergrond, locatie en alle bewerkingen. **Blijven staan:** naam van de post, hoeveelheid, toeslag, aan/uit, volgorde en de meetstaat. Er komt geen bevestigingsvenster; je ziet direct een melding *Verfsysteem gewisseld naar …*.

Twee borgen:
- Heeft de regel meetstaat-regels én rekent het nieuwe systeem in een andere eenheid (m² tegenover m¹ bijvoorbeeld), dan wordt de wissel **geweigerd** met een melding. Bij gelijke eenheid mag het wel en blijft de meetstaat intact.
- Hangt er aan de calculatie een onderhoudsplan met een beurt op **per-stap-percentages** voor deze regel, dan gaat de wissel door maar krijg je een melding: die percentages hoorden bij de oude bewerkingen en gelden niet meer. Controleer het plan dan even.

De knop volgt het slot van de calculatie: is de offerte vergrendeld, dan is hij uitgeschakeld.

### Hoe het onder de kap zit

- `openWisselSysModal(hgId, odId, rId)` → `openAddSysModal(hgId, odId, regelId)`; `addSysCtx` draagt `regelId`, `selectAddSys` vertakt daarop naar `wisselRegelSysteem`. De zoeklijst zelf is ongewijzigd; de modal-kop kreeg `id="addSysTitel"`.
- `_regelHeeftPerStapPlan(calcId, stapIds)`: gerichte query op `onderhoudsplannen` (calculatie_id) en `onderhoudsplan_beurten` (plan_id), omdat `_ohpState.plan` alleen na bronkeuze of Archiveren bij de open calc hoort.
- Opslagvolgorde: nieuwe stappen `insert().select()` → oude stappen `delete().in('id', …)` → regel-update via de nieuwe wachtende `_updateRegelDBAwait` (de bestaande `_updateRegelDB` wacht niet). Terugval: insert mislukt = niets veranderd; delete mislukt = nieuwe stappen weer verwijderd; regel-update mislukt = melding en `openCalc` herlaadt de calculatie.
- Knop bewust zonder `lock-allowed`, plus JS-borg met `_isCalcLocked` op beide instappunten.

### Getest

- Parse-test op het scriptblok (node) groen.
- Logische test met nagebouwde database (vijf scenario's): opslagvolgorde insert→delete→update, behoud van naam/hoeveelheid/toeslag/volgorde, blokkade bij meetstaat met afwijkende eenheid, terugdraaien bij mislukte delete, niets gedaan bij mislukte insert, herlaad bij mislukte regel-update. Allemaal groen.
- Niet getest: in de echte gebruiksomgeving. Zie teststappen hieronder.

### Wat je moet doen

1. `index.html` uploaden. Geen SQL, geen Edge Function.
2. Testen in een concept-calc: (a) regel zonder meetstaat wisselen → naam, hoeveelheid, toeslag blijven, bewerkingen nieuw; (b) regel met meetstaat naar een systeem met andere eenheid → geweigerd; (c) zelfde regel naar een systeem met gelijke eenheid → gewisseld, meetstaat staat er nog; (d) calc vergrendelen → knop grijs; (e) calc met plan op per-stap → melding na de wissel.

## v4.64.0 — Calculatie-app alleen nog met het administratie-account

### Wat er nu kan

De Calculatie-app laat alleen nog `administratie@ernes.nl` binnen. Log je in met een ander account (gian, max, maud, jens, bjorn), dan word je direct weer uitgelogd en zegt het inlogscherm: *De Calculatie-app werkt alleen met het administratie-account.* Dat geldt ook als je met zo'n account al ingelogd was en de pagina ververst.

**Waarom.** Op 10 september 2026 was een verzonden onderhoudsplan (VvE Chateau Geerlingshof) onvindbaar in de Onderhoudsplan-tab. Na een uur zoeken bleek: alle plannen staan op naam van administratie, de tabel `onderhoudsplannen` heeft een persoonlijke policy (`user_id = auth.uid()`), en er was ingelogd als gian. De app krijgt dan nul rijen terug zonder foutmelding en toont een leeg nieuw plan. Omdat de app nergens laat zien met welk account je werkt, was dat niet te zien. Met één toegestaan account kan dit niet meer voorkomen. De andere apps (Taken, Planning, Personeel enzovoort) blijven gewoon met persoonlijke accounts werken; die lezen de plannen-tabellen niet.

### Hoe het onder de kap zit

- Nieuwe constante `TOEGESTANE_ACCOUNTS` direct onder `APP_VERSION`, een lijstje met nu één adres. Uitbreiden is een adres toevoegen.
- Nieuwe functie `_accountToegestaan()` leest het e-mailadres uit de Supabase-sessie en vergelijkt hoofdletterongevoelig met de lijst.
- `_showApp()` roept die functie als eerste aan. Alle drie de routes naar de app (inloggen, sessieherstel bij paginalaad, wachtwoordherstel) komen langs `_showApp`, dus één poort dekt alles. Bij weigering: `signOut()`, inlogscherm terug, melding via `_showAuthMsg`.
- Geen SQL, geen policy-wijziging. Alle zes bestaande plannen stonden al op administratie (gecontroleerd met een query op 10 september), dus er hoefde niets overgezet te worden.

**Kanttekening.** Dit is een controle in de app, geen database-beveiliging. De policies op de calculatie-tabellen staan open voor iedere ingelogde gebruiker; wie de Supabase-gegevens heeft en handig is, kan er omheen. Het doel is bescherming tegen per-ongeluk-verkeerd-inloggen, niet tegen inbrekers.

## v4.63.0 — Getekend exemplaar van een geaccordeerd onderhoudsplan (route 2, brok B)

### Wat er nu kan

Geeft een klant akkoord op een planlink met PDF, dan krijgt hij hetzelfde als bij een offerte: het exemplaar met **GEACCORDEERD-stempel** op elke pagina en achteraan een **akkoordbevestiging onderhoudsplan** met naam, datum en tijd, project, klant en de gekozen **betaalwijze** (per beurt of per maand) in plaats van een bedrag. Hij ziet het in beeld en kan het downloaden; heropent hij de link later, dan staat het er weer.

Jij hebt in het linkbeheer van het plan de knop **Getekend exemplaar (PDF)**. Het Archiveren-venster heeft een nieuwe regel **Geaccordeerd onderhoudsplan (getekend)**, standaard aangevinkt zodra er een planakkoord met PDF ligt, zodat het met de projectmap naar Yoobi gaat.

De offerte-kant is niet veranderd. **Nog open:** de knop in de bevestigingsmail na een planakkoord (mail B) zit in de Edge Function `offerte-accord` en volgt apart zodra die code beschikbaar is.

### Hoe het onder de kap zit

- `_bouwGetekendePdfBytes` kent `info.isPlan` en `info.betaalkeuze`; nieuwe `_accordBetaalLabel` geeft het korte label. De stempelroutine van v4.2.0 is ongewijzigd en stempelt ook rasterpagina\'s.
- Klantpagina: `_accordCtx` draagt `isPlan` en `betaalkeuze`; viewer, downloadknop, banner en bestandsnaam volgen het documenttype.
- `_accordDownloadGetekend(rij, c, btn, opts)`: vierde parameter, leeg = offertegedrag.
- Archiveren: `_archAccordPlanRij` via een gerichte select op `onderhoudsplan_id`; optie `geaccordeerdplan` met eigen tak in `_archiveerVolgende`.

### Wat je moet doen

1. `index.html` uploaden. Geen SQL.
2. Vooraf: controleer via **Zelf bekijken** dat de klantpagina van een planlink met PDF de **PDF** toont (en niet de HTML). Zo niet, dan is `offerte-accord` aan de beurt en werkt de klantkant van deze brok nog niet; jouw knop en Archiveren werken dan wel.
3. Proeflink als klant accorderen (kies een betaalwijze): stempels, bevestigingspagina met Betaling, downloadknop. Daarna in het linkbeheer **Getekend exemplaar (PDF)** en in Archiveren de nieuwe regel.
4. Een offerte-akkoord doorlopen als bewijs dat dat pad ongewijzigd is.

## v4.62.0 — PDF alsnog maken uit de momentopname

### Wat er nu kan

Heeft een planlink nog geen PDF (gemaakt vóór v4.61.0, of het maken mislukte), dan staat in het linkbeheer onder de rode melding de knop **PDF alsnog maken uit de momentopname**. Die gebruikt uitsluitend de bevroren bijlage die de klant heeft gekregen (`snapshot.html`), niet het huidige plan, en hangt de PDF aan de **bestaande** link. Dezelfde link, dezelfde openingsteller, dezelfde opvolging; daarna verschijnt de knop Bevroren PDF downloaden.

Aanleiding: een plan dat onder v4.51.0 verzonden was en daarna per ongeluk gewijzigd. Een nieuwe link zou de gewijzigde versie bevriezen; de schone verzonden versie zit in de momentopname.

### Hoe het onder de kap zit

- `_ohpPlanPdfBlob` is gesplitst in `_ohpPdfVanPrintArea(voortgang)` (rastert wat in `printArea` staat) en de bouwstap uit het live plan; `_ohpWachtOpFonts` is de gedeelde fontwacht. Route 3 vervangt later alleen deze twee rasterfuncties.
- `_ohpAccordPdfAlsnog`: momentopname in `printArea`, fonts en beelden afwachten, **geen** `_ohpPaginate` (de momentopname is al gepagineerd), rasteren, upload onder `{token}.pdf`, `pdf_path` op de bestaande rij, venster verversen. Weigert netjes zonder momentopname of als er al een PDF is; bij een fout blijft de rij ongewijzigd.

### Wat je moet doen

1. `index.html` uploaden. Geen SQL.
2. Op het verzonden plan: linkbeheer openen, **PDF alsnog maken uit de momentopname**, wachten op de paginateller, dan **Bevroren PDF downloaden**. Controleren dat dit de verzonden versie is (dus zonder de latere wijziging) en dat de link in het veld niet veranderd is.
3. Daarna de testronde van v4.61.0 op een proefplan.

## v4.61.1 — Op een vergrendeld plan kun je weer een ander plan kiezen

Reparatie op v4.60.0, gemeld na de eerste dag gebruik. Het planslot zette ook de **bronkiezer** vast: het zoekveld, de statusvinkjes en de knop **Wijzig** naast de bron-calculatie. Met een verzonden plan open kwam je zo niet meer bij een ander plan en zat de hele tab vast.

Een ander plan kiezen is navigatie, geen wijziging aan het bevroren plan. Die drie werken nu altijd; het gekozen plan bepaalt daarna zelf of het slot aan- of uitgaat. Verder niets veranderd.

Onder de kap: JS-borg uit `_ohpWijzigBron`, `lock-allowed` op de knop Wijzig, en een CSS-uitzondering voor `input` en `button` binnen `#ohpBronWrap` en `#ohpBronCompact`. Geen SQL.

## v4.61.0 — De planlink heeft nu een PDF (route 2, brok A)

### Wat er nu kan

Bij het aanmaken van een accordeerlink voor een onderhoudsplan wordt de bijlage voortaan ook als **PDF bevroren** en in dezelfde besloten bak `accord-pdf` gezet als de offerte-PDF. De klantpagina toont die PDF met de knop **Onderhoudsplan openen of downloaden (PDF)**. In het linkbeheer zie je of er een PDF bevroren is en kun je hem met **Bevroren PDF downloaden** zelf ophalen: exact wat de klant heeft ontvangen, voor in Yoobi.

De PDF is een **rasterweergave** van de gepagineerde brochure: tekst is niet selecteerbaar of doorzoekbaar. De twee vellen algemene voorwaarden gaan wel scherp mee. Mislukt het maken (bibliotheek niet geladen, upload mislukt), dan gaat de link **toch** de deur uit met alleen de HTML-versie en krijg jij een melding; een nieuwe link maakt dan alsnog een PDF.

Nog niet in deze brok: GEACCORDEERD-stempel, akkoordbevestiging, mail B met knop en de regel in Archiveren. Dat is brok B, na goedkeuring van de rasterkwaliteit op een echt plan.

### Hoe het onder de kap zit

- Nieuwe `_ohpPlanPdfBlob(plan, calc, voortgang)`: dezelfde bouwroute als `_ohpAccordSnapshotHtml` (dus dezelfde paginering), `printArea` tijdelijk zichtbaar buiten beeld, per `.ob .page` html2canvas op schaal 2 naar JPEG 0,85, met pdf-lib als A4-pagina gebundeld; AV-vellen als PNG rechtstreeks. Geeft een Blob of null, gooit nooit, herstelt `printArea` altijd. **Dit is de enige plek die weet hoe de PDF ontstaat**; route 3 vervangt alleen deze functie.
- `html2canvas@1.4.1` wordt van jsdelivr geladen, na pdf-lib.
- `_ohpAccordNieuweLink`: PDF maken met voortgang per pagina, oude PDF van de vorige open planlink van dit plan weg via de Storage-API (niet SQL), upload onder `{token}.pdf`, `pdf_path` gezet; bij fout `null` plus toast. `snapshot.pdf` bewust niet gezet: `offerte-accord` vult die met een ondertekende link.
- Klantpagina: de bestaande vertakking op `pdfUrl` doet het werk; alleen de woorden volgen nu `docWoord`/`isPlan`.
- Linkbeheer: PDF-status en knop; nieuwe `_ohpAccordPdfDownload` via `storage.download` met eigen inlog, bestandsnaam `{plannaam} - verzonden.pdf`.

### Wat niet in de sandbox getest kon worden

html2canvas zelf (niet bereikbaar in de bouwomgeving) en of `offerte-accord` voor planlinks met `pdf_path` een ondertekende link teruggeeft. Zestien slice-tests met echte pdf-lib en mock html2canvas zijn groen.

### Wat je moet doen

1. `index.html` uploaden. Geen SQL.
2. Proefplan (particulier, met planbrief, ligging en voorfinancieringsgrafiek): link aanmaken, op de voortgangstekst letten, in het linkbeheer **Bevroren PDF downloaden** en de pagina's vergelijken met Offerte OHP. Bestandsgrootte en duur noteren.
3. Klantpagina openen via **Zelf bekijken**: toont hij de PDF met downloadknop? Zo niet, dan moet `offerte-accord` aangepast worden (zie ontwerpmemo A5) en heb ik de GET-afhandeling rond `pdf_path` nodig.
4. Hetzelfde met een VvE-proefplan.
5. Een gewone offerte-link openen: die moet er precies zo uitzien als voorheen.

## v4.60.0 — Onderhoudsplannen gaan op slot na verzenden (brok planslot)

### Wat er nu kan

Een onderhoudsplan met status **Gereed, Verzonden, Geaccepteerd of Verloren** is voortaan bevroren, precies zoals een calculatie dat al sinds v3.7.0 is. Aanleiding: op 3 september 2026 werd een zojuist gemaild plan per ongeluk nog aangepast. De status sprong sinds v4.51.0 wel naar Verzonden, maar dat was een kaal label zonder gevolg.

Bovenaan de Onderhoudsplan-tab staat nu dezelfde gele slotbanner als bij de calculatie. Prijspeil, looptijd, indexering, BTW, abonnementsvelden, beurten, percentages, externe posten, ligging en planbrief zijn op slot. **Printen, Offerte OHP, de accordeerlink en de Σ-verantwoording blijven werken.** De knop **Naar concept** in de banner (of de status-dropdown) ontgrendelt bewust.

Bij het vergrendelen legt het plan nu ook zijn **eigen bevroren instellingen** vast (tarieven, opslagen, BTW). Een latere tariefwijziging verandert een verzonden plan dus niet meer stil, ook niet als de bron-calculatie zelf nog op Concept staat. Mailen via het accordeervenster zet de status op Verzonden en laat het slot vanzelf dichtvallen.

Wat bewust wél blijft werken: het afvinken van uitgevoerde en ingeplande beurten in de **Planning-tab**. Die tab valt buiten het slot, zodat een geaccepteerd plan in de jaren erna gewoon bijgehouden kan worden.

Eerlijke kanttekening: de **regels van de bron-calculatie** (uren, hoeveelheden) vallen niet onder dit slot. Wijzig je die in een nog niet vergrendelde calculatie, dan rekent het plan mee. Vergrendel de calculatie dus vóór of samen met het plan.

### Hoe het onder de kap zit

- `_isOhpLocked(plan)`: status ≠ concept. `_applyOhpLockUI()` zet `is-locked` op `#onderhoud` en vult `#ohpLockBanner`; aangeroepen op alle uitgangen van `_ohpRenderInhoud`.
- CSS: kopie van de `#calculatie.is-locked`-regels voor `#onderhoud`; `lock-allowed` op Print, Offerte OHP, Accordeerlink en de Σ-knop; `select#ohpStatus` uitgezonderd zodat ontgrendelen kan.
- De beurt-modal, het planbriefvenster en het Σ-paneel staan buiten de sectie; daarom JS-borgen met toast in `_ohpOpenBeurtModal`, `_ohpAddBeurt`, `_ohpAddExtern`, `_ohpDeletePlan`, `_ohpWijzigBron`, `_ohpLiggingVernieuw`, `_ohpLiggingVerwijder` en `ohpBriefConfig`.
- Kolom `settings_snapshot jsonb null` op `onderhoudsplannen`, gemapt in `_mapOhpFromDB`/`_mapOhpToDB`. Nieuwe `_ohpEffectieveSettings(plan, calc)` (plan-snapshot → calc-snapshot → live) vervangt de vier losse lezers in de rekenkern. De Σ-trace kent een derde bron `plan-snapshot`.
- Centrale statusroute `_ohpSetStatus(status)`: snapshot bevriezen of loslaten, gerichte update van status + snapshot + gewijzigd (niet via `_ohpFlushSave`, die bij leeg prijspeil niets opslaat), terugdraaien met toast bij een DB-fout. `ohpStatus` heeft een eigen handler `_ohpStatusWissel` en zit niet meer in de generieke bindlijst. De mailroute gebruikt voor het geopende plan `_ohpSetStatus`.
- Plannen die vóór deze versie al vergrendeld waren hebben geen snapshot; de banner meldt dat en ze rekenen zoals voorheen met de bron-calc. Even naar Concept en terug maakt een snapshot.

### Wat je moet doen

1. SQL uitvoeren: `sql/2026-09-03_v4.60.0_onderhoudsplannen_settings_snapshot.sql` (idempotent).
2. `index.html` uploaden.
3. Testen: open het plan dat je hebt verzonden (status Verzonden) — de banner moet er staan en de velden grijs. Zet op een proefplan de status concept → verzonden → concept; controleer dat de Σ-verantwoording bij verzonden "Bevroren met het plan" toont en dat de beurtbedragen niet veranderen. Mail een proeflink en controleer dat het slot dichtvalt. Planning-tab: afvinken van een beurt moet blijven werken.

## v4.59.1 — Geen lege vellen meer achter de planvoorwaarden

### Wat er nu kan

Reparatie op v4.59.0. In de eerste echte print van een plan met voorwaarden bleek achter elk voorwaardenvel een leeg vel door te schuiven: een plan van acht pagina's kwam op twaalf uit in plaats van tien. Vanaf nu klopt het aantal en staan de twee voorwaardenvellen strak achter het plan.

### Hoe het onder de kap zit

Gemeten in de echte print: pagina 9 en 11 dragen elk een voorwaardenbeeld van 1241 bij 1754 pixels, pagina 10 en 12 zijn volledig leeg, paginaformaat 841,92 punten. De oorzaak zit in de globale regel .print-only .dpv-vw-img, die het beeld op display:inline-block zet. Een inline-block staat op de tekstbasislijn van zijn regel en daaronder reserveert de browser ruimte voor staartletters. Die regelruimte erft van .ob met 10,5pt en regelafstand 1,55, dus ruwweg anderhalf tot twee millimeter onder het beeld. Beeld van 296 mm plus die strook is meer dan de 297 mm van het vel, dus schoof de lege rest telkens door naar een vers vel. Dat het lege vel ook achter het laatste beeld staat sluit botsende paginabreuken uit als verklaring: verticale marges staan niet op het blok, alleen links, rechts en centrering.

De twee scoped regels van v4.59.0 zijn vervangen. Het beeld krijgt display:block en margin 0 auto, waarmee het van de basislijn af is en gecentreerd blijft, want text-align doet dat bij een blok niet meer. De wikkel krijgt line-height 0 als borg dat er nooit meer regelruimte bij kan komen, en de maximale hoogte gaat van 296 naar 295 mm voor speling tegen afrondingen in de printmotor. Op het oog is dat niet te zien, de beelden hebben zelf ruime witranden. Beide regels blijven binnen .print-only .ob, dus de gewone offerte is opnieuw byte voor byte ongemoeid.

De CSS reist mee in het bevroren snapshot, dus elke accordeerlink die na deze release wordt gemaakt is goed. Onder v4.59.0 was er nog geen planlink aangemaakt (bevestigd 31-08-2026), dus er hoeft niets opnieuw te worden uitgegeven.

## v4.59.0 — De algemene voorwaarden zitten bij het plan (brok planvoorwaarden)

### Wat er nu kan

De klantprint van de onderhoudsplan-bijlage en elk nieuw accordsnapshot eindigen voortaan op de twee pagina's algemene voorwaarden, in de variant die bij de klant hoort. De aanleiding was pijnlijk concreet: de planbrief zegt letterlijk dat de voorwaarden bijgevoegd zijn en de akkoordvink op de klantpagina laat de klant bevestigen inclusief de algemene voorwaarden, maar het document sloot niets bij. De gewone offerte doet dat sinds v3.61.0 wel. Vanaf nu kloppen belofte, akkoordzin en document met elkaar.

De variantregel is een besluit van 31-08-2026: een plan met ontvangertype VvE krijgt altijd de zakelijke set, in lijn met de alias van v3.88.0 waar VvE als zakelijk telt. In alle andere gevallen volgt de variant het klanttype van de bron-calculatie, zodat dezelfde klant bij offerte en plan nooit twee verschillende sets voorwaarden krijgt. Zakelijke opdrachtgevers met een particulier vormgegeven plan komen voor of kunnen komen, dus dit is geen theoretische robuustheid. Het interne Print onderhoudsplan blijft bewust zonder voorwaarden, dat is een werkdocument. Bestaande bevroren snapshots veranderen nooit mee (vaste regel); voor lopende open links is op 31-08-2026 besloten ze te laten lopen.

### Hoe het onder de kap zit

Nieuwe helper _ohpAvKlanttype(plan, calc): vve op het plan wint, anders het klanttype uit calc.offerteConfig met dezelfde normalisatie als _offCfg, waarbij alles behalve zakelijk en vve consument wordt. Die normalisatie is de borg tegen een addertje in _bouwVoorwaardenHtml, dat elke niet-consument als zakelijk behandelt: een leeg of nooit gezet klanttype zou zonder deze stap stilzwijgend de zakelijke set krijgen.

De twee dpv-vw-blokken komen uit het ongewijzigde _bouwVoorwaardenHtml en staan in de return van _ohpBuildOfferteHTML na de sluitdiv van #obBlocks, binnen #obRoot. Daardoor valt alles vanzelf goed: _ohpPaginate loopt alleen over de kinderen van #obBlocks en laat de voorwaarden staan, _ohpPreloadImages verzamelt alle beelden in #printArea en laadt ze dus mee voor, en de laatste planpagina verliest zijn :last-child-status waardoor page-break-after:always de voorwaarden op een vers vel zet, met de dpv-pagebreak van de blokken zelf als tweede borg. Omdat klantprint en accordsnapshot dezelfde bouwer delen dekt dit ene invoegpunt beide paden.

Twee scoped CSS-regels in de plan-cssHtml, want de dpv-marges van min 1,5 cm horen bij de 1,5 cm-printmarge van de gewone offerte terwijl dit document met @page margin 0 print: .print-only .ob .dpv-vw zet de marges op nul en .print-only .ob .dpv-vw-img begrenst het beeld op 296 mm hoogte. De vier paginabeelden zijn exact A4-verhouding (1241 bij 1754 pixels gemeten), dus de breedte valt daarmee op ruim 209 mm en de bestaande text-align centreert. De hogere specificiteit wint van de algemene dpv-regels ongeacht bronvolgorde, en buiten .ob verandert er niets, dus de gewone offerte blijft byte voor byte ongemoeid.

_ohpAccordSnapshotHtml herschrijft na de paginering src="av- naar een absolute URL met _base, letterlijk het patroon van v3.63.1 op de gewone offerte. De AV-beelden zijn de enige relatieve paden in het snapshot, alle logo's zijn data-URI en de liggingsfoto een data-URL; de beelden als data-URI inbakken zou elk bevroren snapshot ruim een halve megabyte zwaarder maken in de database, dus dat is bewust niet gedaan. Drie proefgroepen groen op code gesneden uit het gepatchte bestand. Geen SQL, geen Edge Function.

## v4.58.0 — Het per-stap-label zegt hoeveel (brok staplabel)

### Wat er nu kan

In de per-stap-modus van het beurtvenster vertelt een dichtgeklapte regel nu echt wat er staat. Staan alle stappen van de regel op hetzelfde percentage, dan staat er dat getal: alles 70%. Lopen ze uiteen, dan staat er het bereik: 40 tot 100%. Uit blijft het woord voor een regel die helemaal op nul staat. Het oude label variabel, dat niets zei over de zwaarte van de schaling, is daarmee weg.

Het snelveld Zet alle stappen op per hoofdgroep toont voortaan de waarde die er feitelijk staat. Staan alle stappen van de hoofdgroep gelijk, dan staat dat getal in het veld, ook wanneer je het venster later opnieuw opent. Zet je daarna één losse stap anders, dan loopt het veld leeg en vertellen de regellabels met hun bereik het verhaal. Het veld is geen geheugen maar een meting: het kan nooit een waarde tonen die niet meer klopt.

De aanleiding was de melding dat het snelveld het percentage leek te vergeten. De waarden stonden aantoonbaar goed, alleen de weergave zei het niet. Dat is hiermee opgelost.

### Hoe het onder de kap zit

Puur weergave, de rekenkern en de handlers zijn niet geraakt. _ohpMbStapSamenvatting bepaalt nu min en max over de stappen van de regel, waarbij een afwezige sleutel als 100 telt: gelijk wordt alles X%, alles nul blijft uit met gedimde stijl en gemengd wordt het bereik. Het nieuwe _ohpMbPctTekst formatteert het getal in nl-notatie, dus 12,5 met komma als er ooit een decimaal wordt ingevuld. Het nieuwe _ohpMbPsSnelWaarde loopt alle stappen van de hoofdgroep langs en levert het gedeelde getal als tekst voor het value-attribuut van het snelveld, met punt omdat het een number-input is, of leeg bij ongelijke waarden. Besluiten van 31-08-2026: het bereik gekozen boven een telling zoals 3 van 5 aangepast en de afgeleide waarde boven letterlijk onthouden, omdat een onthouden waarde kan liegen zodra losse cellen daarna anders staan en het sluiten van het venster niet overleeft zonder opslag in het plan.

Drie proefgroepen groen op functies gesneden uit het gepatchte bestand, achtentwintig onderdelen: het regellabel in alle standen inclusief decimalen, afwezige sleutels en het niet-gedimde bereik met een nul erin; de snelveldafleiding inclusief de hoofdgroep zonder stappen, expliciete 100 naast afwezig en alles nul; en het venster onder jsdom met render, een celwijziging die het veld leeg laat lopen en het bereik toont, snelveldinvoer die overal doorwerkt en na de herrender zichtbaar blijft, de uit-stijl, decimalen en het parseFloat-vangnet bij lege invoer. Namen _ohpMbPctTekst en _ohpMbPsSnelWaarde vooraf op nul treffers gecontroleerd. Geen SQL, geen Edge Function, SYSTEEM.md ongemoeid.

## v4.57.0 — Staartkosten per beurt in de hand (brok staartingreep)

### Wat er nu kan

In het bewerkvenster van een onderhoudsbeurt staat voortaan een blok Staartkosten uit de bron-calculatie. Elke staartpost staat erin met zijn type, zijn tarief en het automatische bedrag voor precies deze beurt. Per post kies je uit drie standen. Automatisch is het bestaande gedrag: vast en per eenheid schalen met het beurtpercentage mee en per dag en per week volgen de factureerbare beurtdagen. Eigen zet bij een dag-, week- of eenheidspost een eigen aantal neer dat rekent met het tarief uit de bron, en bij een vaste of percentagepost een eigen bedrag. Uit haalt de post voor deze beurt uit de som.

Dit lost het hoogwerkerprobleem op. Een hoogwerker huur je per dag en niet per percentage: bij een beurt van vijftien procent wil je niet vijftien procent van een hoogwerker, je wilt er één dag, of geen. Zet het aantal op 1 of op 0 en klaar. Omdat het eigen aantal met het brontarief rekent, loopt een latere tariefwijziging in de calculatie gewoon door in alle beurten met een eigen aantal.

De Σ-verantwoording benoemt elke ingreep en zet er altijd de automatische waarde als spiegel naast, dus je ziet per beurt wat de app zelf gerekend zou hebben. Moduswissel in het venster bewaart de ingrepen: wissel je van algemeen percentage naar per regel, dan blijven de staartkeuzes staan. De knop Kopieer uit andere beurt neemt ze mee en het kopieermenu telt ze in de samenvatting. Beurten zonder ingreep rekenen tot op de cent hetzelfde als voorheen.

Eén grens om te kennen: een staartpost met telt mee in werkdagen voedt de urenberekening ook bij een ingreep met zijn automatische waarde. De ingreep raakt het eurobedrag in de staart, niet de dagen en weken die eruit volgen.

### Hoe het onder de kap zit

De ingreep leeft als sleutel staart in de bestaande jsonb-kolom scaling van onderhoudsplan_beurten, per staartpost-id: { m: 'aantal', n: 2 } voor een eigen aantal, { m: 'bedrag', b: 500 } voor een eigen bedrag en { m: 'uit' } voor uitgezet. Geen SQL dus. Een afwezige sleutel of een vorm die niet bij het type past, bijvoorbeeld na een typewijziging in de bron, valt in de rekenkern én in het venster terug op automatisch. In stap 7 van _ohpBeurtBasisBedrag krijgt een ingreep bewust geen extraFactor en geen dagen-schaling: het ingevulde getal is het oordeel. De trace draagt per post voortaan id, eenheid, tarief (bedragPerEenheid) en de automatische waarde (autoNetto) mee, plus het ingreeplabel en het aantal.

Het venster rekent niet zelf: _ohpMbUpdateBasisBedrag draait de rekenkern nu met trace en het nieuwe _ohpMbStWaarden schrijft alleen de automatisch-teksten bij, zodat de focus in een invoerveld blijft staan terwijl het basisbedrag live meebeweegt. _ohpMbRenderStaart bouwt de rijen met per post drie radioknoppen en een aantal- of bedragveld, schrijft rechtstreeks in _ohpMb.scaling.staart en ruimt op: alles terug op automatisch wist de sleutel, dus onaangeraakte beurten blijven byte voor byte gelijk in de database. _ohpMbZetModus tilt de staartsleutel over de scaling-reset heen (besluit 31-08-2026, de ingrepen staan los van de regelkeuze) en _ohpMbKopieerUitBeurt rendert het blok mee na kopiëren; het kopieermenu telt de ingrepen in de samenvatting. De Σ-verantwoording kreeg per ingreepsoort een eigen regel met eenheidswoord in enkelvoud en meervoud.

Vijf proefgroepen groen op functies gesneden uit het gepatchte bestand, zevenentwintig onderdelen: de rekenkern met baseline byte-gelijk aan v4.56.0 op honderd en op vijftig procent, de drie ingreepvormen, de terugval bij vorm-mismatch, de bewuste nul, het per-regelgeval waar het automatische aantal nul dagen zou zijn en de telt-in-werkdagen-grens; het moduswisselbehoud met en zonder bevestigingsvraag; de kopieersamenvatting in enkelvoud en meervoud; de verantwoordingslabels met spiegel; en het venster zelf onder jsdom met render, invoerflow, opruiming en de nette meldingen zonder bron of posten. Namen _ohpMbRenderStaart, _ohpMbStWaarden, ohpMbStaartBlok, ohp-mb-st-rij, ohp-mb-st-n, ohp-mb-st-auto, ohp-mb-st-eenh en data-stid vooraf op nul treffers gecontroleerd. Geen SQL, geen Edge Function, SYSTEEM.md ongemoeid.

### Wat je moet doen

1. `index.html` en `CHANGELOG.md` uploaden.
2. Hard verversen (Cmd+Shift+R). Open een plan met een hoogwerker in de bron, open een beurt en zet bij de hoogwerker Eigen aantal op 1: het basisbedrag hoort live te verspringen met het dagtarief en de Σ-verantwoording toont de regel eigen aantal met de automatische waarde erachter.
3. Wissel in hetzelfde venster van modus en zie dat de staartkeuze blijft staan. Sla op, heropen de beurt en controleer dat de keuze terugkomt.

## v4.56.0 — De eigen plannaam (brok plannaam)

### Wat er nu kan

Een onderhoudsplan draagt voortaan zijn eigen naam. Op de Onderhoudsplan-tab staat bovenin het parameterblok een veld Plannaam met daarnaast de knop Vul jaartallen in: die zet de naam van de bron-calculatie neer met het startjaar en het eindjaar van het plan erachter, bijvoorbeeld Woonhuis Prick 2027-2041. Het eindjaar is het jaar van de laatste geplande beurt, dezelfde definitie als het invulveld {eindjaar} op de planbrief. De voorgestelde naam kun je daarna gewoon aanpassen.

Laat je het veld leeg, dan verandert er niets: overal blijft de naam van de bron-calculatie staan, precies zoals voorheen. De grijze tekst in het veld toont op welke naam wordt teruggevallen. Vul je wel een naam in, dan staat die op het interne print, in de Betreft-regel van de planbrief, in de kop van de bijlage wanneer er geen klantnaam is, in de voorgestelde bestandsnaam bij het printen, in het accordeervenster en in de twee lijsten op het dashboard. Het zoekveld van het plannenarchief vindt een plan op de eigen naam en op de calculatienaam en op de klant, dus zoeken op de oude naam blijft werken.

Wat bewust niet meebeweegt: bevroren accordeersnapshots (die veranderen nooit), de Planning-tab (die groepeert op klant) en de bronkiezer (die kiest een calculatie, geen plan). Het onderwerp van de mails, de opvolgmails en de kopregel van de klantpagina komen uit drie Edge Functions en tonen de calculatienaam tot de functieronde die hierna komt.

### Hoe het onder de kap zit

Kolom naam (text null) op onderhoudsplannen via een los idempotent SQL-bestand, al uitgevoerd. Gemapt in _mapOhpFromDB en _mapOhpToDB en meegenomen in de hele parameterketen: _ohpSaveParams, _ohpReadParamsFromUI, _ohpRenderParams en de eventbinding (veld ohpNaam met input naar _ohpScheduleSave en change naar _ohpFlushSave, gelijk aan de andere velden; veld en knop grijzen mee uit zonder gekozen bron-calculatie). Nieuwe helper _ohpPlanNaam(plan, calc): de getrimde eigen naam gaat voor en anders de calc-naam, dus een leeg veld of alleen spaties is een bewuste terugval. Toegepast op de koptitel van het interne print, de Betreft-regel in _ohpBriefBlokken via een lokale const _planNm, de masthead-projectnaam in _ohpBuildOfferteHTML waar de bestaande scope-splitsing op de pijp gewoon doorwerkt, de printbestandsnaam via _setPrintTitle en de twee subregels van _ohpAccordBeheerRender.

Het plannenarchief selecteert de kolom naam mee, zet planNaam naast de calc-naam in planInfos, toont planNaam voor de calc-naam en zoekt op allebei plus de klant. Het Reacties-blok haalt eigen plannamen op met een losse .in()-query op onderhoudsplannen en bewust niet met een PostgREST-embed: een foreign key van offerte_accorderingen.onderhoudsplan_id naar onderhoudsplannen is niet gegarandeerd aanwezig en de losse query heeft die niet nodig. Die ophaalronde zit in try/catch met console.warn en de terugval op de calc-naam blijft altijd staan. De suggestieknop loopt via twee functies: _ohpNaamVoorstel(plan, calc) bouwt de tekst met de echte cijfers uit _ohpPlanCijfers en geeft null zonder prijspeil of zonder beurt, en _ohpNaamSuggestie schrijft het veld en flusht de save.

Zestien functies uit het gepatchte bestand gesneden en vier proefgroepen groen: de terugvalregels van _ohpPlanNaam, de rondrit door de twee mapfuncties met trim en null, het naamvoorstel op de echte cijferketen en de routering van de knop inclusief de twee wachttoasten. Namen _ohpPlanNaam, _ohpNaamVoorstel, _ohpNaamSuggestie, ohpNaam, ohpNaamSuggestie, _planNm, _planNamen en planNaam vooraf op nul treffers gecontroleerd. Vereist SQL (los geleverd, al uitgevoerd). Edge Functions in deze release ongemoeid; de functieronde volgt apart.

### Wat je moet doen

1. `index.html`, `CHANGELOG.md` en `SYSTEEM.md` uploaden.
2. Hard verversen (Cmd+Shift+R). Open een plan, druk op Vul jaartallen in en controleer de Betreft-regel via de knop Voorbeeld in het Planbrief-venster en de koptitel op het interne print. Maak het veld leeg en zie dat de calculatienaam terugkomt.
3. Voor de functieronde: plak de actuele bron van offerte-verzenden, offerte-herinnering en offerte-accord.

## v4.55.0 — De mail kent het verschil tussen nieuw en verlenging (brok 5c)

### Wat er nu kan

Verstuur je de accordeerlink van een verlengingsplan, dan vult het mailvenster voortaan automatisch een verlengingstekst voor: dank voor het vertrouwen van de afgelopen jaren, het voorstel voor de verlenging en de verwijzing naar de brief voorin het document. Kort en zonder bedragen, want de brief draagt het volledige verhaal. Op elk ander plan blijft de vertrouwde generieke tekst staan. Het venster meldt met een regeltje waarom de tekst is voorgevuld en blijft volledig bewerkbaar, dus je kunt per klant altijd nog schaven voordat je op Versturen drukt.

De herkenning volgt de brief: staat in de briefconfiguratie van het plan een inleiding-variant met verlenging in de naam, dan is het een verlengingsplan. Eén bron van waarheid; kies je de verlengingsbrief, dan stelt de mail zich vanzelf goed voor. Twee grenzen om te kennen: een inleiding die alleen uit eigen tekst bestaat wordt niet herkend (pas de mail dan handmatig aan in het venster) en hernoem je de verlengingsvariant in de bibliotheek zó dat het woord verlenging eruit verdwijnt, dan stopt de herkenning.

### Hoe het onder de kap zit

Nieuwe helper `_ohpPlanIsVerlenging(plan)`: leest de briefconfiguratie via `_ohpBriefCfg` en geeft true wanneer een gekozen inleiding-variant het woord verlenging in de naam draagt, hoofdletterongevoelig. De terugvaltak van `_ohpBriefCfg` kan dit nooit per ongeluk worden, want die kiest alleen std_plan-varianten en de verlengingsvariant heeft bewust geen Plan-vinkje; de hele helper zit in try/catch met false als terugval. `_ohpPlanStandaardtekst` kreeg een tweede parameter isVerlenging met een eigen teksttak in de spelling van het klantdocument (Onderhouds garantie+ plan); zonder tweede argument is de functie byte voor byte de oude, bewezen in de proeven. `_ohpPlanMailen` bepaalt de vlag één keer, geeft hem door aan de voorvultekst en toont bij een verlengingsplan de meldingsregel. De verzendweg is ongewijzigd: de tekst gaat als body.tekst naar `offerte-verzenden` en vervangt daar de vaste intro, precies het mechanisme dat de functie sinds v4.28.0 draagt en waarvoor de plan-tak van v4.51.0 de haak al had geslagen. Geen functiewijziging en geen deploy dus. Vier proefgroepen groen op gesneden code: herkenning met en zonder stapel, vijf gevallen zonder valse treffer (standaardplan, terugvaltak, eigen tekst, uitgezette sectie, null), de twee teksttakken en het mailvenster op beide plansoorten. Bijvangst voor de gereedschapskist: de string-bewuste snijder struikelde over regex-literals met aanhalingstekens erin (zoals in `_accordEsc`); zulke functies snijden voortaan op regelpatroon. Geen SQL, geen Edge Function.

### Wat je moet doen

1. `index.html`, `CHANGELOG.md` en `SYSTEEM.md` uploaden. Er hoeft niets gedeployd: de Edge Function `offerte-verzenden` is ongemoeid.
2. Hard verversen (Cmd+Shift+R), open op het verlengingsplan Accordeerlink en dan Mailen: de verlengingstekst hoort voorgevuld te staan met het regeltje erboven. Open hetzelfde venster op een gewoon plan en controleer dat daar de generieke tekst staat.

## v4.54.0 — Voorbeeldknop voor de planbrief (brok 5b)

### Wat er nu kan

Het Planbrief-venster heeft naast Opslaan een knop **Voorbeeld** gekregen. Die toont de brief als leestekst: alle secties in briefvolgorde, de invulvelden ingevuld, het briefhoofd met klantadres en Betreft-regel erboven en de ondertekening met de slotzin eronder. Het voorbeeld toont de actuele stand van het venster, dus ook eigen tekst die je nog niet hebt opgeslagen: typen, bekijken, bijschaven en dan pas opslaan. Met **Terug** sta je weer in het venster op de plek waar je was, met alles wat je had ingevuld. Zonder bron-calculatie of bij een lege brief zegt het voorbeeld dat eerlijk in plaats van een leeg vlak te tonen; dat zijn exact de gevallen waarin de echte brief ook wegblijft. Het is een leesweergave: op papier komt de brief in het briefpapier met de vaste paginakop.

### Hoe het onder de kap zit

`_ohpBriefBlokken` kreeg een optionele derde parameter `cfgArg`; zonder argument valt hij terug op `_ohpBriefCfg(plan)` en gedraagt hij zich byte voor byte als voorheen, dus de printroute en het accordeersnapshot merken niets. De nieuwe `_ohpBriefVoorbeeld` draait die echte bouwer op de venster-stand met de bron-calc uit `_ohpBronCalc` en zet de blokken in dezelfde overlay, onder een klein eigen stijlblok met de nieuwe klasse `brief-vb`, omdat de echte briefopmaak in de scoped style van de documentbouwer zit. Nul gedupliceerde volgorde- of filterlogica: het voorbeeld kan nooit stilletjes van de brief gaan afwijken. `_ohpBriefVbTerug` zet eerst de bewaarde schuifpositie terug (nieuwe module-let `_ohpBriefVbScroll`) en roept dan `_ohpBriefRender` aan, dat die positie over het hertekenen heen vasthoudt; het voorbeeld zelf opent altijd bovenaan. Vijf proefgroepen groen op een snede van 36 echte functies uit het gepatchte bestand, zonder stubs voor paginaconstanten: de bouwer met en zonder cfgArg, de invulveldketen tot en met `_ohpPlanCijfers`, de terugweg met behoud van stand en schuifpositie en de twee eerlijke meldingen. Geen SQL, geen Edge Function.

### Wat je moet doen

1. `index.html`, `CHANGELOG.md` en `SYSTEEM.md` uploaden.
2. Hard verversen (Cmd+Shift+R), Planbrief openen op een particulier plan en op **Voorbeeld** drukken. Controleer dat je eigen tekst en de invulvelden kloppen en dat Terug je op dezelfde plek in het venster terugzet.

## v4.53.1 — Twee beeldcorrecties: aanhefletter en weerzijde-waaier

### Wat er anders is

De aanhefalinea van de particuliere bijlage, het blok onder de liggingsfoto, stond op 13pt in gewicht 500 tegenover 10,5pt lopende tekst. Dat was ooit één welkomstzin en dan werkt een grotere letter als opening, maar sinds de betaalkeuzezin van v4.50.0 eraan vastzit is het op een keuzedocument een alinea van vier regels en leest dat als schreeuwen, zeker nu de planbrief van v4.52.0 ervoor zit en de echte opening al draagt. De alinea staat nu op de gewone documentletter van 10,5pt met regelafstand 1,55, gelijk aan de lopende tekst; het gewicht 500 en het scheidingslijntje eronder blijven staan zodat het blok nog net als opening voelt. Raakt alleen de particuliere bijlage, de VvE-tak heeft geen aanhefblok.

De oranje weerzijde-waaier bij het kompas was met 28 procent dekking zonder rand nauwelijks te onderscheiden op het grijs van een luchtfoto. De vulling gaat naar 32 procent en over hetzelfde pad komt een strakke oranje randlijn, want juist de rand geeft het vlak zijn vorm op een drukke ondergrond. De keuze is gemaakt op een proefbeeld op de echte foto van het plan; de variant met de waaier over het pand zelf is daarbij bewust afgewezen, de waaier blijft de richtingslegenda bij het kompas. De kompasschijf tekent na de waaier en blijft dus schoon wit. Twee proeven groen op de gesneden tekenfunctie met een registrerende canvas-stub: waaier met rand zodra de weerzijde aanstaat, helemaal niets zodra hij uitstaat.

### Wat je moet doen

1. `index.html`, `CHANGELOG.md` en `SYSTEEM.md` uploaden.
2. Hard verversen (Cmd+Shift+R). De aanhefletter staat meteen goed op elke volgende print.
3. Het liggingsbeeld wordt eenmalig gemaakt en opgeslagen: druk op het plan bij de ligging op **Vernieuwen** om de nieuwe waaier te krijgen. Bevroren accordeerlinks veranderen niet mee.

## v4.53.0 — Eigen tekst per plan in de planbrief (brok 5a)

### Wat er nu kan

Het Planbrief-venster toont onder elke variantkeuze voortaan de tekst zelf, in een tekstvak dat je direct bewerkt. Het is precies het model van de offerteteksten op de Calculatie-tab, met precies hetzelfde gedrag. Wijzig je iets, dan geldt die tekst alleen voor dit ene plan: het blok krijgt de badge ✎ aangepast en een knop ↺ die teruggaat naar de bibliotheektekst. Kies je een andere variant, dan volgt het blok weer de bibliotheek en is de eigen tekst weg. Typ je exact de bibliotheektekst terug, dan telt het blok niet als aangepast. Nieuw is ook dat een blok zonder gekozen variant mag bestaan zolang er tekst in staat, dezelfde vrijheid als op de offerte. Daarmee kan een verlengingsplan een persoonlijke alinea krijgen, bijvoorbeeld met het oude maandbedrag van die ene klant of een Bijzonderheden-zin uit de oude brieven, zonder dat daarvoor een bibliotheekvariant hoeft te bestaan. De invulvelden zoals {klant}, {aantal_jaar} en {gemiddeld_per_maand} werken in eigen tekst net zo als in bibliotheektekst.

Twee dingen om te blijven weten. Eigen tekst is niet nagelezen zoals de bibliotheekteksten destijds; lees hem zelf na voordat de brief de deur uitgaat. En wijzig je de brief op een plan met een openstaande accordeerlink, dan verandert het bevroren document niet mee; maak dan een nieuwe link aan.

### Hoe het onder de kap zit

De leesvolgorde bestond al: `_offBlokTekst` pakt `blok.tekst` vóór de bibliotheek, sinds de Calculatie-tab. Er waren precies twee plekken die de tekst wegstripten, allebei met dezelfde map op alleen variantId: `_ohpBriefCfg` bij het lezen en `_ohpBriefOpslaan` bij het schrijven. Die twee filteren nu op variantId of niet-lege tekst en nemen `tekst` mee wanneer die bestaat. Aan de briefbouwer `_ohpBriefBlokken` is niets veranderd; omdat print en accordeersnapshot dezelfde bouwer delen, pagineert en bevriest eigen tekst vanzelf mee. De invulvelden lopen via `_offVulVelden` ook door eigen tekst. Het venster `_ohpBriefCfgHtml` kreeg per blok een textarea met de effectieve tekst (3 tot 12 rijen op het aantal regels, model `_offCfgBlokHtml`), bij aangepaste tekst de badge plus de herstelknop `_ohpBriefReset`. `_ohpBriefVar` zet bij een variantwissel de tekst op null en hertekent, wat hij eerder niet hoefde. De nieuwe `_ohpBriefTekst` doet de slimme nulzetting: exact de bibliotheektekst terugtypen levert geen aangepast blok op. `_ohpBriefRender` houdt de schuifpositie van de modal vast bij het hertekenen, anders sprong het venster met twaalf tekstvakken na elke wijziging naar boven. De tekst reist in de bestaande jsonb-vorm `brief.secties[code].blokken[i].tekst`; de opslag raakt alleen de sleutel `brief` via de gerichte lees-samenvoeg-schrijfronde van v4.52.0 en de kolom zit onveranderd niet in `_mapOhpToDB`. Tien proeven groen op code die string-bewust uit het gepatchte bestand is gesneden, zonder stubs voor paginaconstanten, waaronder de volledige opslagronde met behoud van de andere sleutels in `offerte_config`. Geen SQL, geen Edge Function.

### Wat je moet doen

1. `index.html`, `CHANGELOG.md` en `SYSTEEM.md` uploaden.
2. Hard verversen (Cmd+Shift+R) en op een particulier plan **Planbrief** openen: onder elke variantkeuze hoort een tekstvak te staan. Pas ergens een woord aan, sla op, open het venster opnieuw en controleer de badge en de herstelknop.
3. Print **Offerte OHP** en controleer dat de aangepaste tekst in de brief staat.

## v4.52.1 — Reparatie: de planbrief bleef stilletjes leeg

### Wat er mis was

De briefbouwer `_ohpBriefBlokken` verwees in het ondertekenblok naar `BEDRIJF.naam`. Die constante bestaat wél, maar lokaal bìnnen `_bouwOfferteDocHtml`, de documentbouwer van de gewone offerte (v3.73.0). Op paginaniveau bestaat hij niet, dus elke opbouw van de brief eindigde in een `ReferenceError: BEDRIJF is not defined`. Het vangnet van de bouwer ving die fout op en gaf een lege brief terug, precies zoals ontworpen (de brief mag de bijlage nooit blokkeren), maar zonder iets te melden. Het gevolg: elke planbrief bleef sinds v4.52.0 leeg, op beide routes (opgeslagen planconfig én dynamische Plan-vinkjes), hoe vol de bibliotheek ook stond. Dezelfde valkuil als de LOGO_ERNES-fout van v3.59.2: een constante die lokaal aan de ene bouwer hangt en vanuit een andere wordt aangeroepen.

De fout is gevonden door de draaiende browserfunctie zelf te herdraaien met een opengezette catch. De 33 slice-tests van v4.52.0 misten hem omdat ze BEDRIJF als stub meegaven.

### De reparatie

Het ondertekenblok leest de bedrijfsnaam nu rechtstreeks uit `data.settings.bedrijf.naam`, met terugval Ernes schilders: exact dezelfde bron en terugval als de gewone offerte, zodat een aangepaste bedrijfsnaam in de Instellingen op beide documenten doorwerkt. Verder is de bouwer ongemoeid. De vangnet-catch logt voortaan `console.warn` met de fout: de brief blijft de bijlage beschermen, maar faalt nooit meer geluidloos.

Nieuwe vaste kwaliteitspoort naast de bestaande: elke kale globale naam die een gewijzigde functie gebruikt moet aantoonbaar in het bestand gedefinieerd zijn, de spiegel van de naamkolonisatiecheck. De slice-tests van deze release draaien zonder stubs voor paginaconstanten en bewijzen beide briefroutes, de terugvalnaam, een eigen bedrijfsnaam uit de instellingen en de nieuwe console-melding.

### Wat je moet doen

1. `index.html`, `CHANGELOG.md` en `SYSTEEM.md` uploaden.
2. Hard verversen (Cmd+Shift+R) en op een particulier plan **Offerte OHP** printen: de brief hoort nu vóór de brochure te staan en de brochure begint op een verse pagina.

## v4.52.0 — De planbrief (brok 4 van de planbriefroadmap)

### Wat er nu kan

Een particulier onderhoudsplan kan voortaan een echte offertebrief meekrijgen die **vóór de brochure-bijlage** staat. De brief print mee met **Offerte OHP** en bevriest mee in de accordeerlink, want beide lopen door dezelfde documentbouwer. De brochure begint na de brief altijd op een verse pagina.

De teksten komen uit de bestaande tekstenbibliotheek. Elke variant heeft er een vierde vinkje **Plan** bij (naast Consument, VvE en Zakelijk), en er zijn vier nieuwe secties die alleen op de brief bestaan: **Duurzaamheid**, **Veiligheid**, **Resultaten van het plan** en **Klantquotes**. Die vier verschijnen nooit op een gewone schilderofferte: het Offerte-blok en het voorbeeldvenster verbergen ze, en de twee documentbouwers slaan ze als borg over. De secties **Betaling** en **Garantie** zijn stapelbaar geworden, zodat de brief er meerdere blokken in kan dragen (bijvoorbeeld de betaalmechanica plus een startbeurtvariant, of Vakwerk, aansprakelijkheid en algemene voorwaarden apart).

Met de nieuwe knop **✉️ Planbrief** in het Beurten-blok kies je per plan welke secties aanstaan en welke variant erin komt; bij stapelbare secties kun je blokken toevoegen en weghalen. Sla je niets op, dan volgt de brief vanzelf de Plan-vinkjes uit de bibliotheek. Een sectie zonder gekozen of gevulde tekst blijft altijd weg, en zolang er nog geen enkele Plan-variant bestaat is de brief leeg en is het document byte voor byte de brochure van voorheen. Je kunt dus veilig uploaden voordat je ook maar één tekst getypt hebt.

Er zijn zeven nieuwe invulvelden voor in de brieftekst: `{aantal_jaar}`, `{startjaar}`, `{eindjaar}`, `{gemiddeld_per_maand}`, `{aantal_incassos}`, `{incasso_periode}` en `{totale_investering}`. `{eindjaar}` is het jaar van de **laatste geplande beurt** (besluit 29-08-2026), zodat de brief per definitie klopt met de jaarblokken die de klant ernaast ziet. `{geldig_tot}` werkt in de brief ook en pakt de geldigheid van het plan zelf. De VvE-bijlage is bewust ongemoeid: de knop weigert een VvE-plan met een nette melding.

### Hoe het onder de kap zit

De vier briefsecties staan in `OFFERTE_SECTIES` direct na de inleiding met de nieuwe vlag `alleenPlan: true`. `_offCfg` zet zulke secties op een gewone offerte standaard op `aan: false`, de offerte-UI en het voorbeeldvenster slaan ze over, en de HTML- en pdfmake-bouwer doen dat als dubbele borg ook. Op `offerte_teksten` wordt `std_plan` nu in- en uitgelezen (de kolom bestaat sinds brok 1).

De briefbouwer `_ohpBriefBlokken(plan, calc)` hangt zijn blokken als eerste kinderen in `#obBlocks` van de particuliere tak van `_ohpBuildOfferteHTML`; de VvE-tak is byte voor byte onaangeraakt. Opbouw: een briefhoofd met het klantadres (via `_offAdresEffectief` en `_offContactVol`) en een Betreft-regel — bedrijfsgegevens, kenmerk en datum staan al in de masthead die elke pagina meeloopt — dan de tekstsecties in lijstvolgorde met de kop aan de eerste alinea geplakt en **elke alinea als eigen blok**, zodat `_ohpPaginate` binnen de brief per alinea kan breken. Daarna een vast ondertekenblok met de ingebakken handtekening en als laatste de slotzin. Het laatste briefblok draagt `data-break="after"`; de paginator flusht daarop, een additieve uitbreiding waar bestaande blokken niets van merken. De hele bouwer zit in try/catch met lege terugval: de brief mag de bijlage nooit blokkeren.

De variantkeuze loopt via `_ohpBriefVariantId`: de bovenste variant met het Plan-vinkje, en bewust **geen** terugval op de bovenste variant zoals `_offStandaardVariantId` dat doet, want een calculatie-tekst hoort nooit ongevraagd in een klantbrief. `_ohpBriefCfg` legt de sectiestanden vast: opgeslagen keuzes uit `onderhoudsplannen.offerte_config.brief.secties` gaan voor, al het overige volgt dynamisch de Plan-vinkjes met een vaste aan-lijst.

De cijfers komen uit de nieuwe `_ohpPlanCijfers`, exact de rekenweg van de bijlage (basisbedrag × indexfactor × btw, splitsing op mee-in-het-gemiddelde), met een wederzijdse verwijsopmerking tegen stille drift. `_offVulVelden` kreeg twee optionele parameters (plan en een expliciete calc) en leest bij een expliciete calc de offerte-instellingen rechtstreeks in plaats van via `_offCfg`, dat aan de open calculatie hangt. `_mapOhpFromDB` mapt `offerte_config` nu **alleen-lezen** naar `plan.offerteConfig`; de kolom blijft bewust buiten `_mapOhpToDB` en alle schrijfwerk gaat via dezelfde gerichte lees-samenvoeg-schrijfronde als v4.51.0. `_ohpAccordNieuweLink` zet na de geslaagde schrijfronde het geheugen gelijk aan de server, zodat het bevroren snapshot de verse geldigheid in `{geldig_tot}` draagt.

Het venster `ohpBriefConfig` gebruikt dezelfde overlay als het accordeervenster. Opslaan schrijft alleen de sleutel `brief` en laat nummer, geldigheid en offertedatum met rust. Alle nieuwe namen en CSS-klassen zijn vooraf op nul treffers gecontroleerd; 33 slice-tests op code uit het gepatchte bestand slagen.

### Wat je moet doen

1. `index.html` uploaden. Meer niet: geen SQL, geen Edge Function (de kolommen van brok 1 doen het werk).
2. In het bibliotheekbeheer de briefteksten typen en per variant het **Plan**-vinkje zetten. Zolang je dat niet doet, verandert er niets aan de documenten.
3. Testen op een particulier proefplan: knop **Planbrief** openen, secties nalopen, dan **Offerte OHP** printen en controleren dat de brief voorop staat en de brochure op een nieuwe pagina begint. Een VvE-plan moet de knop weigeren, en een gewone offerte mag nergens de vier nieuwe secties tonen.

## v4.51.0 — Accordeerlink voor onderhoudsplannen (stap 3, de app-kant)

### Wat er nu kan

Een onderhoudsplan kan voortaan zelf ter goedkeuring naar de klant, los van de offerte van de schilderbeurt. In het Beurten-blok van de Onderhoudsplan-tab staat naast **Offerte OHP** een nieuwe knop **Accordeerlink**. Die opent een eigen venster: plannummer invullen (het eigen Yoobi-verkoopnummer van het plan, verplicht, zonder nummer geen link), e-mailadres (voorgevuld uit het Offerte-blok van de calculatie) en de geldigheid, standaard 21 dagen bij particulier en 180 bij een VvE, met een waarschuwing als een VvE-plan korter gezet wordt. Aanmaken bevriest de klantbijlage precies zoals hij op dat moment print. Mailen gaat via dezelfde Edge Function als de offerte en zet de planstatus op Verzonden; geaccepteerd en verloren vallen nooit terug.

De klant ziet de bevroren bijlage op zijn eigen pagina met de kop **Onderhoudsplan ter goedkeuring**. Op een plan met betaalmodel Beide moet hij eerst kiezen tussen per beurt en maandelijks voordat hij akkoord kan geven; de akkoordzin draait live mee met die keuze, de keuze komt terug in de bevestiging, in de banner bij heropening en in het beheervenster. Een bedrag staat er bewust niet in de akkoordzin (besluit 29-08-2026).

### Hoe het onder de kap zit

De planlink hangt aan de nieuwe kolom `onderhoudsplan_id` uit stap 1; `calculatie_id` blijft gevuld. De vier bestaande lezers van `offerte_accorderingen` zijn gescheiden zodat plan- en offertelinks elkaar nooit raken: `accordLinkBeheer`, de herzieningsdetectie en de opruim-delete in `_accordNieuweLink` en de archiveer-lezer filteren voortaan op `onderhoudsplan_id` leeg, en het dashboardblok selecteert de kolom erbij, heet **Reacties op offertes en plannen** en toont een grijze pil *plan* bij planreacties.

Het plannummer, de geldigheid en de offertedatum gaan met een gerichte lees-samenvoeg-schrijfronde naar `onderhoudsplannen.offerte_config`. Die kolom zit bewust niet in `_mapOhpToDB`, dus een gewone plan-opslag kan deze velden nooit overschrijven, hetzelfde patroon als `offerte_config` op calculaties sinds v3.58.0.

De momentopname volgt exact de printroute: liggingsfoto klaarzetten, `_ohpBuildOfferteHTML` in printArea, wachten op de vier Libre Franklin-gewichten (de paginering meet hoogtes en een fallback-font geeft andere paginagrenzen dan de print), afbeeldingen decoderen, `_ohpPaginate`, de gepagineerde HTML uitlezen en printArea leegmaken. De klantpagina rendert die HTML in het bestaande iframe; omdat de fontlink in de app-head staat en dus niet in de print-CSS zit, kreeg `_accordOfferteSrcdoc` een optionele extra head waarmee de planweergave Libre Franklin laadt. De stempel op het document wordt bij een plan overgeslagen: de bijlage heeft geen ondertekenvak en de terugval zou een losse regel onder de brochure hangen. De banner is daar het bewijs.

`_accordWireActies`, `_accordFormHtml` en `_accordVerstuur` kregen een opts-parameter (isPlan, keuzeNodig) met leeg als standaard, zodat het offertepad zich byte voor byte gedraagt als voorheen. De verplichte betaalkeuze gebruikt de bestaande ac-check-opmaak, dus geen nieuwe CSS-klassen. De client meldt bij een ontbrekende keuze exact de serverzin, zodat de klant nooit twee verschillende teksten ziet.

In het planvenster staat de noodrem op de opvolgautomaat, zonder het vooruitrekenrooster van het offertevenster: dat rooster leest offertevelden van de calculatie en zou voor plannen een eigen rekenlijn vragen, terwijl de gedeployde herinnering-functie het echte werk al doet (bewuste keuze, kan later alsnog).

### Wat je moet doen

Niets aan de database of de Edge Functions: stap 1 (SQL) en stap 2 (drie functies) draaien sinds 29 augustus. Uploaden van dit bestand volstaat. Oogcontrole gevraagd op iPad en telefoon: opent de bevroren planbijlage netjes op de klantpagina, zowel bij een particulier plan als bij een VvE-plan.

Geen SQL, geen Edge Function.

## v4.50.0 — Drie klantdocumenten in plaats van één

### Wat er misging

In v4.49.0 kreeg de particuliere bijlage een kop met beide betaalwegen naast elkaar. Daarbij is de contant-uitsluiting uit het voorfinancieringsbeeld gehaald, met als gedachte dat de bijlage de maandweg voortaan aan elke particulier aanbiedt. Op de bijlage van Trilsbeek-God, een plan met **Betaalmodel contant** en het voorfinancieringsvinkje aan, leverde dat een sectie **Wat u betaalt en wat wij leveren** op met een rood kader waarin staat dat bij stoppen het verschil met de betaalde maandtermijnen wordt verrekend. Op dat plan lopen geen maandtermijnen. Erger nog: twee alinea's verder, bij **Altijd opzegbaar** op dezelfde pagina, stond dat er bij betaling per beurt niets te verrekenen valt. Het document sprak zichzelf tegen.

De onderliggende fout zat dieper. De kop bood twee wegen aan zonder ergens het woord *of* te gebruiken, dus een klant las dat als twee feiten en niet als een keuze. Hij wist niet dat er wat te kiezen viel, en al helemaal niet waartussen.

### Wat er nu gebeurt

**Het veld Betaalmodel krijgt een derde stand en bepaalt voortaan welk klantdocument eruit komt.**

| Betaalmodel | Kop | Zin op pagina 1 | Keuzeblok | Sectie voorfinanciering |
|---|---|---|---|---|
| Contant | aantal beurten, geen totaalbedrag | nee | nee | nooit |
| Maandelijks | het maandbedrag | nee | nee | als het vinkje aan staat |
| Beide | twee kolommen met **of** ertussen | ja | ja | als het vinkje aan staat |

**Op het keuzedocument ziet de klant de keuze in drie stappen.** Op pagina 1 leest hij direct achter de aanhef dat hij zelf bepaalt hoe hij betaalt. In de kop staat het woordje **of** tussen de twee bedragen. En na het blok over wat hij betaalt en wat wij leveren staat een nieuwe sectie **Hoe u betaalt, kiest u zelf**, met links de beurten met hun bedragen en rechts het maandbedrag met de termijnen en de periode. Daaronder staat dat hij zijn keuze doorgeeft bij het akkoord.

Die plek is bewust gekozen. Pas na de sectie over de maandweg heeft de klant beide wegen gezien, dus pas dan is een vergelijking eerlijk. Staat het voorfinancieringsvinkje uit, dan schuift het keuzeblok vanzelf omhoog naar de plek direct na De planning en klopt de volgorde ook dan.

**Op een zuiver contant document valt nu weg wat er niet hoort.** Geen voorfinancieringsbeeld en geen uitleg over beurten die buiten het maandbedrag vallen, want daar rekent de klant elke beurt apart af en verwijst die uitleg naar een maandbedrag dat nergens staat. De kop toont het aantal beurten en bewust geen totaalbedrag: dat was het afhaakmoment waar v4.49.0 juist vanaf wilde.

**De tekst bij Altijd opzegbaar gaat van twee naar drie takken.** Een VvE en een contant particulier plan krijgen dezelfde tekst, want beide rekenen per beurt af. Op maandelijks staat alleen de balansbelofte. Alleen op het keuzedocument staan beide wegen naast elkaar, want alleen daar heeft de klant nog niet gekozen.

### Wat je moet weten

**Het document belooft iets dat nog niet bestaat.** Er staat dat de klant zijn keuze doorgeeft bij het akkoord, maar er is geen accordeerlink voor onderhoudsplannen. `offerte_accorderingen` hangt aan `calculatie_id` en een plan hangt aan diezelfde calculatie, dus een plan-accordering zou botsen met de accordering van de schilderbeurt die al is afgerekend. Per afspraak van 29 augustus 2026 gaat er geen plan de deur uit voordat dat is opgelost.

**Er staat bewust geen bedrag bij de zin dat beide wegen op hetzelfde uitkomen.** Op Trilsbeek-God tellen de beurten op tot € 21.957,73 terwijl 120 × € 182,98 uitkomt op € 21.957,60. Dertien cent verschil door afronding van het maandbedrag, en dat rekent een klant een keer na.

**De VvE-tak is byte voor byte ongemoeid gebleven.** Zesentwintig proeven groen op code die met `slice()` uit `index.html` is gesneden, waaronder een vergelijking van de hele VvE-blokkenreeks met de vorige versie.

**Vereist SQL, los geleverd:** de check-constraint `onderhoudsplannen_betaalmodel_chk` laat naast `contant` en `abo` nu ook `beide` toe.

## v4.49.0 — De klant kiest zelf hoe hij betaalt

### Wat er misging

Op de particuliere bijlage stond één betaalweg, en welke dat was bepaalde jij met het veld **Betaalmodel** in het plan. Stond dat op abonnement, dan zag de klant een maandbedrag. Stond het op contant, dan zag hij als eerste ding in beeld de **totale investering**. Dat laatste is een afhaakmoment: een bedrag van vijf cijfers bovenaan een offerte laat mensen stoppen met lezen voordat ze weten wat ze ervoor krijgen.

Erger was wat er bij een VvE gebeurde. Betaalmodel staat standaard op abonnement, ook als je dat veld nooit hebt aangeraakt. De tekst bij **Altijd opzegbaar** keek naar dat veld en niet naar het klanttype. Een VvE-plan waarvan het betaalmodel op de standaardwaarde stond kreeg daardoor de belofte dat bij opzegging het uitgevoerde werk tegen de **betaalde maandtermijnen** wordt verrekend. Een VvE betaalt nooit maandelijks, dus die belofte sloeg nergens op en stond wel op papier.

### Wat er nu gebeurt

**De kop van de particuliere bijlage toont beide wegen naast elkaar.** Links het maandbedrag met het aantal termijnen en de periode. Rechts het aantal beurten dat nog komt, met de looptijd en de mededeling dat elke beurt na uitvoering wordt afgerekend. De klant kiest zelf in plaats van dat het veld voor hem kiest.

**Het totaalbedrag staat niet meer in de kop.** Het blijft wel staan in de slotregel van de planningstabel. Helemaal weghalen kan niet: de tabel noemt per jaar het bedrag, dus de klant telt het in een halve minuut zelf op en dan lijkt het alsof je iets verstopt. Wat wel is veranderd is waar het oog als eerste landt.

**Reeds uitgevoerde beurten tellen niet mee** in het aantal rechts. Eenmalige beurten tellen wel mee, want op de per-beurt-weg bestaat het onderscheid tussen wel of niet in het gemiddelde helemaal niet. Dat onderscheid komt alleen doordat het maandbedrag een gemiddelde is.

**De VvE-bijlage is volledig ongemoeid.** De kop, de jaartabel, het liquiditeitsblok en de besluitpagina zijn geen byte veranderd.

**De tekst bij Altijd opzegbaar is herschreven.** Die kijkt nu naar het klanttype in plaats van naar het betaalmodel. Een VvE krijgt de tekst dat er niets te verrekenen valt. Een particulier krijgt een tekst die beide wegen dekt, want op het moment dat hij het leest heeft hij nog niet gekozen.

### Twee dingen die meeliften

Ze moesten mee, anders was de bijlage inconsistent geworden.

**De uitleg over eenmalige beurten** verscheen alleen bij een abonnementsplan. Nu de kop altijd een maandbedrag toont zou die uitleg op een contant plan wegvallen, en dan telt de klant 96 keer het maandbedrag op en denkt dat hij het hele plan heeft terwijl de startonderhoudsbeurt er nog los bij komt.

**De grafiek Betaald tegenover geleverd** werd niet berekend bij een contant plan. Dat is losgekoppeld, ook op je eigen scherm. Je biedt de maandweg voortaan aan elke particulier aan, dus je hoort het beeld van die weg gezien te hebben voordat je hem aanbiedt.

### Bewust blijven staan

Reeds uitgevoerde beurten zitten wél in het maandbedrag links maar niet in de telling rechts. Op een plan waar al een beurt gedaan is telt links dus een beurt meer dan rechts. Gemeld en op verzoek zo gelaten, omdat een bijlage bij een nieuw plan hoort en er dan nog niets is uitgevoerd. Komt dat toch voor, dan is dit de plek om terug te kijken.

De jaartallen blijven op alle zes plekken van de bijlage staan, inclusief de kop en de voettekst op elke pagina. De administratiekosten blijven in de brief en komen niet op de bijlage.

Geen SQL, geen Edge Function.

---

## v4.48.0 — Dupliceren onthoudt je offerte-instellingen

### Wat er misging

Druk je in de lijst op ⎘, dan kwam er een kopie met de hoofdgroepen, de onderdelen, de regels, de verfsystemen, de stappen, de todo's, de staart en de meetstaat erin. Alles wat het rekenwerk is.

Wat niet meekwam was het hele offerteblok: klanttype, adres, werkadres, briefadres, contactpersoon, aanspreekvorm, e-mailadres, telefoonnummer, garantiejaren, prijsweergave, de bijlagevinkjes en alle sectiekeuzes met de teksten die je zelf had bijgesteld. Dat vulde je bij elke kopie opnieuw in. Volgens de aantekening bij v4.10.6 stapelden er in de praktijk acht kopieën op één dag.

Postcode en huisnummer kwamen ook niet mee, terwijl de reisafstand er wel in zat. Een kopie had dus een reisafstand zonder adres dat hem verklaarde.

### Wat er nu gebeurt

Het ⎘-knopje opent eerst een klein venster met de vraag voor wie de kopie is.

**Zelfde klant** neemt het adres, het werkadres, het briefadres, de contactpersoon, de aanspreekvorm, het e-mailadres, het telefoonnummer, de postcode en het huisnummer mee.

**Andere klant** laat die leeg. Ook de klantnaam. Anders staat de naam van de vorige klant nog op je sjabloon terwijl het adres al weg is, en dat is precies hoe een verkeerde naam op een offerte belandt.

In beide gevallen gaan de instellingen mee: klanttype, garantiejaren, prijsweergave, regels-met-hoeveelheden, bijlage kozijnen, bijlage foto's en alle sectiekeuzes.

Het offertenummer, de offertedatum, de geldigheidsdatum en het versienummer komen altijd vers. Dat hoort bij een nieuwe offerte, niet bij een kopie van een oude.

Onveranderd, net als voorheen: foto's, documenten, opnamedatum en deadline gaan niet mee.

### Onder de motorkap

`offerte_config` kon niet in `headerCopy`. `_insertCalcDB` gaat door `_mapCalcHeaderToDB` en dat veld staat daar sinds v3.58.0 bewust niet in, zodat een gewone header-opslag nooit een verse config overschrijft. Er komt daarom een tweede, gerichte update op alleen dat veld, direct na de insert. Mislukt die, dan bestaat de kopie gewoon en is de config leeg, en dat is precies het gedrag van voor deze versie. Je krijgt dan een eigen melding.

`dupCalc(id)` opent alleen nog het venster. Het echte werk zit in `_dupCalcUitvoeren(id, metKlant)`. De onclick op de dashboardrij is ongewijzigd.

De keuze van velden is opgezet als **witte lijst en niet als zwarte**: `_DUP_CFG_ALTIJD` met zeven velden en `_DUP_CFG_KLANT` met zeven velden. Een veld dat daar niet in staat gaat niet mee, ook niet als het later wordt toegevoegd. Zo kan een oud of onbekend veld nooit meeliften.

Diep gekopieerd via een JSON-rondgang, want `adres`, `werkadres`, `briefadres`, `contactpersoon` en `secties` zijn geneste objecten. Bij een ondiepe kopie delen origineel en kopie in het geheugen dezelfde objecten en verandert het adres van het origineel mee tot de volgende herlaadbeurt. Een veld dat niet door de rondgang komt wordt overgeslagen in plaats van de hele duplicatie te laten klappen.

`fresh.offerteConfig` wordt ook in het geheugen gezet, zodat het dashboard niet op een herlaadbeurt hoeft te wachten.

Zeventien proeven groen, gedraaid op code die met `slice()` uit `index.html` is gesneden. Geen SQL, geen Edge Function.

## v4.47.0 — De tijdlijn is weer een tijdlijn

### De balken op de planning

Op de tijdlijn in de bijlage stonden brede oranje balken. De hoogte daarvan had niets met het bedrag te maken: een beurt van € 775,61 kon een hogere balk krijgen dan een van € 7.651,25. Voor een klant leest dat als een staafdiagram, en dan liegt het.

De oorzaak was een naamconflict in de opmaak. Twee verschillende dingen heetten allebei `.stem`: het steeltje onder een tijdlijn-label, en het stemmingsblok op de VvE-besluitpagina uit v4.7.7. Het steeltje van anderhalve pixel breed kreeg daardoor de binnenmarge en de rand van het stemvak en groeide uit tot een blok van 35 bij 138 pixels, met afgeronde hoeken en een oranje vulling.

De hoogte zelf was nooit als bedrag bedoeld. Hoog en laag wisselen elkaar af zodat labels niet over elkaar vallen. Bij een dun lijntje valt dat niemand op, bij een blok wel. Dus geen euroschaal erop, maar het lijntje terug, met een bolletje aan het uiteinde.

Dit raakte **beide** varianten van de bijlage, VvE en particulier, en zat er sinds eind juni in.

### De tabel onder het voorfinancieringsbeeld

Die toonde elk jaar een regel. In een jaar zonder beurt stond bij *uitgevoerd* hetzelfde bedrag als het jaar ervoor, want die kolom is cumulatief. Voor een klant leest dat alsof er dat jaar ook iets gedaan is.

Nu staan er alleen nog regels voor de jaren waarin werkelijk een beurt valt, plus de slotregel. Op een plan met vier beurten over tien jaar gaat de tabel van tien regels naar vijf. De verschilkolom is vervallen: dat lees je aan het beeld af en het staat in de conclusiezin.

### Klusjes

Het woord stond twee keer in de klanttekst van de bijlage, in beide varianten. Het is vervangen door *handelingen*, zoals de garantietekst het al noemde. Wij leveren schilderwerk.

### Onder de motorkap

De tijdlijn-steel heet nu `tl-stem`, met een nieuwe `tl-pin` van 7 pixels als bolletje. De hoogtes zijn 101 en 45 in plaats van 108 en 52, zodat bolletje plus steel dezelfde totale lengte houden als voorheen. Het stemmingsblok op de besluitpagina is niet aangeraakt.

`_ohpVoorfinanciering` geeft per meetrij een nieuw veld `beurt` terug: wat er op dat peilmoment wordt uitgevoerd, nul in een jaar zonder beurt. Daarop filtert de tabel.

Tweeentwintig proeven groen, gedraaid op code die met `slice()` uit `index.html` is gesneden. Geen SQL, geen Edge Function.

## v4.46.0 — Betaald tegenover geleverd

Bij een plan op abonnement betaalt de klant elke maand hetzelfde, terwijl het onderhoud in beurten komt. Het een loopt dus altijd voor op het ander. Tot nu toe was nergens te zien welke kant dat op wees.

### Wat er verandert

- **In het Resultaat-blok van de Onderhoudsplan-tab staat een nieuw beeld** bij elk particulier plan op abonnement. Twee lijnen: wat de klant tot dan toe betaald heeft, en wat wij tot dan toe hebben uitgevoerd. Eronder een regel die zegt welke kant het op valt en om hoeveel euro het gaat.
- **Dat beeld staat er altijd**, ook als het vinkje uit staat. Anders zou je moeten aanvinken, printen, kijken en weer uitvinken om te weten of het gunstig uitpakt.
- **Nieuw vinkje in het parameterblok**: "Toon het voorfinancieringsbeeld op de klantbijlage". Dat vinkje bepaalt uitsluitend of het beeld meegaat naar de klant, niet of het op je scherm staat. Standaard uit.
- **Op de bijlage** komt bij een aangevinkt plan de sectie *Wat u betaalt en wat wij leveren* te staan, tussen De planning en Uw zekerheid: het beeld, een tabel per peilmoment en een conclusiezin.
- **De opzegbelofte zegt er nu bij wat er gebeurt.** Bij een abonnement: bij stoppen wordt het uitgevoerde werk verrekend met de betaalde termijnen, in beide richtingen. Heb je meer geleverd dan er betaald is, dan rekent de klant bij. Heeft hij meer betaald dan er geleverd is, dan krijgt hij het terug. Bij contant staat er dat er niets te verrekenen valt, want daar rekent de klant elke beurt af na uitvoering.
- **De opzegbaarheid zelf blijft voor elk plan staan, ook bij een VvE.** Die zegt niet een maandtermijn op maar de meerjarenafspraak: de vastgelegde prijzen, de planning en de garantie.

### Wat je moet weten

- **Uitvoering wordt in juli aangehouden.** Buitenwerk gebeurt in de zomer en niet op oudejaarsavond. Die maand staat vast in de code en is bewust geen invoerveld: op het enige particuliere abonnementsplan loopt het diepste punt van € 906,79 bij december naar € 3.128,62 bij januari. Zo'n knop hoort niet onder een getal dat op een klantstuk komt.
- **Het beeld wijst niet in elk plan dezelfde kant op.** Staat de dure beurt aan het eind en is de eerste beurt uit het gemiddelde gehaald, dan staat de klant vooruit en financier je niets voor. Het scherm zegt dat er dan bij, zodat je zelf kunt beslissen of je het meestuurt.
- **Een beurt die buiten het gemiddelde valt staat niet in het beeld.** Die rekent de klant apart af nadat wij hem hebben uitgevoerd, dus daar loopt niets op vooruit. Het saldo verandert er geen cent van, nagerekend op elk peilmoment. Als er zo'n beurt in het plan zit, zegt de tekst onder het beeld dat erbij.
- **Raakt alleen particuliere plannen op abonnement.** Bij een VvE en bij contant verschijnt er geen beeld en is het vinkje niet bruikbaar. De VvE-bijlage en het liquiditeitsblok daar zijn niet aangeraakt, op de opzegzin na.
- **Meelifter:** wisselde je van abonnement naar contant, dan bleven Startdatum maandbedrag en Aantal maanden gewoon bedienbaar tot je het plan opnieuw laadde. Dat grijst nu meteen uit.

### Onder de motorkap

`_ohpVoorfinanciering(plan)` zet cumulatief betaald tegenover cumulatief geleverd. Peilmomenten zijn de uitvoeringsmaand van elk jaar, plus de laatste betaaltermijn en het sluitmoment. Die laatste twee zijn nodig: zonder het termijnpunt knikt de betaallijn op de verkeerde plek, zonder het slotpunt sluit de reeks niet op nul. De functie geeft `null` terug bij een VvE, bij contant en bij een plan zonder beurten.

De betaallijn moet bij een vast maandbedrag een constante helling houden. In de eerste bouw telde een eenmalige beurt bij *betaald* mee op het moment van uitvoering, waardoor die lijn een sprong maakte: inhoudelijk waar, want de klant betaalt die beurt dan werkelijk, maar een lijn die het maandbedrag hoort te volgen kan niet springen. De eenmalige beurt valt nu buiten beide lijnen. Er is een proef bijgekomen die de helling van de betaallijn meet en die eist dat het verschil tussen de steilste en de vlakste sectie onder 0,005 blijft.

`_ohpVoorfinSvg` tekent de betaallijn als rechte polyline en de geleverde lijn als trap. Het werk komt in klappen en juist die klap maakt het gat; een schuine lijn zou suggereren dat het werk geleidelijk ontstaat. De x-as schaalt op maandindex en niet op rij-index, want het slotpunt ligt soms een maand en soms een half jaar na het vorige. Het vlak tussen de lijnen is oranje op dekking 0,17 waar Ernes voorstaat en blauw op 0,05 waar de klant voorstaat: bij gelijke dekking overstemt het blauw het oranje, want de klant staat meestal het grootste deel van de looptijd voor. Vaste hex-kleuren, want `var()` werkt niet in SVG-presentatieattributen bij het printen.

De kolom `toon_voorfinanciering` bestond sinds 28 augustus maar was nog nergens gemapt. Dat gebeurt nu tegelijk met het invoerveld, precies zoals het toen bedoeld was: `_ohpReadParamsFromUI` geeft altijd een boolean terug, nooit `undefined`, zodat een gewone opslag een gezette waarde niet kan wissen.

`zekItemsHtml` was één vaste string voor de VvE- en de particulier-tak. De opzegzin komt nu uit `_opzegTekst`, die op `_ohpIsAbo` splitst.

Het uitgrijzen van de abo-velden zat alleen in `_ohpRenderParams`, en die wordt door `_ohpFlushSave` niet aangeroepen. Verplaatst naar `_ohpToggleAboVelden`, met eigen change-listeners op `ohpBetaalmodel` en `ohpOntvangerType`.

Veertig proeven groen, gedraaid op code die met `slice()` uit `index.html` is gesneden. Geen SQL, geen Edge Function.

## v4.45.1 — De reserveringslijn liep een jaar te lang door

Op de VvE-bijlage staat een beeld met de pot die de vereniging opbouwt tegenover wat er volgens de planning uitgaat. Dat beeld zette een jaarreservering te veel neer.

### Wat er verandert
- In de tabel onder het liquiditeitsbeeld stopt de kolom **Reservering** na het aantal jaren van de looptijd. Staat er daarna nog een jaar in de tabel, dan komt daar een liggend streepje te staan, net zoals in de kolom Uitgave bij een jaar zonder beurt.
- Het **saldo-opbouw** aan het eind komt daardoor op nul uit bij een plan waarin alle beurten meetellen in het gemiddelde. Tot nu toe stond daar altijd precies één jaarreservering te veel.
- De uitgaven blijven het hele venster doorlopen. De afsluitende herschilderbeurt valt in het eindjaar en die hoort er gewoon in.
- De slotzin bij een plan dat nooit onder water gaat zegt voortaan dat de pot **op of boven** de uitgaven blijft, want bij een sluitend plan is het eindsaldo nu exact gelijk.

### Wat je moet weten
- **Dit raakt alleen de VvE-bijlage.** Het liquiditeitsbeeld staat nergens anders. Het maandbedrag van een particulier plan, de jaartabellen op het scherm en in het interne print, en de bijlage voor particulieren blijven op de cent gelijk.
- **De bedragen in de tabel veranderen niet, alleen het verloop.** De jaarreservering blijft hetzelfde bedrag, de uitgaven blijven dezelfde bedragen. Wat verandert is de cumulatieve reservering en dus het saldo van elk jaar na het laatste reserveringsjaar.
- Twee VvE-bijlagen zijn eerder verzonden met de oude grafiek: Chateau Geerlingshof en Nieuw Welten VIII. Op beide stond het eindsaldo een jaarreservering te hoog. Of dat een nieuwe versturing waard is beoordeel je zelf.
- Waarom het venster niet is aangepast: bij prijspeil 2026 en looptijd 8 loopt het plan tot en met 2034, want de afsluitende herschilderbeurt ligt acht jaar verderop. Dat venster is goed. De klant betaalt acht jaar, met een startdatum in september 2026 en 96 maanden is de laatste betaling in augustus 2034, naast een beurt in 2034. Venster en deler kloppen samen. Alleen de grafiek reserveerde één keer te vaak.
- **Wat blijft staan:** vink je bij een VvE een beurt uit het gemiddelde, dan telt de reserveringslijn die beurt niet mee maar de uitgavenlijn wel. Het eindsaldo komt dan op min het eenmalige bedrag terwijl de slotzin volledige dekking belooft. Per 28 augustus vink je bij geen van de drie VvE-plannen iets uit, dus dit speelt niet. Doe je het ooit wel, vertrouw die grafiek dan niet.

### Onder de motorkap
In `_ohpBuildOfferteHTML` liep de reserveringslus over `jaren`, dat is `prijspeil` tot en met `eindJaar` en dus `looptijdJaren + 1` elementen, terwijl `R` gelijk is aan `gemPerJaar` en dat is `totaalGemiddelde / looptijdJaren`. Met `_cr = R * (i + 1)` kwam de cumulatieve reservering daardoor uit op `R * (looptijd + 1)`. Gemeten met een testharnas op vier plannen: de afwijking was in alle vier de gevallen exact `gemPerJaar`.

Nieuwe lokale constante `_lpj` is `plan.looptijdJaren`. De reservering per rij is `R` zolang `i < _lpj` en anders nul, en `_cr` telt op in plaats van te herberekenen. Daardoor komt ook `maxv` op de juiste schaal uit en vult de grafiek beter. De uitgavenstroom is niet aangeraakt.

Het venster `prijspeil` tot en met `prijspeil + looptijdJaren` en de deler `looptijdJaren` zijn bewust ongemoeid gelaten. Die twee zijn samen correct.

Zes proeven met de uitgesneden code uit `index.html`, alle zes groen, waaronder de drie echte VvE-plannen met hun gemeten jaartallen en de randgevallen looptijd 1 en een beurt in het prijspeiljaar zelf. Geen SQL, geen Edge Function.

## v4.45.0 — Zelf bepalen hoe lang het maandbedrag loopt

Januari is al lang voorbij als je in september een plan verkoopt. En je klant is gewend dat hij langer doorbetaalt dan het plan loopt. Tot nu toe rekende de app star met looptijd maal twaalf en kon je daar niets aan draaien.

### Wat er verandert
- Twee velden erbij in het plan: **Startdatum maandbedrag** en **Aantal maanden**. Het maandbedrag is voortaan het gemiddelde gedeeld door dat aantal.
- Laat je ze allebei leeg, dan verandert er niets. De app valt dan terug op looptijd maal twaalf, startend 1 januari van het prijspeiljaar. Bestaande plannen wijzigen geen cent.
- In het veld Aantal maanden staat een grijs voorstel: wat de terugval zou zijn, en wat het aantal maanden is tot en met december van je eindjaar.
- Het **Resultaat-blok toont nu ook het maandbedrag**, met de periode en het aantal maanden eronder. Daar draai je immers aan, dus daar hoort het te staan.
- Op de Offerte OHP staat onder het maandbedrag de echte periode, bijvoorbeeld "van september 2026 tot en met augustus 2035", in plaats van "gemiddeld over 8 jaar".

### Twee seintjes in het plan
- **Oranje** als de betalingen doorlopen na de laatste beurt. Die staart is onverzekerd, want op de bijlage staat dat het plan op elk moment opzegbaar is.
- **Blauw** als ze juist eerder stoppen. Dan betaalt de klant de laatste beurt vooruit. Bij prijspeil 2026 met looptijd 8 gebeurt dat standaard: de laatste betaling valt in december 2033 terwijl de laatste beurt in 2034 staat.

### Reparatie: het betaalmodel werd nergens gelezen
`betaalmodel` bestaat sinds v3.29.0 met de waarden contant en abo. Gemeten met een grep over het hele bestand: hij werd uitsluitend in de Planning-tab gebruikt om de matrix te splitsen. Niet in de bijlage, niet in het interne print, niet op het scherm.

Daardoor kreeg een klant met een **contant** plan een Offerte OHP met bovenaan een maandbedrag, terwijl hij per beurt afrekent. Dat is nu afgevangen:
- De hero toont bij contant de totale investering met de tekst dat er per beurt wordt afgerekend na uitvoering.
- De eenmalig-melding van v4.44.0 valt weg, want op een contant plan is alles eenmalig.
- De twee nieuwe velden staan uitgegrijsd en het Resultaat-blok toont het betaalmodel in plaats van een maandbedrag.

**Dit is een afvang en geen contante variant.** De leadteksten en de verkooppunten zijn nog steeds geschreven vanuit het abonnement. Dat is een apart traject.

### Wat je moet weten
- De VvE-tak is opnieuw volledig ongemoeid gebleven, inclusief de maandbijdrage per appartement.
- Het probleem uit v4.44.0 blijft staan: bij een VvE-plan met een uitgevinkte beurt klopt de liquiditeitsgrafiek niet.
- `toon_voorfinanciering` bestaat als kolom maar wordt nog niet gelezen of geschreven. Dat vinkje komt in v4.46.0.

### Onder de motorkap
Twee kolommen `abo_startdatum` (date null) en `abo_aantal_maanden` (integer null, met een check op groter dan nul) op `onderhoudsplannen`, meegenomen in `_mapOhpFromDB`, `_mapOhpToDB`, `_ohpSaveParams`, `_ohpReadParamsFromUI` en `_ohpRenderParams`.

Vijf nieuwe helpers. `_ohpAboMaanden` valt terug op looptijd maal twaalf. `_ohpAboStart` leest de datum met een reguliere expressie en bewust **niet** met `new Date()`: een `date`-kolom komt als `YYYY-MM-DD` terug en de constructor leest dat als UTC-middernacht, wat in een westelijke tijdzone een dag terugschuift en dus in de verkeerde maand kan landen. `_ohpAboEind` rekent start plus n min een, met modulo over de jaargrens. `_ohpMaandLabel` geeft de Nederlandse maandnaam. `_ohpIsAbo` leest het betaalmodel.

`gemPerMaand` is op beide plekken aangepast, `_ohpBuildPrintHTML` en `_ohpBuildOfferteHTML`. Was ik er maar een van vergeten, dan zouden je twee documenten een verschillend bedrag tonen.

Geverifieerd met een tweede testharnas: dertig controles over de helpers (terugval, tijdzone, jaargrenzen), de bijlage bij standaard en bij 108 maanden vanaf september 2026, de contante tak, en de eis dat de VvE-uitvoer byte voor byte gelijk blijft als je het maandenveld invult. Daarnaast zijn de dertig controles van v4.44.0 opnieuw gedraaid tegen dit bestand. Alle groen.

Vereist de SQL uit `2026-08-28_v4.45.0_abo_looptijd_en_grafiek.sql`.

## v4.44.0 — De eenmalige beurt staat nu op de Offerte OHP

Haal je een beurt uit het gemiddelde, dan zit hij niet in het maandbedrag maar reken je hem apart af na uitvoering. Het scherm liet dat al zien en het interne print ook. De bijlage voor particulieren, het enige stuk dat de klant onder ogen krijgt, zweeg erover.

### Wat er verandert
- Onder het maandbedrag staat een omkaderd blok: welke beurt buiten het gemiddelde valt, wat die kost inclusief btw, dat je hem eenmalig afrekent direct na uitvoering, en dat het maandbedrag hem niet bevat.
- Op de tijdlijn krijgt dat jaar de tag **eenmalig** achter het type, in dezelfde vorm als de bestaande tag reeds uitgevoerd maar in de oranje huiskleur. Grijs betekent al gedaan en dat is iets anders.
- In "Voor uw huis specifiek" komt bij de kop van dat jaar het label **eenmalig, buiten het maandbedrag**.
- Zijn er meerdere beurten uitgevinkt, dan worden ze opgesomd met per beurt het bedrag en daarachter het totaal.
- Staat een uitgevinkte beurt op reeds uitgevoerd, dan leest de zin als "is apart afgerekend" in plaats van de toekomende tijd.
- De knop heet niet langer Offerte-bijlage maar **Offerte OHP**.

### Wat je moet weten
- **De VvE-variant is bewust niet aangeraakt.** Geen markering in de jaartabel en niets aan het liquiditeitsblok.
- Bij een VvE-plan met een uitgevinkte beurt klopt de liquiditeitsgrafiek niet. De reserveringslijn telt alleen de aangevinkte beurten mee, de uitgavenlijn telt ze allemaal, dus het eindsaldo komt uit op precies min het eenmalige bedrag terwijl de slotzin volledige dekking belooft. Dit is gemeld en op verzoek blijven staan omdat je bij VvE niet uitvinkt. Ga je dat ooit wel doen, lees die grafiek dan niet.
- Valt er in één jaar zowel een aangevinkte als een uitgevinkte beurt, dan blijft de tijdlijn onbeschreven. Daar staat immers één opgeteld bedrag op het kaartje en een tag zou dan de verkeerde indruk wekken. Het jaarblok markeert wel gewoon per beurt.
- De naamgeving volgt de bestaande regel: de chronologisch eerste beurt van het plan heet startonderhoudsbeurt, ongeacht hoe je hem zelf genoemd hebt.

### Onder de motorkap
Nieuwe array `eenmRegels`, gevuld in de bestaande beurten-lus van `_ohpBuildOfferteHTML` op het punt waar `totaalEenmalig` toch al werd opgeteld. Bewust daar en niet in een tweede lus, want dan zou het bedrag opnieuw uitgerekend worden en op termijn uit de pas kunnen lopen met `totaalEenmalig`.

De tekstopbouw staat direct na `_labelVoor`, want die helper is nodig voor de naam en `isVve` moet al bekend zijn. Alles hangt aan `toonEenmalig`, dat `!isVve` eist. Enkelvoud en meervoud hebben eigen zinnen met telwoord, en een aparte tak vangt af dat alle uitgevinkte beurten al uitgevoerd zijn.

Het blok `.eenm` staat binnen hetzelfde `ob-block` als de hero en niet als eigen blok. Als los blok zou `_ohpPaginate` het van het maandbedrag kunnen scheiden en dan staat de mededeling op de volgende bladzijde.

`isEenmJaar` op de tijdlijn eist `bedragMee <= 0 && bedragBuiten > 0`. `eenm-badge` in het jaarblok staat naast `doneBadge` en beide kunnen tegelijk verschijnen. Knop en tooltip op regel 2852 aangepast. Geen SQL, geen Edge Function, niets aan de rekenkern.

Geverifieerd met een testharnas op het plan uit de praktijk (prijspeil 2026, looptijd 8 jaar, beurten 2028 / 2031 / 2034 met de eerste uitgevinkt): dertig controles over de rekenkern, de melding, de tijdlijn, het jaarblok, de terugval zonder uitgevinkte beurt, de VvE-tak, het meervoud, reeds uitgevoerd en het gemengde jaar. Alle groen.

## v4.43.0 — Archiefmarkeringen op het dashboard

Je maakt de PDF's aan, je sleept ze naar de projectmap, en twee weken later weet je van geen enkele calculatie meer of je dat gedaan hebt. Het archief geeft daar nu een teken voor.

### Wat er verandert
- Het calculatie-archief heeft er een smalle kolom **Archief** bij, tussen Status en Totaal. Twee tekens per rij: 📄 voor de documenten en ✍️ voor de getekende offerte.
- Rond je een archiveer-reeks helemaal af, dan kleuren de bijbehorende tekens vanzelf groen. Zat er alleen de geaccordeerde offerte in de reeks, dan alleen ✍️. Zat die er niet bij, dan alleen 📄. Zaten ze allebei in de reeks, dan allebei.
- Druk je halverwege op Stop, dan valt er niets. Een halve reeks is geen archief.
- Aantikken kan ook met de hand, in beide richtingen. Er komt altijd eerst een venster met de vraag, en bij het weghalen staat de datum erin die je kwijtraakt.
- De tekens staan er bij elke status, ook bij Concept en Afspraak. Dat je een concept al eens gearchiveerd hebt is net zo goed iets om te zien.

### Wat je moet weten
- **Dit teken bewijst niet dat het bestand ergens staat.** De app weet alleen dat de PDF is aangemaakt en aan de browser is aangeboden. Zeven van de negen types lopen via het printvenster van de browser, en de app krijgt precies hetzelfde seintje of je nu op Opslaan of op Annuleren drukt. Negen keer Annuleren geeft dus evengoed een groen teken. Het verplaatsen naar de projectmap blijft jouw werk en jouw geheugen.
- Op de iPad zie je de datum niet door op het teken te blijven staan, want daar bestaat hover niet. Tik het teken aan en de datum staat in het venster; druk dan op Annuleren en er is niets veranderd.
- De twee tekens hebben elk hun eigen datum. Documenten op 10 mei en de getekende offerte op 1 juni is een normale gang van zaken en dat blijft ook zo staan.
- De markering is met de hand weg te halen, dus hij is niet waterdicht. Hij is bedoeld als geheugensteun, niet als bewijsstuk.

### Onder de motorkap
Twee kolommen op `public.calculaties`: `arch_documenten_op` en `arch_getekend_op`, beide `timestamptz null`. Ze worden weggeschreven met een gerichte update van alleen dat ene veld en staan bewust **niet** in `_mapCalcHeaderToDB`, om dezelfde reden als `craft_geexporteerd_op` en `offerte_config`: een gewone header-save schrijft alle gemapte velden terug, en in een tweede tabblad zou een oud clientobject een verse markering wissen.

`_archiveerCtx` kreeg `calcId`, vastgelegd in `startArchiveerSequentie` uit `data.calc`. Dat is een reparatie en geen keuze: een reeks van negen documenten duurt circa tien seconden, en wisselde je in die tijd van calculatie, dan viel de markering op de verkeerde. In de uitloop-tak van `_archiveerVolgende` bepaalt `_archStempelNaReeks()` uit de `queue` welke van de twee valt. `stopArchiveerSequentie` haakt er bewust niet op aan.

Op het dashboard een achtste kolom via de lokale helper `_archCel` in `renderCalculatiesArchief`, met knoppen van 2,4rem, ruimer dan de `btn-sm`-knoppen ernaast omdat een misklik hier een venster opent. De `colspan` van zowel de statuskop als de jaarkop ging van 6 naar 7. `toggleArchMarkering` gebruikt de native `confirm()`, net als de vijfentwintig andere bevestigingen in de app. Vereist SQL (los geleverd). Niets aan de rekenkern, de meetstaat, de prints of de PDF's.

## v4.42.0 — Jaarlaag in het calculatie-archief

Geaccepteerd en Verloren worden alleen maar langer. Alles wat ouder is dan dit jaar stond gewoon mee in de lijst, en daar wordt het overzicht niet beter van. Die twee groepen krijgen er een laag bij.

### Wat er verandert
- Klap je op het dashboard Geaccepteerd of Verloren open, dan zie je eerst jaarkoppen in plaats van meteen alle rijen: 2026, 2025, 2024, nieuwste bovenaan. Elke jaarkop toont het aantal calculaties en het bedrag van dat jaar, net zoals de statuskop dat doet.
- Elk jaar klapt apart open en dicht. Standaard staat alles dicht.
- Heeft een groep maar één jaar, dan staat die jaarkop meteen open. Er valt dan immers niets te kiezen, dus een extra klik zou onzin zijn. Dichtklappen kan alsnog.
- De vier andere groepen, Afspraak, Concept, Gereed en Verzonden, blijven precies zoals ze waren. Die lopen niet over de jaren heen, dus daar heeft een jaarlaag geen nut.
- Zoek je op naam of klant, dan valt de jaarlaag weg en krijg je de platte lijst met alle treffers, zoals je gewend bent.
- De jaarvolgorde staat vast op nieuwste bovenaan en beweegt niet mee als je oplopend op een datumkolom sorteert. De jaarkoppen zijn navigatie, de sortering geldt binnen een jaar.
- De stand wordt niet bewaard. Ververs je de pagina, dan staat alles weer op de beginstand.

### Wat je moet weten
- Het jaartal is het jaar waarin de calculatie is **aangemaakt**, niet het jaar waarin de klant akkoord gaf. Een offerte die je in november maakt en die in januari getekend wordt valt dus onder het oude jaar. Dat is een bewuste keuze: de lijst is er voor overzicht, niet voor de boekhouding. De echte jaarcijfers staan in Financieel en komen uit Yuki.
- De jaarbedragen zijn even betrouwbaar als de statusbedragen dat al waren: een calculatie die nog nooit is geopend en waarvan het totaal niet in de databank staat telt als nul. Dat was zo en dat blijft zo, alleen zie je het nu per jaar in plaats van in één groot statusbedrag.
- Zou een calculatie geen leesbare aanmaakdatum hebben, dan valt hij onder een kop Zonder datum onderaan in plaats van stilletjes in het huidige jaar. Dat hoort niet voor te komen, maar het valt nu op als het gebeurt.

### Onder de motorkap
Twee Sets in het geheugen naast het bestaande `_dashCollapsed`: `_jaarCollapsed` met sleutels als `geaccepteerd:2025` voor de ingeklapte jaren, en `_jaarGezien` voor de startstand per jaar. Geen kolom, geen migratie, geen Edge Function. `toggleDashJaar` spiegelt `toggleDashSection`. In `renderCalculatiesArchief` twee nieuwe lokale helpers na `_renderRow`: `_jaarVan` leest het jaar met `getFullYear()` op een echte `Date` en niet met een tekstknip op de ISO-string, want `aangemaakt` is een `timestamptz` die in UTC terugkomt: een calculatie die hier op 1 januari om 00:30 wordt gemaakt staat als 31 december 23:30 in die tekst en zou met een tekstknip onder het vorige jaar belanden. `getFullYear()` rekent om naar de tijdzone van het apparaat. `_renderJaarLaag` bundelt per jaar en tekent de jaarkop in hetzelfde `<tr>`-patroon als de statuskop, ingesprongen en zonder statusbolletje. Het plannen-archief met `_planCollapsed` is niet aangeraakt. Alleen weergave, niets aan de rekenkern, de meetstaat, de prints of de PDFs.

## v4.41.0 — Verfsystemen klappen dicht

Bij een opname op de iPad ging het meeste scherm op aan bewerkingsregels die je op dat moment niet nodig hebt. Een verfsysteem toont voortaan alleen de kop en de twee getallen die tellen.

### Wat er verandert
- Een verfsysteem in de calculatie staat standaard dicht. Je ziet de kop met omschrijving, systeemnaam, hoeveelheid, procent staat en de uren en het bedrag rechts, en daaronder Totaal min per eenheid en Verkoop excl. BTW per eenheid. De bewerkingsregels zelf zitten eronder verstopt.
- Het driehoekje voor de omschrijving klapt een enkel systeem open of dicht.
- Boven de calculatiestructuur staan twee knoppen, Alle bewerkingen open en Alle bewerkingen dicht, met een teller erachter die laat zien hoeveel er openstaan.
- De stand wordt niet bewaard. Open je de calculatie opnieuw of ververs je de pagina, dan staat alles weer dicht. Dat is bewust: dicht is de stand die je bij een opname wil.
- Een regel waar nog geen enkele bewerking in zit heeft geen driehoekje en blijft altijd open, anders zou je niet meer bij het veld komen om er een bewerking aan toe te voegen.
- Werkt ook op een vergrendelde calculatie, want inklappen raakt geen gegevens.
- Alleen weergave. Aan de rekenkern, de meetstaat, de prints en de PDFs is niets veranderd.
- Geen SQL.

## v4.40.2 — Boekingsknop volgt de naamregel
De projectnaam werd Klant | Straat Huisnummer, maar de eigen conventie is de achternaam met daarachter de werksoort. En het veld Klant hoort alleen de achternaam te bevatten, zoals de uitleg onder het briefhoofd al zei.

### Wat er verandert
- De boekingsknop bouwt de projectnaam als Achternaam | werksoort en zet alleen de achternaam in het veld Klant.
- De werksoort komt uit het boekingsformulier zelf: de klant beantwoordt daar al de vraag over binnen- of buitenschilderwerk. Het antwoord wordt Binnenwerk, Buitenwerk of Binnen- en buitenwerk. Alle 30 huidige boekingen hebben dat antwoord.
- De achternaam is de boekingsnaam zonder het eerste woord, dus tussenvoegsels en dubbele namen blijven heel.
- Staat er bij een boeking geen herkenbaar antwoord, dan verschijnt de bekende naamvraag, vooringevuld met de achternaam. Annuleren maakt niets aan.
- De aanvraagtekst blijft volledig in de notities staan, ook de werksoortvraag zelf.
- Geen SQL.

## v4.40.1 — Deadline vult zich ook bij de boekingsknop
Gemeld bij de eerste praktijktest: Calculatie aanmaken vanuit het blok Opnameboekingen liet Deadline offerte leeg.

### Wat er verandert
- De knop vult Deadline offerte direct met opnamedatum plus veertien dagen, dezelfde regel die het veld al volgde bij het handmatig invullen van de opnamedatum.
- Handmatig aanpassen blijft mogelijk en een boeking zonder opnamedatum houdt een lege deadline.
- Geen SQL.

## v4.40.0 — Opnameboekingen op het dashboard
De klantboekingen uit de Google agenda staan sinds vandaag elke nacht vers in de database (Edge Function opname-boekingen v4, cron 03:45 UTC). Dit is de app-kant: zien, verwerken en opruimen vanaf het dashboard.

### Wat er verandert
- Nieuw blok Opnameboekingen op het dashboard, tussen de tegels en Calculaties. Het verschijnt alleen als er iets te tonen is. Per regel: datum, klant, plaats, status en wat er nog mist.
- Knop Calculatie aanmaken zet in een klik een calculatie klaar: naam Klant | Straat Huisnummer, status afspraak, klant, postcode, huisnummer, opnamedatum, e-mail, telefoon, werkadres en de aanvraagtekst van de klant onder een kopregel in de notities. Je blijft op het dashboard en de calculatie staat bovenaan de lijst.
- Van het aparte briefhoofd (adres en briefadres) blijft de knop af.
- Knop Wegtikken is voor boekingen die geen calculatie hoeven te worden. Weggetikte boekingen blijven terug te vinden via de regel toon weggetikte onderin en zijn met Terugzetten terug te halen. Niets raakt onvindbaar.
- Wordt een opname geannuleerd waarvoor al een calculatie bestaat, dan staat er een melding met de knop Gezien. Die zet de regel AFSPRAAK GEANNULEERD (agenda, datum) bovenaan de notities van die calculatie en vinkt de melding af.
- Let op: die regel komt daarmee onder Bevindingen op de offerte te staan tot je hem weghaalt. Dat is het bewuste besluit van 9 augustus.
- Geen SQL. De rechten op de tabel stonden al goed (meting 9 augustus 2026).

## v4.39.0 — Afvinklijst voor de onderhoudsbeurten
Begin januari plan je de onderhoudsbeurten van dat jaar in Yoobi. Tot nu toe was nergens te zien of je ze allemaal gehad had. Dat kan nu in het tabblad Planning.

### Wat er verandert
- Tik een beurt in de matrix aan. Er staat een nieuw vinkje: Deze beurt staat in de Yoobi-planning.
- Een cel wordt blauw zodra alles wat er nog uitgevoerd moet worden in de planning staat. Staan er twee beurten in dezelfde cel, dan kleurt hij pas als ze allebei geregeld zijn.
- Boven elke jaarkolom vanaf dit jaar staat een tellertje: 12/18 ingepland. Is de kolom vol, dan wordt hij groen en is het jaar rond.
- Reeds uitgevoerde beurten blijven grijs, vallen uit de teller en tellen ook niet mee in het totaal. Die hoef je niet meer in te plannen, anders kwam de lijst nooit rond.
- Is een beurt allebei aangevinkt, dan wint grijs. Uitgevoerd is de eindstand.
- De handmatige regels van de oude plannen zonder calculatie krijgen hetzelfde vinkje. Juist die klanten staan dit jaar op de rol.
- Boven de matrix staat een regeltje dat de kleuren uitlegt.
- De stand is puur intern. Hij komt nergens op de offerte of de bijlage.
- Er is bewust geen koppeling met de Yoobi-planning gemaakt. Yoobi geeft die informatie niet, dus dit blijft handwerk.
- Er komt ook bewust geen taak per beurt. Veertig taken die je op een ochtend afvinkt zijn geen takenlijst. Maak in de takenapp één jaarlijks herhalende taak die je hierheen stuurt.
- Vereist SQL (los geleverd). Geen Edge Function.

## v4.38.0 — Het telefoonnummer komt mee uit Yoobi
Het nummer stond al in het Yoobi-venster, maar alleen ter referentie. Het werd nergens bewaard, dus wie moest bellen zocht het opnieuw op.

### Wat er verandert
- Bij Velden invullen komt het nummer van de gekozen contactpersoon in de calculatie te staan. Heeft die er geen, dan het nummer van de relatie.
- In het Offerte-blok staat Telefoon naast E-mail in een eigen veldje. Komt de klant niet uit Yoobi, dan tik je het er zelf in.
- Bij de contactpersonen in het Yoobi-venster staat voortaan achter elke naam ook het nummer, zodat je ziet wie je kiest.
- Vanaf daar loopt het door naar de nabeltaak van Maud. Het nummer staat bovenaan het belscript en in het telefoonveld van de taak, zodat ze het in de takenapp aantikt en meteen belt.
- Weet Yoobi geen nummer, dan meldt het belscript dat het daar opgezocht moet worden.
- Aan de takenapp zelf is niets gewijzigd, die kon dit al.
- Op de offerte verandert niets, het nummer is puur intern.
- Vereist de bijgewerkte Edge Function offerte-herinnering. Geen SQL.

## v4.37.0 — De kilometers lopen nu via je eigen server
Het nieuwe adres van OpenRouteService laat aanroepen die rechtstreeks uit een webpagina komen niet door. Dat was aan onze kant niet te repareren, dus gaat de aanroep er voortaan omheen.

### Wat er verandert
- Afstand ophalen vraagt de kilometers nu aan je eigen server bij Supabase, en die vraagt ze aan OpenRouteService. Voor een server gelden de browserregels niet die dit tegenhielden.
- Waarom het misging: bij dit soort verzoeken stuurt je browser eerst een testvraag vooruit. Op het nieuwe adres komt daar geen antwoord op, dus bleef de app wachten tot hij het opgaf. Vandaar de melding dat de dienst te traag reageerde. Je was niet de enige, op het forum van OpenRouteService staat dezelfde melding.
- Je sleutel staat niet meer in de app maar als secret op de server. Het invulveld bij Instellingen is daarom verdwenen, en een sleutel die daar nog stond wordt bij het openen van Instellingen vanzelf opgeruimd.
- Gaat er iets mis, dan lees je voortaan wat OpenRouteService zelf antwoordt, met code en al. Vandaag kostte het een halve middag om daarachter te komen. Dat hoeft nooit meer.
- Op 24 augustus gaat het oude adres van OpenRouteService helemaal dicht. Daar zitten we nu ruim voor.
- Het opzoeken van straat en woonplaats blijft ongewijzigd rechtstreeks bij PDOK. Dat werkt en dat laat ik met rust.
- Het kilometerveld blijft gewoon met de hand invulbaar, zoals altijd.
- Vereist eenmalig de nieuwe Edge Function reisafstand met de secret ORS_KEY. Geen SQL.

## v4.36.1 — Afstand ophalen praat tegen het nieuwe adres
Afstand ophalen bleef falen, ook na de herkansingen uit v4.36.0. De oorzaak lag niet bij jou en niet bij je sleutel: OpenRouteService is verhuisd.

### Wat er verandert
- De app haalt de kilometers voortaan op bij het nieuwe adres van de dienst. Het oude adres is op 28 april afgeschaft en het tegoed daarop wordt afgeknepen om mensen tot overstappen te bewegen. Op 24 augustus gaat het oude adres helemaal dicht, dus dit moest sowieso gebeuren.
- Dat verklaart ook waarom je nooit een nette foutcode te zien kreeg. Een geweigerd antwoord komt terug zonder de header die de browser nodig heeft, dus de browser gooit het weg en de app ziet alleen dat er niets aankwam.
- Je bestaande sleutel blijft gewoon werken op het nieuwe adres. Daar hoef je niets voor te doen.
- Het aanmaken en beheren van die sleutel is meeverhuisd naar account.heigit.org, want daar valt OpenRouteService sinds 2025 onder. Daarom kwam je op openrouteservice.org niet meer binnen. De hulptekst bij Instellingen wijst nu naar de goede plek.
- Aan PDOK is niets veranderd. Die dienst deed het de hele diagnose door gewoon: vijftien van de vijftien pogingen goed, binnen veertig milliseconden.
- Alleen een adreswijziging en een hulptekst. Aan de berekening, de opslag en de PDF's verandert niets. Geen SQL, geen Edge Function.

## v4.36.0 — Niet meer opgeven na één poging
Op 25 juli viel het adres opzoeken uit met de melding "Failed to fetch". Daar kon niemand iets mee, en het bleek ook nog eens naar de verkeerde dienst te wijzen.

### Wat er verandert
- Elke aanroep naar buiten krijgt voortaan drie kansen met een korte pauze ertussen, in plaats van één. Een hapering van een paar tellen merk je niet meer.
- Blijft een aanroep hangen, dan wordt hij na acht seconden afgekapt. Je zit niet meer te wachten op iets dat nooit komt.
- Opnieuw proberen gebeurt alleen als dat zin heeft. Is de dienst overbelast of even weg, dan probeert hij het nog eens. Wijst de dienst de vraag inhoudelijk af, dan stopt hij meteen, want die komt ook bij de vierde poging niet goed.
- De melding noemt voortaan de dienst bij naam. De app praat met twee partijen: PDOK voor het adres en OpenRouteService voor de kilometers. Je leest nu wie het liet afweten en of hij onbereikbaar was, te traag, overbelast, of de vraag afwees.
- Bij Afstand ophalen zie je apart of het misging bij het ophalen of daarna bij het bijwerken van het scherm. Dat is niet hetzelfde probleem en verdient niet dezelfde tekst.
- Bij de zoekknoppen stond "Opzoeken mislukt" ook als het opzoeken juist wél gelukt was en er verderop iets misging. Die twee zijn nu uit elkaar getrokken.
- Weigert OpenRouteService je sleutel of is je dagtegoed op, dan komt dat antwoord terug op een manier die de browser wegooit. Je zag daardoor alleen "Failed to fetch" en nooit de echte reden. Daar staat nu een aanwijzing bij om je sleutel en je tegoed na te kijken.
- Geldt ook voor de liggingsfoto op het onderhoudsplan, die het adres bij dezelfde dienst opvraagt.
- Alleen foutafhandeling. Aan de berekening, de opslag en de PDF's verandert niets. Geen SQL, geen Edge Function.

## v4.35.1 — Nabellen op de eerstvolgende maandag
Kleine bijstelling van het ritme uit v4.35.0.

### Wat er verandert
- De opvolging wachtte eerst nog drie dagen voor hij een beltaak maakte. Dat is eruit. Maud belt voortaan de eerstvolgende maandag nadat de offerte de deur uit is, om te horen of hij goed aangekomen is.
- Mail je zelf op een maandag, dan wordt het de maandag erop. Dezelfde middag terugbellen over een mail van een uur eerder heeft geen zin.
- De herinneringsmail vertrekt nooit vóór het telefoontje. Lag een offerte een tijdje op de plank voordat je hem verstuurde, dan kon die mail eerder uitgaan dan het belletje.
- Schuift de herinnering daardoor voorbij de vervaldatum, dan gaat hij helemaal niet en heeft Maud het telefonisch afgedekt. In het Accordeerlink-venster staat dat er dan bij.
- Het venster rekent bewust met de geldig-tot-datum die in de accordeerlink bevroren zit, niet met de datum die nu in de calculatie staat. De klant heeft die eerste in zijn mail gelezen en daar houdt de opvolging zich aan.
- Vereist de bijgewerkte Edge Function offerte-herinnering. Geen SQL.

## v4.35.0 — Offertes volgen zichzelf op
Mail je een offerte vanuit de app, dan loopt er vanaf dat moment vanzelf een opvolging mee.

### Wat er verandert
- De eerste maandag na het mailen krijgt Maud een beltaak, gepland op 14:00. In de notitie staan klant, project, bedrag en geldig-tot-datum, met een kort belscript eronder. Er zit minstens drie dagen tussen het mailen en het bellen, dus mail je op vrijdag dan bel je maandag, en mail je op maandag dan is het de maandag erop.
- Zeven dagen voordat de offerte verloopt gaat er een vriendelijke herinnering naar de klant, met dezelfde knop naar de accordeerlink.
- Tien dagen na het verlopen volgt nog een mail: de offerte is verlopen, laat toch even weten hoe het ervoor staat.
- Twintig dagen na het verlopen komt er een taak om de offerte op verloren te zetten, zodat je werkvoorraad schoon blijft.
- Alles stopt vanzelf zodra de klant akkoord geeft, afwijst of een vraag stelt, en ook zodra jij de calculatie zelf op geaccepteerd of verloren zet.
- In het Accordeerlink-venster zie je per offerte welke stappen gepland staan en wat er al gedaan is, met een knop om de hele automaat voor die ene offerte uit te zetten.
- Bij een VvE gaan alleen de beltaken door. Een VvE beslist in een vergadering en daar past geen herinneringsmail in.
- De opvolging start alleen bij offertes die je via de app mailt. Een link die je zelf via de app deelt of doorstuurt telt niet mee.
- De geldigheidstermijn voor particulieren gaat van 14 naar 21 dagen. De urgentie komt nu uit het nabellen en de herinnering, niet meer uit een korte termijn. Zakelijk blijft 30 dagen, VvE 180.
- Een verlopen offerte kan de klant nu wel afwijzen. Akkoord geven blijft dicht, want een prijs van weken geleden mag niet alsnog bindend worden; de klant krijgt de melding dat we een nieuwe offerte met actuele prijzen maken.
- Vereist eenmalig de SQL, de nieuwe Edge Function offerte-herinnering met de secret OPVOLG_KEY en de cronregel, plus de bijgewerkte offerte-verzenden en offerte-accord.

## v4.34.0 — Datumvelden raken elkaar niet meer
Bij Project en planning en bij Offerte-instellingen stonden twee datumvakjes tegen elkaar aan.

### Wat er verandert
- De datumvelden zijn ruimer geworden. Ze hebben een eigen minimumbreedte voor de datum plus het kalendericoon, en die was groter dan het vakje dat ze hadden. Het veld liep daardoor net buiten zijn plek en at precies de tussenruimte op.
- Er zit overal wat meer lucht tussen de kolommen, zodat een paar pixels speling nooit meer tot aanraken leidt.
- Deadline offerte stond bij de gewone velden terwijl het ook een datum is. Die is meeverhuisd en het label past nog steeds op één regel.
- Houd je de iPad staand, dan past er per rij minder naast elkaar en zakken sommige velden een regel lager. Liggend geldt dat voor Deadline offerte en Prijsweergave. Dat is geen fout maar de app die zich aanpast aan de breedte.
- Alleen opmaak. Aan de berekening, de opslag en de PDF’s verandert niets. Geen SQL nodig.

## v4.33.0 — Donkerdere tekst op de iPad
Voor buitenopnames in zonlicht. Alleen op de iPad, de iMac blijft zoals hij was.

### Wat er verandert
- Alle tekst op de iPad is flink donkerder geworden. De gewone tekst is volledig zwart en het grijs van de labels en hulpteksten is ruim twee keer zo sterk als eerst.
- Het verschil tussen een label en een ingevulde waarde blijft wel bestaan. Dat verschil helpt je juist om buiten snel het goede vakje te vinden; alles even zwart zou het scherm één muur tekst maken.
- Groen, rood en oranje houden hun eigen kleur. Binnen rayon, een waarschuwing of een offertestatus lees je anders wel beter, maar zie je niet meer wat ze betekenen.
- Lege velden blijven lichtgrijs, zodat je in één oogopslag ziet wat nog ingevuld moet worden.
- Randen en scheidingslijnen worden op de iPad iets donkerder mee, wat buiten ook helpt.
- Vergrendelde calculaties blijven doorschijnend zoals ze waren. Dat is bewust zo gelaten.
- Alleen opmaak. Aan de berekening, de opslag en de PDF’s verandert niets. Geen SQL nodig.

## v4.32.0 — Elk veld in de calc-kop op maat
Het e-mailadres werd afgekapt terwijl een tussenvoegsel evenveel ruimte kreeg. Dat is nu overal rechtgezet.

### Wat er verandert
- **E-mail** is fors breder geworden en groeit op een breed scherm mee. Een adres van ruim veertig tekens lees je nu in één oogopslag, op de iPad en op de iMac.
- **Projectnaam** krijgt de meeste ruimte van het blok Project en planning, want daar staat vaak een omschrijving in en niet alleen een straatnaam.
- **Straat** is breder gemaakt in zowel het werkadres als het briefhoofd. Lange straatnamen passen er nu in.
- Daar tegenover staan de velden die weinig nodig hebben. Aantal schilders, uren per werkdag, huisnummer, postcode, voorletters en tussenvoegsel zijn kort geworden.
- De datums en het offertenummer in Offerte-instellingen zijn nog een tikje krapper dan in v4.31.0. Dat blok past op de liggende iPad daardoor weer op één rij in plaats van twee, net als Project en planning.
- Past een rij niet, dan loopt hij vanzelf door naar de volgende regel. Er steekt nooit iets buiten het blok.
- Alleen opmaak. Aan de berekening, de opslag en de PDF’s verandert niets. Geen SQL nodig.

## v4.31.0 — Offerte-instellingen: velden op maat
De vakjes in dat blok werden altijd over de volle breedte uitgerekt. Nu krijgt elk veld de ruimte die het nodig heeft.

### Wat er verandert
- Offertedatum, Geldig tot, Offertenummer, Versie, Garantiejaren en Prijsweergave hebben nu elk hun eigen breedte. De datums en het nummer smal, versie en garantiejaren kort, de prijsweergave iets breder omdat die keuzelijst een lange tekst heeft.
- Past de rij niet, dan loopt hij vanzelf door naar de volgende regel. Er steekt dus nooit iets buiten het blok, ook niet op een smal scherm.
- De uitleg “V-aanduiding vanaf 2” staat niet meer achter het woord Versie maar als klein regeltje onder het veld, net zoals bij het offertenummer. Zo blijven de invoervakken op één lijn staan.
- Geldt op de iPad en op de iMac, want het is dezelfde opmaak.
- De blokken Klant en adres en Project en planning blijven bewust zoals ze waren. Daar staan straatnamen en e-mailadressen in die de ruimte wel gebruiken.
- Alleen opmaak. Aan de berekening, de opslag en de PDF’s verandert niets. Geen SQL nodig.

## v4.30.0 — Calculatie en Meetstaat groter op de iPad
Op locatie werk je op de iPad. Die twee tabs staan daar nu een derde groter in beeld.

### Wat er verandert
- De tabs Calculatie en Meetstaat worden op de iPad 30% groter weergegeven. Alles groeit mee: invulvelden, regels, knoppen, koppen en de totalenkolom. Er valt dus niets buiten beeld en je hoeft niet zijwaarts te scrollen.
- Op de iMac verandert er helemaal niets. De app kijkt of hij op een aanraakscherm draait en niet naar de vensterbreedte, dus ook een smal venster op de iMac blijft precies zoals het was.
- De iPhone blijft ook ongewijzigd, staand en liggend. Op dat schermpje zou een derde groter juist averechts werken.
- Het blok Notities, taken en foto’s krijgt op de iPad een rode rand met een lichtrode kop en een rode titel, zodat je het tijdens de opname meteen terugvindt tussen de andere blokken.
- Alle andere tabs blijven op de iPad ongewijzigd. Wil je die later ook groter, dan is dat een kleine uitbreiding op hetzelfde blok.
- Puur opmaak. Aan de berekening, de opslag en de PDF’s verandert niets. Geen SQL nodig.

## v4.29.0 — Bewerkingsregel zonder percentage valt op
Een leeg %-veld in een calc-regel liet de hele regel geruisloos op nul vallen. Nu zie je het.

### Wat er verandert
- Staat het %-veld van een bewerking leeg, dan kleurt die hele bewerkingsregel lichtrood: rode rand, lichte rode vulling en een donkerrode balk aan de linkerkant. Achter de bewerkingsnaam verschijnt de melding "percentage ontbreekt".
- Je ziet het al tijdens het typen, op het moment dat het laatste cijfer weg is — niet pas nadat je het veld verlaten hebt. Na een herlaadbeurt of sync staat het er nog steeds.
- Een percentage van 0 kleurt niet mee. Dat is een bewuste keuze om een stap over te slaan, geen fout.
- Waarom dit nodig is: een leeg veld levert NaN op en niet 100. Die NaN loopt via de optelling door het hele regeltotaal, waarna de regel 0,00 uur en € 0,00 toont en stilletjes uit het onderdeel- en projecttotaal valt. Er verschijnt geen foutmelding, alleen een keurige nul.
- Alleen in de Calculatie-tab. De beurt-modal van het onderhoudsplan en de verfsysteem-bibliotheek blijven ongemoeid.
- Puur signalering: aan de berekening verandert niets. Geen SQL nodig.

## v4.28.0 — Begeleidende tekst bij het mailen van een offerte
Zoals vroeger in Yoobi kun je nu een eigen tekst bij de offertemail zetten voordat hij de deur uit gaat.

### Wat er verandert
- Mail je een offerte via "Offerte mailen naar klant", dan opent nu eerst een venster met een tekstvak in plaats van een kale ja/nee-vraag. Daar staat een standaardtekst klaar met de aanhef al ingevuld (Geachte heer Nacken), die je per keer kunt aanpassen.
- Die tekst komt bovenaan in de mail te staan, boven de knop "Offerte bekijken en akkoord geven" en boven je handtekening. De vaste "Geachte {aanhef}, Hartelijk dank..." wordt erdoor vervangen, dus geen dubbele aanhef.
- Laat je het tekstvak leeg, dan valt de mail terug op de vaste standaardaanhef zoals voorheen. Zo verandert er niets aan bestaande gewoontes als je het vak niet gebruikt.
- Onder de motorkap: _offerteMailen opent het compose-venster (nieuwe helper _offerteMailStandaardtekst met de aanhef uit de link-snapshot), _offerteVerzendCall stuurt de vrije tekst mee als body.tekst. De Edge Function offerte-verzenden leest die tekst en zet hem als nette alinea's boven de knop.
- Vereist eenmalig de bijgewerkte Edge Function offerte-verzenden. Geen SQL.

## v4.27.0 — Klant uit Yoobi vult ook het briefhoofd
Aansluitend op het afwijkende briefadres uit v4.26.0: de Yoobi-import vult dat nu vanzelf.

### Wat er verandert
- Haal je een particulier uit Yoobi, dan zet de app het klantadres nu ook in het briefhoofd (Adres op de offerte), niet alleen in het werkadres. Zo staat het klantadres meteen bovenaan de offerte zonder overtypen.
- Het werkadres (postcode en huisnummer in de calc-kop) wordt zoals voorheen ook met het Yoobi-adres gevuld, zodat de reisafstand meteen klopt. Werk je ergens anders, zoals op een huurpand, dan pas je alleen het werkadres aan en blijft het briefhoofd het klantadres.
- Bij een particulier komt voortaan alleen de kale achternaam in het Klant-veld te staan. De aanspreekvorm plaatst zelf het nette voorvoegsel op de offerte (De heer en mevrouw Mordant). Voorvoegsels als Familie of De heer en losse voorletters worden bij de import weggehaald.
- Zakelijk en VvE zijn ongewijzigd: die houden hun volledige bedrijfsnaam en vullen alleen het losse briefhoofd.
- Onder de motorkap: nieuwe helper _yoobiKlantAchternaam, cfg.briefadres wordt bij particulier in _yoobiVulIn gevuld. Geen SQL.

## v4.26.1 — Offertenummer-veld netjes in lijn
Het veld Offertenummer stond in het Offerte-instellingen-blok wat lager dan de andere velden, doordat de uitleg in het label over drie regels brak.

### Wat er verandert
- De uitleg (Yoobi-verkoopnummer, verplicht voor de accordeerlink) staat nu als kleine notitie onder het invoerveld in plaats van in het label.
- Het label is weer kort (Offertenummer), waardoor het invoerveld op één lijn staat met Offertedatum, Geldig tot, Versie en de rest.
- Alleen opmaak, geen gedragswijziging. Geen SQL.

## v4.26.0 — Apart briefadres bij particulier en offertenummer verplicht
Twee losse verbeteringen in één release. Geen SQL.

### Afwijkend briefadres bij een particulier
- Werk je op een ander adres dan waar de klant woont, bijvoorbeeld een echtpaar dat thuis woont terwijl we op hun huurpand schilderen, dan vul je bij Klant en adres onder "Adres op de offerte (briefhoofd)" hun woonadres in.
- Dat adres komt bovenaan de brief; het werkadres blijft de reisafstand sturen. In de tekst wijst {adres} naar het briefhoofd en {werkadres} naar de werklocatie.
- Laat je het briefadres leeg, dan is het werkadres meteen het adres op de offerte, precies zoals voorheen. Bestaande offertes veranderen dus niet.
- Onder de motorkap: nieuw veld cfg.briefadres in offerteConfig (geen migratie), setter _offCfgBriefadres en PDOK-zoek _offBriefadresZoek. _offAdresEffectief pakt het bij particulier als het gevuld is met terugval op het werkadres. Zakelijk en VvE (briefhoofd) ongewijzigd. De leescontrole meldt een half ingevuld briefadres.

### Offertenummer verplicht voor de accordeerlink
- De app deelt geen eigen JJ-NNN-nummers meer uit. Het offertenummer komt voortaan altijd uit het Yoobi-verkoopnummer dat je invult bij Offerte-instellingen.
- Laat je dat veld leeg, dan kun je geen accordeerlink aanmaken: de app meldt dat het nummer eerst ingevuld moet worden. Het offertedocument mag je nog wel als concept zonder nummer maken.
- Oude offertes met een al toegekend JJ-NNN-nummer houden dat gewoon en blijven werken.
- Onder de motorkap: de automatische teller is verwijderd (_offerteAutoNummer, _offerteVolgendeNummer, _offerteNummerInGebruik), _kenOfferteNummerToe leest alleen nog het bestaande nummer. De sectie Offertenummering onder Instellingen is vervallen. De blokkade zit in _accordNieuweLink en _accordBeheerRender.

## v4.25.0 — Aanspreekvorm stuurt de adressering
Vul bij Klant alleen de achternaam in. De aanspreekvorm zet zelf het nette voorvoegsel in het adresblok van de offerte (De heer en mevrouw Weerts, Familie Weerts) en de aanhef blijft "Geachte heer en mevrouw Weerts,". Voorvoegsels die al in de klantnaam staan (Familie, De heer, Mevrouw) worden eerst weggestript, dus oude calculaties geven nooit een dubbeling. Zakelijk en VvE (briefhoofd) ongewijzigd. Geen SQL nodig.

## v4.24.1 — Windroosletters altijd leesbaar
De letters N, O, Z en W op de liggingsfoto stonden kaal op de luchtfoto en vielen weg op donkere daken en schaduw.

### Wat er verandert
- Elke letter krijgt een witte rand onder de donkere vulling, zoals plaatsnamen op een topografische kaart. Daardoor leesbaar op elke ondergrond.
- Geldt voor nieuw gegenereerde foto's; een bestaande liggingsfoto verandert niet vanzelf. Genereer hem opnieuw in de sectie Ligging op het onderhoudsplan.
- Geen SQL en geen Edge Function.

## v4.24.0 — Liggingsfoto als magazine-rij in de brochure
De liggingsfoto stond als eerste blok op volle breedte bovenaan pagina 1 van de onderhoudsplan-bijlage. Het blok erna paste er vaak niet meer onder, waardoor de foto alleen achterbleef met veel wit eromheen.

### Wat er verandert
- De foto staat nu links op 58% van de breedte, met rechts ernaast een verticaal gecentreerde tekstkolom: een klein kopje Ligging en daaronder de uitleg over de noordoriëntatie en de weerzijde.
- De rij is nog maar zo'n 6 cm hoog in plaats van ruim 10, dus het volgende inhoudsblok past er vrijwel altijd onder en pagina 1 vult zich.
- Geldt voor de VvE- en de particulier-variant. Blokvolgorde en sectienummering blijven ongewijzigd; zonder foto vervalt de rij geruisloos zoals voorheen.
- Puur opmaak. Geen SQL en geen Edge Function.

## v4.23.0 — Rekenverantwoording per onderhoudsbeurt
Het meerjarenonderhoudsplan rekende tot nu toe achter de schermen: beurt-percentages, meeschalende toeslagen, risico-opslag en indexering waren niet te controleren. Nieuw is een Σ-knop per beurt in de beurtenlijst die een zijpaneel rechts opent, in hetzelfde patroon als de Controle.

### Wat het paneel toont
- Welke instellingen gelden: de bevroren momentopname bij een vergrendelde bron-calculatie, of de live instellingen.
- De schaal van de beurt en hoe het gemiddelde percentage voor de vaste toeslagen tot stand kwam (som van n factoren gedeeld door n).
- Per regel het basisbedrag bij 100%, het toegepaste percentage en het resultaat, gegroepeerd per hoofdgroep en onderdeel zodat gelijknamige regels van verschillende gevels uit elkaar te houden zijn; regels op 0% blijven grijs zichtbaar. Bij de modus Per stap klapt elke regel uit naar de stappen met hun eigen percentage.
- Uren, dagen en de afrondingstoeslag; reiskosten met binnen of buiten rayon; klein materiaal, afval en arbo; de staartposten stuk voor stuk met de schaling erbij.
- De optelling naar directe kosten, de risico-opslag en het bedrag excl. BTW op prijspeil.
- De indexering met de factor voluit (bijvoorbeeld 1,065^8 = 1,655), de BTW en het eindbedrag dat één op één gelijk is aan de tijdlijn.

### Hoe het werkt
Geen tweede rekenmachine: de bestaande rekenkern schrijft tijdens het gewone rekenen zijn tussenstappen weg en het paneel toont die. De verantwoording kan daardoor nooit afwijken van het plan. Alleen intern op scherm; de offertedocumenten en de brochure-PDF veranderen niet. Controle en Verantwoording kunnen niet tegelijk open staan.

### Versienummer
Deze feature was in de werkchat eerst als v4.22.0/v4.22.1 gebouwd op basis v4.21.1, terwijl een parallelle chat de windroos-liggingsfoto als v4.22.0 uitbracht. De rekenverantwoording is daarom herbouwd op de live v4.22.0 en uitgebracht als v4.23.0; de tussenversies zijn nooit live geweest. Geen SQL en geen Edge Function.

## v4.22.0 — Liggingsfoto met windroos op het onderhoudsplan
Onderhoud is weersgevoelig, en welke gevel het zwaarst te verduren krijgt hangt af van waar hij op uitkijkt. Die informatie zat nergens in de app. Nu wel.

### De sectie Ligging
Boven de beurten in het tabblad Onderhoudsplan staat een nieuwe, inklapbare sectie **Ligging**. Die haalt op basis van de postcode uit de calculatie een luchtfoto van boven op en tekent er een windroos overheen.

- **Uitsnede kiezen**: 60 m voor een woonhuis, 100 m voor een klein complex, of ruimer (150 en 250 m).
- **Weerzijde markeren**: een doorschijnende oranje wig van zuid tot west, de kant met de meeste zon, UV en slagregen. Aan of uit te zetten.
- Windroos rechtsboven, schaalbalk linksonder. Vernieuwen en verwijderen kan altijd.

Het noorden staat in het Rijksdriehoekstelsel altijd boven, dus de roos hoeft nooit gedraaid te worden.

### Op de brochure
De foto komt bovenaan pagina 1 van de offerte-bijlage, bij zowel de VvE- als de particuliere variant, met een bijschrift dat uitlegt wat je ziet. Dat maakt de foto meteen verkoopargument: het vertelt waarom bepaalde gevels vaker terugkomen in het plan.

Het interne overzicht **Print onderhoudsplan** blijft ongewijzigd.

### Onder de motorkap
De luchtfoto komt van PDOK Luchtfoto RGB: open data onder CC BY, gratis, geen sleutel nodig. De aanroep is eerst met een wegwerp-testpagina op de echte GitHub Pages-herkomst gemeten, niet uit het hoofd geschreven:

- WMS 1.3.0, `crs=EPSG:28992`, bbox in de volgorde minx,miny,maxx,maxy. De 1.1.1-variant en de omgekeerde asvolgorde leveren het verkeerde gebied op.
- PDOK stuurt CORS-headers mee, dus het canvas blijft schoon en het samengestelde beeld is te exporteren. Er is geen Edge Function-proxy nodig.
- De bron is 8 cm per pixel. Meer pixels vragen dan de bron heeft geeft alleen een opgeblazen beeld, dus de breedte volgt uit de uitsnede: meters gedeeld door 0,08, met 2500 als plafond. Verhouding 16:9.

Het beeld gaat als JPEG naar de bestaande bucket `calculatie-fotos` onder `{calculatieId}/ligging.jpg`. Geen nieuwe bucket, geen nieuwe policies, en het wordt vanzelf mee opgeruimd als de calculatie wordt verwijderd. In de fotolijst van de calculatie verschijnt het niet, want die lijst komt uit een tabel en niet uit de map.

### Vereist SQL
Eénmalig, los geleverd:

```sql
alter table onderhoudsplannen add column if not exists ligging jsonb;
```

Er is niets aan het rekenwerk, de beurten of de indexering veranderd.

## v4.21.1 — Kolommen in de beurt-modal springen niet meer
In het venster Beurt bewerken van een onderhoudsplan stonden regels op 0% niet meer in de nette kolommen: naam, bedrag en percentageveldje vielen achter elkaar op één regel. Regels die daarna van 0 naar een ander percentage werden gezet bleven ook verkeerd staan, omdat typen de regel niet opnieuw tekent.

### Oorzaak
De grijze weergave van 0%-regels werd als een tweede style-attribuut op dezelfde div gezet. De browser leest alleen het eerste style-attribuut en gooit het tweede weg, en daarmee verdween de hele kolomindeling.

### Wat er verandert
- De grijze weergave en de kolomindeling staan nu samen in één style-attribuut, zodat ze allebei werken.
- Gerepareerd op twee plekken: de regels in de modus Per regel en de stap-regels in de modus Per stap.
- Alle regels staan nu in dezelfde kolommen; regels op 0% blijven gewoon grijs getoond.
- Puur weergave, geen rekenwerk. Geen SQL en geen Edge Function.

## v4.21.0 — Datum op het onderhoudsplan-document
De bijlage van het onderhoudsplan droeg geen documentdatum. Een VvE-beheerder merkte dat op: een besluitstuk zonder datum is lastig. De offertedatum werd wel al berekend, maar stond alleen verstopt in de kenmerkzin op de ALV-besluitpagina en nergens op het document zelf.

### Wat er verandert
- In de kop (masthead) staat rechtsboven, onder de Kenmerk-regel, een nieuwe datumregel "d.d. ...", in dezelfde kleine gedempte stijl als het kenmerk. Omdat de kop op elke pagina wordt herhaald, staat de datum op elke pagina.
- De datum komt uit de offertedatum van het plan, gelijk aan het gewone offertedocument.
- Is er nog geen offertedatum ingevuld, dan valt de kop terug op de datum van vandaag, zodat er altijd een datum op het document staat.
- De besluitpagina blijft ongewijzigd; daar stond de datum al in de kenmerkzin.
- Werkt voor de VvE- en de particulier-variant. Geen SQL en geen Edge Function.

## v4.20.1 — Naar Craft telt alleen het duplicaat van vandaag
De knop Naar Craft zocht alle documenten met de titel "🏠Projectnaam" en stopte zodra er meer dan één was. Maar het sjabloon zelf staat óók als "🏠Projectnaam"-document in Craft, dus zodra je dat dupliceerde stonden er altijd twee en deed de knop niets. De datum die je verwacht dat hij pakt, die van het verse duplicaat, kwam nooit aan bod omdat de noodrem uit v4.10.5 er eerder tussen zat.

### Wat er verandert
- craftNaarCraft filtert de "🏠Projectnaam"-treffers nu eerst op aanmaakdatum vandaag. Het oude sjabloon valt daarmee weg en het verse duplicaat van vandaag blijft over.
- Precies één van vandaag: die gaat door met de bestaande bevestiging.
- Nul van vandaag maar wel een ouder exemplaar: melding dat alleen het sjabloon er nog staat en dat je eerst moet dupliceren.
- Twee of meer van vandaag: de noodrem blijft staan, hij stopt en vraagt op te ruimen tot er één van vandaag over is.
- De "niet van vandaag"-waarschuwing in het bevestigingsvenster wordt hierdoor altijd leeg, maar blijft als vangnet in de code staan.
- Geen SQL en geen Edge Function-wijziging.

## v4.20.0 — Controle-gebruik zichtbaar in Instellingen
Van de leescontrole was in de app niet te zien hoe vaak hij draaide en wat dat kostte. Per beurt stond het onderaan het controle-paneel, maar het totaal en de losse beurten waren alleen met een query in Supabase Studio te bekijken. De Vraagbaak had dat inzicht sinds v4.15.0 wel, de controle nog niet.

### Wat er verandert
- Onderaan de Instellingen-tab staat een nieuw blok Controle, gespiegeld op het Vraagbaak-blok. Bovenaan de tellers voor deze maand en het totaal: aantal leescontrole-beurten en de kosten in euro, rechtstreeks uit offerte_controle_log.
- Daaronder de laatste twintig beurten met datum, wie hem draaide, welke calculatie, het aantal meldingen en de kosten. Tik een beurt aan en de meldingen klappen uit in dezelfde stijl als het controle-paneel, met de zwaartes controleer en ter overweging en het punt-label.
- Het blok laadt pas bij het openen van de tab en heeft een eigen Ververs-knop, net als de Vraagbaak.
- Vereist eenmalig de leesrecht-migratie op offerte_controle_log zodat ingelogde gebruikers hem mogen lezen. Verder alleen app-bestanden, geen Edge Function-wijziging.

## v4.19.1 — Leescontrole naar Claude Opus 4.8
De leescontrole (laag 2) las de klantgerichte teksten na met Sonnet. Voor een controleknop is minder ruis de grootste winst, en een zwaarder model levert daar een verfijndere check: scherper op het verschil tussen tekst en calculatie en trouwer aan de bundelregel uit v4.18.0.

### Wat er verandert
- De Edge Function offerte-leescontrole draait voortaan op claude-opus-4-8 in plaats van claude-sonnet-4-6. In de app zelf verandert niets aan de bediening.
- De tariefconstanten in de functie zijn meegewijzigd van $3/$15 naar $5/$25 per miljoen tokens, zodat de kostenberekening naar offerte_controle_log en de tellers blijven kloppen.
- Een leescontrole kost hierdoor grofweg een dubbeltje in plaats van enkele centen, mede doordat de nieuwe tokenizer zo'n 30% meer tokens telt. Op het volume van een schildersbedrijf blijft dat verwaarloosbaar.
- Terugdraaien is één regel: het model en de twee tarieven terugzetten en opnieuw deployen.
- Herdeploy van offerte-leescontrole nodig. Geen SQL.

## v4.19.0 — Geaccordeerde offerte in de archiveer-reeks
Het getekende exemplaar, het enige document met de handtekening van de klant erop, zat niet in de archiveer-reeks. Het kwam dus niet standaard in de Yoobi-verkoop en de relatiemap terecht, terwijl juist dat bestand het bewijs is.

### Wat er verandert
- Het Archiveren-venster heeft een nieuwe regel direct onder het Offertedocument: Geaccordeerde offerte (getekend). Ligt er voor de calculatie een akkoord met bevroren PDF, dan is de optie beschikbaar; zonder akkoord blijft hij grijs met een toelichting, net als de andere niet-beschikbare opties.
- Het vinkje staat alvast aan zodra er een akkoord ligt, want archiveren gebeurt in de praktijk vrijwel altijd ná een akkoord. De rest van het venster start leeg zoals sinds v3.69.1 de bedoeling is.
- In de reeks gedraagt het getekende exemplaar zich als het offertedocument: direct opslaan in de Downloads-map en doorlopen naar het volgende document, geen printdialoog. Het is exact hetzelfde bestand als de knop Getekend exemplaar in het linkbeheer, met de GEACCORDEERD-stempels en de bevestigingspagina achteraan, onder dezelfde bestandsnaam.
- Bij meerdere akkoorden pakt de reeks het nieuwste met een bevroren PDF.
- Bijvangst: de statusbalk van de reeks noemde het offertedocument nog "Offerte (Yoobi)" en had geen label voor de Yoobi-export; beide labels kloppen nu.
- Geen SQL en geen Edge Function-wijziging.

## v4.18.0 — Controle als zijpaneel: lezen en meteen corrigeren
De controle-uitslag stond in een venster dat de app blokkeerde: lezen of corrigeren, niet allebei. En de leescontrole meldde dezelfde onderliggende oorzaak onder meerdere leespunten, vier keer hetzelfde verhaal in andere woorden.

### Wat er verandert
- De controle opent nu als zijpaneel rechts; de app schuift mee naar links en blijft volledig bedienbaar. Je loopt het lijstje af en corrigeert direct in de calculatie, de offerteteksten of de fotobeschrijvingen, ook als je daarvoor binnen de app naar een andere tab gaat. Op een smal scherm vult het paneel het hele scherm.
- Meldingen zijn afvinkbaar: aantikken streept door en dimt, bovenin telt een regel x van y afgevinkt mee. Alleen voor de sessie, er wordt niets opgeslagen.
- De knop Ververs draait de harde controles (laag 1) gratis opnieuw op de actuele stand, direct na je correcties. De leescontrole-uitslag eronder blijft gewoon staan; afgevinkte laag 1-meldingen beginnen bewust weer blanco.
- De betaalde leescontrole-uitslag overleeft het sluiten en heropenen van het paneel bij dezelfde calculatie, inclusief de vinkjes.
- Bundelregel in de Edge Function: raakt dezelfde onderliggende oorzaak meerdere leespunten (zoals werk dat wel in de teksten staat maar niet in de calculatie), dan wordt dat precies één melding onder het best passende punt in plaats van vier herhalingen.
- Herdeploy van de Edge Function offerte-leescontrole nodig. Geen SQL.

## v4.17.0 — Leescontrole: Claude leest de offerte na (laag 2)
De harde controles van laag 1 vangen de aantoonbare punten, maar wat er echt in de klantgerichte teksten staat bleef leeswerk voor eigen ogen. Op een lange dag glipt daar weleens een kromme zin, een vergeten onderdeel of een los invulveld doorheen.

### Wat er verandert
- In het controlevenster staat onder de harde controles nu het blok Leescontrole met een eigen startknop. Claude krijgt een compacte samenvatting: projectnaam, klant en klanttype, de gecalculeerde regels met systeem, ondergrond en binnen of buiten, de staartposten, de ingevulde offerteteksten per sectie en de fotobeschrijvingen.
- Zes leespunten worden nagelopen: past de projectnaam bij het werk, is de klantwens goed omschreven, sluiten de offerteteksten aan op de calculatie, dekken de beschrijvingen alle ondergronden, kloppen de fotobeschrijvingen inhoudelijk en zijn spelling en zinsopbouw in orde. Een invulveld dat nog letterlijk tussen accolades staat wordt altijd gemeld.
- De uitkomst verschijnt in dezelfde stijl als laag 1, met alleen de zwaartes controleer en ter overweging. Nooit blokkerend en nadrukkelijk geen goedkeuring: ook bij nul meldingen blijf jij de eindlezer. Onderaan staat wat de beurt kostte.
- Elke beurt wordt door de Edge Function gelogd in de nieuwe tabel offerte_controle_log met gebruiker, calculatie, model, tokens en kosten. Model claude-sonnet-4-6, enkele centen per beurt.
- Vereist de SQL-migratie offerte_controle_log (al gedraaid) en eenmalig de nieuwe Edge Function offerte-leescontrole.

## v4.16.0 — Knop Controleer: de offerte nalopen voor hij de deur uit gaat
De controlelijst voor een offerte zat alleen in het hoofd: klantgegevens, offertenummer, geldigheid, prijsweergave, benaming van de regels, toeslagen, houtrot, fotobeschrijvingen en de betalingstekst werden op het oog nagelopen en daar glipte weleens wat doorheen.

### Wat er verandert
- In de knoppenbalk van de Calculatie-tab staat de knop Controleer, ook bruikbaar op een vergrendelde calculatie. Die voert dertien harde controles uit en toont de uitkomst in een venster met aandachtspunten in drie zwaartes: blokkerend (hiermee kan de offerte niet de deur uit), controleer (waarschijnlijk niet in orde) en ter overweging (kan kloppen, maar sta er even bij stil).
- Gecontroleerd worden: klantnaam en werkadres compleet plus postcodeformaat, briefhoofd-adres bij zakelijk en VvE, klanttype passend bij de klantnaam, contactpersoon en aanspreekvorm, e-mailadres, Yoobi-offertenummer ingevuld, geldigheid passend bij het klanttype, prijsweergave op regels zonder hoeveelheden en eenheidsprijzen, regels benaamd in plaats van de kale systeemnaam, percentages niet allemaal op 100, toeslagen in de staart, de houtrot-opmerking passend bij binnen- of buitenwerk, fotobeschrijvingen en de betalingstekst als standaardvariant voor het klanttype. Plus een vangnet als er helemaal niets gecalculeerd is.
- Nadrukkelijk geen goedkeuring: ook bij nul meldingen vraagt de app je de klantgerichte teksten zelf na te lezen. De leescontrole van die teksten (laag 2, via een Edge Function volgens het vraagbaak-patroon) volgt in een aparte release.
- De standaard geldig-tot volgt nu het klanttype: particulier 14 dagen, zakelijk 30 en VvE 180, die laatste vanwege het ALV-traject. Bij het wisselen van klanttype schuift de datum mee en ook een herziene offerte via de accordeerlink rekent met deze norm. Handmatig bijstellen blijft gewoon mogelijk.
- Alleen app-bestanden. Geen SQL en geen Edge Function.

## v4.15.0 — Vraagbaak-gebruik zichtbaar in Instellingen
Er was geen zicht op wat er aan de vraagbaak gevraagd werd en wat dat kostte; kijken kon alleen met een query in Supabase Studio.

### Wat er verandert
- Onderaan de Instellingen-tab staat een nieuw blok Vraagbaak met tellers voor deze maand en het totaal: aantal vragen en kosten in euro, rechtstreeks uit het log.
- Daaronder de laatste twintig vragen met datum en wie hem stelde. Tik op een vraag en de volledige vraag met het antwoord klapt uit, zo zie je meteen wat er gevraagd wordt en of de vraagbaak het goed uitlegt.
- Het blok laadt pas bij het openen van de Instellingen-tab en heeft een Ververs-knop voor tussentijds herladen.
- Alleen app-bestanden. Geen SQL en geen Edge Function; de leesrechten op het log bestonden al.

## v4.14.4 — Fix: fototekst blijft bij zijn foto
In de fotobijlage van het gecombineerde PDF-document kon het onderschrift van de onderste fotorij naar de volgende pagina springen: de foto's pasten nog net onderaan, de tekst eronder niet meer.

### Wat er verandert
- Elke fotorij is nu onsplitsbaar. Past een rij niet meer helemaal op de pagina, dan verhuist hij in zijn geheel naar de volgende, met foto's, status, onderschrift en gebrekenlijst samen.
- Dat kost hooguit wat extra wit onderaan een pagina en werkt bij elk aantal foto's en elke tekstlengte, dus ook bij andere fotoformaten van een volgende klant.
- Geldt overal waar dit document wordt gemaakt: de knop Offerte + bijlagen, het bevroren document achter de accordeerlink en de archiveerreeks.
- Alleen app-bestanden. Geen SQL en geen Edge Function.

## v4.14.3 — Versie ophogen bij nieuwe link is een vraag geworden
Op testoffertes bleef de versie naar 2 springen, ook met het versieveld op 1: de app zag de eigen testreacties op eerdere links aan voor klantreacties en maakte van elke nieuwe accordeerlink automatisch een herziening.

### Wat er verandert
- Is er op een eerdere link gereageerd, dan vraagt de app bij het maken van een nieuwe link of dit een herziene offerte is. OK hoogt de versie op, zet de offertedatum op vandaag en geldig-tot opnieuw op dertig dagen, precies het oude gedrag. Annuleren houdt versie en datum zoals ze staan.
- Het versieveld in de Offerte-instellingen is daarmee echt leidend. Veld op 1 en bij de vraag Annuleren kiezen geeft een offerte met alleen het offertenummer, zonder V-aanduiding.
- Zonder eerdere reacties verandert er niets: geen vraag en geen ophoging, zoals voorheen.
- Alleen app-bestanden. Geen SQL en geen Edge Function.

## v4.14.2 — Fix: dubbel dashboardblok Reacties op offertes
Het blok Reacties op offertes kon twee of drie keer tegelijk op het dashboard staan, met dezelfde melding erin.

### Wat er verandert
- De oorzaak was een race in de verversing. Sinds v4.11.0 wordt het blok ververst bij terugkeer naar het venster, bij focus en via een stille minuutpoll. Vuurden die tegelijk, dan zag elke aanroep "nog geen blok" vóór het ophalen van de data en plakte er daarna zelf één neer. Alleen het eerste blok werd daarna nog bijgewerkt, de rest bleef als bevroren kopie staan.
- Het blok wordt nu pas ná het ophalen van de data opgezocht, waardoor dubbel invoegen niet meer kan. Een zelfheling ruimt bestaande dubbelingen bovendien automatisch op, dus een dashboard dat al dubbel stond is binnen een minuut vanzelf schoon.
- Alleen app-bestanden. Geen SQL en geen Edge Function.

## v4.14.1 — Fix: V-aanduiding nu ook op het offertedocument
Het nieuwe versieveld uit v4.14.0 maakte een sluimerende fout zichtbaar die er sinds v3.91.0 in zat: het versienummer werd overal netjes bijgehouden en stond al in de seintjes-mails, maar op het offertedocument zelf ontbrak de V-aanduiding.

### Wat er verandert
- De documentbouwers halen het toonnummer voortaan op via de functie die de versie kent. De V staat daardoor op de titelregel, in de voettekst, in de PDF-eigenschappen en in de bestandsnaam, en dus ook op het bevroren document achter een nieuwe accordeerlink.
- Versie 1 blijft zonder aanduiding, een eerste offerte oogt onveranderd. Een herziene offerte overschrijft in de klantmap niet langer stilletjes de vorige versie, want de bestandsnaam verschilt voortaan.
- Alleen app-bestanden. Geen SQL en geen Edge Function.

## v4.14.0 — Zien wanneer de klant de offerte opent, plus het versieveld
Twee wensen uit de praktijk. Je wilt weten of de klant al gekeken heeft voordat er gereageerd wordt, en je wilt het versienummer van een offerte kunnen zien en zo nodig aanpassen.

### Wat er verandert
- Elke opening van de accordeerpagina wordt geregistreerd. In het Accordeerlink-venster staat nu "Geopend: 3×, eerste keer …, laatst …" of "Nog niet door de klant geopend". Bij de allereerste opening krijg je een seintje op info@ernes.nl met klant, project en offertenummer.
- Gekozen voor het meten van de pagina-opening en niet van de mail-opening: mailmeting via een pixel is onbetrouwbaar (Apple Mail meldt alles als geopend, andere programma's blokkeren het) en de pagina-opening is bovendien het signaal dat telt: de klant heeft de offerte echt bekeken.
- Nieuwe knop Zelf bekijken in het Accordeerlink-venster opent de klantpagina zonder dat de teller oploopt en zonder seintje. Kopieer je de kale link en open je hem los, dan telt die wel gewoon mee.
- Het versienummer van de offerte staat nu als veld Versie in de Offerte-instellingen, naast het Offertenummer. De automatische ophoging bij een herziene offerte (na een reactie van de klant) blijft werken en is nu zichtbaar en corrigeerbaar. Op het document blijft de V-aanduiding pas vanaf versie 2 verschijnen.
- Vereist eenmalig de bijgewerkte Edge Function offerte-accord (meegeleverd als offerte-accord.ts, plakken in Supabase Studio en deployen). De bijbehorende SQL (drie kolommen) is al gedraaid.

## v4.13.0 — Vraagbaak: hulp bij de bediening van de app
Rechts in beeld staat na het inloggen een blauw verticaal label Vraagbaak, in de stijl van de Help-tab van Yoobi. Bedoeld voor Maud en iedereen die de app leert kennen: vraag hoe iets werkt en het antwoord komt uit de handleiding.

### Wat er verandert
- Klik op het label en er opent een venster: vraag typen, antwoord lezen en doorvragen in hetzelfde gesprek. Sluit je het venster, dan begint het gesprek de volgende keer schoon.
- De vraagbaak kent uitsluitend de handleiding, de acht secties uit de kennisbron van Blok 2: knoppen, tabbladen en werkwijze. Vragen over het schildersvak, prijzen of klantsituaties wijst hij vriendelijk door naar Gian en staat iets niet in de handleiding, dan zegt hij dat eerlijk in plaats van iets te verzinnen.
- Elke vraag wordt met antwoord, model, tokens, geschatte kosten in euro en de vrager vastgelegd in app_help_log, zodat je gebruik en kosten kunt terugzien in Supabase Studio.
- De antwoorden komen van Claude (Haiku 4.5) via de nieuwe Edge Function app-hulp. De API-sleutel blijft in de Supabase-secrets en de functie werkt alleen voor ingelogde gebruikers. Reken op ongeveer anderhalve cent per vraag.
- Het label staat op elke tab, verschijnt pas na het inloggen en doet niet mee op prints en op de accordeerpagina.
- Vereist eenmalig de nieuwe Edge Function app-hulp (meegeleverd als app-hulp.ts, plakken in Supabase Studio en deployen met Verify JWT uit). Blok 1 en Blok 2 van de vraagbaak moeten gedraaid zijn. Geen nieuwe SQL.

## v4.12.0 — Accordeerlink verloopt op de geldig-tot-datum
Een offerte die na de vervaldatum wordt geopend is dicht voor accorderen en afwijzen. De klant ziet een nette verlopen-melding en kan alleen nog een vraag stellen; al beantwoorde offertes blijven gewoon werken.

### Wat er verandert
- Opent een klant een nog onbeantwoorde offerte-link ná de geldig-tot-datum, dan verschijnt "Offerte verlopen op [datum]" in plaats van het document. De knoppen Akkoord geven en Afwijzen zijn weg; alleen het vraagformulier staat open en die vragen komen gewoon bij jou binnen, met een passende bevestiging voor de klant.
- De grendel zit ook in de Edge Function zelf: een laat akkoord of een late afwijzing wordt daar geweigerd, ook als iemand om de pagina heen werkt. Het bevroren document wordt bij een verlopen open link bovendien niet meer meegestuurd naar de browser.
- De vervaldatum komt uit de offerte-instellingen van de calculatie (Geldig tot in het Offerte-blok), niet uit het bevroren snapshot. Daardoor werkt de controle meteen voor alle bestaande links, ook die van vóór deze versie.
- Al geaccordeerde of afgewezen offertes blijven na de vervaldatum volledig bereikbaar, inclusief het getekende exemplaar en de downloadknop uit de bevestigingsmail.
- Ontbreekt de geldig-tot-datum of is hij onleesbaar, dan blokkeert er niets: de link gedraagt zich dan zoals voorheen.
- Vereist eenmalig de bijgewerkte Edge Function offerte-accord (meegeleverd als offerte-accord.ts, plakken in Supabase Studio en deployen). Geen SQL nodig.

## v4.11.1 — Doorlichting: verdwenen meldingen terug, strakker vergrendelen en 383 regels opgeruimd
De hele app is doorgelicht op sluimerende fouten (linter over alle code plus eigen controles op dubbele namen, stille fouten, klantinvoer-afscherming, geheimen en dode code). De uitslag was verrassend schoon; de drie gevonden punten zijn opgepakt.

### Wat er verandert
- Meldingen bij "Werkadres zoeken" (offerte) en "Afstand ophalen" (reiskosten) verschenen nergens meer: hun statusregel was bij een eerdere herinrichting uit de opmaak verdwenen. Ze verschijnen nu als melding onderin beeld, dus je ziet weer "Zoeken…", "Geen adres gevonden" of "Geen OpenRouteService-sleutel ingesteld" in plaats van niets.
- Vergrendelen (status naar verzonden of geaccepteerd) breekt voortaan netjes af met een duidelijke melding als de calculatie op dat moment niet uit de database geladen kan worden, bijvoorbeeld door een netwerkhapering. De status springt dan terug en je probeert het gewoon opnieuw. Voorheen ging de vergrendeling stil door en kon er een leeg of verkeerd bevroren bedrag ontstaan. Kan het oorspronkelijke offertebedrag niet bevroren worden, dan zie je daar nu ook een waarschuwing van.
- Opgeruimd: zes functies die nergens meer werden aangeroepen (restanten van een oude onderhoudsplan-opzet en de eenmalige v2.4.1-importers, samen 383 regels), twee achtergebleven sectiekoppen en de laatste debug-regel. De instellingenpagina meldde de importers overigens al als weggehaald; nu klopt dat ook echt.
- Het volledige doorlichtingsrapport staat in het projectarchief (Doorlichting_SchildersCalc_v4.11.0.md).
- Geen SQL nodig.

## v4.11.0 — Getekend exemplaar zichtbaar in mail en viewer, meldingen verversen vanzelf
Na een akkoord ziet de klant nu overal hetzelfde gestempelde document en zie jij de reactie zonder herladen.

### Wat er verandert
- De bevestigingsmail na een akkoord bevat een groene knop "Uw getekende offerte bekijken en downloaden" naar de accordeerpagina. Dit deel zit in de Edge Function offerte-accord en is al gedeployed.
- Op de accordeerpagina toont de viewer na een akkoord het gestempelde exemplaar: de GEACCORDEERD-stempel op elke pagina en de akkoordbevestiging achteraan, precies wat de downloadknop levert. Tijdens het opbouwen staat er kort een melding boven de viewer.
- Vóór het akkoord blijft de kale bevroren offerte in beeld en dat hoort ook zo, want dat is het document waar de klant zijn akkoord op geeft.
- De downloadknop hergebruikt het al opgebouwde exemplaar en reageert daardoor sneller. Mislukt het opbouwen om welke reden dan ook, dan blijft de oude weergave staan en werkt de downloadknop zoals voorheen.
- Het blok Reacties op offertes op het dashboard ververst nu vanzelf, bij terugkeer naar het venster en stil elke minuut. Een akkoord verschijnt dus zonder de app te herladen.
- Geen SQL nodig.

## v4.10.6 — Melding na het dupliceren van een calculatie
Druk je in de lijst op het kopieer-knopje, dan zegt een korte melding nu meteen waar de kopie staat.

### Wat er verandert
- Na het dupliceren verschijnt de melding "Kopie gemaakt, staat nu bij Concept".
- Reden: het kopieer-knopje staat op elke rij, ongeacht status, maar een kopie komt altijd bij Concept terecht. Druk je vanuit de groep Verzonden, dan zag je op die plek niets gebeuren terwijl de kopie zich onder Concept opstapelde. Verwarrend, zeker als je een paar keer drukt.
- Aan het dupliceren zelf verandert niets, alleen de terugkoppeling.
- Geen SQL nodig.

## v4.10.5 — Naar Craft stopt bij meerdere sjabloon-duplicaten
Staan er per ongeluk meerdere documenten "🏠Projectnaam" tegelijk in Craft, dan stuurt de app niets meer en vraagt hij je eerst op te ruimen tot er precies één over is.

### Wat er verandert
- De app telt hoeveel documenten "🏠Projectnaam" hij in Craft vindt. Zijn dat er meer dan één, dan verstuurt hij niets, maar meldt hij het aantal en vraagt je op te ruimen tot er precies één over is, het verse duplicaat van vandaag.
- Reden: de echte oorzaak van het eerder verkeerd gevulde document was rommel in Craft. Meerdere sjablonen plus losse oude "Projectnaam"-documenten van eerdere proeven, waardoor de titel op meerdere documenten matchte en de app naar een ander exemplaar kon schrijven. De knop werd dan groen terwijl het juiste document leeg bleef.
- Met dit vangnet kan dat niet meer stilletjes gebeuren.
- De aanmaakdatum van een vers duplicaat is wél van vandaag, dat is bevestigd. De sortering op datum en de waarschuwing "niet van vandaag" uit v4.10.4 blijven staan als tweede net.
- Advies voor in Craft: houd één projectsjabloon aan en gooi oude "Projectnaam"-duplicaten weg.
- Geen SQL nodig.

## v4.10.4 — Naar Craft pakt nu het juiste duplicaat
Staan er meerdere documenten "🏠Projectnaam" in Craft, dan koos de app vroeger zomaar de eerste uit de lijst. Nu kiest hij altijd het nieuwste, plus een waarschuwing als dat duplicaat niet van vandaag is.

### Wat er verandert
- Bij meerdere treffers op de titel "🏠Projectnaam" werd de eerste uit de lijst gekozen. Dat kon een oud sjabloon zijn in plaats van je verse duplicaat van vandaag (zoals het oude sjabloon van 19-3-2025 dat onverwacht werd voorgesteld).
- De app verzamelt nu alle treffers, sorteert ze op aanmaakdatum en pakt het nieuwste document.
- Is het gekozen duplicaat toch niet van vandaag, dan staat er in het bevestigingsvenster een duidelijke waarschuwing dat het niet van vandaag is. Zo schrijf je nooit per ongeluk in een oud document.
- Het bevestigingsvenster blijft titel en aanmaaktijd tonen, dus je ziet altijd zelf wat je gaat overschrijven.
- Geen SQL nodig.

## v4.10.3 — Geen leeg keuzerondje meer bij Klant uit Yoobi
In het zoekvenster Klant uit Yoobi zie je bij een relatie met maar één contactpersoon nu gewoon de naam en het e-mailadres als tekst, niet meer als keuzerondje.

### Wat er verandert
- Heeft een relatie precies één contactpersoon, dan staat die als platte tekst onder "Contactpersoon", in plaats van als keuzerondje. Een rondje met maar één optie staat altijd aan en is niet uit te zetten, wat verwarrend overkwam alsof er iets vastzat.
- De losse regel "E-mail (kies welke meegaat)" valt weg zolang er geen apart factuuradres bekend is. De mail komt dan altijd van de gekozen contactpersoon, dus daar viel niks te kiezen.
- Heeft een relatie wél meerdere contactpersonen (vaak bij een zakelijke klant of VvE), of is er een los factuuradres bekend, dan verschijnen de keuzerondjes gewoon weer, precies zoals voorheen.
- Onder water verandert er niets aan het invullen: er is altijd precies één keuze actief per groep, zichtbaar of verborgen. De knop "Velden invullen" werkt ongewijzigd.
- Geen SQL nodig. De Edge Function yoobi-klant blijft hetzelfde.

## v4.10.2 — Schonere titel in Craft
De titel van het Craft-document is nu alleen de projectnaam, zonder de klantnaam ervoor.

### Wat er verandert
- De documenttitel was "klant | projectnaam", maar de klantnaam zit meestal al in de projectnaam, dus dat stond dubbelop in de kop (bijvoorbeeld "Familie R. Hermans | Hermans | Buitenwerk...").
- Nu is de titel alleen de projectnaam. Heeft een project bij uitzondering geen naam, dan valt hij terug op de klantnaam.
- Alleen de titel verandert. De rest van de export blijft hetzelfde.
- Geen SQL nodig.

## v4.10.1 — Locatie onder de kozijntekeningen in Craft
Onder elke kozijntekening in Craft staat nu ook waar het kozijn zit, zodat je op de werkvloer meteen ziet of het de voorgevel, achtergevel of zijkant is.

### Wat er verandert
- Het onderschrift onder een kozijntekening is uitgebreid van "naam · aantal stuks · gebreken" naar "naam · locatie · aantal stuks · gebreken", bijvoorbeeld "Kozijn · Voorgevel · 1 stuk · 1. Houtrot".
- De locatie komt uit de hoofdgroep en het onderdeel van je calculatie waar het kozijn onder valt, precies zoals in de offerte-bijlage.
- Heeft een kozijn geen locatie (een los kozijn zonder hoofdgroep), dan valt dat deel gewoon weg en staat er net als voorheen "Kozijn · 1 stuk".
- Alleen het onderschrift verandert. De tekening zelf, de gebrekstippen en de verzending blijven hetzelfde.
- Geen SQL nodig.

## v4.10.0 — Kozijntekeningen mee naar Craft
De werkvoorbereiding naar Craft is nu compleet. Met één druk op de knop staan de tekst, de foto's én de kozijntekeningen in je Craft-projectdocument.

### Wat er verandert
- De knop "Naar Craft" stuurt nu ook de kozijntekeningen mee. Ze komen als plaatje onder het kopje "Foto's", direct na de foto's.
- Op elke kozijntekening staan de genummerde gebrekstippen, net als in de offerte en op de foto's.
- Onder elke kozijntekening staat een compact onderschrift: de naam, het aantal stuks en de gebreken, bijvoorbeeld "Voorgevel kozijn 1 · 3 stuks · 1. Houtrot, 2. Kit vervangen".
- Tijdens het versturen van het beeld toont de knop "⏳ Beeld…", en de slotmelding vertelt hoeveel foto's en hoeveel kozijnen er in Craft staan.
- Technisch: een kozijntekening is in de app een SVG-lijntekening. Die wordt nu omgezet naar een PNG-plaatje voordat hij naar Craft gaat, op een witte achtergrond met een nette rand eromheen.
- Geen SQL nodig. Vereist de bestaande Edge Function craft-werkvoorbereiding.

## v4.9.0 — Foto's mee naar Craft, plus dubbeldruk-fix
De werkvoorbereiding naar Craft is nu compleet met beeld: de foto's gaan mee, met de genummerde gebrekstippen erop. En het vervelende dubbel-stuur-probleem is opgelost.

### Wat er verandert
- De knop "Naar Craft" stuurt nu na de tekst ook de foto's mee. Ze landen op volgorde onder het kopje "Foto's" in het Craft-document.
- Op elke foto staan de genummerde gebrekstippen, in dezelfde kleuren als in de offerte (houtrot, scheur, kit, losse verf). Onder elke foto komt een onderschrift met jouw opmerking en de genummerde gebreken, zodat de stippen meteen te lezen zijn.
- De foto's worden voor de verzending automatisch verkleind (max 1600px). Scherp genoeg om elk gebrek te zien, en klein genoeg om vlot te versturen zonder tegen de groottelimiet aan te lopen.
- Dubbeldruk-fix: zodra je op "Naar Craft" drukt, schakelt de knop meteen uit en toont "⏳ Bezig…", en verschijnt direct de melding "Duplicaat zoeken in Craft…". Daardoor kun je niet meer per ongeluk een tweede keer drukken terwijl de eerste nog bezig is, en zie je altijd dat er iets gebeurt. Eerder bleef het scherm in dat eerste moment stil, waardoor een tweede druk een dubbele verzending veroorzaakte.
- De knop eindigt altijd in de juiste stand (groen na succes, normaal na annulering of fout), ook als er onderweg iets misgaat.
- De kozijntekeningen volgen in de volgende stap; die komen in Craft bij dezelfde "Foto's", zodat de volgorde klopt.
- Geen SQL nodig. Vereist de bestaande Edge Function craft-werkvoorbereiding.

## v4.8.0 — Werkvoorbereiding rechtstreeks naar Craft
De brug naar Craft staat. Na een offerte druk je bovenaan de calculatie op de nieuwe knop "Naar Craft" en de werkvoorbereiding staat in een paar tellen klaar in je Craft-projectdocument, zonder overtypen.

### Wat er verandert
- Bovenaan de calculatie staat naast "Klant uit Yoobi" de knop "🏗️ Naar Craft".
- De werkwijze: dupliceer eerst het projectsjabloon in Craft (Route A), druk dan op de knop. De app zoekt automatisch het verse, nog onaangeraakte "🏠Projectnaam"-duplicaat.
- Een vangnet-venster laat zien welk document hij gevonden heeft (titel en aanmaaktijd) en vraagt om bevestiging, zodat er nooit in het verkeerde project geschreven wordt.
- Na bevestiging vult de app de titel ("🏠 klant | project"), het adres met een routelink naar Google Maps, en de drie tekstblokken: bevindingen naar "Bevindingen", onderdelen naar "Wat gaan we doen", werkzaamheden naar "Hoe doen we het". De teksten komen uit je offertesecties, met de invulvelden al vervangen.
- De statische riedel in het sjabloon (Houtrot Checklist, Materiaal, Veiligheid en de rest) blijft onaangeroerd staan.
- Is het verstuurd, dan wordt de knop groen met datum en tijd ("✅ In Craft (dd-mm uu:mm)"), blijvend opgeslagen op de calculatie. Zo zie je in één oogopslag dat een project al klaarstaat en stuur je niet per ongeluk dubbel. Opnieuw sturen kan, je krijgt dan eerst weer het bevestigingsvenster.
- Foto's met de genummerde gebrekstippen en de kozijntekeningen volgen in een latere stap (4b en 4c).
- Eenmalige SQL (de kolom craft_geexporteerd_op toevoegen) is al uitgevoerd. Vereist de Edge Function craft-werkvoorbereiding.

## v4.7.14 — Juridisch waterdichte bedenktermijn op de besluitpagina
Na een scherpe juridische check van de adviseur is de wetsverwijzing onder het ALV-besluit gecorrigeerd.

### Wat er verandert
- De disclaimer verwees voor de termijn van één maand alleen naar artikel 2:15 BW. Dat artikel regelt de vernietigbaarheid van besluiten, maar kent voor gewone verenigingen een termijn van een jaar.
- De kortere termijn van één maand voor een VvE-besluit staat in artikel 5:130 BW (Boek 5, goederenrecht). De tekst verwijst nu naar artikel 5:130 in verbinding met artikel 2:15 van het Burgerlijk Wetboek.
- De termijn loopt nu vanaf de dag waarop de eigenaar van het besluit heeft kennisgenomen of redelijkerwijs had kunnen kennisnemen, conform de wettelijke formulering.
- Zo struikelt geen enkele VvE-beheerder of advocaat er nog over. Geen SQL nodig.

---

## v4.7.13 — Scherpere conclusiezin bij de liquiditeit
De slotzin onder het liquiditeitsbeeld kon verkeerd gelezen worden, na een terechte opmerking van de adviseur aangepast.

### Wat er verandert
- De zin zei "op dat punt moet uw reserve minstens € X bedragen", wat kon lezen alsof € X de hele benodigde reserve was. In werkelijkheid heeft de VvE op dat moment cumulatief al veel meer gereserveerd.
- € X is een eenmalig tekort in de opbouw vanaf het prijspeil tegenover de uitgaven tot dan toe. De zin maakt dat nu duidelijk: dat verschil vangt de VvE op uit de reserve die ze al heeft.
- Zo klopt de boodschap met de tabel en kan een ervaren penningmeester er niet meer over struikelen. De berekening en de tabel blijven ongewijzigd.
- Geen SQL nodig.

---

## v4.7.12 — Logische bestandsnaam voor het onderhoudsplan
Bij het opslaan als PDF stelde de print-dialoog standaard "Schilders Calculatie" voor.

### Wat er verandert
- De onderhoudsplan-bijlage stelt nu, net als de offerte, een logische bestandsnaam voor op basis van de projectnaam: "{projectnaam}-onderhoudsplan".
- Zo staan de offerte en het onderhoudsplan van dezelfde klant netjes naast elkaar in je map en hoef je de naam niet meer over te typen.
- Geen SQL nodig.

---

## v4.7.11 — Resultaat in plaats van een klusjeslijst
De bijlage maakt nu expliciet dat je een resultaat verkoopt en geen lijst met losse handelingen.

### Wat er verandert
- **Sectie 01 opent met de kern van het aanbod.** Geen lijst met losse klusjes maar een resultaat: het pand de hele looptijd in goede staat, met 100% garantie. Wanneer wij controleren, waar wij bijwerken en wanneer wij volledig overschilderen bepalen wij vakkundig en op het juiste moment; de eigenaar beoordeelt het eindresultaat. In gewone taal, met een eigen tekst voor de VvE (uw complex) en de particulier (uw woning). De looptijd vult de app dynamisch.
- **Zekerheidspagina, voor de vakman benoemd.** "Wat de garantie inhoudt" opent nu met de term resultaatverplichting: wij staan niet in voor losse handelingen maar voor het resultaat, schilderwerk dat volgens goed schildersvakmanschap zijn beschermende functie behoudt.
- **Wie bepaalt of het resultaat goed is.** Het Vakwerk-item beantwoordt die vraag: verschil je met de klant van mening over de staat van het werk, dan oordeelt de onafhankelijke geschillencommissie en niet Ernes zelf, met Stichting AF als borg voor de nakoming.
- Geen SQL nodig.

---

## v4.7.10 — Eerlijker belofte over het kostenoverzicht
De regel "Voor uw administratie" in de VvE-bijlage beloofde de cijfers "ook als overzicht per onderdeel", zonder te zeggen op welk niveau.

### Wat er verandert
- De zin belooft nu een samenvattend kostenoverzicht per onderdeel op prijspeil (het basisjaar van het plan), en vermeldt zelf dat de indexering naar latere jaren in de jaarbedragen van het plan zit.
- Zo belooft de brochure precies wat de app kan leveren: subtotalen per element op prijspeil, zonder eenheidsprijzen, en niet geïndexeerd per onderdeel. De eenheidsprijzen blijven binnen en het is meteen duidelijk waar de indexering leeft.
- Geen SQL nodig.

---

## v4.7.9 — Logo's in de bijlage hersteld
Bij het maken van de onderhoudsplan-bijlage bleven het Ernes-logo en het Onderhoudsgarantie+ plan-logo soms leeg, terwijl de tekst er wel stond.

### Wat er verandert
- De logo's in de kop (Ernes links, Onderhoudsgarantie+ plan rechts) en het kleine Ernes-logo in de voettekst komen nu altijd mee bij het printen.
- De oorzaak was de timing: de browser, vooral Safari, maakte het printbeeld voordat die ingebedde afbeeldingen klaar waren met laden. De app wacht nu tot ze gedecodeerd zijn voordat hij de pagina's opmaakt en print.
- Geen SQL nodig.

---

## v4.7.8 — Rustiger hero-blok
Het opvallende kader met de jaarreservering bovenaan de bijlage was een koud, bijna zwart vlak dat op de verder warme pagina te heftig uitsprong.

### Wat er verandert
- Het hero-blok is nu een licht blok op wit met alleen een dunne lijn eromheen, in plaats van een gevuld zwart vlak.
- Het bedrag staat in inkt, het oranje "/ jaar" (of "/ maand") blijft het accent, en de bijregels staan in rustige tinten.
- Het belangrijkste getal trekt nog steeds de aandacht, maar de hele pagina ademt nu dezelfde rust.
- Geldt voor de VvE- en de particulier-bijlage. Geen SQL nodig.

---

## v4.7.7 — Besluitpagina, kenmerk in de kop en het Vakwerk-embleem
De VvE-bijlage sluit nu af met een formele besluitpagina, het offertenummer staat als kenmerk in de kop, en het keurmerk-embleem staat op de zekerheidspagina.

### Wat er verandert
- **Besluitpagina (blok D, alleen VvE).** Als laatste sectie "Besluit van de vergadering van eigenaren": drie besluitpunten (het plan vaststellen voor het complex en de scope over de looptijd, de jaarlijkse reservering opnemen in de begroting, opdracht verlenen aan Ernes), de kerngetallen herhaald, een stemblok met voor, tegen, onthouding en het quorum, een regel voor datum en handtekening van de voorzitter, en de wettelijke bedenktermijn (artikel 2:15 BW) onderaan.
- **Plan is het besluitstuk.** De kenmerkregel zet het onderhoudsplan neer als het stuk waarover wordt besloten; het kenmerk verwijst naar de bijbehorende offerte in de administratie. De offerte zelf wordt niet als bijlage meegeplakt.
- **Kenmerk in de kop.** Het offertenummer staat nu als "Kenmerk ..." rechts in de kop op elke pagina, en nog eens op de besluitpagina zelf zodat een losse pagina in de notulen volledig is. Is er nog geen nummer toegekend, dan een invulregel.
- **Vakwerk-embleem.** Op de zekerheidspagina staat het Vakwerk Plusgarantie-embleem naast de keurmerk-regel, met een accent in de eigen blauwtint van het keurmerk. Het oranje blijft het accent van de rest van de brochure.
- Geen SQL nodig.

### Onder de motorkap
- Nieuw besluit-lichaam in _ohpBuildOfferteHTML, met sectienummering via nextSec in de juiste volgorde; offertenummer via _offerteNummer(calc) en datum via _offDatumLang.
- Nieuwe CSS-variabele --vakblue (#0080b8), gesampled uit het embleem, en scoped CSS voor de besluitlijst, de kerngetallen-strip, het stemblok, het invulgedeelte en het keurmerk-item.

---

## v4.7.6 — Titel in de kop van de onderhoudsplan-bijlage
Boven de lijn op elke pagina staat nu een titel, zodat een losse pagina meteen herkenbaar is.

### Wat er verandert
- In het midden van de kop, tussen het Ernes-logo en het garantie-logo, staat klein "Onderhoudsgarantie+ plan", daaronder de complexnaam dik met de scope erachter, bijvoorbeeld "VvE Nieuw Welten VIII · Buitenwerk".
- De complexnaam komt uit het klant-veld van de calculatie. Is dat leeg, dan wordt het deel vóór de streep in de projectnaam gebruikt.
- De scope komt uit het deel na de streep in de projectnaam (de afspraak "Klant | omschrijving"), en wordt weggelaten als die streep er niet is.
- De looptijd blijft rechts bij het garantie-logo.
- Werkt zowel voor de VvE- als de particulier-bijlage.
- Geen SQL nodig.

### Onder de motorkap
- Nieuw titelblok in mastheadHtml, opgebouwd uit calc.klant en het na-streep-deel van calc.naam, met _escapeHtml op beide.
- Nieuwe scoped CSS .ob .m-title met .t-type (uppercase, muted, 7.5pt) en .t1 (10.5pt, complexnaam vet via .t1 b).

---

## v4.7.5 — Liquiditeitsgrafiek afgewerkt tot in de finesse
De laatste verfijningen van blok B op de VvE-bijlage, na het in het echt bekijken van een plan met twee aparte tekortmomenten.

### Wat er verandert
- Het bedrag dat op een dieptepunt uit de reserve gaat staat nu rustig onder het bijbehorende jaar, onder de nullijn en los van de lijnen. Geen overlap meer met de oranje of zwarte lijn.
- Een stippellijn loopt van het dieptepunt omlaag en breekt netjes open rond het jaartal, zodat het jaar in een schoon gaatje staat en de lijn er onder weer een paar stippen oppakt richting het bedrag.
- De euro-bedragen in de liquiditeitstabel breken niet meer af boven de tienduizend euro. "€ 38.065,77" blijft altijd op één regel.
- De legenda heeft een derde regel met een streepje in dezelfde stijl als de markering in de grafiek en de uitleg "bedrag dat u op dat moment uit uw reserve haalt", voor de lezer die het getal niet meteen plaatst.
- Het woord "diepst" staat niet meer in de grafiek zelf; de conclusiezin onder de tabel noemt het diepste punt al.
- Geen SQL nodig.

### Onder de motorkap
- De viewBox-hoogte van de grafiek ging van 190 naar 210 voor de ruimte onder de jaartallen.
- De stippellijn bestaat nu uit twee segmenten met een gat rond het jaartal: van cu tot net boven het jaar, en van net onder het jaar tot vlak boven het bedrag.
- Nieuwe scoped CSS: .ob table.liq-table td.amt{white-space:nowrap}, .ob .liq-legend met flex-wrap en gap 8px 26px, en .ob .liq-legend i.ln.dip met een dashed brush-deep marker.

---

## v4.7.4 — Liquiditeitssectie paginieert netjes en kwantificeert elke dip
Twee fixes op pagina 4 van de VvE-bijlage, naar aanleiding van een plan met een lange looptijd en twee aparte tekortmomenten.

### Wat er verandert
- Bij een lange looptijd liep de liquiditeitstabel samen met het beeld en de conclusie over de paginarand, waardoor de conclusiezin tegen de voettekst botste en werd afgekapt. De sectie is nu opgesplitst: het beeld met de sectiekop, daarna de tabel als apart blok dat netjes per rij over pagina's mag breken met een herhaalde koprij, en de conclusie als los blok erna. Niets botst nog met de voettekst.
- In de grafiek krijgt nu elke periode waarin de reserve wordt aangesproken zijn eigen bedrag, niet alleen de diepste. Spreekt een plan de reserve op twee losse momenten aan, dan staan beide bedragen in het beeld, met het woord "diepst" op het diepste punt.
- De conclusiezin noemt nu de werkelijke jaren waarin de reserve wordt aangesproken. Twee losse dips, bijvoorbeeld 2028 en 2030 met een positief 2029 ertussen, worden als aparte momenten beschreven in plaats van als één doorlopende periode.
- Geen SQL nodig.

### Onder de motorkap
- De liquiditeitssectie wordt als drie .ob-blokken gepusht: een .sec-blok met kop, beeld en legenda; de .liq-table als data-split="table" blok (nu met thead en tbody); en een blok met de conclusie en de per-eigenaar-callout.
- _ohpPaginate gebruikt bij het splitsen van een tabel nu tbl.className in plaats van een hardgecodeerde class, zodat de liq-table-opmaak op vervolgpagina's behouden blijft.
- De band-markering loopt per band en zet de stippellijn op het diepste punt binnen die band met het bijbehorende bedrag. De conclusie-periode wordt uit de banden afgeleid.

---

## v4.7.3 — Geen dataverlies meer bij het opmeten op de iPad
Belangrijke fix voor de meetstaat: ingevoerde maten konden verloren gaan en dat is nu verholpen.

### Wat er verandert
- Een getalveld in de meetstaat werd pas opgeslagen op het moment dat je op Volgende tikte of het cijferblok sloot. Tikte je rechtstreeks van het ene veld naar het andere, bijvoorbeeld om een breedte of aantal te corrigeren, dan werd het veld dat je verliet niet opgeslagen. De waarde stond wel in beeld, maar de browser slaat een programmatisch gezette waarde niet vanzelf op bij het wegtikken, en het cijferblok legde het oude veld niet vast voor het naar het nieuwe sprong. Daardoor waren sommige velden na het herladen leeg.
- Het cijferblok legt nu elk veld vast op het moment dat je het verlaat, of je nu Volgende gebruikt of gewoon naar een ander veld tikt. Elke ingevoerde maat wordt opgeslagen.
- Vangnet: lukt een opslag toch niet, bijvoorbeeld door een korte hapering in de verbinding bij de klant, dan krijg je nu meteen een duidelijke waarschuwing in plaats van dat de meting stil verdwijnt. Zo weet je het ter plekke en niet pas thuis.
- Geen SQL nodig.

### Onder de motorkap
- De np-velden committen via een change-event. Dat event vuurde het cijferblok alleen af in next() (Volgende) en close() (buiten tikken). Rechtstreeks wisselen tussen twee getalvelden committe het verlaten veld niet.
- NumPad.open() commit nu het vorige actieve veld bij elke wissel. next() dispatcht niet meer dubbel: de commit loopt via de wissel-commit in open(), of expliciet vlak voor addMeetstaat bij de auto-nieuwe-regel. close() blijft het laatste veld committen.
- _updateMeetstaatDB toont nu een toast bij res.error, zodat ook een Supabase-foutantwoord zichtbaar wordt; dat werd voorheen alleen naar de console geschreven.

---

## v4.7.2 — Maandbijdrage per eigenaar en scherpere onder-water-periode (VvE-bijlage)
Het grote getal vertaald naar eigenarenniveau, plus een correcte band in het liquiditeitsbeeld.

### Wat er verandert
- Je kunt nu bij een onderhoudsplan het aantal appartementen invullen. Het veld staat in de VvE-sectie van de plan-parameters en verschijnt alleen bij ontvangertype VvE.
- Op de VvE-bijlage wordt het grote getal vertaald naar de eigenaar: gemiddeld ongeveer een bedrag per appartement per maand. Het staat op twee plekken. Hoog in de bijlage als cascade onder het totaal en de jaarreservering, zodat de eigenaar meteen het kleine maandbedrag ziet. En in de liquiditeitssectie als rustige regel in de context van de reservering.
- Het bedrag is de jaarreservering inclusief btw, gedeeld door het aantal appartementen, gedeeld door twaalf. Er staat duidelijk bij dat het een gemiddelde is en dat de werkelijke bijdrage per breukdeel loopt, zodat niemand het als een exacte aanslag leest.
- De onder-water-band in het liquiditeitsbeeld loopt nu correct. Hij start op het uitgavejaar zelf, want de reserve wordt pas aangesproken op het moment dat een beurt betaald wordt, en loopt door tot de echte kruising van de lijnen waar de opbouw de uitgaven weer inhaalt. Het diepste punt blijft apart gemarkeerd met de stippellijn.
- De conclusiezin noemt de hele periode dat de reserve wordt aangesproken, niet langer alleen het diepste punt.

### Onder de motorkap
- Nieuwe kolom aantal_appartementen op onderhoudsplannen, mapping aantalAppartementen heen en terug, invoerveld ohpAantalApp in ohpScopeWrap (mee gelezen, gevuld, uitgeschakeld zonder bron-calc en aan de auto-opslaan listeners toegevoegd).
- In _ohpBuildOfferteHTML: perMaandPerApp = gemPerJaar / aantalApp / 12, alleen bij isVve met aantal ingevuld. Cascade-regel .appmaand in de hero en een Per eigenaar-callout in de liquiditeitssectie.
- De band wordt opgebouwd uit aaneengesloten reeksen met negatief saldo: links X(firstNeg), rechts xAtZero(lastNeg) of het laatste punt. Meerdere negatieve periodes worden elk apart getekend. De conclusiezin gebruikt firstNeg tot en met lastNeg met het diepste punt.

---

## v4.7.1 — (incl. btw) in de kolomkoppen van het liquiditeitsoverzicht
Extra duidelijkheid op de VvE-bijlage, om discussie achteraf te voorkomen.

### Wat er verandert
- De sectie Reservering en liquiditeit vermeldt al bovenaan dat de bedragen inclusief btw zijn. Nu staat er ook onder elke bedragkolom (Uitgave, Reservering, Cum. gereserveerd, Cum. uitgegeven, Saldo-opbouw) een klein, rustig "(incl. btw)".
- Alleen opmaak, verder verandert er niets. Geen SQL nodig.

### Onder de motorkap
- De koprij van de .liq-table krijgt per bedragkolom een span.ex met "(incl. btw)". Nieuwe scoped CSS .ob table.liq-table th .ex: display block, niet-uppercase, muted, 6pt.

---

## v4.7.0 — Reservering en liquiditeit op de VvE-bijlage (blok B)
De VvE-bijlage laat nu zien of de reserve van de vereniging de pieken in het plan dekt.

### Wat er verandert
- Nieuwe sectie "Reservering en liquiditeit" op de VvE-offerte-bijlage, na de jaartabel.
- Een eenvoudig beeld toont twee lijnen op dezelfde euro-schaal: de pot die de vereniging opbouwt als ze jaarlijks de geadviseerde reservering opzij zet (oranje), tegenover wat er volgens de planning uitgaat (donker). Waar de uitgaven even boven de opbouw uitkomen, wordt het gat gemarkeerd met de tekst hoeveel er op dat moment uit de reserve gaat.
- Daaronder een tabel met per jaar de uitgave, de reservering, het cumulatief gereserveerde, het cumulatief uitgegeven en het saldo-opbouw. Negatieve saldoregels staan rood.
- Als sluitstuk één zin met het laagste punt: in welk jaar de reserve het meest wordt aangesproken en hoeveel ze op dat moment minstens moet bedragen om de uitgaven te dekken. Zo ziet de penningmeester in één blik of de kas de pieken dekt, zonder dat wij iets over hun reserve beweren.
- Alles rekent uit je bestaande beurten, inclusief btw, en alleen bij het ontvangertype VvE. De particulier-bijlage blijft ongewijzigd. Geen SQL nodig.

### Onder de motorkap
- In _ohpBuildOfferteHTML wordt bij isVve uit perJaar (incl btw) en gemPerJaar een reeks lqRows opgebouwd met per jaar uitgave, reservering, cumulatief gereserveerd (R maal n), cumulatief uitgegeven en saldo (cr min cu). Het laagste saldo bepaalt de benodigde reserve.
- Het beeld is een inline SVG met twee polylijnen, gridlijnen, jaarlabels en bij een negatief laagste punt een gemarkeerd gat. De kleuren staan als vaste hex in de SVG, omdat var() niet werkt in SVG-presentatieattributen bij printen naar PDF.
- De saldo-kolom toont negatieven via eurSaldo met een echte minus. Het blok wordt na de jaartabel en de mjopNote met een eigen nextSec()-nummer gepusht, zodat de nummering doorloopt. Nieuwe scoped CSS .liq-svg, .liq-legend en .liq-table.

---

## v4.6.2 — 100%-zegel op de garantieregel netjes passend
Kleine opmaakfix op de VvE-bijlage.

### Wat er verandert
- De tekst "100%" in het rode zegel van de garantieregel-voorin liep over de rand van het bolletje. De tekst staat nu kleiner en het bolletje is iets ruimer, zodat "100%" netjes binnen de cirkel valt.
- Alleen opmaak, verder verandert er niets aan de bijlage. Geen SQL nodig.

### Onder de motorkap
- .ob .garblok .seal: 40px naar 44px, font-size 12.5pt naar 9.5pt, font-weight 900 naar 800, plus letter-spacing -0.3px en white-space:nowrap.

---

## v4.6.1 — Externe posten op de VvE-bijlage en de garantieregel voorin (brok 2)
De externe posten uit v4.6.0 verschijnen nu ook op de VvE-offerte-bijlage, met een opvallende garantieregel bovenaan.

### Wat er verandert
- De VvE-bijlage krijgt een nieuwe sectie "Wat u zelf regelt en wanneer", direct na "Wat valt onder dit plan". Daarin staan de externe posten die je bij het plan hebt ingevuld.
- Een post die de garantie raakt krijgt een oranje markering "Voorwaarde voor garantie", een toekomstpost de rustige markering "Voor uw MJOP". Per post zie je het jaar en, als je het hebt ingevuld, een indicatief richtbedrag. Liet je het richtbedrag leeg, dan staat het er niet.
- Bovenaan de bijlage staat nieuw de garantieregel voorin: een opvallend 100%-blok dat de garantie koppelt aan tijdige uitvoering en, als er externe posten zijn, aan het op tijd regelen daarvan. De btw-clausule is erin verwerkt, zodat daar op de ALV geen discussie over ontstaat.
- Alles alleen bij het ontvangertype VvE. De particulier-bijlage blijft ongewijzigd. Geen SQL nodig.

### Onder de motorkap
- In _ohpBuildOfferteHTML worden bij isVve twee onderdelen toegevoegd. _externPosten wordt uit plan.externPosten gesorteerd op volgorde. _epCardsHtml bouwt per post een .epost-kaart (variant cond of future), met de toelichting en een emeta-regel die Wanneer (jaartal, brush bij cond) en Richtbedrag (alleen bij bedrag > 0, geformatteerd via toLocaleString nl-NL) alleen toont als die gevuld zijn.
- externPostenBody (intro plus kaarten) wordt in de blokvolgorde na scopeBody met een eigen nextSec()-nummer als genummerde sectie gepusht, zodat de nummering automatisch doorloopt.
- garantieVoorinHtml is een niet-genummerd .garblok-blok dat na het inhoud-blok en vóór "Voor uw complex specifiek" wordt gepusht. De externe-postenzin verschijnt alleen als er posten zijn.
- Nieuwe scoped CSS onder .ob: .garblok met zegel en .epost met de varianten cond en future.

---

## v4.6.0 — Externe posten in het VvE-onderhoudsplan (brok 1: invoer)
Je kunt nu per onderhoudsplan vastleggen wat de VvE zelf moet laten regelen buiten dit plan. Eerste stap naar de regisseur-bijlage.

### Wat er verandert
- Onderaan een onderhoudsplan staat het nieuwe blok "Externe posten". Daar leg je per post vast wat buiten dit plan valt maar wel bij het complex hoort, zoals herstel van dilatatievoegen of een nieuwe toplaag op de balkonvloeren.
- Per post vul je in: de omschrijving, een toelichting (waarom het telt en wanneer), het jaar en een optioneel richtbedrag. Laat je het richtbedrag leeg, dan komt het straks niet op de bijlage.
- Je kiest per post een Type post: "Voorwaarde voor garantie" (raakt onze garantie, zoals de voegen) of "Voor uw MJOP" (toekomstig advies, zoals de balkonvloeren). Die keuze stuurt straks de markering en de kleur op de bijlage.
- In deze stap alleen de invoer en de opslag. De sectie op de offerte-bijlage zelf, met de garantieregel voorin en de twee soorten posten, volgt in v4.6.1.
- Eenmalige Supabase-migratie nodig (nieuwe tabel onderhoudsplan_externe_posten), die al is uitgevoerd.

### Onder de motorkap
- Nieuwe tabel onderhoudsplan_externe_posten spiegelt onderhoudsplan_beurten: plan_id naar onderhoudsplannen met cascade-delete, user_id default auth.uid(), RLS per gebruiker. Velden omschrijving, toelichting, jaartal (nullable), richtbedrag (nullable, geen default), raakt_garantie (boolean) en volgorde.
- Mapping _mapExternFromDB/_mapExternToDB; CRUD _addExtern/_updateExtern/_deleteExtern. De posten worden in _fetchOhpByCalc meegeladen als plan.externPosten en blijven via de spread in _saveOhpParams behouden.
- Het invoerblok ohpExternSectie staat onder de beurten in ohpPlanBlok en wordt gerenderd door _ohpRenderExternLijst, met handlers _ohpAddExtern/_ohpUpdExternVeld/_ohpDeleteExtern. Bij een veldwijziging wordt niet herrenderd zodat de focus tijdens het invullen blijft staan. _ohpRenderInhoud rendert de lijst mee zodra een plan in beeld komt.

---

## v4.5.0 — Aantal per kozijn op de kozijntekening
De tekening liet niet zien hoeveel van elk kozijn er zijn. Dat staat er nu bij.

### Wat er verandert
- Op elke kozijnkaart staat nu "Aantal: 3 stuks", uit het aantal-veld van de meetstaat-regel.
- Heeft een kozijn er meer dan één, dan staat er duidelijk bij dat de afmetingen en de m¹ en m² per stuk zijn.
- De kop telt nu kloppend: in plaats van alleen het aantal tekeningen toont hij "5 tekeningen · 12 kozijnen", waarbij dat tweede getal de som van alle aantallen is. Zijn ze gelijk, dan staat er gewoon "N kozijnen".
- Dit werkt door in de losse kozijntekening-print, de doorlopende weergave, het archief en de gecombineerde Offerte plus bijlagen-PDF. Geen SQL.

---

## v4.4.0 — Meetstaat-bijlage toont nu alle posten
De bijlage liet alleen de gemeten posten zien. Dat is nu compleet.

### Wat er verandert
- De meetstaat-bijlage liep alleen door de meetregels uit de Meetstaat-tab. Posten waar je de hoeveelheid rechtstreeks in de verfsysteem-post hebt getypt vielen weg, dus je zag maar de helft.
- De bijlage begint nu met een volledig overzicht "Hoeveelheden per post" van álle posten met een hoeveelheid: onderdeel, post, hoeveelheid en eenheid, met de vermelding of die gemeten is of rechtstreeks ingevuld.
- Daaronder staat zoals voorheen het meetdetail met breedte, hoogte en aantal voor de posten die je via de Meetstaat-tab hebt opgebouwd.
- Geen bedragen in de bijlage, puur de scope. Geschikt als bijlage voor een VvE naast de kozijntekening en de foto's.
- De bijlage stopt nu pas met een lege melding als er helemaal geen posten met een hoeveelheid zijn, niet meer zodra er geen meetregels zijn. Geen SQL.

---

## v4.3.0 — Onderhoudsplan loopt netjes door over meer pagina's
Bij langere plannen viel inhoud weg. Dat is opgelost.

### Wat er verandert
- De tekst van de onderhoudsbeurten in sectie 02 liep van pagina 1 af, waardoor de laatste beurten wegvielen en de voettekst eroverheen viel. Dat gebeurt niet meer.
- Ook de planningstabel werd bij lange plannen afgekapt. Die loopt nu netjes door.
- De brochure wordt opgebouwd uit losse blokken en automatisch verdeeld over zoveel pagina's als nodig.
- Elke pagina krijgt het Ernes-logo bovenaan, de voettekst onderaan en het juiste "pagina x van y".

### Onder de motorkap
- De drie vaste pagina's zijn vervangen door een platte reeks blokken. _ohpPaginate() meet na het laden van de fonts de beschikbare hoogte per pagina en de hoogte van elk blok, en pakt ze in vaste A4-pagina's.
- De planningstabel wordt zo nodig per rij gesplitst, met een herhaalde koprij op de volgende pagina.
- De strakke opmaak blijft hetzelfde, alleen het aantal pagina's past zich aan het plan aan.
- Werkt voor de VvE- en de particulier-variant. Geen SQL.

---

## v4.2.2 — Hoeveelheden in de beurt-modal netjes afgerond
Sommige hoeveelheden toonden een sliert decimalen. Dat is opgelost.

### Wat er verandert
- In het venster Beurt bewerken van een onderhoudsplan stonden hoeveelheden soms als 3.3135000000000003 of 13.100000000000001. Dat zijn rekenrestjes van de computer.
- Ze staan nu afgerond op maximaal twee decimalen, met een komma: 3,31 en 13,1.
- Schone getallen blijven schoon: 120 blijft 120, 710,4 blijft 710,4.

### Onder de motorkap
- Alleen de weergave in dat venster. De cijfers zelf en de rekenkern blijven ongemoeid.
- De print-weergaves rondden al af, die waren dus al goed.
- Geen SQL.

---

## v4.2.1 — Materiaalkosten per eenheid op de bewerkingsregel
De bewerkingsregel toont nu het materiaal ook per eenheid, niet alleen als totaal.

### Wat er verandert
- Op een bewerkingsregel stonden de minuten en de arbeidskosten per eenheid, maar het materiaal alleen als totaal. Dat oogde verwarrend naast het verkoopbedrag rechts, dat per eenheid is.
- Achter de arbeidskosten staat nu ook het materiaal per eenheid, bijvoorbeeld "12,00 min (€ 15,00) · mat € 0,01/m²".
- Het totaal materiaal blijft gewoon na de pijl staan.
- Zo zie je dat arbeid plus materiaal per eenheid het bedrag rechts oplevert.

### Onder de motorkap
- Alleen weergave op de regel. De rekenkern verandert niet.
- Geen SQL.

---

## v4.2.0 — GEACCORDEERD-stempel op het getekend exemplaar
Het getekend exemplaar krijgt nu op elke pagina een klein akkoord-stempel.

### Wat er nieuw is
- Op elke offertepagina van het getekend exemplaar staat rechtsboven een klein groen stempel: "GEACCORDEERD", de datum en de naam van de klant.
- Het stempel komt op alle pagina's inclusief de bijlagen (kozijnen, foto's, voorwaarden), alleen niet op de akkoordbevestiging achteraan.
- De aparte bevestigingspagina achteraan blijft gewoon staan.
- Werkt voor jouw archiefkopie én voor de download die de klant na akkoord ophaalt, want beide gebruiken dezelfde opbouw.
- Het exemplaar wordt elke keer vers gemaakt, dus het stempel staat er ook meteen op bij offertes die al geaccordeerd waren.

### Onder de motorkap
- Alleen tekenwerk in _bouwGetekendePdfBytes met pdf-lib. De offerte-opbouw en de rekenkern blijven ongemoeid.
- Het stempel schaalt mee met de breedste regel en wordt per pagina rechtsboven geplaatst, dus ook landschap-bijlagen kloppen.
- Geen SQL.

---

## v4.1.1 — Totaal materiaal incl. toeslagen
Het materiaalbedrag in het rekenpaneel toont nu de toeslagen er al bij opgeteld.

### Wat er verandert
- Onder Materiaal verkoop staan de toeslagen klein materiaal, afval en ARBO nog steeds als losse plus-regels.
- Daaronder staat nu een vetgedrukte regel "Totaal materiaal incl. toeslagen" met de basis plus alle drie de toeslagen.
- Dat bedrag neem je zo over in Yoobi, zonder zelf op te tellen. Net als de regel Totaal uren incl. toeslagen.

### Onder de motorkap
- Alleen een optelregel in het calc-paneel. De rekenkern en de optelling naar Directe kosten blijven ongewijzigd.
- De regel staat in het paneel, niet in de calc-PDF, net als bij de uren-regel.
- Geen SQL.

---

## v4.1.0 — Reiskosten buiten rayon: altijd minstens 1 rit
Reiskosten kwamen bij een mini-klus op € 0 uit, ook buiten rayon. Dat is rechtgetrokken.

### Wat er verandert
- Reiskosten (reisuren-arbeid en km-vergoeding) rekenden per factureerbare dag. Een klus die onder de afrond-drempel naar 0 factureerbare dagen viel, rekende dus € 0 reis, ook al was de klant buiten rayon.
- Vanaf nu rekent een klus buiten rayon altijd minstens 1 rit, ook als hij naar 0 dagen afrondt.
- Binnen rayon verandert er niets. Een normale meerdaagse klus rekent ongewijzigd zijn factureerbare dagen aan ritten. Een lege calc rekent geen rit.
- De reis-regel toont nu ook bij zo'n mini-klus de opbouw (1 dag heen en terug plus reisuren), dus het bedrag blijft navolgbaar.

### Onder de motorkap
- Eén regel, op alle zes de reis-berekeningen identiek doorgevoerd (calc-paneel, offerte-PDF, werkbon en dashboard), zodat de routes niet uit elkaar lopen.
- Geen SQL.

### Praktisch
- Een eerder verzonden (vergrendelde) calculatie herrekent niet vanzelf. Wil je het reisbedrag daar bijwerken: status even op Concept en terug naar Verzonden.

---

## v4.0.1 — Compacte calc-kop
De drie blokken bovenaan de Calculatie-tab zijn flink ingedicht.

### Wat er compacter is
- Elk blok (Project en planning, Klant en adres, Offerte-instellingen) is nu één kaart in plaats van losse bordered boxen per subgroep.
- De tussenkopjes Contactpersoon, Werkadres en Briefhoofd scheiden de groepen met een dunne lijn binnen dezelfde kaart.
- Velden zijn lager, met kleinere tussenruimte en een doorlopend raster.
- De knoppen Afstand ophalen en Zoek staan naast het Werkadres-kopje, niet meer op een eigen regel.
- De bijlage-schakelaars staan op één regel onder de offerte-instellingen.

### Onder de motorkap
- Nieuwe, los staande stijlset (kblok, kgrid, subkop) voor de calc-kop. De globale form-grid van de andere tabs blijft ongemoeid.
- Geen functionele wijziging, alleen dichtheid. Geen SQL.

---

## v4.0.0 — Klant- en adresgegevens gebundeld
De Calculatie-tab is bovenaan opnieuw ingedeeld. Alle klant- en adresgegevens staan nu bij elkaar, niet meer verspreid over de calc-kop en het Offerte-blok.

### Indeling boven in de Calculatie-tab
- "Project en planning": projectnaam, aantal schilders, uren per werkdag, opname-datum, deadline.
- "Klant en adres": klant, klanttype, aanspreekvorm, contactpersoon, e-mail en het werkadres, met de reisafstand en Afstand ophalen er direct naast. Bij Zakelijk en VvE staat hier ook het aparte briefhoofd-adres.
- "Offerte-instellingen": offertedatum, geldig tot, offertenummer, garantie, prijsweergave en de bijlage-schakelaars.
- Onderaan, inklapbaar: alleen nog de offerteteksten, met de knoppen Voorbeeld, Offertedocument en Accordeerlink.

### Werkadres en reisafstand
- Het werkadres is nu één plek. De reisafstand rekent altijd naar de werklocatie, niet naar het kantooradres van de klant.
- Bij Particulier is het briefhoofd het werkadres. Bij Zakelijk en VvE staat het briefhoofd los van het werkadres.
- Yoobi vult bij een zakelijke klant of VvE alleen het briefhoofd en laat het werkadres aan jou, zodat de reisafstand meteen klopt.
- Bestaande particuliere offertes behouden hun straat en woonplaats via terugval op het oude adresveld.

### Onder de motorkap
- De rekenvelden houden hun ID's en bedrading, alleen verplaatst. Geen wijziging aan de rekenkern.
- Geen SQL.

---

## v3.99.0 — Alle contactpersonen kiezen bij de Yoobi-import
Een zakelijke klant of VvE heeft vaak meerdere contactpersonen. Die zie en kies je nu allemaal.

### Wijzigingen
- In het Yoobi-zoekvenster staan onder "Contactpersoon" nu alle contactpersonen van de relatie als keuzerondjes, elk met naam en e-mail.
- Je kiest wie er als t.a.v. op de offerte komt. Die keuze vult meteen het juiste e-mailadres in.
- Onder E-mail kies je "Van de gekozen contactpersoon" of, als die er is, het relatie-/factuuradres.
- Valt de lijst leeg of stuurt de functie nog de oude vorm, dan valt het terug op één contactpersoon, zodat niks breekt tijdens de overgang.

### Edge Function (los deployen in Studio)
- yoobi-klant geeft nu een `contacten`-array mee uit `d.contactpersons`, elk met naam, e-mail en telefoon. De bestaande enkele velden blijven staan voor terugval.
- Plak de bijgewerkte yoobi-klant in de Edge Functions-editor en deploy. De volgorde maakt niet uit door de terugval, maar voor meerdere contacten moet deze functie wel bijgewerkt zijn.
- Geen SQL.

---

## v3.98.0 — Werkadres los van het briefhoofd bij zakelijke klanten
Bij een zakelijke klant hoort het werkadres niet bovenaan de brief. Dat is nu gescheiden.

### Wijzigingen
- Bij klanttype Zakelijk is het adresblok gesplitst: "Adres klant (briefhoofd)" is het kantooradres van je opdrachtgever en komt bovenaan de offerte.
- Een apart "Werkadres" houdt de plek waar je het werk uitvoert. Postcode en huisnummer komen uit de calculatie, straat en woonplaats haal je op met de zoekknop.
- Het briefhoofd valt bij zakelijk niet meer terug op het werkadres, zodat het adres van de klant-van-klant niet meer bovenaan de brief belandt.
- Nieuw invulveld {werkadres} om het werkadres in je tekst te tonen, naast het bestaande {adres}.
- Voor Particulier en VvE verandert er niets: één adresblok dat terugvalt op het werkadres.
- Let op bij bestaande zakelijke offertes: het oude werkadres staat nog in het briefhoofd-veld, dat overschrijf je eenmalig met het kantooradres van je klant.
- Opslag in offerte_config (JSON). Geen SQL.

---

## v3.97.0 — Totaal uren in één oogopslag
Het rekenpaneel toont nu de all-in uren als eigen regel, zodat je niet meer zelf hoeft op te tellen.

### Wijzigingen
- De bovenste regel "Totaal uren" heet nu "Uren schilderwerk", want dat is wat erin staat: alleen de bewerkingen.
- Onder de toeslag-regels staat een nieuwe, vetgedrukte regel "Totaal uren incl. toeslagen" met de echte all-in.
- Dat all-in getal is precies de basis waarmee de app de werkdagen rekent, dus paneel en planning lopen gelijk.
- De regel wordt altijd getoond, ook als er geen toeslagen zijn (dan gelijk aan het schilderwerk).
- Alleen het paneel is aangepast. De rekenkern is ongemoeid. De calculatie-PDF volgt eventueel apart.
- Geen SQL.

---

## v3.96.0 — Offerte mailen vanuit de app (deel 2)
De cirkel is rond: vanuit het accordeerlink-venster mail je de offerte rechtstreeks naar de klant.

### Wijzigingen
- Nieuwe knop "Offerte mailen naar klant" onder de link in het accordeerlink-venster, alleen bij een open link.
- Eronder zie je naar welk e-mailadres het gaat. Heeft de link geen adres, dan vul je het e-mailveld in en maak je een nieuwe link.
- Voor het versturen krijg je een bevestiging met het e-mailadres erin.
- De mail bevat een duidelijke knop "Offerte bekijken en akkoord geven", de geldigheidsdatum en je volledige handtekening.
- Na het versturen gaat de calculatie automatisch op Verzonden (een al verder gevorderde status blijft staan).
- De mail komt van offerte@ernes.nl, antwoorden landen op info@ernes.nl.
- De app legt nu ook de geldig-tot-datum mee vast in de accordeerlink.
- Vereist de nieuwe Edge Function offerte-verzenden en de secret RESEND_API_KEY. Geen SQL.

---

## v3.95.0 — Automatische mails bij een reactie op de offerte (deel 1)
Reageert een klant via de accordeerlink, dan gaan er nu mails uit via Resend. De koppeling werkt server-side, de sleutel blijft in Supabase.

### Wijzigingen
- Bij akkoord krijgt de klant een bevestiging met jouw volledige handtekening (logo, contactblok, keurmerken, KvK).
- Bij elke reactie (akkoord, afwijzing of vraag) krijg jij een seintje op info@ernes.nl.
- Bij afwijzing of een vraag krijgt de klant niets automatisch, dat handel je zelf af.
- De mails komen van offerte@ernes.nl, antwoorden landen op info@ernes.nl.
- Het versturen kan de registratie van de reactie nooit breken: faalt een mail, dan wordt de reactie nog steeds vastgelegd.
- De app legt het offertenummer, de aanhef en het e-mailadres mee vast in de accordeerlink, zodat de functie ze bevroren kan uitlezen.
- Offerte verzenden vanuit de app (deel 2) volgt apart.
- Vereist de bijgewerkte Edge Function offerte-accord en de secret RESEND_API_KEY. Geen SQL.

---

## v3.94.0 — Verfsystemen compacter in calculatie en werkbon
De verfsysteem-opbouw stond eerst bij elke regel opnieuw. Nu staat elk uniek recept nog maar één keer, met daaronder waar het gebruikt wordt.

### Wijzigingen
- Elk uniek verfsysteem-recept wordt nog maar één keer getoond in plaats van per regel.
- Recepten worden samengevoegd op hun inhoud. Een overschreven materiaal of percentage telt als een eigen variant en krijgt een eigen regel.
- Onder elk recept staat een regel "Gebruikt bij" met de plekken waar het systeem zit.
- Op de calculatie heet het blok nu "Specificatie verfsystemen". Alle kolommen zijn behouden, maar het is kleiner en strakker gezet.
- Op de werkbon zijn de stappen weg bij de losse regels. Ze staan nu in één blok "Verfsystemen — opbouw" onderaan.
- Bij de werkbon-regel blijft de systeemnaam staan als verwijzing naar het opbouw-blok.
- Geen SQL.

---

## v3.93.0 — Klant uit Yoobi ophalen
Bovenaan de calculatie haal je met één zoekactie de klantgegevens uit Yoobi op. De koppeling leest alleen, Yoobi blijft de bron.

### Wijzigingen
- Nieuwe knop "Klant uit Yoobi" in de calculatie-kop, naast Archiveren en Nieuwe.
- Een zoekvenster zoekt op naam of relatienummer en toont de treffers met relatienummer.
- Kies je een relatie, dan vult de app het Klant-veld, de postcode en het huisnummer van het werkadres, en in het Offerte-blok het klanttype, het adres en de contactpersoon.
- Het adres wordt heuristisch in straat en huisnummer gesplitst, de contactpersoon in voorletters, tussenvoegsel en achternaam. Klopt het niet, dan corrigeer je het veld.
- Nieuw e-mailveld in het Offerte-blok. Staan er bij Yoobi twee e-mailadressen, dan kies je in het venster welke meegaat. Dit veld is de basis voor het verzenden via Resend later.
- Telefoon, relatienummer, KvK en BTW toont het venster ter referentie, die worden niet opgeslagen.
- De app roept de functie ingelogd aan met de Supabase-sessie, klaar voor Verify JWT aan.
- Een VvE komt bij Yoobi als Zakelijk binnen, dat pas je zelf aan.
- Yoobi is leidend, ingevulde velden worden overschreven.
- Geen SQL.

---

## v3.92.0 — Uren op de werkbon en compactere PDF's
De werkbon laat nu ook de uren zien, zodat je tijdens de uitvoering naast het materiaal ook de tijd kunt monitoren. De calculatie-PDF werd compacter zodat de uren beter opvallen.

### Wijzigingen
- De werkbon toont de uren per regel, per onderdeel en als projecttotaal, in dezelfde opzet als het materiaal.
- Die werkbon-uren zijn de productieve uren: ze worden standaard met tien procent verlaagd voor de indirecte tijd.
- Het aftrekpercentage is instelbaar onder Instellingen, met tien als standaard. Het raakt alleen de werkbon, niet de calculatie of de offerte.
- Op de werkbon staat alleen het verlaagde getal, zonder voetnoot en zonder bedragen.
- De calculatie-PDF kreeg bovenaan een kerncijfer-blok met totaal uren, werkdagen en totaal incl. BTW.
- De uren staan in de calculatie nu vet uitgelicht zodat ze opvallen tussen de bedragen.
- De volle uren in de calculatie blijven ongewijzigd.
- Geen SQL.

---

## v3.91.0 — Versie-aanduiding bij een herziene offerte
Maak je een offerte opnieuw nadat de klant heeft gereageerd, dan markeert de app dat als een nieuwe versie.

### Wijzigingen
- Reageert de klant op een offerte (akkoord, afwijzing of een vraag) en maak je daarna een nieuwe accordeerlink, dan krijgt de offerte automatisch V2, V3, enzovoort achter het nummer.
- De offertedatum schuift bij die nieuwe versie mee naar vandaag, en geldig-tot opnieuw naar dertig dagen erna.
- De eerste versie blijft eruitzien zoals voorheen, zonder suffix. De suffix verschijnt pas vanaf V2.
- Geen SQL.

---

## v3.90.0 — Eigen offertenummer per offerte
Je kunt nu per offerte zelf het nummer bepalen, zodat je de Yoobi-verkoopnummering kunt aanhouden.

### Wijzigingen
- In het Offerte-blok staat een nieuw veld Offertenummer, onder Geldig tot. Laat je het leeg, dan deelt de app automatisch een nummer uit zoals voorheen.
- Vul je het in, bijvoorbeeld het Yoobi-verkoopnummer 260069, dan houdt de offerte dat nummer aan in het document en op de ondertekenpagina.
- Bij een handmatig nummer blijft de automatische jaarteller onaangeroerd, dus je verbruikt geen auto-nummers die je niet gebruikt.
- Geen SQL.

---

## v3.89.6 — Knop "Offerte openen of downloaden" niet meer afgedekt
De nieuwe vaste knoppenbalk op de ondertekenpagina dekte de groene PDF-knop half af. Opgelost.

### Wijzigingen
- De groene knop "Offerte openen of downloaden (PDF)" staat nu boven de offerte in plaats van eronder, ruim weg van de vaste knoppenbalk onderaan, zodat de klant hem meteen ziet en kan gebruiken.
- Alleen de ondertekenpagina verandert.
- Geen SQL.

---

## v3.89.5 — Archiveren biedt weer alle PDF's achter elkaar aan
De archiveer-reeks bleef hangen op het offertedocument, waardoor documenten erná niet meer werden aangeboden. Opgelost.

### Wijzigingen
- Sinds het offertedocument een echte PDF werd, gaf het in de reeks geen signaal dat het klaar was, dus de reeks stopte erop. Documenten die je ná de offerte had aangevinkt (werkbon, onderhoudsplan, foto-bijlage) werden niet meer aangeboden.
- In de archiveer-reeks wordt de offerte nu direct opgeslagen als PDF in je Downloads-map, waarna de reeks gewoon doorloopt naar de rest.
- Het los printen van de offerte (buiten archiveren) opent nog steeds netjes in een tabblad zoals je gewend bent.
- Geen SQL.

---

## v3.89.4 — Akkoord-knoppen altijd in beeld op de ondertekenpagina
Klanten misten op iPad en iPhone de knoppen onderaan de ondertekenpagina. Die staan nu in een vaste balk die altijd zichtbaar is.

### Wijzigingen
- De knoppen Akkoord geven, Afwijzen en Vraag stellen staan nu in een vaste balk onderaan het scherm, altijd in beeld, met het kopje Wat wilt u doen erboven.
- Het PDF-venster ving op de iPad en iPhone het scrollen op, waardoor de klant niet bij de knoppen kwam. Met de vaste balk hoeft de klant niet meer te scrollen om te kunnen reageren.
- Tikt de klant een knop, dan schuift de balk mee zodat het invulveld en het toetsenbord niet in de weg zitten.
- Het PDF-venster is iets korter gemaakt zodat duidelijker is dat er onderaan iets te kiezen valt.
- Alleen de ondertekenpagina verandert. Bestaande links blijven werken.
- Geen SQL.

---

## v3.89.3 — Grotere meetstaat-tekst en duidelijke teken-knop
Vervolg op v3.89.2. De tekst in de meetstaat is groter en zwaarder, en het potlood op de teken-knop is nu echt te zien.

### Wijzigingen
- De veldlabels in de meetstaat zijn groter en zwaarder, beter leesbaar in de zon.
- De invoertekst in de meetstaat is iets groter.
- Het potlood op de teken-knop was een vaag vlekje; nu een duidelijk potlood-pictogram en een grotere knop, zodat je hem goed ziet en raakt.
- Alleen de meetstaat verandert.
- Geen SQL.

---

## v3.89.2 — Beter leesbaar op de iPad in de zon
De randen van velden en knoppen waren te licht en het cijferblok botste onderaan met de swipebalk. Beide opgelost.

### Wijzigingen
- De randen van invoervelden, keuzelijsten en knoppen zijn duidelijk donkerder, zodat ze in zonlicht zichtbaar blijven.
- De teken/bewerk-knop bij een meetregel valt nu op als knop in plaats van weg te vallen tegen de witte achtergrond.
- De veldlabels in de meetstaat (CALC-REGEL, B (CM) enzovoort) staan donkerder.
- Het cijferblok staat iets hoger, zodat de onderste rij (0 en Volgende) niet meer onder de iPad-swipebalk valt.
- De rustige scheidingslijnen tussen secties blijven zoals ze waren.
- Geen SQL.

---

## v3.89.1 — Compactere meetstaat-PDF
De meetstaat-PDF nam per regel te veel hoogte in, vooral bij grote calculaties. De regels zijn nu strakker en er passen meer meetregels op een pagina.

### Wijzigingen
- Minder witruimte boven en onder elke regel (celpadding van 0,35rem terug naar 0,12rem).
- Strakke regelhoogte (line-height 1,2) op de meetregel- en de samenvattingstabel.
- Vaste kolomindeling zodat de lange calc-regelnaam netjes in zijn eigen kolom afbreekt in plaats van de hele tabel hoger te maken.
- Indeling en volgorde van de meetregels blijven precies gelijk, alleen lager.
- Alleen de PDF verandert. De meetstaat op het scherm en de berekening blijven ongemoeid.
- Geen SQL.

---

## v3.89.0 — Vinkjes kiezen de standaardteksten per type
De vinkjes van v3.87.0 zijn nu actief. Een nieuwe offerte kiest per sectie automatisch de tekst die je voor het gekozen type hebt aangevinkt.

### Wijzigingen
- Bij een nieuwe offerte pakt elke sectie de bovenste tekst die voor dat type is aangevinkt: Particulier, VVE of Zakelijk.
- Is er voor een type niets aangevinkt in een sectie, dan pakt de sectie de bovenste tekst zodat hij niet leeg blijft.
- Bij de stapelbare secties (Werkzaamheden, Opmerkingen onder de prijs) komt één standaardtekst klaar te staan. De rest voeg je toe met + Blok.
- Dit geldt alleen voor nieuwe offertes. Bestaande offertes houden hun teksten.
- Geen SQL.

---

## v3.88.0 — Klanttype VVE in het offerte-blok
Je kunt een offerte nu op drie typen zetten: Particulier, VVE of Zakelijk. VVE krijgt dezelfde algemene voorwaarden als Zakelijk.

### Wijzigingen
- De keuzelijst Klanttype in het Offerte-blok heeft nu drie opties: Particulier, VVE en Zakelijk.
- De keuze die eerst Consument heette is nu Particulier. De werking blijft precies gelijk.
- VVE krijgt overal de zakelijke algemene voorwaarden: in het offertedocument, in de offerte met bijlagen en op de ondertekenpagina.
- In de samenvatting boven de teksten staat nu netjes Particulier, VVE of Zakelijk.
- De standaardteksten volgen voor VVE voorlopig de zakelijke. De vinkjes van v3.87.0 gaan de teksten per type kiezen in de volgende update.
- Geen SQL.

---

## v3.87.0 — Standaardtekst per offertetype, vinkjes (eerste stap)
Per offertetekst kun je nu aanvinken voor welk type hij standaard hoort: Particulier, VVE of Zakelijk. Dit is de eerste stap; de offerte gaat de vinkjes in een volgende update zelf gebruiken.

### Vooraf in Supabase (eenmalig)
- Draai de losse SQL die drie kolommen toevoegt aan offerte_teksten: std_consument, std_vve, std_zakelijk.
- De SQL vult de vinkjes meteen slim voor op de bestaande naam-logica, zodat je huidige automatische keuze blijft werken. VVE begint gelijk aan Zakelijk.

### Wijzigingen
- Op het tabblad Offerteteksten staat bij elke variant de regel Standaard aan voor: met drie vinkjes (Particulier, VVE, Zakelijk).
- Een vinkje aan of uit wordt meteen bewaard.
- De vinkjes sturen de offerte nog niet aan. Dat komt in de volgende stap, samen met het derde klanttype VVE in het offerte-blok.

---

## v3.86.0 — Opmerkingen onder de prijs stapelbaar
De sectie Opmerkingen onder de prijs kan nu meerdere teksten onder elkaar bevatten, net als Werkzaamheden.

### Wijzigingen
- Bij Opmerkingen onder de prijs staat nu de knop + Blok, waarmee je meerdere teksten in één offerte onder elkaar zet.
- Zo kun je bijvoorbeeld zowel je standaard opmerking als de uitleg over een stelpost meesturen.
- Bestaande offertes houden hun ene blok en je kunt er voortaan blokken bij zetten.
- Geen SQL.

---

## v3.85.0 — Invulveld {adres} voor de offerteteksten
Je kunt nu {adres} in een offertetekst zetten. De app vult dan het adres zonder postcode in, bijvoorbeeld Oude Baan 43A, Wittem.

### Wijzigingen
- Nieuw invulveld `{adres}` dat straat, huisnummer en woonplaats invult, zonder postcode.
- Het staat tussen de invulvelden op het tabblad Offerteteksten, naast {project}.
- Het volgt het standaard klantadres, of het afwijkende adres dat je per offerte hebt opgegeven.
- Lege onderdelen vallen weg en bij een leeg adres verschijnen de puntjes, net als bij de andere velden.
- Geen SQL.

---

## v3.84.2 — Fix: uitgezette verfsystemen verdwijnen uit de offerte
Zet je in een calculatie een regel, onderdeel of hoofdgroep uit, dan telt die nu ook echt niet meer mee in het offertedocument en de Yoobi-export.

### Wijzigingen
- Een met het vinkje uitgezette regel, onderdeel of hoofdgroep verschijnt niet meer in de offerte.
- Het projecttotaal hield daar al rekening mee, maar de prijs per regel in de offerte deed dat nog niet. Daardoor verscheen een uitgezet verfsysteem toch en raakten de andere prijzen licht vertekend. Dat klopt nu.
- Geldt voor de knoppen Offertedocument en Offerte + bijlagen en voor de Yoobi-export.
- De interne calculatie-print laat ik ongemoeid.
- Geen SQL.

### Techniek
- In `_berekenOfferteCijfers` en `printOfferteYoobi` werd `allRegels` opgebouwd door `c.hoofdgroepen`, onderdelen en regels te doorlopen zonder `_isActief`-filter, terwijl `calcProjectTotalen` dat wel doet. Daardoor liepen het totaal en de regelverdeling uit elkaar.
- Opgelost door bij het verzamelen van `allRegels` te filteren op `_isActief` op alle drie de niveaus, zodat het gelijkloopt met het projecttotaal.

---

## v3.84.1 — Fix: lege calculatie toont weer 0 uur
Bij een nieuwe of leeggemaakte calculatie bleven de richtwaarde-blokjes het arbeidstotaal van de vorige calculatie tonen. Dat is opgelost.

### Wijzigingen
- Maak je een nieuwe calculatie aan, of haal je de laatste regel weg, dan springen de blokjes "Toeslag kleine objecten" en "Toeslag klimtijd" nu meteen terug naar 0,00 uur en 30%.
- Het was alleen een weergave-restje. Het getal werd nergens in een berekening gebruikt, dus aan je cijfers en totalen veranderde niets.
- Geen SQL.

### Techniek
- `renderTotals` nam bij een lege calculatie (0 uur en geen staartposten) een vroege return voor de placeholder in `totalsBody`, nog voordat `renderNormRefs()` onderaan werd aangeroepen. Daardoor bleef `#normRefs` op de oude inhoud staan.
- Opgelost door `renderNormRefs()` ook in die lege-calc-tak aan te roepen, vlak voor de `return`.

---

## v3.84.0 — Getalvelden: hele waarde selecteren bij aanklikken
Klik of tik je in een cijferveld in de voorcalculatie, dan is de hele waarde meteen geselecteerd. Tik je een nieuw getal in, dan overschrijft dat de oude waarde direct. Geen tekst meer wissen vooraf.

### Wijzigingen
- Elk getalveld (maten, aantallen, prijzen, looptijd, uurloon en alle andere cijfervelden) selecteert zijn hele inhoud zodra je het aanklikt of aantikt.
- Een nieuw getal overschrijft meteen de oude waarde.
- Tik je een tweede keer in hetzelfde veld, dan kun je de cursor gewoon ergens neerzetten. Eerste tik selecteert alles, daarna fijn-positioneren.
- Werkt op Mac en op de iPad. De spinner-pijltjes van een getalveld blijven gewoon werken.
- Tekstvelden zoals namen, adressen, omschrijvingen en notities blijven ongemoeid.
- Geen SQL.

### Techniek
- Eén gedelegeerde `focusin`-luisteraar op `document` pakt alle huidige en later gerenderde `input[type="number"]` velden, zonder veld-voor-veld bedrading; `disabled` en `readonly` velden worden overgeslagen.
- Mac: directe `el.select()` plus herhaling via `setTimeout(0)` en op de `mouseup` van hetzelfde veld, zodat de muisklik de verse selectie niet wist.
- iPad/Safari: de `setTimeout`-select herstelt de selectie die Safari na het focussen soms wist.
- `select()` staat in `try/catch` (number-inputs ondersteunen `setSelectionRange` niet) en herselecteert alleen als het veld nog `document.activeElement` is.
- De spinner-pijltjes blijven werken omdat de `mouseup`-default niet wordt geblokkeerd (re-select in plaats van `preventDefault`).

---

## v3.83.0 — Sectie Bevindingen volgt de notitie uit de calculatie
De offertesectie "Wat zijn onze bevindingen?" wordt voortaan automatisch gevuld met de notitie boven in de calculatie. Eén keer intikken tijdens de opname is genoeg.

### Wijzigingen
- Nieuw invulveld `{bevindingen}` dat de notitie boven in de calculatie ophaalt. Het staat ook in de invulvelden-hulplijst op de Offerteteksten-tab.
- De sectie Bevindingen staat standaard op dit veld. Pas je de notitie later aan, dan loopt de offerte mee.
- Wil je voor een offerte een andere formulering, tik dan het veld in de sectie gewoon over. Dat geldt dan alleen voor die offerte, met het gele "aangepast"-label en de knop terug naar de bibliotheek.
- Bestaande offertes waarin Bevindingen nog leeg is krijgen dit ook. Offertes waar je al tekst in had blijven ongemoeid.
- Bevindingen met streepjes ervoor worden in het document automatisch opsommingstekens.
- Geen SQL.

### Techniek
- `{bevindingen}` toegevoegd aan `_offVulVelden` (`(c.notities||'').trim()`) en aan `OFFERTE_VELDEN`.
- In `_offCfg` krijgt de sectie bevindingen bij een nieuwe offerte het blok `{ variantId: null, tekst: '{bevindingen}' }`. Een bestaande offerte met een lege bevindingen-sectie wordt veilig opgewaardeerd naar dat veld zonder eigen tekst te overschrijven.
- Omdat het veld als placeholder in de blok-tekst staat, blijft de koppeling live: het bewerkveld toont `{bevindingen}`, het voorbeeld en het document tonen de actuele notitie.

---


Geeft een klant via de ondertekenlink akkoord, dan kan hij nu zelf een PDF downloaden waarin staat dat en wanneer hij getekend heeft. Dezelfde bevestigingspagina als jouw archiefexemplaar.

### Wijzigingen
- Na akkoord wordt de download-knop op de ondertekenpagina "Download uw getekende offerte (PDF)". De klant krijgt dan de offerte met achteraan de bevestigingspagina: geaccordeerd door wie, datum en tijd, project, klant, bedrag en de eventuele opmerking.
- Heropent de klant later de link van een al geaccordeerde offerte, dan kan hij de getekende offerte opnieuw ophalen.
- De offerte in beeld blijft de kale offerte zoals verstuurd. De bevestiging komt als extra pagina in de download.
- Het IP-adres blijft van het papier af, net als bij jouw archiefexemplaar.

### Techniek
- De opbouw van de bevestigingspagina is uit `_accordDownloadGetekend` gehaald naar een herbruikbare kern `_bouwGetekendePdfBytes(frozenBytes, info)` plus `_pdfBytesDownload`. Jouw kant gebruikt die nu ook, zodat beide kanten exact dezelfde pagina geven.
- `_accordRender` zet `_accordCtx` (publieke pdfUrl, project, klant, bedrag) en plaatst de download-knop in een container met id `acPdfDl`. Bij een al geaccordeerde link wordt die meteen vervangen door de getekende-knop via `_accordZetGetekendKnop`.
- Bij een vers akkoord in `_accordVerstuur` wordt dezelfde knop gezet met de net ingevulde naam, het tijdstip en de eventuele opmerking. De klant-kant haalt de bevroren PDF via de publieke URL (anon kan niet via de SDK-download door de RLS) en bouwt de getekende PDF met de al geladen pdf-lib.
- Geen SQL.

---


Heeft een klant via de ondertekenlink akkoord gegeven, dan kun je nu een archiefkopie maken van de offerte met de akkoordbevestiging erbij.

### Wijzigingen
- In het linkbeheer staat bij een geaccordeerde offerte een knop "Getekend exemplaar (PDF)".
- Die maakt een kopie van de bevroren offerte met achteraan een aparte bevestigingspagina: geaccordeerd door wie, datum en tijd, project, klant, bedrag incl. btw en de eventuele opmerking van de klant.
- Het document zelf blijft exact zoals het verstuurd is. De bevestiging komt als nette extra pagina achteraan.
- Het IP-adres blijft bewust van het papier af, net als bij de bevestiging op het scherm. Het blijft in de administratie als bewijs.
- Werkt voor links die vanaf deze week (v3.79.0) zijn aangemaakt. Oudere links hebben geen bevroren PDF en krijgen de knop niet.

### Techniek
- Nieuwe functie `_accordDownloadGetekend` haalt de bevroren PDF op (bij voorkeur via `_sb.storage.download` op `pdf_path`, zodat er geen CORS speelt), laadt hem met pdf-lib en voegt een A4-bevestigingspagina toe.
- pdf-lib is nieuw toegevoegd, geladen van de jsdelivr-CDN als globale `PDFLib`.
- De datum komt via `toLocaleString('nl-NL')`, het bedrag via `_accordEur` op het frozen `rij.bedrag`. De opmerking wordt eenvoudig afgebroken met `widthOfTextAtSize`. Tekst wordt naar WinAnsi gesaneerd zodat vreemde tekens de PDF niet breken.
- De kopie wordt als Blob gedownload met bestandsnaam "[project] - getekend.pdf".
- Geen SQL.

---


De handtekening in het offertedocument was te dun en lichtblauw, waardoor hij op papier wegviel. Hij is nu wat steviger aangezet en iets donkerder blauw, zodat hij in print duidelijk leesbaar blijft.

### Wijzigingen
- De handtekening leest nu duidelijk op een afdruk. Het karakter van de echte pen-handtekening blijft behouden.
- Verder verandert er niets aan het document.

### Techniek
- Alleen de data-URI in de constante `HANDTEKENING_ERNES` is vervangen. De twee gebruiksplekken (de `img`-bron in het HTML-document en de pdfmake-`image` in `_bouwOfferteDocDef`) blijven ongewijzigd.
- De bron-PNG is 3x opgeschaald (LANCZOS), de lijnen licht verdikt via een MaxFilter-dilatatie van 3 px, en de doorzichtigheid met gamma 0,7 opgehaald zodat dunne halen voller worden. Inktkleur donkerblauw (25, 45, 110), transparante achtergrond behouden.
- Geen SQL.

---


De accordeerlink (de pagina waar de klant ondertekent) toont voortaan de echte offerte-PDF in plaats van een nagebootst HTML-document. De klant ziet op telefoon en op desktop precies het document dat verstuurd is, inclusief de foto's en de algemene voorwaarden, zonder app of inloggen.

### Wijzigingen
- Bij het aanmaken van een ondertekenlink wordt dezelfde PDF gemaakt als met de knop "Offerte + bijlagen" en bevroren opgeslagen. Die PDF verandert nooit meer, ook niet als de calculatie later wijzigt of vergrendeld wordt.
- De foto's zitten in de PDF gebakken, dus de fotolinks kunnen niet meer verlopen.
- Het akkoord blijft zichtbaar als groene balk boven de offerte en wordt vastgelegd in de administratie (naam, tijdstip, opmerking). Het stempel ín het document vervalt voor de nieuwe PDF-links, want een PDF ligt vast.
- Oude links blijven gewoon werken via de oude HTML-weg. Alleen nieuwe links krijgen de PDF.
- De PDF is even goed afgeschermd als de link zelf: de bestandsnaam is de token uit de link, en de bucket laat geen bladeren toe.

### Techniek
- `_accordNieuweLink` bouwt via `_bouwOfferteCompleetDocDef` de doc-definitie, haalt de bytes op met `pdfMake.createPdf(dd).getBlob`, en uploadt naar de publieke bucket `accord-pdf` onder `{token}.pdf` (`upsert: true`).
- De publieke URL gaat in het bestaande `snapshot`-veld (`snapshot.pdf`), zodat de Edge Function `offerte-accord` ongewijzigd blijft. Het pad gaat ook in de nieuwe kolom `pdf_path` voor opruimen later.
- `_accordRender` kiest: is er een `snapshot.pdf` dan toont het de PDF in een `object` (80vh) met een duidelijke "Offerte openen of downloaden (PDF)"-knop eronder als zekere weg voor iOS; anders de oude iframe-weg met `srcdoc`.
- De HTML-momentopname wordt nog steeds opgeslagen als terugval, mocht het maken of uploaden van de PDF mislukken (bijvoorbeeld als pdfmake niet geladen is). De link werkt dan via de oude weg.

### SQL (los geleverd, vóór de code gedraaid)
- Kolom `pdf_path` (text) op `offerte_accorderingen`.
- Publieke bucket `accord-pdf`, max 25 MB per bestand, alleen `application/pdf`.
- Policies op `storage.objects` voor `authenticated`: insert, update en select binnen `accord-pdf`. Publiek lezen loopt buiten RLS om via de publieke URL.

---


De knop "Offerte + bijlagen" maakt nu één doorlopende PDF in plaats van een browser-print. De offerte, de getekende kozijnen en de foto's komen achter elkaar, met de algemene voorwaarden paginavullend achteraan.

### Wijzigingen
- De kozijntekeningen gaan als scherpe vectortekening mee, met de genummerde gebreken erop. Naast elke tekening staat de locatie, de vorm, de maten, de m¹ uitgesplitst per onderdeel, de m² per vulling en de lijst met gebreken.
- De foto's komen in twee kolommen, elk met de genummerde gebrek-stippen erop, de status (wel of niet meegerekend in de prijs), de opmerking en de lijst met gebreken.
- De algemene voorwaarden staan paginavullend achteraan, in de juiste variant voor consument of zakelijk.
- Het kleine Ernes-logo bovenaan en het Vakwerk-logo met "pagina x van y" onderaan lopen door over de offerte, de kozijnen en de foto's. De algemene voorwaarden blijven paginavullend zonder kop of voet en tellen niet mee in het paginatotaal.

### Techniek
- Nieuwe async builder `_bouwOfferteCompleetDocDef` neemt de content van `_bouwOfferteDocDef` (de offerte) en hangt daar de kozijnen, de foto's en de algemene voorwaarden aan.
- Kozijntekeningen via pdfmake `svg` (`_kozijnThumbSvg` met `genummerd`/`fill`), zodat ze als vector scherp blijven.
- pdfmake kan in de browser geen externe URL's ophalen. De foto's en de AV-paginabeelden worden daarom eerst via een canvas naar data-URI's gezet. Op de foto's worden de gebrek-stippen meteen mee op het canvas getekend.
- Kop, voet en het paginatotaal schakelen op een onzichtbare marker met `id: 'avStart'`. Die legt in de `pageBreakBefore`-callback het AV-startpaginanummer vast (`startPosition.pageNumber + 1`); kop en voet geven `null` vanaf die pagina en het totaal is `avStartPage - 1`.
- `printOfferteCompleet` roept de nieuwe builder aan en opent de PDF, met de oude HTML-print als terugval als pdfmake niet geladen is. `_bouwOfferteDocHtml`, `_bouwKozijnenHtml`, `_bouwFotoHtml` en `_bouwVoorwaardenHtml` blijven als terugval bestaan.
- Geen SQL.

## v3.77.2 — Prijsopgave in de PDF opgeruimd
Drie verfijningen aan de prijsopgave in het pdfmake-offertedocument.

### Wijzigingen
- Het herhaalde kopje "Omschrijving" per gevel is weg in de regel-weergave zonder hoeveelheden. De bovenste regel "Naam | Totaal excl. BTW" labelt de kolommen al, dus dat scheelt ruimte.
- De bijkomende kosten (reiskosten en staart) en het eindtotaal staan nu netjes op dezelfde rechterrand als de gevelbedragen.
- Er zit nu meer witruimte (ongeveer twee regels) tussen de kosten en de tekst eronder.

### Techniek
- Alle prijstabellen en het eindtotaalblok hebben `paddingRight: 0`, zodat de rechterrand overal gelijk is. Gaten tussen kolommen lopen via `paddingLeft` op niet-eerste kolommen (regeltabel 8pt, eindtotaal 6pt), wat de rechteruitlijning niet verstoort.
- Het eindtotaalblok heeft een ondermarge van 24pt gekregen.
- In de regel-weergave wordt de kop-rij van de gevel-tabel alleen nog toegevoegd als de hoeveelheden getoond worden (vijf kolommen).
- Geen SQL.

## v3.77.1 — Kostenkop blijft bij de prijstabel (geen wezen-koppen)
In het pdfmake-offertedocument bleef de kop "Wat zijn de kosten?" met de kolomregel onderaan een pagina staan, terwijl de prijstabel pas op de volgende pagina begon. Dat is opgelost.

### Wijzigingen
- De kostenkop schuift nu mee naar de volgende pagina als hij te laag op de pagina zou beginnen, zodat de kop, de kolomregel en de eerste prijsrijen bij elkaar blijven.
- Dezelfde bescherming geldt voor de andere koppen: een kop blijft niet los onderaan een pagina staan.

### Techniek
- Document-brede `pageBreakBefore`-callback. De kostenkop heeft `id: 'offKostenKop'` en breekt bij `startPosition.top / pageInnerHeight > 0,62`.
- Overige koppen (tekstsecties, de hoofdgroep- en onderdeelkoppen in de regel-weergave en het ondertekenblok) krijgen `headlineLevel: 1` en breken als er geen volgende node meer op de pagina staat (`followingNodesOnPage` leeg).
- Geen SQL.

## v3.77.0 — Offertedocument als echte PDF via pdfmake (fase 1)
De knop "Offerte document" maakt nu een echte PDF in plaats van een browser-print. Dit is de eerste stap van de geplande overstap naar pdfmake.

### Wijzigingen
- Het losse offertedocument wordt gegenereerd met pdfmake. Daardoor loopt het kleine Ernes-logo netjes mee als kopregel vanaf pagina 2, staat het Vakwerk Plusgarantie-logo onderaan en is er een echt "pagina x van y". Het resultaat is identiek in Safari en Chrome.
- Alle inhoud is overgenomen: briefhoofd met bedrijfsgegevens, klant met t.a.v., offertetitel met witruimte, alle tekstsecties (met opsommingen en regelafbrekingen), de prijstabel in beide weergaven (per onderdeel en per regel) inclusief de schakelaars, de bijkomende kosten, het eindtotaalblok en het ondertekenblok met handtekening.
- De offerte-met-bijlagen (knop "Offerte + bijlagen") blijft voorlopig werken zoals hij was. Die volgt in fase 2.

### Techniek
- Nieuwe functie `_bouwOfferteDocDef` levert een pdfmake-documentdefinitie op, gevoed met `data.calc`, `_offCfg()` en `_berekenOfferteCijfers`. `printOfferteDocument` roept `pdfMake.createPdf(dd).open()` aan.
- pdfmake en de lettertypes worden geladen via de jsdelivr-CDN (`pdfmake@0.2.20`).
- Als de bibliotheek niet geladen is (bijvoorbeeld zonder internet), valt `printOfferteDocument` terug op de oude HTML-print.
- `_bouwOfferteDocHtml` en `printOfferteCompleet` zijn ongemoeid gelaten.
- Het lettertype is voorlopig Roboto (de pdfmake-standaard). Eigen lettertype inbedden kan later.
- Geen SQL.

## v3.76.1 — Meer witruimte tussen klantadres en offertetitel
In het offertedocument staat nu meer lucht tussen het klantadres en de regel "Offerte ... | ...".

### Wijzigingen
- De ondermarge van het klantblok (.print-only .off-klant) is vergroot van 22pt naar 54pt, ongeveer vier regels witruimte boven de offertetitel.

### Techniek
- Alleen CSS. Geen SQL.

## v3.76.0 — Logo's ook in de offerte-met-bijlagen via een lopende kop- en voetregel
De logo's lopen nu mee op elke offertepagina, in beide print-knoppen.

### Wijzigingen
- Het Ernes-logo bovenaan en het Vakwerk Plusgarantie-logo onderaan zitten nu in een lopende kop- en voetregel rond de offerte-inhoud. Daardoor verschijnen ze op elke offertepagina, niet alleen in de losse print maar ook in de print met bijlagen (offerte + bijlagen).
- De bijlagen (getekende kozijnen, foto's) en de algemene voorwaarden staan buiten deze kop- en voetregel en blijven dus ongemoeid. De algemene voorwaarden blijven paginavullend.
- Deze opzet werkt via de kop- en voetgroep van een tabel. Dat is in Safari betrouwbaarder dan de vorige techniek met een vaste positie, en er is geen aparte paginamarge meer voor nodig.
- Paginanummers zet je nog steeds aan via de print-optie "Koppen en voetteksten" (Safari) of "Koppen en voetteksten" (Chrome). De browser kan een meetellend nummer niet uit het document zelf halen.

### Aandachtspunt
- Controleer even of in jouw Safari de logo's op alle pagina's meelopen en of de prijstabel netjes op een nieuwe pagina begint. Een lopende voetregel volgt op de laatste pagina de tekst in plaats van strak onderaan te staan; dat is normaal bij deze techniek. Geen SQL nodig.


Een lopende kopregel met het logo, en een strakker prijsoverzicht.

### Wijzigingen
- Op de losse offerte-print staat nu boven aan elke pagina een klein Ernes-logo, links uitgelijnd op de contentrand, naast het garantie-logo onderaan. De bovenmarge van de pagina is daarvoor iets ruimer gezet.
- De regels in de prijstabel staan dichter op elkaar (minder verticale ruimte per regel en minder ruimte na elke tabel). Daardoor neemt het prijsoverzicht in totaal minder ruimte in.

### Aandachtspunt
- Op de eerste pagina staat al de briefkop met het grote logo. Het kleine logo bovenaan verschijnt daar dus erboven. Wil je het kleine logo alleen vanaf pagina 2, of het op pagina 1 weglaten, dan is dat een aparte aanpassing want de browser zet een vaste kopregel standaard op elke pagina. Net als de voettekst is de herhaling per pagina in Safari minder voorspelbaar dan in Chrome. Geen SQL nodig.


Het Vakwerk Plusgarantie-logo staat nu onderaan elke pagina van de offerte.

### Wijzigingen
- Op de losse offerte-print staat het Vakwerk Plusgarantie-logo links onderaan op elke pagina, uitgelijnd zoals het Ernes-logo bovenaan (op de contentrand). Het logo herhaalt via een vaste positie op iedere pagina.
- Voor de paginanummers "x van y" zet je in het print-venster de optie "Kop- en voetteksten" (Safari) of "Koppen en voetteksten" (Chrome) aan. De browser zet dan het paginanummer en de datum erbij. Een automatisch meetellend nummer in het document zelf ondersteunen de browsers bij het printen niet.
- De losse offerte-print gebruikt nu een eigen A4-paginamarge (16mm boven, 15mm zijkanten, 26mm onder voor het logo). De doorlopende print met de bijlagen en de algemene voorwaarden is hierbij niet aangeraakt, zodat de paginavullende AV-beelden heel blijven.
- Het logo had een zwarte achtergrond. Die is transparant gemaakt met een zachte rand en het logo is verkleind, zodat het op wit papier schoon staat en de code niet onnodig groeit.

### Aandachtspunt
- De herhaling van een vaste voettekst op elke pagina is in Safari minder voorspelbaar dan in Chrome. Controleer even of het logo in jouw Safari ook op pagina 2 en verder verschijnt. Lukt dat niet, dan is er een alternatieve techniek mogelijk. Geen SQL nodig.


De prijstabel gebruikt overal dezelfde lettergrootte.

### Wijzigingen
- In de prijstabel van het offertedocument stonden de regelkop (10,5pt) en het eindtotaal (11pt) net iets groter dan de lopende tekst. Die staan nu allemaal op 10pt, gelijk aan de rest.
- Het lettertype was al overal hetzelfde; de cijfers gebruiken alleen tabulaire cijferbreedtes voor nette uitlijning, dat is geen ander lettertype.
- Het vet op de koppen, de subtotalen en het eindtotaal is in deze versie nog ongemoeid gelaten. Geen SQL nodig.


De gegevens in de offertekop staan niet meer vast in de code.

### Wijzigingen
- Onder Instellingen staat een nieuw blok Bedrijfsgegevens en logo. Daar pas je de bedrijfsnaam, het adres, de postcode met plaats, telefoon, e-mail, internet, IBAN, BIC, KvK-nummer en BTW-nummer aan. Die gegevens staan in de kop en in het ondertekenblok van het offertedocument en gelden voor elke offerte.
- In hetzelfde blok stel je de logo-grootte van de offerte in, in punten hoog. Standaard 69, hoger is groter.
- De gegevens werden voorheen vast in de code bewaard. Ze staan nu in de instellingen, met de oude waarden als terugval, zodat een lege of nieuwe installatie er net zo uitziet als voorheen. De waarden worden veilig in HTML weergegeven.
- Onder de motorkap: `data.settings.bedrijf` (setter `updBedrijf`) en `data.settings.offerteLogoPt`, beide in app_settings, defaults gevuld bij het laden. `_bouwOfferteDocHtml` bouwt het bedrijfsblok en de logo-hoogte uit de instellingen. Geen SQL nodig.


Het logo is een derde groter en de kop ademt iets meer.

### Wijzigingen
- Het Ernes-logo bovenaan het offertedocument is een derde groter (van 52 naar 69 pt hoog).
- Tussen het klant-adres en het offertenummer zit nu meer witruimte, zodat de kop wat rustiger oogt. Geen SQL nodig.


Minder schreeuwerige koppen en geen uitgevulde tekst meer.

### Wijzigingen
- De koppen boven elke alinea in het offertedocument zijn nu even groot als de lopende tekst (10pt) maar wel vet. Daardoor vallen ze rustiger in het document in plaats van als grote koppen. Dit geldt voor de sectiekoppen en de gevel- en onderdeel-labels.
- De lopende tekst is links uitgelijnd in plaats van uitgevuld over de volle breedte. Zo ontstaan er geen grote, ongelijke spaties meer tussen de woorden.
- De subtotalen, de bedragen en de eindtotaal-regels blijven precies zoals ze waren. Geen SQL nodig.


Rustiger beeld in het offertedocument.

### Wijzigingen
- De lijn onder de kolomkop "Omschrijving" (en bij de regel-weergave met hoeveelheden ook onder Verfsysteem, Hoeveelheid en Eenheidsprijs) is per onderdeel weggehaald. Bij meerdere onderdelen scheelt dat een hoop herhaalde streepjes.
- Alleen de sectiekop bovenaan, "Naam | Totaal excl. BTW", houdt zijn lijn als scheiding tussen kop en inhoud.
- De subtotalen per onderdeel en de lijnen bij het eindtotaal blijven precies zoals ze waren. Geen SQL nodig.


Bij de regel-weergave kun je de hoeveelheden en eenheidsprijzen nu verbergen.

### Wijzigingen
- Kies je bij Prijsweergave voor Regels, dan staat er nu een schakelaar "Hoeveelheden en eenheidsprijzen tonen". Die staat standaard aan, dus bestaande offertes veranderen niet: je ziet per regel de omschrijving, het verfsysteem, de hoeveelheid, de eenheidsprijs en het bedrag.
- Zet je de schakelaar uit, dan houd je per regel alleen de omschrijving en het regelbedrag over. Het verfsysteem, de hoeveelheid en de eenheidsprijs vervallen, zodat je een offerte per regel kunt sturen zonder je hoeveelheden en eenheidsprijzen prijs te geven. De subtotalen per onderdeel en het eindtotaal blijven staan.
- De schakelaar verschijnt alleen wanneer Regels gekozen is. Bij Per onderdeel verandert er niks.
- Onder de motorkap: nieuw veld `offerte_config.prijsRegelsHoeveelheden` (standaard true). `bouwPrijsPerRegel` vertakt op die schakelaar met de juiste koppen, rijen en subtotaal-colspan. De prijsweergave-keuze hertekent het Offerte-blok zodat de schakelaar meteen verschijnt of verdwijnt. Geen SQL nodig.


Voor een bedrijf of VvE adresseer je nu een persoon naast de organisatie.

### Wijzigingen
- In het Offerte-blok onderaan de Calculatie-tab staat nu een blok Contactpersoon met drie velden: voorletters, tussenvoegsel en achternaam. Bedoeld voor offertes aan een bedrijf of VvE, waar de naam de organisatie is en je een specifieke persoon aanschrijft.
- Is de achternaam ingevuld, dan komt in de kop van het offertedocument onder de organisatienaam een regel "t.a.v. ..." met de volledige naam inclusief voorletters, bijvoorbeeld "t.a.v. J.A. van der Berg".
- De aanhef gebruikt dan de achternaam zonder voorletters, samen met de aanspreekvorm, dus "Geachte heer van der Berg," in plaats van de organisatienaam. Is er geen contactpersoon ingevuld, dan valt de aanhef terug op de klantnaam van de calculatie, precies zoals voorheen.
- Let op: de aanhef verschijnt alleen daar waar je tekst de regel "Geachte {aanhef}," bevat. Staat dat niet in je inleiding-variant, dan komt er ook geen aanhef in het document. Dat controleer je in de Offerteteksten-tab.
- Opslag in `offerte_config.contactpersoon`, geen migratie nodig. Nieuwe helpers `_offContactVol` (voor de t.a.v.) en `_offContactAanhefNaam` (voor de aanhef), aangeroepen in `_bouwOfferteDocHtml` en `_offAanhef`. Nieuwe setter `_offCfgContact`. Geen SQL nodig.


Minder klikwerk bij een nieuwe offerte, en opsommingstekens in de tekst.

### Wijzigingen
- Bij een nieuwe offerte kiest de app per sectie automatisch de variant die bij het klanttype past. Omdat het klanttype standaard op consument staat, staan de consument-teksten meteen klaar en hoef je ze niet meer stuk voor stuk aan te tikken. De keuze gaat op naam: een variant met "consument" of "zakelijk" in de naam wordt gekozen op basis van het klanttype, anders een variant zonder dat onderscheid, anders de bovenste. Heeft een sectie nog geen tekst in de bibliotheek, dan blijft die leeg tot je zelf kiest. Dit geldt alleen voor nieuwe offertes; bestaande offertes blijven precies zoals ze waren.
- Opsommingstekens in de offertetekst: laat een regel beginnen met een streepje en een spatie ("- ") en in het voorbeeld en in het offertedocument wordt dat een bolletje. Meerdere van die regels onder elkaar worden samen één opsommingslijst. Een streepje hoeft niet, ook "•" of "*" gevolgd door een spatie werkt. Gewone regels behouden hun regelafbrekingen zoals voorheen.
- Onder de motorkap: `_offStandaardVariantId` bepaalt de standaardvariant en wordt aangeroepen bij het opbouwen van de sectie-config in `_offCfg`. `_offTekstNaarHtml` zet platte tekst veilig om naar HTML met opsommingslijsten en wordt gebruikt in zowel het voorbeeld als `_bouwOfferteDocHtml`. Nieuwe `.off-bullets`-stijl voor scherm en print. Geen SQL nodig.


Het Archiveren-venster vinkt niet meer alles vooraf aan.

### Wijzigingen
- In het Archiveren-venster stonden alle beschikbare PDF-opties standaard aangevinkt. Meestal heb je er maar een of twee nodig, dus de selectie begint nu leeg. Je vinkt zelf aan wat je wilt en tikt op Genereer. Niet-beschikbare opties (bijvoorbeeld een onderhoudsplan dat er niet is) blijven grijs. Tik je op Genereer zonder iets te kiezen, dan verschijnt de melding dat je minstens één type moet selecteren. Geen SQL nodig.


Twee verbeteringen voor het meten op locatie.

### Wijzigingen
- Cijferblok op de iPad: tik je in een cijferveld (breedte, hoogte, aantal of factor), dan licht de hele waarde nu op. Zo zie je en weet je zeker dat je eerste cijfer de bestaande waarde, meestal de 1, vervangt. De bestaande werking waarbij het eerste cijfer de waarde overschrijft blijft gelijk; alleen de selectie is nu zichtbaar. Geldt voor aanraakschermen waar het cijferblok opent; op de Mac blijft de gewone cursor-bewerking.
- De naam die je een kozijn in de tekenaar geeft vult de omschrijving van die meetstaat-regel, maar wordt niet meer doorgezet naar de volgende regel. Die naam hoort bij dat ene kozijn. De koppeling aan de calc-regel (de gevel) blijft wel onthouden, want die is meestal nog van toepassing.
- Onder de motorkap: `NumPad.open` selecteert bij het openen de volledige veldinhoud (met een korte timeout voor iOS), en `addMeetstaat` neemt de omschrijving alleen over als de vorige handmatige regel geen tekening droeg. Geen SQL nodig.


Fix op v3.67.0: de omzetting draait nu ook bij het openen van de Meetstaat-tab.

### Wijzigingen
- De automatische vulling-regels per kozijntekening (v3.67.0) werden alleen opnieuw opgebouwd nadat je iets in de meetstaat bewerkte, een kozijn opsloeg of een kozijn kopieerde. Bij alleen het openen van de Meetstaat-tab gebeurde dat niet, waardoor een bestaande open calculatie de oude samengerolde regel "Vulling uit kozijntekeningen (automatisch)" bleef tonen tot je een rij aanraakte.
- De sync draait nu ook bij het openen van de Meetstaat-tab. Een bestaande calculatie zet de samengerolde regel daardoor meteen om naar regels per tekening zodra je de tab opent, zonder dat je eerst iets hoeft te wijzigen. De omzetting is idempotent: er wordt alleen naar de database geschreven als er werkelijk iets verandert.
- Geen SQL nodig. De migratie van v3.67.0 (kolom `bron_meetstaat_id`) blijft de enige die nodig is.


In de kozijnen-PDF staat nu onder de naam van elk kozijn waar het zit.

### Wijzigingen
- Onder de naam van elk kozijn in de kozijnen-PDF staat voortaan de locatie: de hoofdgroep en het onderdeel uit de calculatie, bijvoorbeeld "Buiten houtwerk · Voorgevel". Die plek wordt opgehaald uit de calc-regel waaraan de meetstaat-regel met de tekening gekoppeld is, niet uit de tekeningnaam. Zo herken je na de opname, en de klant net zo goed, meteen aan welke gevel een kozijn hoort, ook als de tekening generiek "Kozijn" heet.
- Onder de motorkap bouwt `_bouwKozijnenHtml` een map van calc-regel naar "Hoofdgroep · Onderdeel" uit de meegegeven calculatie `c`, dus ook de doorlopende offerte-PDF en het archief tonen de juiste plek, ook voor een niet-actieve calculatie. Nieuwe print-stijl `.kz-locatie` als rode ondertitel.
- Een tekening die je een eigen naam hebt gegeven houdt die naam; je kunt een verwarrende naam in de tekenaar gewoon aanpassen. Geen SQL nodig.


De m² van deuren en panelen wordt niet meer samengerold. Per kozijntekening krijg je een eigen auto-regel, direct onder zijn tekening.

### Wijzigingen
- De automatische vulling-regels in de meetstaat worden niet meer samengevoegd tot één regel per calc-regel over alle tekeningen heen. Voortaan is er per kozijntekening per calc-regel één auto-regel, en die staat direct onder zijn brontekening, consistent met de m¹ die al per tekening op de regel staat.
- De auto-regel heet naar zijn bron, bijvoorbeeld "Voorgevel · Geveldeur (auto)", zodat je meteen ziet welke deur of welk paneel uit welk kozijn komt.
- Het calc-totaal blijft kloppen: meerdere auto-regels met dezelfde calc-regel tellen op in de samenvatting onderaan de meetstaat.
- Bestaande open calculaties bouwen de regels vanzelf opnieuw op zodra je de meetstaat aanraakt of een kozijn opslaat. De oude samengerolde auto-regels worden daarbij opgeruimd. Vergrendelde offertes blijven ongemoeid.
- De kozijnen-PDF toont de vulling al sinds v3.55.0 per tekening (kop met de tekeningnaam) en per deur (m² met naam), dus de klant leest meteen waar de m² van gemeten is. De meetstaat sluit hier nu op aan.
- Onder de motorkap: `_syncVullingMeetstaat` keyt nu op brontekening plus calc-regel in plaats van alleen calc-regel. Nieuwe helpers `_vullingDoelenPerTekening` (doelen per tekening) en `_herordenVullingMeetstaat` (auto-regel onder zijn bron, volgorde vastgezet op de array-index, alleen gewijzigde rijen weggeschreven). `addMeetstaat` baseert de standaardwaarden van een nieuwe regel op de laatste handmatige regel, niet op een auto-regel.
- Eénmalige SQL-migratie: kolom `bron_meetstaat_id` op de meetstaat-tabel (al gedaan).


Bovenaan de offerte staat nu een net klantblok met naam, adres en woonplaats.

### Wijzigingen
- Het klantblok bovenaan het offertedocument toont nu de naam, de straat met huisnummer en de postcode met woonplaats, in plaats van alleen de klantnaam met de projectnaam. De projectnaam blijft in de titelregel van de offerte staan.
- Nieuwe sectie Adres op de offerte in het Offerte-blok, met velden voor naam, straat, huisnummer, postcode en woonplaats. Standaard staat daar het werkadres uit de calculatie (postcode en huisnummer) en de klantnaam.
- Knop Zoek straat en woonplaats: haalt via de postcode (en huisnummer) automatisch de straat en de woonplaats op bij PDOK, gratis en zonder sleutel. Je kunt alles daarna nog met de hand aanpassen.
- Wil je een ander correspondentie-adres dan het werkadres, dan typ je dat gewoon in de velden. Laat je een veld leeg, dan valt de offerte terug op het werkadres en de klantnaam uit de calculatie.
- Opgeslagen bij de offerte, geen SQL nodig. Bestaande offertes tonen het werkadres totdat je in het Offerte-blok op zoeken klikt of de velden invult.

## v3.65.0 — Akkoord-stempel op de offerte
Na akkoord toont de offerte op de accord-pagina dat en wanneer de klant akkoord heeft gegeven.

### Wijzigingen
- Zodra een klant akkoord geeft, verschijnt in het ondertekenvak van de offerte de regel "Digitaal geaccordeerd door [naam] op [datum]". De klant ziet zo op het document zelf dat hij akkoord is gegaan en op welke datum. Slaat hij de accord-pagina op als PDF, dan staat de stempel erin.
- De stempel verschijnt direct na het akkoord en ook wanneer de klant de link later opnieuw opent.
- Het IP-adres blijft als bewijs in de database staan, maar wordt bewust niet op het papier gezet.
- Nog niet hierin: de bevestigingsmail aan de klant en het seintje aan jou bij een reactie. Die vragen eerst het opzetten van de mailprovider (Resend) en de domeinverificatie, en volgen als apart blok.

## v3.64.0 — Kozijnen en foto's op de accord-pagina
De accordeerlink toont nu het volledige document: offerte, getekende kozijnen, foto-bijlage en algemene voorwaarden, net als de knop Offerte + bijlagen.

### Wijzigingen
- De publieke accord-pagina toont nu het complete document in plaats van alleen het offertedocument. De volgorde is gelijk aan de doorlopende PDF: eerst het offertedocument, dan de getekende kozijnen, dan de foto-bijlage en als laatste de algemene voorwaarden. De per-offerte schakelaars voor kozijnen en foto's worden gerespecteerd.
- De opmaak komt rechtstreeks uit de print-stijl van de app. Bij het tonen wordt de echte print-opmaak uit de geladen pagina gehaald en in het kadertje toegepast, zodat de klant precies ziet wat in de PDF staat. Het losse logo van de bijlage-koppen (dat als data in een aparte regel zit) gaat automatisch mee.
- De fotolinks van Supabase verlopen normaal na een uur. Voor de accordeerlink worden ze in het bevroren snapshot gezet met een houdbaarheid van een jaar, zodat de foto's op de accord-pagina blijven werken zolang de offerte geldig is.
- De algemene voorwaarden worden met absolute adressen bevroren zodat de beelden in het kadertje laden, en de print-truc met negatieve marges is voor het scherm geneutraliseerd. Tussen de onderdelen staat een nette scheidingslijn.
- Let op: maak voor een bestaande offerte even een nieuwe accordeerlink, dan zitten de kozijnen, de foto's en de voorwaarden in het snapshot. Bestaande links tonen nog hun oude inhoud.

## v3.63.1 — Algemene voorwaarden op de accord-pagina en vinkje-fix
De accordeerlink toont nu ook de algemene voorwaarden, en het akkoord-vinkje staat weer netjes.

### Wijzigingen
- De algemene voorwaarden lopen nu mee op de publieke accord-pagina, onder het offertedocument, in de juiste variant (consument of zakelijk) op basis van het klanttype. Ze worden als paginabeelden in het snapshot bevroren op het moment dat je de link aanmaakt, met absolute URLs zodat ze ook in het iframe van de klantpagina laden.
- Het iframe berekent zijn hoogte opnieuw zodra die voorwaarden-beelden geladen zijn, zodat de pagina niet halverwege wordt afgekapt.
- Akkoord-vinkje-fix: de app geeft alle invoervelden standaard volledige breedte, en daardoor werd het selectievakje opgerekt en viel de akkoordtekst ernaast weg. Het vakje krijgt nu een eigen breedte, zodat vakje en tekst weer naast elkaar staan.
- Let op: maak voor een bestaande offerte even een nieuwe accordeerlink, dan zitten de voorwaarden in het snapshot. Bestaande links tonen nog de oude versie zonder voorwaarden.
- De getekende kozijnen en de foto-bijlage staan nog niet op de accord-pagina. Die volgen apart: de fotolinks van Supabase verlopen na een uur en moeten met een lange houdbaarheid bevroren worden, en de bijlagen leunen op de print-opmaak die voor het scherm meegenomen moet worden.

## v3.63.0 — Aanspreekvorm in de aanhef en melding bij reacties
Twee verbeteringen rond de offerte: een nette aanhef met aanspreekvorm, en een melding op het dashboard zodra een klant reageert.

### Wijzigingen
- Nieuw keuzeveld Aanspreekvorm per offerte in het Offerte-blok, naast Klanttype: heer, mevrouw, heer en mevrouw, familie, of zakelijk (geen naam). Opgeslagen in offerte_config, geen SQL.
- Nieuw invulveld {aanhef}. Zet in de inleiding "Geachte {aanhef}," en de app vult de aanspreekvorm plus de klantnaam in, bijvoorbeeld "Geachte heer Nacken,". Bij zakelijk wordt het "Geachte heer, mevrouw," zonder naam. Het veld werkt zowel in het Voorbeeld als in het echte document, want het loopt via dezelfde invulveld-functie. Laat je de aanspreekvorm leeg, dan komt alleen de kale klantnaam, precies zoals voorheen, dus geen verrassingen in bestaande offertes.
- Het veld {aanhef} staat ook in de kopieerbare invulvelden-lijst op de Offerteteksten-tab.
- Nieuw blok Reacties op offertes bovenaan het dashboard. Zodra een klant via de accordeerlink akkoord geeft, afwijst of een vraag stelt, verschijnt daar een regel met het project, de klant en wat er gebeurd is. Per regel een knop Openen (springt naar die calculatie en opent het Accordeerlink-venster) en een knop Gezien. Bovenin staat Alles gezien.
- Een reactie blijft in het blok staan tot je zelf op Gezien klikt. Komt er na het wegklikken een nieuwe vraag of reactie, dan verschijnt die opnieuw.
- Eenmalige Supabase-stap: de kolom gezien_op op offerte_accorderingen, die bijhoudt wat je al gezien hebt. Al uitgevoerd.

## v3.62.0 — Accorderen via een unieke link per offerte
Per offerte kun je nu een accordeerlink aanmaken. De klant opent die zonder in te loggen, ziet de volledige offerte read-only en geeft akkoord, wijst af of stelt een vraag. Dit vervangt het digitale ondertekenen in Yoobi.

### Wijzigingen
- Nieuwe knop Accordeerlink in het Offerte-blok onderaan de Calculatie-tab. Die legt een snapshot van het offertedocument vast (de offerte zoals die op dat moment is) en geeft een publieke link in de vorm ?accord=TOKEN. Een venster toont de link met een kopieerknop en de actuele status.
- Publieke accord-pagina in dezelfde index.html: staat ?accord=TOKEN in de URL, dan slaat de app het inloggen en het laden van de app volledig over en toont alleen de accord-pagina. De bevroren offerte wordt in een geïsoleerd iframe getoond, met eigen opmaak, dus net als de PDF en zonder botsing met de app. Logo en handtekening zitten al als data in het document, dus de weergave is zelfstandig.
- Drie acties voor de klant: Akkoord geven (naam verplicht plus een akkoord-vinkje met het bedrag en verwijzing naar de algemene voorwaarden; de calculatie springt op geaccepteerd), Afwijzen (naam plus reden; de calculatie springt op verloren) en Vraag stellen (een opmerking zonder de offerte af te sluiten; de link blijft geldig).
- Bij een definitieve reactie worden naam, tijdstip, IP-adres en de opmerking vastgelegd. Dat is de bewijslaag nu dit het ondertekenen vervangt.
- De klantkant praat uitsluitend met de Edge Function offerte-accord (draait met de service-sleutel, valt buiten RLS). De klant raakt de database nooit rechtstreeks. De anon-sleutel die de pagina meestuurt geeft geen tabeltoegang omdat de grants zijn ingetrokken.
- Linkbeheer toont per offerte de status: actief en wachtend, geaccordeerd door wie en wanneer, of afgewezen met reden. Eventuele vragen van de klant staan er onder. Met Nieuwe link maken vervang je een nog niet beantwoorde link; een al beantwoorde reactie blijft in het overzicht staan en vraagt eerst om bevestiging.
- Eenmalige Supabase-stappen: de SQL-migratie voor de tabel offerte_accorderingen en de Edge Function offerte-accord. Beide al uitgevoerd. Geen wijziging aan bestaande tabellen.

## v3.61.1 — Voorwaarden vullen de volledige pagina
De algemene voorwaarden in de doorlopende PDF stonden te klein op de pagina.

### Wijzigingen
- Oorzaak: de paginabeelden van de voorwaarden bevatten zelf al de marges van het officiële document, en daar kwam de print-marge van het printvenster (1,5 cm rondom, padding op .print-only) nog eens overheen. Dubbele marge, waardoor de voorwaarden klein in het midden stonden.
- Oplossing: voor de voorwaardenpagina's (.dpv-vw) wordt de horizontale print-marge opgeheven met negatieve marges van 1,5 cm links en rechts, zodat het beeld de volle paginabreedte pakt. De beeldhoogte is begrensd op 26,5 cm zodat een vol beeld nooit een lege vervolgpagina veroorzaakt. Het beeld staat gecentreerd.
- Alleen CSS; geen wijziging aan de logica of aan de losse documenten.


De offertemodule maakt nu in één keer een complete, doorlopende PDF: het offertedocument met de gekozen bijlagen en de algemene voorwaarden achter elkaar.

### Wijzigingen
- Nieuwe knop Offerte + bijlagen in het Offerte-blok onderaan de Calculatie-tab, naast Offertedocument en Voorbeeld. Functie printOfferteCompleet bouwt alles in één printArea en doet één window.print(), zodat de browser er via Opslaan als PDF één doorlopend document van maakt.
- Volgorde in de PDF: 1) het offertedocument, 2) de getekende kozijnen (indien aan en aanwezig), 3) de foto-bijlage (indien aan en aanwezig), 4) altijd de algemene voorwaarden. Tussen elk blok een paginabreuk.
- Twee schakelaars per offerte in het Offerte-blok: Getekende kozijnen en Foto-bijlage. Opgeslagen in calculaties.offerte_config (JSON), standaard aan. Geen SQL-migratie nodig.
- De algemene voorwaarden lopen mee als paginabeelden. De variant (consument of zakelijk) wordt automatisch gekozen op basis van het klanttype uit het Offerte-blok. Vereist dat de vier PNG-bestanden naast index.html in de repo staan: av-consument-1.png, av-consument-2.png, av-zakelijk-1.png, av-zakelijk-2.png (A4 op 150 dpi, officiële STAF-voorwaarden).
- De print-functies zijn opgesplitst in herbruikbare HTML-builders zonder gedragsverandering voor de losse documenten: _bouwOfferteDocHtml (uit printOfferteDocument), _bouwKozijnenHtml (uit printKozijnen) en _bouwFotoHtml (uit printFotoBijlage). De losse knoppen en de Archiveren-flow blijven exact hetzelfde werken.
- Geen Supabase-migratie en geen PDF-merge-library: alles loopt via de bestaande HTML-plus-window.print()-route. Werkt ook offline op de iPad zodra de beelden in de repo staan.
- De aankondiging van de bijlagen in het offertedocument zelf (sectie Bijlagen) blijft zoals in A4a; de werkelijke bijlagen zitten nu in de doorlopende PDF.


Het kostenoverzicht in het offertedocument is nagebouwd naar de vertrouwde Yoobi-offerte, plus drie kleinere correcties.

### Wijzigingen
- Geveluitsplitsing exact als Yoobi (bouwPrijsPerOnderdeel omgebouwd):
  - Projectnaam als kopregel bovenaan de tabel (.proj-row).
  - Per gevel staat elke onderdeel-regel als "Gevel | Onderdeel" met het onderdeel-subtotaal.
  - Daaronder een vetgedrukt gevel-subtotaal met de volledige gevelnaam (inclusief (straatzijde)/(voordeurzijde)), met een lijn erboven (.gevel-sub).
- Kolomkop toegevoegd: "Naam" links en "Totaal excl. BTW" rechts, met een lijn eronder (.kosten-kop).
- Eindtotalen in Yoobi-stijl (bouwBijkomendEnTotaal herschreven): bijkomende kosten (reis + zichtbare staart) lopen door in de lijst; de eindtotalen staan in een apart, rechts ingesprongen blok met een EUR-kolom (Totaal excl. BTW, BTW-percentage, Totaal incl. BTW). De rechts-uitlijning is via inline-style gezet zodat ze betrouwbaar werkt, ongeacht de algemene tabel-CSS.
- Interne regel "In de eenheidsprijzen verwerkt: Kleinschaligheidstoeslag" verwijderd uit de offerte; dit is interne calculatie-informatie en hoort niet in een klantofferte.
- Lijntjes om de blokken in het kostenoverzicht verwijderd; alleen de subtiele lijnen onder de kolomkop, boven de gevel-subtotalen en boven het eindtotaal blijven staan.
- Het kostenblok begint op een eigen pagina (page-break-before: always op .kosten-blok) zodat het altijd compleet bij elkaar staat in plaats van gesplitst over twee pagina's. Let op: test dit in Safari; de paginabreuk kan per print-engine verschillen.

## v3.60.2 — Strakkere offerte: strepen weg en nette pagina-doorloop
Twee laatste punten op het offertedocument: de strepen onder de koppen moesten weg, en de tekst sprong met grote witruimte naar nieuwe pagina's.

### Wijzigingen
- Alle strepen onder de koppen verwijderd binnen .off-doc (h2, h3 en h4 krijgen geen onderlijn meer). Het document is nu lijnloos, op de subtiele lijn boven de bijkomende kosten en boven het eindtotaal na.
- Pagina-doorloop verbeterd. De secties mochten voorheen niet over een paginagrens breken (page-break-inside: avoid), waardoor een hele sectie naar de volgende pagina schoof en er onderaan grote witruimte achterbleef. Binnen .off-doc breken secties nu wel (page-break-inside: auto), zodat de pagina volledig benut wordt en de tekst vloeiend doorloopt.
- Koppenbescherming: page-break-after: avoid op de koppen plus orphans/widows op de tekst zorgen dat een kop nooit alleen onderaan een pagina belandt; de kop schuift mee met zijn eerste regels naar de volgende pagina.
- Tabelrijen in het offertedocument breken niet doormidden over een paginagrens (page-break-inside: avoid op tr), en de kolomkop herhaalt bij een tabel die over twee pagina's loopt.
- Alleen het offertedocument is geraakt; de andere PDF's gebruiken hun eigen opmaak buiten .off-doc.

## v3.60.1 — Logo in offertedocument en rustige prijstabel
Drie punten op het offertedocument: het logo ontbrak, en de horizontale strepen in de prijstabel moesten weg.

### Wijzigingen
- Logo verscheen niet: printOfferteDocument laadde het via erneslogo.png uit de repo, maar dat bestand stond er niet (of onder een andere naam). Logo en handtekening zijn nu ingebakken in de code als centrale globale constanten LOGO_ERNES en HANDTEKENING_ERNES, vlak vóór de onderhoudsplan-functies, zodat alle print-functies erbij kunnen. De voorheen lokale LOGO_ERNES binnen _ohpBuildOfferteHTML is verwijderd; er is nu één bron voor beide. Er hoeven geen losse bestanden (erneslogo.png, handtekening.png) meer in de repo te staan.
- Prijstabel rustiger: de hele offerte-HTML zit in een wrapper div.off-doc. Daarop staat CSS die de tabelranden weghaalt. De horizontale strepen tussen de regels zijn weg; alleen een dunne lijn onder de kolomkop, boven de bijkomende kosten en boven het eindtotaal blijft staan. De randen rond het ondertekenvak blijven behouden.
- De andere PDF's (calculatie, meetstaat, kozijnen, onderhoudsplan, werkbon) zijn niet geraakt; de strepen-loze opmaak geldt alleen binnen .off-doc.

## v3.60.0 — Eigen offertenummering
De app deelt nu zelf offertenummers uit in de vorm JJ-NNN (bijvoorbeeld 26-009), met een per jaar oplopende teller en een instelbaar startnummer.

### Wijzigingen
- Offertenummer in de vorm JJ-NNN: tweecijferig jaartal, streepje, volgnummer met drie cijfers opgevuld met nullen. De teller telt per jaar op en reset elk nieuw jaar terug naar 1 (of naar het ingestelde startnummer voor dat jaar).
- Een calculatie krijgt zijn definitieve offertenummer pas op het moment dat het offertedocument voor het eerst wordt gegenereerd (_kenOfferteNummerToe), niet al bij het aanmaken. Zo blijven kladjes en proefberekeningen zonder nummer en blijft de reeks aaneengesloten. Eenmaal toegekend blijft het nummer vast in offerteConfig (offerteJaar + offerteNr), ook bij opnieuw genereren.
- Nieuwe sectie Offertenummering onder Instellingen met een instelbaar startnummer voor het huidige jaar (ondergrens; het eerstvolgende nummer wordt minimaal dit getal) en een uitgeschakeld info-veld dat toont welk nummer het volgende wordt. Bedoeld om bij de overstap vanuit Yoobi op een bestaande reeks aan te sluiten.
- Tellerstanden en startnummer staan in app_settings (data.settings.offerteTellers per jaar, data.settings.offerteStartNr). Geen Supabase-migratie nodig.
- Botsing-achtervang: kent _kenOfferteNummerToe een nummer toe dat al bij een andere calc in gebruik is (bijvoorbeeld door twee apparaten tegelijk), dan schuift de teller door naar het eerstvolgende vrije nummer en toont een toast-melding. Bewuste keuze voor de eenvoudige aanpak passend bij eenmansgebruik, in plaats van een aparte atomair-ophogende tellertabel.
- De oude noodgreep (volgnummer afgeleid van een hash van het calc-id, vorm JJ-NNNN-V) is vervangen.

## v3.59.2 — Fix: offertedocument opende niet (LOGO_ERNES)
Het offertedocument (v3.59.0) deed niets, niet via de knop Offertedocument en niet via het Archiveren-venster. De console toonde een ReferenceError: LOGO_ERNES is not defined.

### Wijzigingen
- Oorzaak: printOfferteDocument gebruikte LOGO_ERNES voor het briefhoofd, maar die constante is lokaal gedefinieerd binnen _ohpBuildOfferteHTML en daardoor niet bereikbaar vanuit andere functies. De code wierp daardoor een fout vóór window.print, zodat er nooit een printvenster opende. De Archiveren-flow rondde zichzelf wel af (vandaar de melding 1 PDF aangeboden), maar er was niets te zien.
- Oplossing: het briefhoofd laadt het logo nu via src="erneslogo.png" uit de repo, met dezelfde onerror-fallback als de handtekening (src="handtekening.png"). Geen herhaling van de base64-string, geen scope-afhankelijkheid. Beide afbeeldingen laden mee bij het printen.
- Vereist dat erneslogo.png en handtekening.png naast index.html in de repo staan (erneslogo.png stond er al).

## v3.59.1 — Fix: offertedocument in Archiveren
Het offertedocument (v3.59.0) liet zich wel los printen via de knop, maar bleef hangen wanneer het via het Archiveren-venster werd gekozen: er werd een document aangekondigd en vervolgens gebeurde er niets.

### Wijzigingen
- Oorzaak: printOfferteDocument had een extra wachtstap (Promise.all op het laden van de afbeeldingen in printArea) voordat window.print werd aangeroepen. Het Archiveren-venster wacht zelf al op het afterprint-event om naar het volgende document te gaan; die twee mechanismen botsten, waardoor het printvenster niet of te laat opende.
- Oplossing: de wachtstap is verwijderd. printOfferteDocument roept nu direct window.print() aan, net als printCalc, printMeetstaat en _ohpPrint. Het logo is een data-URI (meteen beschikbaar) en de handtekening is een klein PNG-bestand dat ruim op tijd meelaadt; na de eerste keer staat het in de browsercache.

## v3.59.0 — Het offertedocument
Brok A4a van de offertemodule. De generator die van de calculatie en de gekozen teksten een compleet, vormgegeven offertedocument maakt in de Ernes-huisstijl.

### Wijzigingen
- Nieuwe functie printOfferteDocument bouwt het hele offertedocument: briefhoofd met logo en bedrijfsgegevens, klantblok, automatisch offertenummer (vorm JJ-NNNN-V), datum, alle ingeschakelde teksten uit het offerte-blok in documentvolgorde met hun koppen en ingevulde invulvelden, de prijsopgave op de juiste plek, het ondertekenblok met handtekening en de slotzin. Knop Offertedocument staat in het offerte-blok onderaan de Calculatie-tab, naast Voorbeeld.
- Prijsweergave per offerte instelbaar met een nieuwe schakelaar in het offerte-blok: per onderdeel (subtotalen per onderdeel onder de hoofdgroep, Nacken-stijl) of regels (elke regel met hoeveelheid, eenheidsprijs en regeltotaal, Yoobi-stijl). Onder beide weergaven volgen de bijkomende kosten (reis en zichtbare staartposten) en het eindtotaal met BTW.
- Gedeelde rekenkern _berekenOfferteCijfers afgesplitst uit de oude printOfferteYoobi. Zowel het nieuwe offertedocument als de Yoobi-export gebruiken nu deze ene functie, met de verstopte toeslagen proportioneel over de regels verdeeld en eenheidsprijzen naar boven afgerond op een cent. Daardoor zijn de eindbedragen van document en export per definitie identiek.
- Het ondertekenblok toont de handtekening uit handtekening.png (naast index.html in de repo). Ontbreekt dat bestand, dan blijft het vak netjes leeg. De print wacht op het laden van logo en handtekening voordat de printdialoog opent.
- In het Archiveren-venster is de oude optie Offerte (Yoobi) vervangen door twee aparte opties: Offertedocument (het nieuwe document) en Offerte (Yoobi-export) voor de facturatie-workflow. De losse functie printOfferteYoobi blijft ongewijzigd bestaan.
- Offertenummer-helper _offerteNummer: jaar uit de offertedatum plus volgnummer (uit offerteConfig of een stabiele waarde uit het calc-id) plus versie.
- Print via de browser (Opslaan als PDF), zelfde mechanisme als de andere documenten; gebruikt het bestaande printArea met de print-CSS, aangevuld met offerte-specifieke opmaak.
- Bijlagen (getekende kozijnen, foto-bijlage, algemene voorwaarden consument/zakelijk) en het samenvoegen tot één doorlopend PDF volgen in brok A4b.
- Geen Supabase-migratie nodig; bouwt op offerte_teksten en offerte_config uit eerdere brokken.

## v3.58.0 — Offerte-blok in de calculatie
Brok A3 van de offertemodule. Onderaan de Calculatie-tab stel je per offerte de teksten en instellingen samen; de generator (brok A4) maakt er straks het document van.

### Wijzigingen
- Uitklapbaar blok "📄 Offerte" onderaan de Calculatie-tab, onder de totalen. Instellingenrij met klanttype (consument/zakelijk, stuurt de garantietekst en straks de AV-bijlage), offertedatum (standaard vandaag), geldig-tot (springt bij wijzigen van de offertedatum opnieuw op +30 dagen, blijft daarna vrij aanpasbaar) en garantiejaren.
- Per tekstsectie, in documentvolgorde: aan/uit-vinkje, variantkeuze uit de bibliotheek en de tekst direct zichtbaar in een tekstvak. Aanpassen maakt er een offerte-eigen tekst van met een geel "✎ aangepast"-label en een knop ↺ Bibliotheek om terug te keren; ongewijzigde teksten volgen de bibliotheek live. Werkzaamheden is stapelbaar: + Blok voegt blokken toe, × haalt ze weg (minimaal één blijft staan).
- Voorbeeld-venster (👁 Voorbeeld, ook bij vergrendelde calculatie te openen): alle gekozen teksten met de documentkoppen en echt gevulde invulvelden. {totaal_incl} komt uit de centrale archief-berekening (respecteert de settings-snapshot van vergrendelde calculaties), {werkdagen} is het factureerbare aantal, datums in lang NL-formaat. Auto-secties staan als grijze placeholders ertussen.
- Opslag in calculaties.offerte_config (JSON) via een gerichte, gedebouncede update van alleen dat veld. De kolom is bewust niet opgenomen in _mapCalcHeaderToDB, zodat een header-save nooit een verse offerte-config kan overschrijven (zelfde principe als totaal_offerte_origineel). De header-mapper leest de kolom wel mee.
- Een vergrendelde calculatie zet ook het offerte-blok op slot via de bestaande lock-CSS; alleen de Voorbeeld-knop blijft werken.
- Geen Supabase-migratie nodig; de kolom offerte_config bestaat sinds brok A1.

## v3.57.0 — Tab Offerteteksten: de tekstenbibliotheek van de offertemodule
Brok A2 van de offertemodule. Een eigen tab met alle vaste offerteteksten als bibliotheek, in de volgorde van het offertedocument.

### Wijzigingen
- Nieuwe tab Offerteteksten naast de andere bibliotheken. De zestien tekstsecties staan in documentvolgorde, elk uitklapbaar, met de documentkop erbij (bv. "Wat zijn onze bevindingen?"). De automatisch gegenereerde delen (briefhoofd, prijsopgave, ondertekenblok, bijlagenlijst) staan als grijze regels ertussen, zodat de complete documentopbouw zichtbaar is.
- Per sectie meerdere varianten: naam, volgorde (pijltjes; de sectie hernummert in stappen van 10) en de tekst in een ruim tekstvak. Wijzigingen worden direct bij het verlaten van een veld opgeslagen, zonder re-render zodat de cursor blijft staan. Toevoegen per sectie met + Variant, verwijderen met bevestiging. De open/dicht-stand van de secties blijft staan tijdens het werken.
- Invulvelden-hulplijst bovenin: {klant}, {project}, {werkdagen}, {totaal_incl}, {geldig_tot}, {opnamedatum} en {garantiejaren} als knoppen, tik om te kopiëren. De generator (brok A4) vult ze straks vanuit de calculatie.
- Sectieregister OFFERTE_SECTIES als vaste constante in de code (code, naam, documentkop, type tekst/auto, stapelbaar). Brok A3 (offerte-blok in de calculatie) en A4 (generator) bouwen hierop voort. De sectie werkzaamheden is stapelbaar: daar kunnen per offerte meerdere blokken tegelijk in.
- Offerteteksten laden mee bij het opstarten, net als de andere bibliotheken, en vallen buiten de localStorage-herstelroute.
- Foutmeldingen bij opslaan, bijwerken en verwijderen tonen de werkelijke Supabase-fout in de toast.
- Vereist de SQL-migratie van brok A1 (tabel offerte_teksten, kolom offerte_config op calculaties), gedraaid op 12 juni 2026.

## v3.56.2 — Dashboard rekent nu altijd met de meetstaat
De archief-berekening deed de meetstaat-som niet zelf en rekende daardoor met verouderde regel-hoeveelheden. Nu doet zij eerst dezelfde som als de calculatie-kaart.

### Wijzigingen
- De meetstaat is de bron van de regel-hoeveelheden, maar die som werd alleen voor de actieve calculatie gezet bij het renderen van de Calculatie-tab. Het dashboard, de bedragen-cache en het bevriezen bij gereedmelden gebruikten daardoor de kale hoeveelheden uit de database. Bij een net via kozijnen en meetstaat opgebouwde calculatie (zoals Nacken 13) toonde de lijst zo € 2.069,78 waar de kaart terecht € 11.751,71 zegt.
- De archief-berekening doet nu als eerste stap zelf de meetstaat-som per regel, in het geheugen en zonder database-writes, met exact dezelfde rijformule als de kaart (stuk, m¹ met één of twee maten, m², inclusief factor). Regels zonder meetstaat-rijen behouden hun handmatige hoeveelheid.
- Dit corrigeert alle plekken die op deze route leunen: het lijstbedrag voor geopende calculaties, het zelfherstel van de cache, het cachen bij wijzigen en vergrendelen, het bevriezen van het oorspronkelijke offertebedrag en het scenario-blok.
- Lijstbedragen herstellen zichzelf zodra je de calculatie één keer opent. Is een calculatie met te lage hoeveelheden gereed gemeld, zet de status dan even op Concept en terug zodat het bevroren offertebedrag opnieuw correct wordt vastgelegd; de instellingen-snapshot wordt daarbij opnieuw met de huidige tarieven gezet.
- Geen Supabase-migratie nodig.

---

## v3.56.1 — Lijst en calculatie rekenen weer hetzelfde
Het bedrag op het dashboard kon afwijken van het totaal in de calculatie zelf. De oude archief-rekenroute is regel voor regel gelijkgetrokken met de kaart.

### Wijzigingen
- Het dashboard gebruikte voor geopende calculaties (en voor het cachen van het lijstbedrag) een oude, parallelle berekening die niet was meegegroeid met de calculatie-kaart. Daardoor kon de lijst bijvoorbeeld € 3.372,15 tonen waar de calculatie € 2.737,01 zegt. De calculatie had altijd gelijk; het lijstbedrag was fout.
- Gelijkgetrokken: toeslag-uren met "telt in werkdagen" (zoals de kleinschaligheids- en klimtoeslag) tellen nu ook in het archief mee in de werkelijke werkdagen, zodat er geen afrondingstoeslag meer bij komt die de calculatie terecht niet rekent.
- Gelijkgetrokken: de rayon-regeling. Binnen het rayon kosten reisuren niets, alleen de kilometers tellen.
- Gelijkgetrokken: procent-staartposten rekenen over de arbeid zonder afrondingstoeslag, precies zoals de kaart, en de grondslag "subtotaal" (verkoopwaarde) wordt nu ook in het archief ondersteund.
- Zelfherstel: bij het openen van een calculatie wordt het juiste totaal stil teruggeschreven naar de lijst. Foute lijstbedragen genezen dus vanzelf zodra je de calculatie een keer opent; ook een aan/uit-vinkje of statuswissel schrijft het juiste bedrag.
- Het bevroren "oorspronkelijke offertebedrag" van vergrendelde calculaties blijft bewust ongemoeid. Wil je dat voor een bestaande calculatie corrigeren, zet de status even op Concept en daarna terug; let op dat de instellingen-snapshot dan opnieuw met de huidige tarieven wordt gezet.
- In de code staat nu een duidelijke waarschuwing dat de kaart en de archieffunctie synchroon gehouden moeten worden bij toekomstige formule-wijzigingen.
- Geen Supabase-migratie nodig.

---

## v3.56.0 — Navigatiebalk blijft bovenin staan
De tabbalk plakt nu bovenaan het scherm, zodat je vanuit een lange lijst altijd direct van tab kunt wisselen.

### Wijzigingen
- De navigatiebalk (Dashboard tot en met Instellingen) blijft bij het scrollen bovenaan staan. De koptekst met het logo scrolt gewoon weg, alleen de tabbalk plakt.
- De balk ligt boven de pagina-inhoud maar onder vensters, het cijfertoetsenbord en meldingen, dus die blijven werken zoals je gewend bent.
- Automatisch scrollen naar een veld houdt rekening met de hoogte van de balk, zodat het doel niet half onder de balk verdwijnt.
- Op een smal scherm kun je de balk zelf nog steeds horizontaal schuiven.
- Geen Supabase-migratie nodig.

---

## v3.55.0 — Kozijnen-PDF met volledige onderbouwing
De kozijnen-bijlage laat nu dezelfde onderbouwing zien als de tekenaar: uitsplitsing van de meters, deurnamen met m² en de loze onderdorpel.

### Wijzigingen
- Onder elk kozijn in de PDF staat de uitsplitsing van de strekkende meters, bijvoorbeeld "42,17 m¹ (frame 12,37 + tussenwerk 8,33 + ramen 21,47)". Posten die nul zijn worden weggelaten en de roeden van v3.54.0 lopen er gewoon in mee.
- Elke deur of elk paneel krijgt een eigen regel met naam en oppervlak, dus "Geveldeur transparant: 3,42 m²" in plaats van een kaal getal. Een nog niet gekoppelde vulling heet "Vulling". Dit werkt meteen voor alle bestaande tekeningen, want de namen zitten al in de opslag.
- Heeft het kozijn een loze onderdorpel, dan staat dat als grijze vermelding achter de meters, net als in de voet van de tekenaar.
- De uitsplitsing wordt vanaf nu bij Klaar in de tekening bewaard (veld `m1Delen` in de tekening-JSON). Tekeningen van vóór deze versie tonen in de PDF het totaal zoals voorheen, tot je ze een keer opent en op Klaar tikt.
- Het overzicht "Getekende kozijnen" in de app blijft bewust compact: thumbnail, naam en totaal.
- Geen Supabase-migratie nodig.

---

## v3.54.0 — Roeden in de kozijn-tekenaar
Een raam met ruitjes teken je nu echt zo: stel per vak in hoeveel ruitjes het raam breed en hoog is en de roeden tellen mee in de strekkende meters.

### Wijzigingen
- Tik een vak aan en stel bij "Roeden · ruitjes" met de plus- en min-knoppen in hoeveel ruitjes het raam breed en hoog is, bijvoorbeeld 2 breed × 3 hoog (= 6 ruitjes, dus 1 staande en 2 liggende roeden, maximaal 8×8). Terug naar 1×1 haalt de roeden er weer af.
- De roeden komen als dunne lijntjes in het vak te staan, duidelijk dunner dan een tussenstijl of tussendorpel, zodat je het verschil in één oogopslag ziet.
- De strekkende meters van de roeden tellen mee in het totaal dat bij Klaar in de regel landt. In de voet staat de opsplitsing nu als frame + tussenwerk + ramen + roeden.
- De lengtes kloppen ook in schuine en boog-vakken: elke roede wordt als werkelijke koorde op de vak-vorm geknipt, met dezelfde rekenwijze als de deellijnen.
- Roeden gaan vanzelf mee bij Dupliceren en bij het kopiëren naar een andere gevel, en zijn zichtbaar op de mini-tekening op de meetstaat-regel, in het overzicht "Getekende kozijnen" en in de kozijnen-PDF, die allemaal dezelfde render delen.
- Op een vulling (dicht paneel) kun je geen roeden zetten; het ronde raam houdt zijn eigen kruis- en spaken-indeling. Bestaande tekeningen blijven ongewijzigd.
- Techniek: de ruitjesverdeling wordt als `ro: { k, r }` op de vak-node in de tekening-JSON bewaard; bij 1×1 verdwijnt het veld weer. Geen Supabase-migratie nodig.

---

## v3.53.0 — Loze onderdorpel in de kozijn-tekenaar
Een deurkozijn zonder houten onderdorpel: tik op de onderrand van het frame en hij telt niet meer mee.

### Wijzigingen
- Tik in de tekenaar op de onderdorpel van het frame om te wisselen tussen kozijnhout en loos. Een korte melding bevestigt de wissel. In markeer-modus blijft een tik onderaan gewoon een gebrek-stip plaatsen.
- Een loze dorpel wordt getekend als een dun grijs stippellijntje, in dezelfde stijl als de loze stijl bij een verticale deellijn (v3.46.0).
- De breedte van de onderrand telt niet mee in de frame-m¹. Dat werkt bij rechthoek, schuin enkel, schuin punt en boog; bij rond bestaat er geen onderdorpel. Achter de omtrek-regel in de tekenaar-voet staat "loze onderdorpel" als geheugensteun.
- De instelling wordt in de tekening opgeslagen en gaat vanzelf mee bij Dupliceren en bij het kopiëren naar een andere gevel (v3.52.0).
- De stippellijn is ook zichtbaar op de mini-tekening op de meetstaat-regel, in het overzicht "Getekende kozijnen" en in de kozijnen-PDF, die allemaal dezelfde render delen.
- Bestaande tekeningen blijven ongewijzigd (houten dorpel) tot je de onderrand aantikt.
- Techniek: de geometrie levert naast de gesloten contour nu ook een open variant zonder ondersegment (`dOpen`) plus het dorpel-segment zelf; de tik-zone is een brede transparante lijn over de onderrand, naar het patroon van de deellijn-tikzones. Geen Supabase-migratie nodig.

---

## v3.52.0 — Getekend kozijn kopiëren naar de gevel waar je mee bezig bent
Een kopieer-knopje op de tegels in "Getekende kozijnen", dat een kozijnmodel in één tik overzet naar het actieve onderdeel.

### Wijzigingen
- Op elke tegel in het overzicht "Getekende kozijnen" staat rechtsboven een blauw ⧉-knopje. Tikken kopieert het kozijn naar het onderdeel waar je mee bezig bent, zonder dialoogjes.
- Het actieve onderdeel wordt bepaald via de onderste handmatige meetstaat-rij, hetzelfde onthouden-principe dat + Regel al gebruikt. Automatische vulling-rijen tellen daarbij niet als context.
- Binnen dat onderdeel zoekt de app de calc-regel met dezelfde naam als waar het bron-kozijn aan hangt en hangt de kopie daaraan. Een melding bevestigt waar de kopie geland is ("Kozijn gekopieerd naar Zuidgevel · Gevelkozijnen en -ramen").
- De kopie is een eigen exemplaar (losse tekening): naam, vorm, maten, indeling en ramen gaan mee. Gebrek-stippen gaan bewust niet mee; die documenteren het exemplaar, niet het model. Voor een kopie mét gebreken binnen dezelfde regel bestaat Dupliceren in de tekenaar.
- Aantal en factor van de nieuwe regel beginnen op 1.
- Vulling-koppelingen (deuren, panelen) worden per vak op regelnaam hergekoppeld binnen het doel-onderdeel. Is daar geen regel met die naam, dan komt het vak op "nog koppelen" te staan, zichtbaar in de tekenaar.
- Heeft het doel-onderdeel geen calc-regel met de naam van de bron-regel, dan verschijnt een melding met de aanwijzing om die eerst toe te voegen (het blauwe ⧉ op de onderdeel-balk in de Calculatie-tab verspreidt een regel naar andere onderdelen). Er wordt dan niets gekopieerd.
- Bij een vergrendelde offerte wordt het knopje niet getoond.
- Geen Supabase-migratie nodig.

---

## v3.51.1 — Project-totaal per regel-type toont nu alle regel-types
Regel-types die maar in één onderdeel voorkwamen, vielen weg uit het project-totaal. Nu staan ze er allemaal.

### Wijzigingen
- Het overzicht "Project-totaal per regel-type" onderaan de meetstaat toonde alleen regel-types die over meer dan één calc-regel verspreid waren. Een post die maar in één gevel of kamer voorkwam (een hekje, een losse deur) verscheen er niet, terwijl je die voor de materiaal-bestelling net zo goed nodig hebt.
- Het filter is verwijderd. Alle regel-types staan nu in het project-totaal, ongeacht in hoeveel onderdelen ze voorkomen.
- De volgorde is grootste posten eerst (meeste regels), daarbinnen alfabetisch op naam, zodat het overzicht stabiel en leesbaar blijft.
- Geen Supabase-migratie nodig.

---

## v3.51.0 — Aantal in de kozijn-tekenaar, plus een fix op de vulling
Een aantal-veld in de tekenaar voor identieke kozijnen, en de vulling-m² schaalt nu correct mee.

### Wijzigingen
- Onderaan in de kozijn-tekenaar, bij de totalen, staat nu een veld Aantal. Geef je daar een getal groter dan 1 op, dan telt dit kozijn zo vaak mee zonder dat je het hoeft te dupliceren.
- De totalen onder de tekening tonen bij een aantal groter dan 1 zowel het per-stuk-getal als het totaal (×N), voor de omtrek (m¹) en voor de vulling (m²).
- Het aantal wordt opgeslagen op de meetstaat-regel van de tekening (het bestaande aantal-veld) en pas vastgelegd bij Klaar, net als de naam en de maten.

### Fix
- De m² van een vulling (deur of paneel) schaalde nog niet mee met het aantal en de factor van het kozijn, terwijl de omtrek dat al wel deed (lengte × aantal × factor). Daardoor telde een getekende deur die meerdere keren voorkwam maar als één deur in de m². Vanaf nu vermenigvuldigt de vulling-m² ook met aantal en factor.
- **Let op voor bestaande calculaties:** staat er in een offerte een getekend kozijn met een vulling op een aantal groter dan 1, dan wordt de vulling-m² nu hoger en correct. Loop zulke calculaties na als je ze nog gebruikt.
- Geen Supabase-migratie nodig. Aantal en factor zijn bestaande kolommen op de meetstaat.

---

## v3.50.2 — Materiaal-bedrag per bewerkingsregel zichtbaar
Het totale materiaal-bedrag per stap staat nu in beeld, zodat je kunt zien dat het meeschaalt met het percentage.

### Wijzigingen
- In het grijze regeltje onder elke bewerking in een calc-regel staat nu naast de totale uren ook het totale materiaal-bedrag (verkoop) voor die stap, in blauw.
- Beide grootheden zijn met het percentage en de hoeveelheid van de regel verrekend. Een stap op 25% toont dus een kwart van de uren en een kwart van het materiaal.
- Bij een stap zonder gekoppeld materiaal verschijnt het materiaal-bedrag niet, het regeltje blijft dan zoals het was.
- De berekening zelf is niet aangeraakt. Het materiaal schaalde altijd al correct mee, zowel in de offerteprijs (`calcSnapshotStep`) als in het te bestellen verbruik op de werkbon (`_aggregeerMateriaalVerbruik`). Dit maakt het alleen zichtbaar ter controle.
- Geen Supabase-migratie nodig.

---

## v3.50.1 — Meetstaat-tabel smaller op een breed scherm
De getalkolommen in de meetstaat rekten op een breed scherm onnodig uit. De tabel heeft nu een vaste kolom-layout.

### Wijzigingen
- De meetstaat-tabel kreeg een vaste kolom-layout (table-layout: fixed). De kolommen b, h, aantal en factor hebben nu krappe, afgemeten breedtes in plaats van mee te rekken met het scherm.
- De vrijgekomen ruimte gaat naar de kolommen calc-regel, omschrijving en opmerking, waar bredere velden wel nut hebben.
- De kaartweergave op een staande iPad of telefoon blijft ongewijzigd. Die zit in een eigen stuk opmaak voor smalle schermen en is niet aangeraakt.
- Geen Supabase-migratie nodig.

---

## v3.50.0 — Calc-regel dupliceren
Een ⎘-knop op elke calc-regel, om de regel met het complete verfsysteem in één keer te kopiëren binnen hetzelfde onderdeel.

### Wijzigingen
- Op elke regel in de calculatie staat nu naast het rode verwijderkruisje een knop ⎘. Die maakt een volledige kopie van de regel met het hele verfsysteem eronder: alle bewerkingen met hun percentages, dezelfde ondergrond, eenheid, toeslag-percentage en de hoeveelheid. De naam krijgt (kopie) erachter.
- De kopie komt direct achter het origineel te staan in hetzelfde onderdeel, zodat je hem meteen terugvindt.
- De meetstaat gaat bewust niet mee. De kopie staat met de hoeveelheid van het origineel als handmatig getal en je vult de meting van de kopie zelf opnieuw in. Past bij de praktijk waarin je dezelfde opbouw voor een andere plek met andere maten neerzet.
- Een vergrendelde offerte blijft ongemoeid: in een verzonden of geaccepteerde calculatie staat de knop net als de andere knoppen op slot.
- Techniek: `dupRegel()` hergebruikt `_insertRegelDB()` (parent-regel plus de stappen-snapshot), exact zoals `dupCalc()` dat doet. De kopie krijgt een volgorde tussen het origineel en de volgende regel in. Geen Supabase-migratie nodig.

---

## v3.49.2 — Wis-toets met een duidelijk symbool
De wis-toets op het cijferblok toonde op de iPad geen icoon. Hij heeft nu een gewoon ⌫-symbool dat altijd zichtbaar is.

### Wijzigingen
- De wis-toets van het cijferblok gebruikt nu het Unicode-teken ⌫ in plaats van een icoon uit het icoon-lettertype. Op de iPad laadde dat lettertype niet, waardoor de toets leeg leek. Het ⌫-teken werkt zonder extra lettertype.
- Geen Supabase-migratie nodig.

---

## v3.49.1 — Verwijderknop bij kozijnen weer in beeld
Het rode kruisje om een meetregel te verwijderen staat nu links op een vaste plek, zodat een brede kozijn-miniatuur het niet meer uit beeld duwt.

### Wijzigingen
- In de meetstaat staat het verwijder-kruisje nu links in de actie-kolom, vóór het potlood of de kozijn-miniatuur. Daardoor blijft het altijd zichtbaar, ook bij een breed kozijn.
- Voorheen stond het kruisje rechts naast de miniatuur; bij een brede tekening viel het buiten de kolom en kon je de regel niet verwijderen.
- De automatische regels (auto) houden zoals altijd geen knoppen, want die worden uit de kozijntekeningen bijgehouden.
- Geen Supabase-migratie nodig.

---

## v3.49.0 — Min-knop op het cijferblok
Een ±-knop bij aantal en factor, zodat je een kozijn kunt aftrekken van een gevel of binnenwand.

### Wijzigingen
- Het cijferblok heeft nu een ±-knop, die alleen verschijnt bij de velden aantal en factor in de meetstaat. Tik na het intikken van het getal om de waarde negatief te maken; nog een tik maakt hem weer positief.
- Een negatieve aantal of factor maakt het rijtotaal negatief en trekt zo van het totaal af. De praktijk: maak een aparte regel voor het kozijn, vul breedte en hoogte positief in en zet het aantal op -1 (of -2, -3 bij meerdere gelijke kozijnen).
- Bij breedte, hoogte en de kozijn-maatvelden blijft de knop bewust weg, want een negatieve maat hoort daar niet.
- Op de Mac met fysiek toetsenbord kun je in deze velden nu ook gewoon een minteken typen.
- Techniek: het cijferblok zet een `np-signon` klasse op het raster bij velden met `data-np-sign`; de ±-toets wisselt het leidende minteken op de waarde. De meetstaat-rekenregel en de Supabase-mapping rekenen al met negatieve waarden door, dus geen migratie nodig.

---

## v3.48.0 — Verfsystemen dupliceren
Een Dupliceren-knop op elke verfsysteem-kaart, om snel een variant te maken zonder het origineel te raken.

### Wijzigingen
- Op elke verfsysteem-kaart staat nu naast Bewerken en Verwijderen een knop Dupliceren.
- Dupliceren maakt een volledige kopie van het systeem: alle stappen met hun percentages, dezelfde ondergrond, eenheid en notities. De naam krijgt (kopie) erachter.
- De kopie opent meteen in het bewerk-venster, zodat je hem direct kunt aanpassen (bijvoorbeeld een laag eraf halen of een andere ondergrond kiezen).
- Het is een echt nieuw systeem in de bibliotheek met eigen regels in Supabase, dus wat je aan de kopie verandert laat het origineel ongemoeid.
- Techniek: `dupliceerSysteem()` hergebruikt `_insertVerfsysteemDB()` (parent plus stappen) en daarna `editSystem()` op het nieuwe id. Geen Supabase-migratie nodig.

---

## v3.47.1 — Cijferblok loopt door naar een nieuwe meetregel
Kleine uitbreiding op het cijferblok van v3.47.0, na de praktijktest op de steiger.

### Wijzigingen
- Volgende op de factor van de láátste meetregel maakt nu automatisch een nieuwe regel aan en zet het cijferblok meteen in de breedte van die nieuwe regel. Zo kun je regel na regel wegtikken zonder tussendoor op "+ Regel" te drukken.
- Dit gebeurt alleen als de laatste regel gevuld is (breedte of hoogte groter dan nul). Is de regel leeg, dan sluit het blok gewoon, zodat er geen lege regels ontstaan als je klaar bent.
- Tussen bestaande regels sprong Volgende al door (van de factor van een regel naar de breedte van de volgende). Dit gedrag is ongewijzigd; alleen het einde van de laatste regel is nieuw.
- In de kozijntekenaar blijft Volgende binnen de maatvelden; daar wordt uiteraard geen meetregel aangemaakt.
- Techniek: de bestaande functie `addMeetstaat()` wordt hergebruikt (die voegt de regel toe, rendert opnieuw en focust de breedte van de nieuwe regel), waardoor het cijferblok vanzelf weer opkomt. Geen Supabase-migratie nodig.

---

## v3.47.0 — Eigen cijferblok voor het steigerwerk
Een eigen numeriek toetsenbord onder de meetstaat- en kozijn-maatvelden, zodat invoeren op de iPad op de steiger sneller en handschoen-vriendelijk wordt.

### Wijzigingen
- De velden breedte, hoogte, aantal en factor in de meetstaat, en alle kozijn-maatvelden, openen voortaan een eigen cijferblok. Het iPad-toetsenbord blijft uit (via `inputmode="none"`); het veld blijft wel aanklikbaar.
- Het blok is een vaste balk onderaan het scherm met grote knoppen 0 tot 9, een wis-toets en een Volgende-toets. De pagina schuift zo dat het actieve veld zichtbaar blijft boven de balk.
- Knopindeling op verzoek: de Volgende-toets (enter) staat groot rechtsonder, waar hij vertrouwd aanvoelt, en bevestigt de waarde plus springt naar het volgende veld. De wis-toets staat rechtsboven, ver van Volgende, zodat ze niet verwisseld worden. Aan het einde van de reeks sluit het blok vanzelf.
- De factor is een decimaal veld en krijgt een komma-toets (linksonder); de hele getallen (breedte, hoogte, aantal, kozijn-maten) krijgen die niet. Een komma wordt intern omgerekend naar een punt, zodat de berekening blijft kloppen. De factor wordt ook met een komma getoond.
- Het eerste cijfer dat je intikt vervangt de bestaande waarde (zoals een rekenmachine); daarna typt het verder. Buiten het veld tikken of op Klaar drukken sluit het blok.
- Op de Mac met een fysiek toetsenbord blijft normaal typen werken; letters worden in deze numerieke velden geweerd, en Enter/Tab blijven door de velden lopen zoals voorheen.
- Techniek: de invoervelden zijn van `type="number"` naar `type="text"` gegaan (nodig voor de komma-weergave en betrouwbaar cursorgedrag op iOS); de invoer wordt komma-tolerant ingelezen via nieuwe helpers `_npFloat` en `_npInt`. Het bijwerken van een meetstaat-veld bouwt de tabel niet opnieuw op, dus de velden blijven onder het blok staan. Geen Supabase-migratie nodig.

---

## v3.46.3 — Foto-bijlage: lege beginpagina nu echt opgelost
De aanpassing in v3.46.1 loste de lege eerste pagina niet volledig op. Deze versie pakt de oorzaak goed aan.

### Wijzigingen
- Oorzaak: ook na v3.46.1 had het fotoblok een opmaak met een harde "niet over een paginarand breken". Daardoor sprong het hele blok naar pagina twee als het naast de kop niet in één keer paste, en bleef pagina één leeg op de kop na.
- Het fotoblok gebruikt nu dezelfde tabel-opmaak als de meetstaat- en calculatie-PDF: de tabel mag tussen de rijen breken, terwijl een rij (en dus een foto) als geheel bij elkaar blijft. Die opmaak breekt in alle browsers betrouwbaar over pagina's, ook bij printen vanaf de iPad.
- Gevolg: de foto's beginnen onder de kop op pagina één en vullen de pagina's netjes; een foto wordt nooit over een paginarand gesneden. De genummerde stippen en de genummerde notitie-lijst van v3.46.2 blijven ongewijzigd.
- Let op bij het testen: ververs de app na het uploaden hard (browsercache), anders draait nog de oude versie. Dat verklaarde mogelijk ook waarom de vorige fix "niets leek te doen".
- Alleen de foto-bijlage is geraakt; de rekenkern en de andere PDF's blijven ongemoeid. Geen Supabase-migratie nodig.

---

## v3.46.2 — Genummerde gebreken op de foto-bijlage
De gebrek-stippen op de foto's stonden zonder nummer, waardoor de notities eronder los van de stippen kwamen te staan. Nu zijn ze, net als bij de getekende kozijnen, genummerd en gekoppeld.

### Wijzigingen
- Elke gebrek-stip op een foto krijgt een nummer in de cirkel (wit cijfer), in dezelfde volgorde als geplaatst.
- Onder elke foto staat een genummerde lijst met per stip het gebrek en de notitie. De nummers komen overeen met de stippen op de foto, dus je ziet meteen welke tekst bij welke plek hoort.
- De algemene foto-opmerking staat nu apart als bijschrift, los van de gebrek-notities. Eerder werden ze samengevoegd tot één regel, waardoor de tekst rommelig en losgezongen onder de foto stond.
- Stippen en lijst delen dezelfde kleur per gebrek-soort en dezelfde nummering, gelijk aan de getekende-kozijnen-PDF.
- Alleen de foto-bijlage is geraakt; de rekenkern en de andere PDF's blijven ongemoeid. Geen Supabase-migratie nodig.

---

## v3.46.1 — Fix: foto-bijlage zonder lege beginpagina
De geprinte foto-bijlage begon soms met een lege eerste pagina (alleen de kop en de legenda), waarna de foto's pas op pagina twee kwamen.

### Wijzigingen
- Oorzaak: het fotoblok was een raster met een harde "niet over een paginarand breken". Samen met de kop op pagina één was dat blok te hoog, dus sprong het in z'n geheel naar pagina twee en bleef pagina één leeg achter.
- De foto's lopen nu door onder de kop in een doorlopende twee-koloms opmaak. Elke foto blijft heel (wordt niet over een paginarand gesneden), maar de pagina's vullen zich gewoon op. Geen lege beginpagina meer.
- Deze opmaak (inline-block in plaats van CSS-raster) breekt betrouwbaarder over pagina's, ook bij het printen vanaf de iPad.
- Alleen de foto-bijlage is geraakt; de andere PDF's en de rekenkern blijven ongemoeid. Geen Supabase-migratie nodig.

---

## v3.46.0 — Loze stijl: twee vleugels zonder middenstijl
Bij dubbele openslaande ramen of deuren zonder vaste middenstijl sluiten de twee vleugels direct op elkaar aan. De kozijn-tekenaar kan dat nu rekenen en tekenen.

### Wijzigingen
- Een verticale deellijn heeft nu bij "Soort" de keuze tussen tussenstijl (zoals altijd) en loze stijl. Tik de deellijn aan om te kiezen.
- Een loze stijl telt niet mee in het tussenwerk (geen kozijnhout). Beide aansluitende ramen houden hun volle raamhout, dus op die lijn reken je twee raamstijlen in plaats van een tussenstijl plus twee raamstijlen. Dat klopt met de werkelijkheid: er is geen kozijnstijl, alleen de twee vleugels met een slaglat.
- In de tekening wordt een loze stijl een dun grijs stippellijntje in plaats van de dikke bruine stijl, zodat in één oogopslag zichtbaar is waar wel en geen middenstijl zit. Dat geldt ook op de getekende-kozijnen-PDF.
- Alleen voor verticale deellijnen (twee vleugels naast elkaar). Horizontale deellijnen blijven een gewone tussendorpel.
- De keuze wordt bij de tekening opgeslagen; bestaande tekeningen blijven ongemoeid (zonder de vlag is een deellijn gewoon een tussenstijl, net als voorheen). Geen Supabase-migratie nodig.

---

## v3.45.3 — Getekende kozijnen als PDF, bij Archiveren
De kozijnen die je in een calculatie hebt getekend kun je nu als PDF-bijlage printen, via dezelfde Archiveren-knop als de andere uitvoer. Eén overzicht van alles wat je hebt opgenomen, voor in het dossier en voor de ploeg op locatie.

### Wijzigingen
- Nieuwe optie "Getekende kozijnen" in de Archiveren-modal (alleen beschikbaar als er in de calculatie kozijnen getekend zijn).
- Eén kozijn per rij: de tekening links, rechts de naam, de vorm, de maten, de strekkende meters (m¹) en de vulling-m² als die er is.
- Gebrek-stippen krijgen op papier een nummer, met onder de tekening een lijstje dat per nummer het gebrek en de notitie toont. Op het scherm tik je een stip aan voor de notitie; op papier kan dat niet, daarom de nummering.
- Legenda onderaan de pagina met de gebrek-kleuren die op de tekeningen voorkomen, dezelfde conventie als de foto-bijlage.
- De stippen op de kozijn-tekening worden genummerd (schone lijntekening), terwijl de foto-bijlage gekleurde stippen zonder cijfer houdt (drukke fotoachtergrond). Bewuste keuze: elke bijlage de weergave die daar het best leest.
- Kop in de calculatie-huisstijl met logo en projectgegevens, net als de andere PDF's. Een kozijn-kaart breekt niet over een paginarand.
- Technisch: de bestaande tekening-render is uitgebreid met een genummerde stip-variant en een vul-modus voor de printkaart. Geen Supabase-migratie nodig, de tekeningen zaten al opgeslagen bij de meetstaat-regels.
- En passant: de statusbalk tijdens het archiveren toont nu ook voor de foto-bijlage een nette naam in plaats van de interne sleutel.

---

## v3.45.2 — Prijs-status op de foto-bijlage
De geprinte foto-bijlage liet niet zien of een gemarkeerd gebrek ook in de prijs was meegerekend.

### Wijziging
Per foto met gebreken staat er nu een statusregel onder de foto, met dezelfde "telt mee"-logica als de editor: staat de meetel-vlag van die foto aan, dan "Gebreken meegerekend in de prijs" (groen); staat hij uit, dan "Gebreken alleen ter documentatie — niet in de prijs" (grijs). Zo is op de bijlage in één oogopslag duidelijk wat in de offerte zit en wat puur ter vastlegging is. Geen SQL nodig.

---



Op een foto kon alleen de laatst geplaatste gebrek-stip verwijderd worden; een eerdere stip aantikken om hem te selecteren deed niets.

### Oorzaak en oplossing
Voor soepel zoomen en slepen wordt de aanraking met `setPointerCapture` vastgehouden door het tekenvlak. Daardoor wijst het tik-doel (`e.target`) altijd naar het tekenvlak, nooit naar de stip eronder, zodat de stip-selectie nooit afging — alleen de net geplaatste stip was al geselecteerd en dus verwijderbaar. De tik-afhandeling gaat nu niet meer op het tik-doel af, maar bepaalt geometrisch (schermafstand, vinger-vriendelijke trefstraal) welke stip onder de tik ligt. Daarmee is elke stip te selecteren voor een notitie of om te verwijderen, ook ingezoomd; inzoomen vergroot de tussenruimte zodat dicht bij elkaar liggende stippen los aan te tikken en te plaatsen blijven. Geen SQL nodig.

---



De gekleurde gebrek-stippen uit de kozijn-tekenaar kunnen nu ook op foto's, voor objecten zonder kozijn-tekening (bijvoorbeeld een tuinhuis met een foto per zijde).

### Vereist een SQL-migratie
Draai eerst de bijgeleverde migratie in Supabase Studio (twee kolommen op `calculatie_fotos`: `markeringen` jsonb en `gebreken_tellen` boolean), daarna pas de code uploaden. De migratie is idempotent (`add column if not exists`).

### Wijzigingen
- Een foto aantikken opent een markeer-editor op het volledige scherm met dezelfde gebreken-legenda als de tekenaar: houtrot, scheur/naad, kit vervangen, loszittende verf.
- Kies een gebrek en tik het op de foto. **Knijp-zoom en pan** voor nauwkeurig plaatsen; een tik plaatst, een sleep schuift, twee vingers zoomen. De stippen schalen tegen de zoom in, zodat ze klein en precies blijven.
- Tik een stip aan voor een korte notitie of om hem te verwijderen.
- Posities worden als **fractie** van de foto bewaard (0–1 in breedte en hoogte), dus ze blijven correct op elk schermformaat en op de print.
- Per foto een **"telt mee"-vlag** (standaard uit): staat hij aan, dan lopen de stippen van die foto mee in de automatische gebrek-toeslagen, net als de kozijn-stippen. Zo voorkom je dubbeltelling als hetzelfde gebrek al op een tekening staat.
- Op de foto-tegel een chip met de telling (gekleurde stippen + aantal); de chip krijgt een accent-rand als de foto meetelt.
- De foto-bijlage (print) toont de stippen op de juiste plek met een legenda bovenaan en de notities onder elke foto.
- Technisch: stippen + meetel-vlag in het foto-datamodel (`_mapFotoFromDB`/`_mapFotoToDB`/`_updateFotoDB`); `_telGebreken` telt de meetellende foto-stippen mee; de print-bijlage geeft elke foto-wrapper de juiste beeldverhouding zodat de procent-posities exact op het beeld vallen.

---



Naast rechthoek, schuin en boog kent de tekenaar nu een ronde vorm: een rondvenster of ossenoog, met een eigen verdeel-model naast de v/h-deelboom.

### Geen SQL nodig
Puur JS. De ronde indeling staat als JSON in het tekening-object (`{rond:true, mode, n, type, regelId, label}`); er verandert niets aan de database. Bestaande tekeningen blijven ongemoeid. Het verdeling-formaat wordt bij wisselen van/naar de ronde vorm genormaliseerd, zodat het ronde model en de deelboom niet door elkaar lopen.

### Wijzigingen
- Nieuwe vorm **rond** met één maat: de diameter. Het frame is een echte cirkel (cirkelboog-pad), de omtrek is exact π × diameter.
- Drie indelingen: **heel** (één rond glasvlak), **kruis** (een verticale en horizontale roede door het midden) en **spaken** (N roeden vanuit het midden naar de rand, gelijk verdeeld; N instelbaar van 2 t/m 12, bovenaan beginnend en met de klok mee). Kruis is feitelijk vier spaken.
- Roeden tellen mee in het tussenwerk (m¹): kruis = 2 × diameter; spaken = N × straal.
- Eén type voor het hele ronde raam: glas / vast / draai naar binnen / draai naar buiten. Raamhout-m¹ = 0 / omtrek / omtrek / 2 × omtrek, precies zoals een vak bij de andere vormen.
- Type **vulling**: een dicht rond paneel of luik. Het oppervlak (π × straal²) loopt als m² mee, met dezelfde automatische koppeling aan een m²-calc-regel als de andere vullingen (Brok 6B-machinerie). De regelnaam staat als label in het midden van het raam.
- Onderaan dezelfde uitsplitsing "frame + tussenwerk + ramen"; de totale m¹ landt bij Klaar in de regel.
- Gebrek-markeringen (stippen) werken ook op het ronde raam.
- Technisch: het ronde model loopt via guards bovenin de reken- en tekenfuncties (`_kozijnOmtrekCm`, `_kozijnMembersCm`, `_kozijnRamenCm`, `_kozijnVlakkenCm2`, `_kozijnVlakkenPerRegel`, `_kozijnBuildInner`, `_kozijnRenderVerdeelControls`), met eigen helpers (`_kozijnRond*`). De deelboom-code raakt rond niet aan.

---



Verdelen in ramen, panelen en vulling werkte tot nu alleen bij rechthoekige kozijnen. Vanaf nu kan het bij alle vormen: schuin enkel (lessenaar), schuin punt (puntgevel) en boog.

### Geen SQL nodig
Puur JS. De verdeling staat als JSON in het tekening-object; er verandert niets aan de database. Bestaande rechthoek-tekeningen renderen en rekenen bit-voor-bit hetzelfde — de rechthoek is gewoon het bijzondere geval van het veelhoek-model.

### Wijzigingen
- Elke vorm wordt nu behandeld als een convexe veelhoek (de boog als veelhoek met fijne arc-punten). Een verticale of horizontale deellijn knipt de werkelijke vorm via half-vlak-clipping (Sutherland–Hodgman tegen één halfvlak) in twee convexe stukken.
- De deellijn is de werkelijke koorde waar de snijlijn de vorm kruist. Een tussenstijl hoog in een puntgevel of een tussendorpel hoog in een boog is daardoor korter, en die kortere lengte telt zo mee in het tussenwerk (m¹).
- Het oppervlak van een vulling volgt de echte geknipte vorm (shoelace), dus de m² klopt ook bij schuine en gebogen vlakken.
- De raam-omtrek (vast/draai) wordt op de echte vakvorm gerekend.
- Een raam of vulling in een puntgevel krijgt een echte schuine bovenkant in de tekening — eerlijk op het scherm en op de klant-PDF.
- De positie van een deellijn in cm wordt nog steeds gerekend tegen het huidige stuk (lokale bounding-box), net als voorheen.
- De melding "verdelen kan alleen bij rechthoeken" is verdwenen.
- Technisch: de losse rechthoek-walks zijn vervangen door één veelhoek-collector (`_kozijnCollectFrom`) met meetkunde-helpers (clip, oppervlak, omtrek, koorde, zwaartepunt, inset). `_kozijnGeometrie` leidt het frame-pad nu af uit dezelfde veelhoek-punten, zodat tekening en berekening uit één bron komen.

### Op de horizon
- Brok 7b: rond raam als nieuwe vorm met eigen verdeling — heel, kruis of N spaken (radiaal past niet in het v/h-deelmodel en krijgt een eigen klein model).

---



De m² van deuren en panelen landt nu vanzelf in de calculatie. Sluitstuk van 6a: je koppelt een vulling-vak aan een regel, en de app voert de m² nu ook daadwerkelijk in.

### Vereist: SQL-migratie eerst
Draai `2026-06-06_meetstaat_bron.sql` in Supabase **voordat** je deze versie uploadt — de auto-regels gebruiken een nieuwe `bron`-kolom op de meetstaat-tabel. Bestaande regels blijven werken (de kolom wordt alleen meegestuurd bij auto-regels), maar het automatisch invoeren werkt pas na de migratie.

### Wijzigingen
- Per gekoppelde m²-regel houdt de app één automatische meetstaat-regel bij, die alle vulling-vakken van die soort optelt — over alle kozijnen in de calculatie heen.
- De regel loopt mee: m² erbij → bedrag erbij; laatste vulling weg → regel verdwijnt.
- Automatische regels zijn gemarkeerd met "auto", gedempt weergegeven en op slot (niet handmatig te bewerken of te verwijderen). Ze zijn getagd via `bron='vulling_auto'`, zodat je eigen meetstaat-regels volledig ongemoeid blijven.
- Vergrendelde offertes (gereed/verzonden/geaccepteerd/verloren) worden niet aangeraakt.
- Niet-gekoppelde vulling telt niet mee — koppel die eerst aan een regel.
- Technisch: de m² wordt in de auto-regel als b×h gecodeerd (hoogte 1,00 m, breedte = m² × 100 cm), zodat de bestaande meetstaat-rekenkern het zonder aanpassing oppakt.

---


## v3.41.0 — Kozijn-tekenaar 6a (vervolg): vulling koppelen aan een m²-regel
Het oorspronkelijke vulling-type telde alle m² op één hoop. Maar een dichte vulling kan een deur, een paneel of een luik zijn, en die horen vaak bij verschillende m²-regels met een eigen norm. Eén lumped getal kun je dan niet splitsen. Daarom koppelt een vulling-vak nu per stuk aan een specifieke regel.

### Wijzigingen
- Bij een geselecteerd vulling-vak verschijnt "Koppel aan regel": een keuzelijst van de m²-regels uit de huidige calculatie (gefilterd op eenheid m²).
- De naam van de gekoppelde regel staat als label centraal in het vak — leesbaar bij de uitvoering en voor de klant.
- De m² loopt nu **per gekoppelde regel** apart mee onder de tekening, niet meer als één totaal. Zoveel soorten als je regels hebt, niet vast op twee.
- Een vulling die nog niet gekoppeld is, staat apart als "nog koppelen" (rood), zodat je niets vergeet.
- Het tekening-object bewaart nu `vlakkenM2PerRegel` (regelId, label, m²) naast het totaal — daar leest 6b straks uit.

### Let op
- Om aan te koppelen moeten de m²-regels (deuren, panelen, ...) al in de calculatie bestaan. Dat past in de werkwijze: eerst het calc-skelet, dan de opname.
- Vulling-vakken uit v3.40.0 (zonder koppeling) verschijnen automatisch onder "nog koppelen"; er gaat niets verloren.
- Het automatisch invoeren van de m² in de regels (per regel één meetstaat-regel die meeloopt) volgt in 6b. In deze stap raakt het de bedragen nog niet.

---


## v3.40.0 — Kozijn-tekenaar Brok 6a: deuren en puivulling
Deuren en dichte panelen (puivulling) zijn m²-werk, geen m¹. Tot nu toe leverde de tekenaar alleen omtrek (m¹). Nu kun je een vak als dichte vulling markeren, en wordt het oppervlak apart geteld.

### Wijzigingen
- Nieuw vak-type **Vulling (m²)** naast vast glas, vast raam en draairaam. Een vulling is een dicht vlak — een deur of een paneel — en telt in m² (oppervlak), niet in m¹.
- Eén kant gerekend (buitenwerk): de tekenaar levert het kale oppervlak (breedte × hoogte).
- Werkt in beide situaties: een losse deur (hele binnenvlak op vulling) en een deur of paneel als vak binnen een pui (alleen dat vak op vulling, de rest glas/raam).
- De tekenaar toont nu twee totalen onder de tekening: **m¹** (frame + tussenwerk + ramen) en **m²** (deuren + panelen).
- Vulling-vakken krijgen een eigen, gevulde weergave zodat ze visueel verschillen van glas en ramen. Gebreken blijven er gewoon op te markeren.
- De m² wordt al meegeschreven in het tekening-object (`vlakkenM2`); de automatische koppeling naar een eigen calc-regel volgt in 6b. In deze stap raakt het de calculatie-bedragen nog niet.

### Let op
- Of een vulling als deur of als puivulling wordt afgerekend, bepaal je in de calc-regel (het m²-verfsysteem). De tekenaar maakt dat onderscheid bewust niet.
- Verdelen in vakken (en dus ook vulling-vakken) kan nog steeds alleen bij rechthoekige kozijnen. Verdeling bij schuine en gebogen vormen is een aparte, volgende brok.

---


## v3.39.0 — Gebrek-prijzen → automatische toeslagen
De gebrek-markeringen uit de kozijn-tekenaar krijgen een prijskaartje. Per gebrek-type stel je één keer een vaste prijs per stuk in; de stippen die je tijdens de opname tekent, lopen daarna automatisch als toeslag mee in de calculatie. Daarmee is de cirkel opname → prijs rond.

### Database (migratie vooraf in Supabase Studio)
- `2026-06-06_staart_gebrek_type.sql` — voegt kolom `gebrek_type` toe aan de `staart`-tabel. Tagt de automatisch gegenereerde gebrek-posten zodat de app zijn eigen posten herkent en handmatige toeslagen met rust laat. Idempotent.

### Instellingen
- Nieuw blok **Gebrek-prijzen**: vier velden (houtrot, scheur/naad, kit, loszittende verf), € per stuk. Default 0 — staat een prijs op 0, dan verschijnt er niets.

### Werking
- Bij opslaan, dupliceren of verwijderen van een kozijn telt de app alle gebrek-stippen over de hele calculatie en zet per soort één toeslag-post neer: type "eenheid" (stuk × prijs), bijv. "Houtrot herstel — 7 × €15". Aantal en prijs lopen automatisch mee; bij de laatste stip weg verdwijnt de post.
- Wijzig je een prijs in de instellingen terwijl een calculatie open staat, dan wordt die meteen bijgewerkt.
- **Vergrendelde offertes** (gereed/verzonden/geaccepteerd/verloren) worden niet aangeraakt — de snapshot blijft bevroren.
- **Handmatige toeslag-posten** blijven ongemoeid; de sync werkt alleen zijn eigen, getagde posten bij. Hernoem je een gebrek-post, dan blijft die naam staan — alleen aantal en prijs lopen mee.

---


## v3.38.2 — Beter te onderscheiden gebrek-kleuren
De markeringen uit Brok 4 zaten met houtrot (rood), scheur (oranje) en loszittende verf (amber) te dicht bij elkaar; alleen kit (blauw) sprong eruit. Als kleine, halfdoorzichtige stippen waren ze nauwelijks uit elkaar te houden.

### Wijzigingen
- Vier duidelijk verschillende tinten, ontleend aan het dashboard-statuspalet: houtrot rood (#dc2626), scheur/naad paars (#8b5cf6, als "afspraak"), kit vervangen blauw (#2196f3, als "verzonden"), loszittende verf groen (#16a34a, als "geaccepteerd").
- Stippen iets minder doorzichtig (fill-opacity 0,5 → 0,65) zodat de kleur beter leest.

---


## v3.38.1 — Fix: naam onder getekend kozijn volgt de regel
In het overzicht "Getekende kozijnen" werd de naam getoond uit de tekenaar (`tekening.naam`), die bevroren bleef. Paste je daarna de omschrijving van de meetstaat-regel aan, dan veranderde het label onder de tekening niet mee.

### Wijzigingen
- Het overzicht gebruikt nu `ms.omschrijving` als eerste keuze (valt terug op de tekenaar-naam en anders "Kozijn"). De omschrijving van de regel is daarmee leidend.
- De tekenaar vult bij openen het naamveld ook met de huidige omschrijving, zodat tekenaar, regel en overzicht consistent blijven.

---


## v3.38.0 — Kozijn-tekenaar, Brok 4: gebreken markeren
Op de tekening kun je nu aangeven waar de gebreken zitten — houtrot voorop.

### Wijzigingen
- **Gebreken-balk** in de tekenaar: houtrot (rood), scheur / naad (oranje), kit vervangen (blauw), loszittende verf (amber). Kies een gebrek en tik het op de tekening; er komt een gekleurde stip op die plek.
- **Notitie en verwijderen:** tik een geplaatste stip aan om er een korte notitie bij te zetten ("onderdorpel links") of om hem te verwijderen.
- **Documentatie, geen rekenwerk:** markeringen veranderen de m¹ niet. Ze zijn zichtbaar in de tekenaar, op de mini-tekening van de regel en in het overzicht.
- Werkt bij elke vorm, ook bij schuine en boog-kozijnen (anders dan het verdelen, dat voorlopig rechthoek-only is).

### Code
- De markeringen leven als `markeringen: [{x, y, type, notitie}]` in `tekening` (coördinaten in het tekening-coördinatenstelsel; geplaatst via `getScreenCTM().inverse()` zodat de tik exact op de juiste plek landt). Geen migratie nodig.
- Tekenlogica gedeeld via `_kozijnBuildInner` (dezelfde stippen in editor, thumbnail en overzicht). In markeer-modus ligt er een transparante overlay over de tekening die de tik opvangt; de bestaande tik-vlakken voor delen zijn dan even inactief.
- Markeringen worden meegenomen in `_kozijnBouwTekening`, dus ze slaan op én komen mee bij Dupliceren (diepe kopie).

---


## v3.37.0 — Kozijn-tekenaar: raam weghalen en kozijn dupliceren
Twee verbeteringen die in het gebruik naar boven kwamen.

### Wijzigingen
- **Vak-type togglen:** nog eens op de al-gekozen variant tikken zet het vak terug naar vast glas. Zo haal je een raam er net zo makkelijk weer af als dat je het erop zette.
- **Dupliceren:** een knop in de tekenaar maakt een diepe kopie van het hele ontwerp (vorm, verdeling én ramen) als nieuwe meetstaat-regel op dezelfde calc-regel, en opent die meteen. Voor een vergelijkbaar kozijn hoef je dan alleen de maten aan te passen.

### Code
- `_kozijnSetVakType` togglet naar `glas` als het aangetikte type al actief is.
- `_kozijnBouwTekening` gedeeld door opslaan en dupliceren; `dupliceerKozijn` werkt eerst de bron bij, maakt dan een diepe kopie (JSON-clone, eigen verdeling-boom) via `_insertMeetstaatDB` en opent de kopie. Geen migratie nodig.

---


## v3.36.0 — Kozijn-tekenaar, Brok 3: getekende kozijnen blijven zien
De tekeningen verdwijnen niet meer uit beeld zodra je de m¹ hebt.

### Wijzigingen
- **Mini-tekening op de regel:** een meetstaat-regel met een tekening toont op de plek van het potlood-knopje een kleine weergave van het kozijn. Eén tik opent de tekenaar om te bekijken of bij te werken. Regels zonder tekening houden het potlood (✎).
- **Overzicht per calculatie:** onderaan de Meetstaat-tab staat "Getekende kozijnen" — alle tekeningen van deze calculatie naast elkaar, met naam en strekkende meters, elk aantikbaar om te openen.

### Code
- De teken-logica is opgesplitst: `_kozijnGeometrie(vorm, maten)` en een gedeelde `_kozijnBuildInner(g, vorm, verdeling, interactive, sel)` worden gebruikt door zowel de editor (interactief) als door `_kozijnThumbSvg(tek, hoogte)` voor de statische mini-tekeningen. Eén bron, dus thumbnail en editor lopen niet uiteen.
- Geen migratie nodig — alles komt uit de bestaande `tekening`-kolom.

---


## v3.35.0 — Kozijn-tekenaar, Brok 2c: draaiende en vaste ramen
Per vak geef je nu aan wat het is, met de juiste strekkende meters en de juiste tekening.

### Wijzigingen
- **Vier vak-types:** vast glas, vast raam, draairaam naar binnen, draairaam naar buiten. Tik een vak aan en kies het type.
- **Meters per type:** vast glas telt niets; vast raam en draai-binnen tellen het raamhout 1× (de omtrek van het vak); draai-buiten telt 2× — raamhout plus sponningkanten.
- **Tekening:** een raam krijgt een eigen raamhout-randje; een draairaam ook het open-symbool, in stippellijn (naar binnen) of doorgetrokken (naar buiten).
- **m¹ uitgesplitst:** onderaan staat nu frame + tussenwerk + ramen.

### Code
- `_kozijnRamenWalk` loopt de splits-boom langs en telt per leaf-vak de raam-bijdrage op basis van het type (glas 0, vast/binnen 2·(b+h), buiten 4·(b+h)). `_kozijnTotaalCm` = omtrek + tussenwerk + ramen; die totale lengte gaat bij Klaar via `bCm` in de regel.
- Het vak-type leeft als `type` op het leaf-vak in `tekening.verdeling`. Geen migratie nodig.
- Open-symbool met `stroke-dasharray` (non-scaling-stroke, dus de streepjes blijven gelijk bij elke schaal). Een ongedeeld kozijn dat één raam is, telt ook mee (het wortel-vak krijgt gewoon een type).

---


## v3.34.0 — Kozijn-tekenaar, Brok 2b: verdelen in ramen en panelen
Een rechthoekig kozijn kun je nu opdelen met tussenstijlen en -dorpels, en die strekkende meters tellen mee in de m¹.

### Wijzigingen
- **Tik-en-splits:** tik op een vak, kies verticaal (│) of horizontaal (─) delen. Recursief, dus bovenlicht-met-ramen-eronder of een ruitjesverdeling gaat in een paar tikken.
- **Positie per laser-maat:** tik op een deellijn om die te selecteren (kleurt rood), typ de exacte positie in centimeters (bijv. bovenlicht 40 cm) of verwijder de lijn. Geen sleepwerk — de maat komt uit de laser, niet uit de pixels.
- **m¹ met opsplitsing:** de lengte van elke tussenstijl (= hoogte van zijn vak) en -dorpel (= breedte van zijn vak) telt bij de omtrek op. Onderaan staat "Totaal X m¹ (frame Y + tussenwerk Z)".
- Verdelen kan voorlopig alleen bij rechthoekige kozijnen; bij schuin/boog werkt het frame en de omtrek wél, met een nette melding bij de verdeel-besturing.

### Code
- De verdeling is een splits-boom (`{t:'split', r:'v'|'h', pos, k:[...]}`) opgeslagen in `tekening.verdeling`. Geen migratie nodig — past in de bestaande kolom.
- Exacte m¹: `_kozijnMembersWalk` sommeert de lengte van elke deler op basis van het vak waarin hij staat; positie telt dus mee. Bij Klaar gaat de totale lengte (frame + tussenwerk, cm) via `bCm` in de regel — reken-engine ongemoeid.
- SVG-hittesten via transparante vak-rechthoeken en brede transparante lijnen (touch-vriendelijk); positie-invoer behoudt focus doordat alleen de tekening hertekent, niet de besturing.

---


## v3.33.0 — Kozijn-tekenaar, Brok 2a: het frame met vormkeuze
Het tekenvenster (uit Brok 1) doet nu echt iets: je kiest een kozijn-vorm, vult de lasermaten in, ziet het kozijn op schaal en de omtrek loopt live mee als m¹.

### Wijzigingen
- **Vormkeuze:** rechthoek, schuin enkel (lessenaar), schuin punt (puntgevel) en boog (rond én segment, via de boog-hoogte). Per vorm verschijnen de juiste maatvelden in centimeters.
- **Tekening op schaal:** het kozijn wordt als SVG meteen op de ingevulde verhoudingen getekend (vector-effect non-scaling-stroke, dus de lijn blijft even dik bij elke schaal).
- **Live omtrek-m¹:** onderaan loopt de omtrek mee in NL-notatie. De schuine rand wordt op werkelijke lengte gerekend (Pythagoras), de boog op echte booglengte (cirkelsegment; rondboog = boog-hoogte gelijk aan halve breedte).
- **Maat blijft uit de laser:** de tekening levert de structuur, de m¹ komt uit de ingevulde centimeters, niet uit de pixels.

### Code
- Bij Klaar wordt de exacte omtrek (cm) in `bCm` gezet en `hCm` op 0. De bestaande `_meetstaatRijTotaal` rekent dat bij een m¹-systeem als lengte × aantal × factor — de reken-engine blijft volledig ongemoeid. De tekening (vorm + maten + omtrekM1 + naam) wordt opgeslagen in de `tekening`-kolom.
- Nieuwe helpers: `_kozijnOmtrekCm`, `_kozijnGeometrie` (SVG-pad), `_kozijnTeken`, plus vorm-/maat-rendering. Geen nieuwe migratie nodig — alles past in de bestaande `tekening`-kolom.

### Let op
- De tekenaar gaat ervan uit dat de gekoppelde calc-regel een m¹-verfsysteem gebruikt (zoals "Houten kozijn buiten - onderhoud"). Bij meerdere identieke kozijnen gebruik je het aantal-veld van de regel.

---


## v3.32.1 — Meetstaat als kaarten op smalle schermen
De meetstaat-tabel heeft negen kolommen en was daarmee breder dan een staande iPad. Op zo'n scherm vielen factor, totaal, opmerking en de teken- en verwijderknoppen rechts buiten beeld; je kon ze alleen bereiken door horizontaal te vegen. Dat blokkeerde juist de opname op locatie, waar de iPad vaak rechtop in de hand ligt.

### Wijzigingen
- Op smalle schermen (≤ 1024px breed) wordt elke meetstaat-regel een compact kaartje in plaats van een tabelrij: nummer en knoppen op de bovenste strook, daaronder de calc-regel, de omschrijving, dan b / h / aantal / factor op één regeltje, en het totaal eronder. De hele regel in beeld, grotere tikvelden, verticaal scrollen in plaats van horizontaal vegen.
- Brede schermen (Mac, iPad liggend) houden de bestaande tabel ongewijzigd.

### Code
- Eén CSS-media-query (`max-width: 1024px`); geen tweede renderpad, dus schakelt vanzelf mee met de oriëntatie. Elke cel kreeg een `data-label` zodat het veldlabel als `::before` in de kaart verschijnt. De vier cijfervelden delen via flex één regel; de tekstvelden lopen vol.

---


## v3.32.0 — Kozijn-tekenaar, Brok 1: de schil
Eerste, onzichtbare aanzet voor de opname op locatie. De kozijn-tekenaar wordt de grootste functie tot nu toe en komt daarom in brokken. Deze brok legt alleen de opslag en de schil vast; het tekenen zelf volgt.

### Wijzigingen
- **Potlood-knop per meetstaat-regel** (✎). Opent een schermvullend venster waarin je het kozijn een naam geeft. Die naam vult meteen de omschrijving van de regel. Heeft een regel al een tekening, dan toont de knop 📐 in het accent-rood.
- De tekening wordt opgeslagen bij de regel en blijft bewaard, ook na de opname. Het venster is bewust nog leeg op één naamveld na — de tekenaar zelf (frame, tussenstijlen en -dorpels, strekkende meters, houtrot-markeringen) komt in Brok 2 en verder.

### Code
- Nieuwe kolom `tekening` (jsonb) op de meetstaat-tabel. Eén kolom draagt straks álles: frame, maten, stijlen/dorpels, markeringen én behandelcodes. Geen latere migratie meer nodig. Migratie apart aangeleverd, idempotent.
- `tekening` toegevoegd aan `_mapMeetstaatFromDB` en `_mapMeetstaatToDB`.
- Overlay `#kozijnTekenaarModal` plus `openKozijnTekenaar` / `closeKozijnTekenaar` / `saveKozijnTekenaar`. De tekening wordt met `Object.assign` aangevuld zodat latere velden bij een herbewerking niet verloren gaan.

---


## v3.31.0 — Zoeken in de dashboard-archieven
Bij een groeiend aantal projecten wordt scrollen door de dichtgeklapte status-groepen traag. Een zoekbalk per archief lost dat op.

### Wijzigingen
- **Zoekbalk** boven het Calculaties-archief en boven het Onderhoudsplannen-archief op het dashboard. Filtert op naam en klant (hoofdletterongevoelig).
- Bij een zoekterm tonen alleen de groepen met treffers, en die klappen automatisch open zodat je de match direct ziet. Lege zoekterm herstelt de normale weergave (gegroepeerd, dichtgeklapt, op sortering).
- Geen treffers geeft een nette melding per archief.

### Code
- Zoekvariabelen `_dashCalcZoek` en `_dashPlanZoek`. Het calc-archief (in geheugen) re-rendert per toetsaanslag via `renderCalculatiesArchief`, met een filter bij het groeperen en een geforceerde open-stand bij een zoekterm.
- Het plannen-archief is gesplitst: `renderPlannenArchief` haalt op en cachet in `_planArchiefCache`, `_renderPlannenArchiefUit` rendert uit die cache met de zoekfilter. Zo geen Supabase-call per toetsaanslag. `togglePlanSection` rendert nu ook uit de cache.

---


## v3.30.9 — Geen hover-kleur in de Planning-matrix
De globale `tr:hover td`-regel kleurde de rij onder de cursor warm. In de Planning botste dat met de grijze achtergrond van de reeds-uitgevoerde cellen, wat de leesbaarheid van de gereed-markering verslechterde.

### Wijziging
- CSS-regel `.planning-matrix tr:hover td { background: transparent; }` zet de hover-kleur uit, maar alleen in de Planning-matrix. Alle andere tabellen (Materialen, Bewerkingen, enzovoort) houden hun rij-hover.

---


## v3.30.8 — Hoger omschrijvingsveld, matrix-schakelaar vervalt
De omschrijving van een handmatige regel paste niet in het smalle invoerveld. Door er een hoger tekstvak van te maken zie je de hele tekst bij het bewerken, en wordt de matrix-schakelaar overbodig.

### Wijzigingen
- **Omschrijving-veld** in `#planningHandmatigModal` van een enkelregelig invoerveld naar een textarea (4 regels, verticaal uitrekbaar).
- **Schakelaar "Beschrijvingen tonen"** uit het Planning-panel verwijderd, plus de bijbehorende variabele en functie. De matrix klapt beschrijvingen nu altijd in tot één regel; de volledige tekst lees je door op de cel te klikken.

### Code
- `phOmschrijving` is nu een `<textarea>` (leest/schrijft via dezelfde `.value`, dus geen verdere aanpassing in opslaan/laden).
- `_planningToonBeschrijving` en `_planningToggleBeschrijving` verwijderd; de line-clamp in de cel-render is nu onvoorwaardelijk.

---


## v3.30.7 — Vinkje voor uitgevoerde beurten in de matrix
Verdere hoogtebesparing in de Planning-matrix.

### Wijziging
- De tekst "reeds uitgevoerd" in een matrix-cel (die op smalle kolommen over twee regels brak) is vervangen door een vinkje direct achter het bedrag. Het vinkje staat op de bedrag-regel zodat het altijd zichtbaar blijft, ook als de ingeklapte beschrijving wordt afgekapt. De grijze cel blijft het tweede signaal. De "reeds uitgevoerd"-badge in de onderhoudsplan-jaarblokken (offerte-bijlage) blijft ongewijzigd, daar is ruimte zat.

---


## v3.30.6 — Koptitels weg op alle tabs
In het verlengde van de compactere Planning: de grote paginatitel boven elke tab is overbodig naast de menubalk en kostte op elke tab verticale ruimte.

### Wijzigingen
- **Koptitels verborgen** op alle tabs (Calculatie, Meetstaat, Verfsystemen, Bewerkingen, Materialen, Ondergronden, Onderhoudsplan, Instellingen). Het dashboard houdt zijn welkomstblok, dat heeft geen panel-head.
- **Actieknoppen** in die balken blijven staan en zijn rechts uitgelijnd nu de titel weg is.
- De Instellingen-kop bevatte alleen een titel en is daarom helemaal verwijderd.

### Code
- Drie CSS-regels: `.panel-head h2 { display: none; }`, `.panel-head { justify-content: flex-end; }` en `#instellingen .panel-head { display: none; }`. Geen HTML- of JS-wijziging, dus eenvoudig terug te draaien.

---


## v3.30.5 — Compactere Planning: inklapbare beschrijvingen
Meer rijen tegelijk in beeld op de Planning-tab, door verticale ruimte terug te winnen.

### Wijzigingen
- **Intro-tekst en paginakop "Planning" verwijderd** boven de matrix. De nav laat al zien op welke tab je zit, dus de ruimte gaat nu naar het overzicht.
- **Beschrijvingen standaard ingeklapt** tot één regel per cel (via `-webkit-line-clamp`), zodat lange omschrijvingen (vooral bij de geïmporteerde plannen) de rijhoogte niet meer opblazen. Een schakelaar "Beschrijvingen tonen" bovenaan klapt ze allemaal uit. Bewerken blijft via klikken op een cel, waar de volledige tekst hoe dan ook in het venster staat.

### Code
- Module-var `_planningToonBeschrijving` (default false) plus `_planningToggleBeschrijving`. In de cel-render krijgt de beschrijving-regel een line-clamp wanneer de schakelaar uit staat.

---


## v3.30.4 — Planning op volle schermbreedte
De Planning-matrix is een brede spreadsheet, maar de app kapte de inhoud af op 1500px (goed voor leesbaarheid van formulieren en tekst, jammer voor een breed jaaroverzicht). Nu krijgt alleen de Planning-tab de volle breedte.

### Wijziging
- CSS-regel `main:has(#planning.active) { max-width: 100%; }`. Alleen wanneer de Planning-tab actief is laat `main` de 1500px-limiet los en gebruikt de volle schermbreedte (minus de standaard marge). Alle andere tabs houden hun leesbare 1500px. Geen JS nodig.

---


## v3.30.3 — Sticky-fix: tabel-overflow blokkeerde het vastzetten
De vaste rij, kolom en voet uit v3.30.2 werkten in geen enkele browser. Oorzaak: de globale `table`-stijl heeft `overflow: hidden`, en dat element zit dichter bij de cellen dan het scrollvenster. Daardoor koos de browser de tabel als sticky-context in plaats van het scrollvenster, en deed sticky niets. Niet browser-specifiek, dus ook niet door `border-collapse` zoals eerst gedacht.

### Wijziging
- `.planning-matrix` op `overflow: visible` gezet, zodat de tabel geen sticky-context meer is en de cellen weer aan het scrollvenster (`.table-scroll`) plakken. De rest van de spreadsheet-opzet uit v3.30.2 blijft ongewijzigd.

---


## v3.30.2 — Planning-matrix als spreadsheet: vaste rij, kolom en voet
De Planning-matrix gedraagt zich nu als een spreadsheet met bevroren vensters. De klantkolom plakte eerder niet vast (sticky werkt niet met `border-collapse: collapse` in Safari), dat is opgelost.

### Wijzigingen
- **Jaartallen-rij** blijft bovenaan staan bij verticaal scrollen, **klantkolom** blijft links staan bij horizontaal scrollen, met de hoek-cel erboven.
- **Samenvatting onderaan** (laatste subtotaal, totaal per jaar, capaciteit-regels) blijft als voet in beeld, ook tijdens het scrollen.
- De matrix heeft een eigen scrollvenster gekregen (`max-height: 70vh`, eigen overflow).

### Code
- `.planning-matrix` op `border-collapse: separate; border-spacing: 0;` gezet, de bekende voorwaarde voor werkende sticky-cellen in Safari. Cel-randen blijven gelijk omdat alleen onder-randen worden gebruikt.
- Header-cellen sticky top, hoek-cel sticky top en links met de hoogste z-index. Scroll-div met `max-height` en eigen overflow.
- Voet-rijen krijgen klasse `pm-foot`; `_planningPinFooter()` zet ze na het renderen vast aan de onderkant met een oplopende bottom-offset (van onder naar boven gestapeld), omdat sticky per cel werkt en de rijen in hoogte verschillen.

---


## v3.30.1 — Opslaan en nog één bij handmatige regels
Kleine maar praktische toevoeging op v3.30.0. Meerdere jaren van één oud plan invoeren ging regel voor regel, telkens met de naam opnieuw. Nu sneller.

### Wijzigingen
- **Knop "Opslaan en nog één"** in het handmatige-regel venster. Bewaart de regel en houdt het venster open: klant en betaalwijze blijven staan, jaar/bedrag/omschrijving/reeds worden geleegd en het jaar springt alvast een jaar verder. De cursor staat klaar in het bedrag-veld.
- De gewone "Opslaan" sluit het venster zoals voorheen.

### Code
- `_planningSaveHandmatig(blijfOpen)` kreeg een parameter. Bij `true` reset de functie naar een nieuwe regel met behoud van klant en betaalwijze in plaats van te sluiten, en hertekent de matrix zodat de zojuist opgeslagen regel meteen zichtbaar is.

---


## v3.30.0 — Handmatige oude plannen in de planning (brok 5, stap 1)
De laatste brok van het Planning-tabblad. Je oude plannen die nog geen calculatie in de app hebben, kun je nu als handmatige regels toevoegen aan de matrix. Stap 1 is de bouw, stap 2 wordt de eenmalige import van je sheet.

### Geen migratie
De tabel `planning_handmatig` is al in v3.27.0 aangemaakt. Deze release koppelt 'm aan de UI.

### Wijzigingen
- **Knop "+ Handmatige regel"** boven de Planning-matrix opent een venster met klant, betaalwijze (contant of abonnement), jaar, bedrag (incl. BTW), omschrijving en reeds-uitgevoerd. Meerdere jaren voor dezelfde klant: dezelfde naam gebruiken, dan bundelt de matrix ze op één rij.
- **Handmatige regels in de matrix**: verschijnen tussen de app-plannen, alfabetisch en gegroepeerd onder Contant en Abonnement met dezelfde subtotalen en het gezamenlijke totaal. Klik op een handmatige cel om te wijzigen of te verwijderen.
- **Geen uren**: handmatige regels hebben geen calculatie, dus ze tellen mee in de euro-totalen en de euro-capaciteit, maar niet in de manuren-regel. Staat als notitie bij de matrix.

### Code
- CRUD op `planning_handmatig` via `_sbQuery`: `_planningFetchHandmatig`, plus insert/update/delete in `_planningSaveHandmatig` en `_planningDeleteHandmatig`.
- `renderPlanningMatrix` haalt de handmatige regels op, groepeert ze per klant tot matrix-rijen (met `handmatig: true` en `handmatigId` per cel-item) en voegt ze samen met de app-rijen vóór het sorteren en het jaarbereik. De rij-helper routeert de cel-klik naar de handmatige editor of de beurt-editor.
- Nieuwe modal `#planningHandmatigModal` plus `_planningOpenHandmatigEdit` en `_planningCloseHandmatig`. De beurt-index-opbouw is afgeschermd tegen rijen zonder plan.

---


## v3.29.1 — Uitleg toeslag-schaling in de modus-hint
Kleine documentatie-toevoeging. De subtiele rekenwijze van de toeslagen per beurt-modus stond nergens uitgelegd, waardoor je 'm telkens opnieuw moet uitvogelen. Nu staat het in de hint onder de modus-keuze.

### Wijzigingen
- **Modus-hints uitgebreid** in de beurt-modal:
  - Algemeen: alles schaalt evenredig mee, steiger en voorrij incluis.
  - Per regel: vaste toeslagen schalen mee met het gemiddelde van je regel-percentages.
  - Per stap: idem, met het gemiddelde van je stap-percentages.
- Em-dashes in deze hints vervangen door komma's, conform de schrijfafspraak.

Geen functionele of reken-wijziging, alleen tekst.

---


## v3.29.0 — Contant en abonnement gesplitst (brok 4)
Brok 4 van het Planning-tabblad. Een plan heeft nu een betaalwijze (contant of abonnement) en de matrix splitst de plannen in twee groepen met subtotalen, plus een gezamenlijk totaal met de capaciteit eronder.

### Geen migratie
De kolom `betaalmodel` op `onderhoudsplannen` (default 'abo', CHECK contant/abo) is al in v3.27.0 aangemaakt. Deze release koppelt 'm aan de code.

### Wijzigingen
- **Betaalwijze-dropdown** in het parameters-blok van het onderhoudsplan (contant of abonnement), naast Type ontvanger en Status. Bestaande plannen staan op abonnement, per plan om te zetten. Bewaart via dezelfde auto-save als de andere parameters.
- **Splitsing in de matrix**: plannen worden gegroepeerd onder een kop Contant en een kop Abonnement, elk met een subtotaal per jaar. Daaronder het gezamenlijke totaal per jaar plus de capaciteit-percentages (euro en uren) op het geheel, want de capaciteit geldt voor de hele onderneming. Staat er maar één soort, dan vervallen de groepskoppen en toont de matrix gewoon één lijst.

### Code
- `betaalmodel` toegevoegd aan `_mapOhpFromDB`, `_mapOhpToDB`, `_ohpSaveParams`, `_ohpReadParamsFromUI` en `_ohpRenderParams` (vullen + disablen), plus aan de auto-save-listeners. Volgt exact het patroon van `ontvangerType`.
- `renderPlanningMatrix` opgesplitst in een rij-helper (`_rijHtml`) en een groep-helper (`_groepHtml`); de gezamenlijke totalen worden in de rij-helper opgeteld zodat de capaciteit-regels ongewijzigd blijven werken.

---


## v3.28.0 — Snel bewerken vanuit de Planning-matrix
De matrix was alleen-lezen, waardoor je voor een kleine bijsturing (notitie, uitstellen) helemaal naar het plan moest navigeren terwijl je de juiste cel al in beeld had. Nu kun je rechtstreeks vanuit een cel bewerken.

### Geen migratie
Alle gebruikte velden (jaartal, planning_notitie, reeds_uitgevoerd) bestaan al.

### Wijzigingen
- **Klikbare beurt-naam in de matrix-cel.** Klik of tik op de naam van een beurt en er opent een klein venster met drie velden: het jaar (om de beurt te verschuiven), de planning-notitie en een vinkje reeds-uitgevoerd. Opslaan werkt direct op de beurt en de matrix ververst, dus een verschoven beurt springt meteen naar de juiste jaarkolom.
- **Notitie-indicator.** Een beurt met een planning-notitie toont een 📝 in de cel. De losse klik-om-te-tonen (v3.27.5) is vervangen: de notitie zie en bewerk je nu in het snelle venster. Het 📝 is alleen nog een signaal dat er een notitie is.
- Het volledige bewerken (modus, schaling, offerte-tekst) blijft bewust in de Onderhoudsplan-tab. De matrix is de snelle stuurplek.

### Code
- `_planningRekenPlan` geeft per cel-item de `beurtId` door. `renderPlanningMatrix` bouwt een `_planningBeurtIndex` (beurt-id naar beurt-object plus klantnaam) en rendert de naam als klikbare link.
- Nieuwe modal `#planningEditModal` plus `_planningOpenCelEdit`, `_planningEditBeurt`-logica, `_planningSaveCelEdit` en `_planningCloseCelEdit`. Opslaan gaat via de bestaande `_updateBeurt`, identiek aan de beurt-modal, dus geen nieuw opslag-pad.
- `_planningToggleNotitie` (v3.27.5) is vervangen door deze functies.

---


## v3.27.5 — Planning-notitie per beurt
Elke beurt krijgt een eigen interne planning-notitie, los van de offerte-tekst. Bedoeld als vervanger van de omschrijving-kolommen uit de oude planning-sheet (verplaatst, gestopt, ingepland enzovoort). Komt nergens in een klant-document.

### ⚠️ Vereiste Supabase-migratie (al gedraaid)
```sql
ALTER TABLE onderhoudsplan_beurten
  ADD COLUMN IF NOT EXISTS planning_notitie text DEFAULT '';
```

### Wijzigingen
- **Nieuw veld** `planning_notitie` op `onderhoudsplan_beurten`, in de mappers als `planningNotitie`.
- **Textarea "Planning-notitie (intern)"** in de bewerk-modal van een beurt, onder de offerte-tekst, met de melding dat het niet op de klant-print komt.
- **Notitie-icoon in de Planning-matrix**: bij een beurt met een notitie verschijnt een 📝-icoon. Klik of tik erop en de notitie klapt open onder de cel. Werkt op Mac en iPad, geen hover-afhankelijkheid. Meerdere beurten in dezelfde cel: notities worden samengevoegd.

### Code
- `_mapBeurtFromDB`/`_mapBeurtToDB` uitgebreid. De bestaande beurt-save (`_updateBeurt`) en read-back nemen het veld automatisch mee.
- `_planningRekenPlan` geeft de notitie per cel-item door, `renderPlanningMatrix` rendert het icoon plus een verborgen tekst-div, `_planningToggleNotitie` klapt die open/dicht. De offerte-tekst en de klant-bijlage zijn niet aangeraakt.

---


## v3.27.4 — Planning: capaciteit per jaar (brok 3)
Onder de jaartotalen in de Planning-matrix komen drie capaciteitsregels: het euro-percentage van de jaarcapaciteit, de manuren per jaar en het uren-percentage. Hiermee zie je per jaar hoe vol de planning zit. Brok 3 van het Planning-tabblad.

### Geen migratie
De capaciteit-instellingen leven in het bestaande `app_settings.data` jsonb-blok, dus geen Supabase-wijziging nodig. Bestaande gebruikers krijgen de euro-capaciteit op de default 450.000 via `defaultData.settings`.

### Wijzigingen
- **Twee instellingen** onder Instellingen → Planning: jaarcapaciteit in euro (default 450.000, incl. BTW, zelfde grondslag als de matrix-bedragen) en jaarcapaciteit in manuren (optioneel). Het uren-percentage verschijnt alleen als de uren-capaciteit is ingevuld.
- **Drie regels** onderaan de matrix: "% van [euro-capaciteit]", "Manuren per jaar" en "% van [uren-capaciteit]". Percentages in NL-notatie met komma. Lege cellen blijven leeg.
- De manuren zijn de genormeerde schilderuren plus de werkdag-tellende staart (bijvoorbeeld kleinschaligheidstoeslag), exclusief reisuren. Conform de keuze "alleen manuren werk".

### Code
- `defaultData.settings` uitgebreid met `jaarcapaciteitEuro` (450000) en `jaarcapaciteitUren` (null).
- Instellingen-veld + `loadSettings`-koppeling via de bestaande `updSetting`-flow.
- De uren per beurt komen uit de bestaande engine: `_ohpBeurtBasisBedrag` rekende de manuren al uit en zet ze nu additief weg in `_ohpLastBeurtUren` (reset bovenin, waarde na de dagen-berekening). De engine-uitkomst en de offerte-bijlage blijven ongewijzigd. `_planningRekenPlan` leest die waarde uit, `renderPlanningMatrix` telt per jaar op en rendert de drie regels.

---


## v3.27.3 — Onderhoudsplan verwijderen
Er was wel een backend-functie om een plan te verwijderen (`_deleteOhp`, met FK-cascade op de beurten), maar geen knop ervoor. Handig om testplannen op te ruimen voor de Planning-tab in gebruik gaat.

### Wijzigingen
- **Knop "Verwijder dit plan"** onderaan een geopend onderhoudsplan, visueel losgemaakt van de beurt-acties met een scheidingslijn zodat 'ie niet per ongeluk geraakt wordt.
- **Bevestiging vooraf** via `confirm`, met het aantal beurten erbij en de melding dat de bron-calculatie blijft bestaan en dat het niet ongedaan te maken is.
- Na verwijderen: `_ohpState.plan` op null (de bron-calc blijft geselecteerd), params en inhoud opnieuw gerenderd, toast, en `renderDashboard` om het plannen-archief en de tegels bij te werken. De Planning-matrix is bij de volgende keer openen vanzelf vers.

### Code
- Nieuwe handler `_ohpDeletePlan` naast `_ohpDeleteBeurt`, hergebruikt de bestaande `_deleteOhp`. Geen migratie nodig.

---


## v3.27.2 — Bugfix: plan-status werd niet bewaard
Een statuswijziging van een onderhoudsplan in de editor (Concept, Gereed, Verzonden, Geaccepteerd, Verloren) werd niet opgeslagen en sprong terug naar de oude status. De dropdown-waarde werd wel gelezen, maar bij het opslaan overschreven door de bestaande status uit het geheugen.

### Oorzaak
`_ohpSaveParams` bouwt het plan-object op door `_ohpState.plan` te spreaden en daarna een vaste set velden te overschrijven. `status` ontbrak in die set, dus de oude (gespreade) status won altijd. De bug bestond sinds v3.25.10: de status werd toen eenmalig vanuit de bron-calc gezet en kon daarna nooit meer via de editor wijzigen.

### Fix
- Eén regel: `status: params.status || 'concept'` toegevoegd aan het plan-object in `_ohpSaveParams`. `_ohpReadParamsFromUI` las de waarde al correct uit de dropdown, en `_mapOhpToDB` mapte 'm al naar de kolom. De DB-CHECK-constraint stond Verloren altijd al toe.

Geen migratie nodig.

---


## v3.27.1 — Planning filtert op status Geaccepteerd
Correctie op brok 2. De matrix toonde álle onderhoudsplannen, maar een uitgebracht plan is nog geen opdracht. Alleen plannen met de status Geaccepteerd horen in de planning.

### Wijzigingen
- **Filter op Geaccepteerd**: `renderPlanningMatrix` haalt alle plannen op en filtert op `status === 'geaccepteerd'`. Concept, verzonden en verloren plannen vallen er buiten.
- **Onderscheidende meldingen** in plaats van één generieke lege-tekst: geen plannen in de app, wel plannen maar geen enkel Geaccepteerd (met telling en hint om in de Onderhoudsplan-tab op Geaccepteerd te zetten), of wel Geaccepteerd maar nog zonder beurten.
- **Introtekst** van het tabblad aangepast naar "alle geaccepteerde onderhoudsplannen (opdrachten)".

### Let op (gegevens)
Plan-status bestaat sinds v3.25.10. Plannen die daarvóór zijn gemaakt staan op de default Concept en verschijnen pas in de planning zodra ze op Geaccepteerd worden gezet. De vijf plan-statussen (Concept, Gereed, Verzonden, Geaccepteerd, Verloren) bestonden al, ook Verloren.

---


## v3.27.0 — Nieuw tabblad Planning (brok 1 + 2)
Eerste twee stappen van het Planning-tabblad, het jaaroverzicht dat de Excel/Numbers-planningsheet vervangt. Een matrix met klanten als rijen en jaren als kolommen, automatisch opgebouwd uit de onderhoudsplannen in Supabase. Gebouwd in brokken: dit is het fundament plus de matrix zelf. Capaciteit-percentage, uren, contant/abo-splitsing en het meenemen van de oude plannen volgen in brok 3 tot en met 5.

### ⚠️ Vereiste Supabase-migratie (brok 1)
Eénmalig draaien in het schilders-calc-project (idempotent):

```sql
ALTER TABLE onderhoudsplannen
  ADD COLUMN IF NOT EXISTS betaalmodel text NOT NULL DEFAULT 'abo';

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'onderhoudsplannen_betaalmodel_chk') THEN
    ALTER TABLE onderhoudsplannen
      ADD CONSTRAINT onderhoudsplannen_betaalmodel_chk CHECK (betaalmodel IN ('contant','abo'));
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS planning_handmatig (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  klant text NOT NULL,
  betaalmodel text NOT NULL DEFAULT 'contant' CHECK (betaalmodel IN ('contant','abo')),
  jaartal integer NOT NULL,
  bedrag numeric NOT NULL DEFAULT 0,
  omschrijving text DEFAULT '',
  reeds_uitgevoerd boolean NOT NULL DEFAULT false,
  volgorde integer NOT NULL DEFAULT 0,
  aangemaakt timestamptz NOT NULL DEFAULT now(),
  gewijzigd timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS planning_handmatig_klant_jaar_idx ON planning_handmatig (klant, jaartal);
ALTER TABLE planning_handmatig ENABLE ROW LEVEL SECURITY;
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'planning_handmatig' AND policyname = 'planning_handmatig_all') THEN
    CREATE POLICY planning_handmatig_all ON planning_handmatig FOR ALL TO authenticated USING (true) WITH CHECK (true);
  END IF;
END $$;
```

Bestaande calc-plannen komen op betaalmodel `abo` te staan, per plan om te zetten zodra de toggle er is (brok 4). De tabel `planning_handmatig` is nog leeg en wordt in brok 5 gevuld.

### Wijzigingen (brok 2)
- **Nieuw tabblad Planning** tussen Onderhoudsplan en Instellingen. Toont een jaarmatrix van alle onderhoudsplannen in de app: rijen zijn de klanten (uit de calc-klantnaam, alfabetisch), kolommen de jaren (dynamisch van vroegste tot laatste beurt). Per cel het bedrag inclusief BTW plus de korte beurt-naam. Reeds uitgevoerde beurten staan grijs met een badge. Onderaan een regel met het totaal per jaar.
- **Nog niet meegenomen** (volgt): capaciteit-percentage van de jaaromzet (default wordt 450.000), de uren-regel, de splitsing contant versus abo en de handmatige regels voor oude plannen.

### Code
- `_planningFetchAllPlannen` haalt alle plannen plus beurten op in twee queries, los van de editor-state.
- `_planningRekenPlan` rekent per beurt het bedrag per jaar (basis × indexfactor × btwfactor) uit met de bestáánde engine, via een tijdelijke state-swap op `_ohpState`. De reken-functies (`_ohpBeurtBasisBedrag`, `_ohpBtwFactor`, `_ohpIndexFactor`) en de offerte-bijlage blijven ongewijzigd. Nul risico voor bestaande features.
- `renderPlanningMatrix` laadt steeds vers zodat plan-bewerkingen meteen kloppen, en zorgt per plan dat de calc-body geladen is via `_loadCalcBody`.
- Nav-knop, panel en de tab-wissel-aanroep toegevoegd.

---


## v3.26.2 — Meetstaat: breedte vóór hoogte + vrije ×factor
Twee wensen uit de praktijk voor de meetstaat.

### ⚠️ Vereiste Supabase-migratie
Eénmalig draaien in het schilders-calc-project (idempotent):

```sql
ALTER TABLE meetstaat ADD COLUMN IF NOT EXISTS factor numeric NOT NULL DEFAULT 1;
```

Bestaande regels krijgen factor 1, dus hun totalen veranderen niet.

### Wijzigingen
- **Breedte vóór hoogte**: de kolommen "b (cm)" en "h (cm)" zijn van plaats gewisseld, zodat breedte als eerste maat wordt ingevoerd. De Enter-toets springt nu ook eerst naar breedte en dan naar hoogte. De focus na "+ Regel" landt op breedte. Doorgevoerd in zowel de tabel als de meetstaat-PDF. Geen reken-impact: oppervlakte b × h is gelijk aan h × b en de lengte-modus werkte al symmetrisch.
- **Vrije ×factor**: nieuw veld "factor" tussen aantal en totaal, met decimalen en standaard 1. Het rij-totaal wordt maat × aantal × factor (en bij de stuk-eenheid aantal × factor). De factor wordt opgeslagen per meetstaat-regel, gaat mee bij dupliceren van een calculatie en verschijnt in de meetstaat-PDF (gedimd weergegeven zolang hij 1 is).

### Code
- Nieuwe kolom verwerkt in `_mapMeetstaatFromDB` en `_mapMeetstaatToDB` (numeriek, default 1).
- Rij-totaal in `_meetstaatRijTotaal` vermenigvuldigt nu met de factor.
- `renderMeetstaat`, de Enter-navigatie (`msKey`), de nieuwe-rij-default en de dupliceer-flow bijgewerkt.

---


## v3.26.1 — Versie-geschiedenis en welkomstblok aangevuld (gaten gedicht)
Bij het terugkijken bleek dat zowel de Versie-geschiedenis-tijdlijn als het welkomstblok op het dashboard een gat hadden tussen v3.20.0 en v3.26.0. De bijwerk-stap voor beide overzichten was een tijd overgeslagen, waarschijnlijk door werk in parallelle chats, terwijl APP_VERSION en CHANGELOG wel doorliepen.

### Wijzigingen
- **RELEASE_HIGHLIGHTS** (de tijdlijn): 24 ontbrekende versies toegevoegd, v3.21.0 tot en met v3.25.12, als één regel per versie. Bron: het welkomstblok voor de v3.25-reeks en de CHANGELOG voor v3.24, v3.23 en v3.22.3.
- **Welkomstblok** (de paragrafen): 8 ontbrekende paragrafen toegevoegd tussen v3.24.5 en v3.22.3, namelijk de foto-versies v3.24.0 tot en met v3.24.3 en de VvE-versies v3.23.0 tot en met v3.23.3. Bron: de CHANGELOG.

### Niet meegedaan
- De versies v3.24.4 en v3.22.0 tot en met v3.22.2 hebben nergens een bewaard spoor en zijn overgeslagen in plaats van verzonnen. Daardoor zie je in beide overzichten bijvoorbeeld v3.24.5 meteen gevolgd door v3.24.3.
- De datums van de bijgevulde tijdlijn-regels staan op "eind mei 2026" omdat exacte dagdatums per versie niet waren vastgelegd. Te verfijnen in de array indien gewenst.
- Geen functionele of code-wijziging aan de app zelf, dit is puur de twee versie-overzichten.

---


## v3.26.0 — Automatische reisafstand via postcode (PDOK + OpenRouteService)
Tot nu toe zocht je de enkele reisafstand handmatig op in een navigatie-app (afstand van Koperslager 2 naar het werkadres) en typte je die over in het km-veld. Vanaf nu kan de app dat zelf: vul de postcode (en eventueel huisnummer) van het werkadres in, klik op "Afstand ophalen" en het km-veld wordt automatisch gevuld. Het veld blijft met de hand aanpasbaar, dus overrulen kan altijd.

### ⚠️ Vereiste Supabase-migratie
Eénmalig draaien in het schilders-calc-project (idempotent, veilig bij herhaling):

```sql
ALTER TABLE calculaties ADD COLUMN IF NOT EXISTS postcode text;
ALTER TABLE calculaties ADD COLUMN IF NOT EXISTS huisnummer text;
```

Huisnummer bewust `text` zodat toevoegingen als 12A of 2-bis passen.

### Eenmalige instelling
Onder Instellingen, nieuw blok "Automatische afstand":
- **OpenRouteService API-sleutel**: gratis aan te maken op openrouteservice.org. Wordt opgeslagen in de Supabase-instellingen (`app_settings.data.orsKey`), dus niet in de openbare GitHub-code.
- **Vertrekadres** (postcode + huisnummer): standaard leeg, eenmalig je bedrijfsadres invullen (Koperslager 2). Bewust een instelling in plaats van een vaste waarde in de code, zodat het wijzigbaar blijft en de exacte postcode niet hoeft te worden geraden.

### Hoe het werkt
1. PDOK Locatieserver zet zowel het vertrek- als het werkadres om naar coördinaten (gratis, geen sleutel, het officiële Nederlandse BAG-adresregister). Endpoint `api.pdok.nl/bzk/locatieserver/search/v3_1/free`, filter `type:adres`.
2. OpenRouteService berekent de rij-afstand (auto-profiel) tussen die twee punten.
3. De afstand wordt afgerond op 0,1 km en in het km-veld gezet, daarna opgeslagen en alle totalen herberekend.

De vertrek-coördinaten worden binnen de sessie gecachet (`_vertrekCoords`), zodat alleen het werkadres per keer wordt opgezocht. De cache wordt geleegd zodra je het vertrekadres in de instellingen wijzigt.

### Wijzigingen in code
- `_mapCalcHeaderToDB` en `_mapCalcHeaderFromDB`: `postcode` en `huisnummer` toegevoegd (opslaan en laden).
- Calc-scherm: velden "Postcode werkadres" en "Huisnr." plus knop "📍 Afstand ophalen" met een statusregel eronder. De knop heeft géén `lock-allowed` en wordt dus automatisch uitgeschakeld bij een vergrendelde calculatie.
- Reisafstand-veld: `step` van 1 naar 0,1 omdat de berekende waarde decimalen kan bevatten.
- Change-binding: `calcPostcode` en `calcHuisnummer` toegevoegd aan de map, persisten als tekst.
- Nieuwe `updSettingText`-helper voor tekst-instellingen (de bestaande `updSetting` doet `parseFloat` en is ongeschikt voor sleutel en postcode).
- Nieuwe functies `_pdokGeocode`, `_orsAfstandMeters` en `ophaalAfstand`.

### Foutafhandeling
Nette Nederlandse meldingen onder het veld bij: geen sleutel ingesteld, geen vertrekadres, lege postcode, adres niet gevonden, ongeldige sleutel (HTTP 401 of 403) of geen route. In alle gevallen blijft de handmatig ingevoerde waarde staan.

### Niet meegedaan
- **Alleen Nederlandse adressen**: PDOK dekt alleen NL. Duitse en Belgische werkadressen (Aken, Vaals, Herzogenrath) worden niet gevonden. Bewuste keuze voor deze versie. Wil je dat later wel, dan kan de adres-stap via OpenRouteService lopen (dekt heel Europa).
- **Geen autocomplete**: bewust een expliciete knop in plaats van zoeken-tijdens-typen, om API-aanroepen te beperken en jou de controle te laten.

---


## v3.25.12 — Dashboard-tegels nog veel compacter (mini-strip)
Tegels uit v3.25.11 waren al kleiner, maar nog steeds prominent. Deze versie maakt er een echte mini-strip van bovenaan het dashboard.

### Wijzigingen
- Getal-formaat: 1.55rem → 0.95rem (ongeveer halvering)
- Label-font: 0.6rem → 0.55rem; letter-spacing 0.1em → 0.08em
- Padding: 0.55rem 0.75rem → 0.3rem 0.55rem
- `minmax`: 150px → 110px → meer tegels naast elkaar
- `gap`: 0.6rem → 0.4rem
- `margin-bottom`: 1rem → 0.8rem

Op een gewone laptop passen alle acht tegels nu in één rij. Op smal scherm wraps het responsief naar 4+4 of 5+3.

---


De bibliotheek-tegels (Materialen, Bewerkingen, Verfsystemen, Ondergronden, Uurloon) en de succestegels (Calculaties, Onderhoudsplannen, Win-ratio) zijn samengevoegd tot één compactere tegel-grid op het dashboard. Scheelt ongeveer 40% verticale ruimte zonder iets aan informatie te verliezen.

### Wijzigingen
- Twee aparte grids samengevoegd tot één enkele grid.
- `grid-template-columns`: `minmax(180px, 1fr)` → `minmax(150px, 1fr)`. Met 8 tegels passen ze nu allemaal op één rij op een breed scherm (~1280px+), of netjes 4+4 op een gewone laptop.
- `gap`: 1rem → 0.6rem.
- `margin-bottom`: 1.5rem → 1rem.
- Per tegel: inline `padding: 0.55rem 0.75rem` toegevoegd om de default `settings-section`-padding te overschrijven.
- Getal-formaat: 2.2rem → 1.55rem, met `line-height: 1.15` voor compactheid.
- Label: font-size 0.65rem → 0.6rem; letter-spacing 0.12em → 0.1em.

### Niet meegedaan
- Geen aparte visuele scheiding tussen "bibliotheek" en "productie" tegels — bij compacte rendering werd dat juist drukker. De groepering blijft impliciet (eerste vijf = wat je hebt, laatste drie = wat je doet).
- Geen layout-forced 4-kolommen: `auto-fit` blijft, zodat 'm responsief schaalt naar 8 op rij, 4+4, 3+3+2 etc. afhankelijk van de schermbreedte.

---


Tot v3.25.9 volgde een onderhoudsplan automatisch de status van zijn bron-calculatie. In de praktijk klopt dat niet: calc-status en plan-status zijn twee verschillende beslissingen van de klant. Een klant kan de schilderopdracht accepteren maar het onderhoudsplan afwijzen — of andersom. Vanaf v3.25.10 heeft elk plan z'n eigen status, onafhankelijk van de calc.

### ⚠️ Vereiste Supabase-migratie
Eénmalig draaien in het schilders-calc-project:

```sql
ALTER TABLE onderhoudsplannen ADD COLUMN status TEXT;
UPDATE onderhoudsplannen op SET status = c.status
  FROM calculaties c WHERE op.calculatie_id = c.id;
UPDATE onderhoudsplannen SET status = 'concept'
  WHERE status = 'afspraak' OR status IS NULL;
ALTER TABLE onderhoudsplannen ALTER COLUMN status SET NOT NULL;
ALTER TABLE onderhoudsplannen ALTER COLUMN status SET DEFAULT 'concept';
ALTER TABLE onderhoudsplannen ADD CONSTRAINT onderhoudsplannen_status_check
  CHECK (status IN ('concept', 'gereed', 'verzonden', 'geaccepteerd', 'verloren'));
```

Bestaande plannen erven via stap 2 de status van hun bron-calc als startwaarde. 'Afspraak'-status is geen geldige plan-status (een plan ontstaat per definitie pas na opname), die wordt in stap 3 gemapt naar 'concept'. Daarna onafhankelijk te beheren.

### Wijzigingen
- **Datamodel**: `_mapOhpFromDB` / `_mapOhpToDB` nemen nu een `status`-veld mee (default `'concept'` bij ontbreken).
- **UI**: nieuwe `Status van plan`-dropdown naast `Type ontvanger` in de Onderhoudsplan-tab. Vijf waarden, met hint *"eigen status, los van de bron-calculatie"*.
- **`_ohpReadParamsFromUI`**: leest de status mee bij save.
- **`_ohpRenderParams`**: zet de dropdown bij het laden van een plan, en disable't 'm wanneer er geen bron-calc is.
- **Event-binding**: `ohpStatus` toegevoegd aan de lijst van velden die `_ohpScheduleSave` / `_ohpFlushSave` triggeren. Een wijziging slaat dus op via de bestaande debounce-flow.
- **Plannen-archief op dashboard** (v3.25.9): de status-bron is gewisseld van `calc.status` naar `r.status` (uit de plan-row zelf). Query haalt nu ook `status` op naast `id, calculatie_id, gewijzigd`.

### Niet meegedaan / bewust gelaten
- **Win-ratio-tegel blijft over calc-status** (niet plan-status). De win-ratio meet het commerciële succes van uitgebrachte schilderopdrachten — een plan dat geaccepteerd wordt is een extra metric die je in een latere versie eventueel als aparte tegel kunt toevoegen.
- **Default-status nieuw plan** is `'concept'`, niet `c.status` van de bron-calc. Een nieuw plan begint altijd vers in concept, ongeacht waar de calc staat.
- Status-wijziging triggert wel een `gewijzigd`-update (via `_mapOhpToDB`), waardoor het plan in het archief omhoog springt in de sortering — dat is intentioneel: zojuist-gewijzigd boven.
- Geen aparte "status-geschiedenis"-log. Mocht je willen weten *wanneer* een plan op geaccepteerd is gezet (los van algemene wijzigingen), is dat een latere uitbreiding.

### Les voor mezelf
- Eerder schreef ik in v3.25.9 dat plan-status uit calc kwam. Pas bij gebruik bleek dat semantisch fout. Bij toekomstige model-keuzes: bij iets dat een "eigen leven" lijkt te leiden (zoals een offerte naast een calc), eerder de vraag stellen *of het echt 1-op-1 dezelfde status moet hebben*. Niet aannemen op basis van convenience.

---


Onder het bestaande Calculaties-archief op het dashboard komt een tweede archief: **Onderhoudsplannen**. Dezelfde groepen-per-status-structuur als het calc-archief, dezelfde collapse-gedrag (alles default dicht), maar dan voor onderhoudsplannen. Klik op een rij → spring naar de Onderhoudsplan-tab met dat plan actief.

### Werking
- **5 status-groepen** in vaste volgorde: Concept · Gereed · Verzonden · Geaccepteerd · Verloren. De Afspraak-status doet niet mee — een afspraak heeft per definitie nog geen plan-content.
- **De status komt uit de calc**, niet uit het plan zelf. Onderhoudsplannen hebben geen eigen status-veld (`_mapOhpToDB` slaat niets op), ze "volgen" de status van hun bron-calculatie via `calculatie_id`.
- **4 kolommen per rij**: Project (naam + klant uit calc) · Aanvraag (= calc.opnameDatum) · Deadline (= calc.deadlineDatum) · Laatste wijziging (= plan.gewijzigd, NL-kort formaat zoals "12 jun 26").
- **Sortering** binnen elke groep: laatste wijziging desc — meest recent boven.
- **Klik op een rij** roept `openPlan(calcId)` aan: triggert eerst een tab-knop-click (zorgt dat de Onderhoudsplan-tab actief wordt via de bestaande nav-handler), daarna `_ohpSetBronCalc(calcId)` om het plan in beeld te krijgen, plus een soepele scroll naar boven.

### Nieuwe functies
- `renderPlannenArchief()` — async, doet één Supabase-query op `onderhoudsplannen` (alleen `id, calculatie_id, gewijzigd`), cross-referencet met `data.calculaties` voor klant/project/datums/status, groepeert per calc-status en rendert.
- `openPlan(calcId)` — tab-switch + plan activeren + scroll.
- `togglePlanSection(status)` — open/dicht-toggle per groep (los van calc-archief's `toggleDashSection`).
- `_planCollapsed` Set — collapse-state per status, default alle 5 dicht.
- `_fmtDatumKort(s)` — kort NL datum-formaat met 2-cijferig jaartal voor compactheid in het archief.

### Totaalbedrag bewust weggelaten
Een plan-totaal incl. BTW vereist `_ohpBeurtBasisBedrag` per beurt — die functie hangt aan `_ohpState.plan` (globale state) en vereist een volledig geladen calc met regels/onderdelen/scaling. Voor een archief-overzicht met alle plannen tegelijk zou dat óf een lange dashboard-load betekenen (alle calcs voorafgaand laden), óf een caching-mechanisme nodig hebben (extra DB-kolom + recompute bij elke plan- en beurt-mutatie). Voor v3.25.9 weggelaten omdat de archief-functie navigatie is — wil je het bedrag zien, open je het plan in de tab. Mogelijk caching toevoegen in een latere versie als de behoefte er is.

### Niet meegedaan / bewust gelaten
- Geen per-calc "heeft plan"-indicator in het calc-archief — dat zou symmetrisch zijn maar de gebruiker vraagt expliciet om navigatie via dashboard, dat dekt het.
- Geen filter-controls bovenaan (zoals zoek/datum). Het archief is georganiseerd via collapse — wil je een plan zien, klap je de status open. Bij grotere aantallen kan dit later.
- Geen "+ Nieuw plan"-knop in deze sectie — plannen worden aangemaakt vanuit een calculatie in de Onderhoudsplan-tab, niet vanaf het dashboard.

### Performance
Eén lichte query (alleen 3 kolommen) per dashboard-render. Cross-reference is in-memory (`data.calculaties` is al geladen). Geen state-mutaties, geen lazy loads. Schaalbaar tot honderden plannen zonder merkbare vertraging.

---


Onder de bestaande "bibliotheek"-tegels (Materialen / Bewerkingen / Verfsystemen / Ondergronden / Uurloon) staat nu een tweede tegel-rij met cijfers over de productie en het resultaat van het bedrijf: aantal calculaties, aantal onderhoudsplannen en de win-ratio. Visueel gelijk aan de andere tegels — dezelfde grid, dezelfde stijl, dezelfde accent-kleur — maar in een aparte grid eronder zodat ze duidelijk een eigen groep vormen.

### Drie tegels

**Calculaties** — `data.calculaties.length`. Alle statussen samen, inclusief afspraken en concepten. Geeft het totale werk-volume.

**Onderhoudsplannen** — via een `count: 'exact', head: true`-query op de `onderhoudsplannen`-tabel. Plannen zitten niet in `data.*` (worden lazy geladen per calculatie), dus deze count komt direct uit Supabase. Bij fout of geen data: "—".

**Win-ratio** — `geaccepteerd / (verzonden + geaccepteerd + verloren) × 100%`, afgerond op heel getal.
- Bewust niet over álle calculaties: een concept of afspraak is nog "in beweging", die meetellen zou de ratio kunstmatig drukken.
- Bij `uitgebracht === 0` toon "—" (anders deling-door-nul of een misleidende 0%).
- Hover toont absolute aantallen ("3 gewonnen van 5 uitgebrachte offertes").

### Wijzigingen
- HTML: tweede grid eronder met drie `settings-section`-divs, ids `statCalc` / `statPlannen` / `statWin`.
- `renderDashboard()`: drie regels voor calc-count, win-ratio (synchroon uit `data.calculaties`) en plannen-count (async via Supabase count-query, defensief tegen `_sb` undefined).

### Architectuur
- Geen nieuwe state of cache voor het plannen-aantal — gewoon één lichte count-query per dashboard-render. Goedkoop genoeg.
- De win-ratio berekening gebruikt `c.status === 'geaccepteerd'` en `['verzonden','geaccepteerd','verloren'].includes(c.status)`. Andere statussen (concept, afspraak) zijn bewust uitgesloten uit zowel teller als noemer.

---


Voorheen waren `Afspraak`, `Concept` en `Gereed` standaard open en `Verzonden`/`Geaccepteerd`/`Verloren` standaard dicht. Nu starten alle zes groepen dicht — alleen sectiekoppen tonen titel + aantal + totaal. Rustiger overzicht bij het openen van het dashboard.

### Wijziging
`_dashCollapsed`-Set bevat nu alle zes statussen ipv alleen de laatste drie:
```js
const _dashCollapsed = new Set(['afspraak', 'concept', 'gereed', 'verzonden', 'geaccepteerd', 'verloren']);
```

### Onveranderd
- De toggle-state (`toggleDashSection`) blijft per status werken — je kunt elke groep individueel open- of dichtklappen door op de kop te klikken.
- Geen persistentie van de open/dicht-state: bij elke page-load start je weer met alles dicht. Dat sluit aan bij de intentie "rustig openen" — wil je iets zien, klik je het zelf open.

---


De klant-autofill uit v3.25.4 reageerde alleen op het `change`-event van het projectnaam-veld. Dat event vuurt op blur — prima voor wijzigingen achteraf, maar bij "+ Nieuwe calculatie" wordt de naam via een prompt-modal ingevoerd. De naam wordt vervolgens programmatisch in het veld gezet bij het openen van de calc, en programmatische `value`-toewijzingen vuren **geen** change-event. Resultaat: klant bleef leeg ondanks pipe-naam.

### Wijziging
In `newCalc()`, na het lezen van de prompt-naam, wordt klant direct afgeleid uit het deel vóór `|` en meegegeven aan `_insertCalcDB`:
```js
const _pipeIdx = naam.indexOf('|');
const klant = _pipeIdx >= 0 ? naam.slice(0, _pipeIdx).trim() : '';
const fresh = await _insertCalcDB({ naam, status: 'afspraak', klant });
```

Geen pipe in de prompt-naam → klant leeg (niet de hele naam, want anders krijg je "Calculatie 5" als klant bij de default-prompt-naam).

### Onveranderd
De blur-handler uit v3.25.4 op het projectnaam-veld blijft werken voor latere wijzigingen — typ je in het veld iets aan, dan past klant zich automatisch aan (met respect voor handmatige overschrijving).

### Les voor mezelf
- Bij events: bedenk niet alleen *wanneer* maar ook *door wie* het event wordt getriggerd. `value = …` via JS triggert geen change. Voor "altijd reageren op programmatische wijzigingen" moet de logica óók in de programmatische code zelf staan — niet alleen in event-handlers.
- Twee complementaire paden: blur-handler vangt typewijzigingen op, expliciete code in `newCalc()` vangt prompt-aanmaak op.

---


In v3.25.3 was de wijziging gedaan in `_newCalcObj()` — die functie blijkt dode code (nergens aangeroepen). Het gedrag in de praktijk bleef daardoor onveranderd: nieuwe calculaties startten nog steeds op `concept` omdat de echte insert-flow (`newCalc → _insertCalcDB → _mapCalcHeaderToDB`) op de fallback `c.status || 'concept'` viel.

### Wijziging
Bij `newCalc()` wordt nu expliciet `status: 'afspraak'` meegegeven aan `_insertCalcDB`:
```js
const fresh = await _insertCalcDB({ naam, status: 'afspraak' });
```
`_mapCalcHeaderToDB()` pakt dat op via `c.status || 'concept'` — `c.status` is nu gevuld, dus de fallback wordt niet meer geraakt.

### Les voor mezelf
- Bij wijziging van defaults: **verifieer de aanroep-keten** voordat je vasthoudt aan een aanname. Een functie aanpassen heeft alleen effect als die functie ook gebruikt wordt.
- Snelle controle die ik had moeten doen: `grep -n "_newCalcObj" index.html` → 1 voorkomen (alleen de definitie) → rode vlag, niet gerefereerd dus zinloos om aan te passen.
- Dupliceren en de oude-data-migratie raken `status` netjes via een hardcoded `'concept'`, dus die zijn niet getroffen door deze fout.

### Niet meegedaan
- `_newCalcObj()` zelf laten staan als dode code (had bij deze sessie kunnen weggehaald, maar buiten scope). Status erin blijft op `'afspraak'` voor consistentie als 'm ooit gebruikt zou worden.

---


In de praktijk volgt de projectnaam vrijwel altijd het patroon `"Klantnaam | projectomschrijving"` — bv. *"Mordant | Tuinhuis"*. Het Klant-veld krijgt nu het deel vóór de pipe als auto-fill, zodat je niet elke keer dezelfde klantnaam opnieuw hoeft te typen.

### Logica
- **Klant leeg** → vullen met het deel vóór `|` (getrimd). Geen pipe in projectnaam? Dan wordt de hele projectnaam de klant.
- **Klant = vorige auto-waarde** → bijwerken naar nieuwe auto-waarde (typ je projectnaam aan, dan volgt klant).
- **Klant handmatig ingevuld als iets anders** (bv. "Familie Mordant" ipv "Mordant") → laten staan, geen overschrijving.

Hetzelfde "respect voor handmatige overschrijving"-patroon dat al gebruikt wordt voor opname-datum → deadline auto-fill (sinds v3.16.x). Triggert op `change`-event van het projectnaam-veld (op blur), dus pas zichtbaar zodra je het veld verlaat.

### Wijziging
- In de globale `change`-event handler (header form binding): vlak na het bepalen van `oldOpname`/`oldDeadline` nu ook `oldNaam` en `oldKlant` vastleggen. Na de hoofdupdate van `data.calc[k]` controleren of `k === 'naam'`, en de auto-fill toepassen indien de voorwaarden kloppen.
- Helper `_extractKlant(s)` inline gedefinieerd in dezelfde scope: pakt alles vóór de eerste `|` en trimt. Geen pipe? Dan de hele string.

### Niet meegedaan
- Geen aparte UI-aanwijzing dat het veld auto-gevuld is. Het patroon werkt voor jou onzichtbaar — het is een productivity-tweak, niet een nieuwe feature die uitleg behoeft.
- Geen retroactieve aanpassing van bestaande calculaties met lege klant-velden. Alleen nieuwe wijzigingen aan projectnaam triggeren de auto-fill.

---


Aansluiting op v3.25.2: in de praktijk is een nieuwe calculatie bijna altijd een opname-afspraak (klant belt, opname plannen, dan pas inhoudelijk uitwerken). Het opent vanaf nu dus direct in de Afspraak-categorie, scheelt elke keer een klik op de status-dropdown.

### Wijziging
- Default-template voor `addCalculatie()`: `status: 'afspraak'` (was `'concept'`).
- Dupliceren (`duplicateCalculatie()`) blijft `status: 'concept'` — een kopie heeft al inhoud, dus dat is geen afspraak meer.
- Migratie-pad (oude localStorage-data importeren) blijft `status: 'concept'` — bestaande, ingevulde data hoort niet als afspraak.

Eén regel code, één gedragswijziging — past in de bestaande Afspraak-flow zonder nieuwe knoppen of velden.

---


Voor opname-afspraken die ingepland zijn bij een klant maar nog geen uitgewerkte calculatie hebben. Workflow: klant belt, je plant opname in, je maakt alvast een calc-record aan met klantnaam (en eventueel datum/notitie), zet 'm op "Afspraak". Na de opname schuif je 'm via de status-dropdown naar "Concept" en werk je uit. Pure UI/sortering — datamodel en alle gegevens blijven onveranderd; alleen een extra waarde voor het bestaande `status`-veld.

### ⚠️ Vereiste Supabase-migratie (correctie achteraf)
In de oorspronkelijke release van v3.25.2 stond dat geen migratie nodig was. Dat klopte niet — `status` had een CHECK constraint die alleen de oude vijf waarden toeliet. Bij het wisselen van status naar "Afspraak" verscheen: `new row for relation "calculaties" violates check constraint "calculaties_status_check"`. Onderstaande SQL vervangt de constraint zodat 'afspraak' óók is toegestaan:

```sql
ALTER TABLE calculaties DROP CONSTRAINT IF EXISTS calculaties_status_check;
ALTER TABLE calculaties ADD CONSTRAINT calculaties_status_check
  CHECK (status IN ('concept', 'gereed', 'verzonden', 'geaccepteerd', 'verloren', 'afspraak'));
```

**Les voor Claude (en toekomstige sessies):** ga niet uit van een "vrij tekstveld" wanneer een kolom statussen bevat — altijd het schema verifiëren via `project_knowledge_search` of door de DDL op te vragen voor uitspraken doet over migraties. Eerder in deze sessie schreef ik "geen DB-migratie nodig" zonder de constraint te checken; dat is precies de aanname die fout uitpakt.

### Wijzigingen
**Status-set uitgebreid (5 plekken):**
- `STATUS_LABELS` in `renderCalculatiesArchief()`, print-headers (2×) en de bron-calc-kiezer in de Onderhoudsplan-tab: nu inclusief `afspraak: 'Afspraak'`.
- `STATUS_COLORS` in `renderCalculatiesArchief()`: `afspraak: '#8b5cf6'` (paars — onderscheidend van de bestaande grijs/oranje/blauw/groen/donkeroranje).
- `STATUS_ORDER` in `renderCalculatiesArchief()`: `['afspraak', 'concept', ...]` — Afspraak bovenaan in de groepering.
- `_ohpFilter.status` (bron-calc filter): `afspraak: false` als default (uit) — een afspraak gebruik je normaal niet als bron voor een onderhoudsplan.

**Bewerkbaarheid:**
- `_isCalcLocked(c)`: een calc met status `afspraak` is **niet** vergrendeld (zelfde behandeling als `concept`).
- `_touchCalc()`'s `isConcept`-flag: een afspraak telt ook als concept-achtig, dus bij wijzigen wordt het totaal-cache gewoon bijgewerkt.
- Gevolg: in een afspraak-record kun je naam/klant/datums vrij invullen en aanpassen. Daarmee bewust geen aparte tabel of nieuw datamodel nodig — een afspraak is gewoon een lege calculatie met status `afspraak`.

**Bron-calc-filter (Onderhoudsplan-tab):**
- Nieuwe checkbox "Afspraak" toegevoegd vóór de bestaande "Concept"-checkbox. Default uit; aanvinken laat afspraak-calc's in de lijst verschijnen (voor wie 'm toch ooit als bron wil gebruiken).

### Niet meegedaan / bewust gelaten
- ~~Geen DB-migratie nodig — `status` is een bestaande `TEXT`-kolom zonder enum-constraint.~~ **Onjuist** — er stond wél een CHECK constraint op `status`; zie de correctie-sectie hierboven voor de noodzakelijke SQL.
- Geen extra velden bij een afspraak (datum/tijd/adres apart). Bestaande velden volstaan; klanten-naam, notitie en opname-datum-veld (al aanwezig) zijn genoeg.
- Geen aparte "Nieuwe afspraak"-knop. Je maakt 'm via de gewone "Nieuwe calculatie"-flow en zet 'm via de status-dropdown op Afspraak.

---


Zodra je voor een onderhoudsplan een bron-calculatie hebt gekozen, verdwijnt de hele kies-UI (zoekbalk + status-filter-checkboxes + scrollbare lijst met calculaties) uit beeld. In plaats daarvan staat er één compact regeltje met de gekozen bron en een **Wijzig**-knop voor het geval je naar een andere bron wilt switchen. Scheelt visuele ruis tijdens dagelijks gebruik — de hele "riedel" hoort thuis bij het opstarten van een plan, niet bij het bewerken ervan.

### Wijzigingen
**HTML:**
- Nieuw element `#ohpBronCompact` boven het bestaande `#ohpBronWrap`-blok, in een lichtgrijs blokje met flex-layout: links de tekst "Bron-calculatie: [naam · klant]", rechts de Wijzig-knop.

**JS state:**
- Nieuwe boolean `_ohpBronEditing` (default `false`). Hij staat alleen op `true` tussen het moment dat de gebruiker op **Wijzig** klikt en het moment dat een nieuwe bron wordt geselecteerd.
- Nieuwe functie `_ohpWijzigBron()`: zet de flag op `true` en triggert de render.

**Aangepast — `_ohpRenderHuidigeBron()`:**
- Werkt nu drie elementen bij: het status-label, het summary-label én de zichtbaarheid van compact-blok versus volledig kies-blok.
- Bij `!calcId` of `calcId niet gevonden`: compact uit, volledig kies-blok zichtbaar (= nieuw plan, of plan op een verwijderde calc).
- Bij gekozen bron én `_ohpBronEditing === false`: compact tonen (flex), kies-blok verbergen.
- Bij gekozen bron én `_ohpBronEditing === true`: compact verbergen, kies-blok zichtbaar (gebruiker is aan het switchen).

**Aangepast — `_ohpSetBronCalc()`:**
- Zet `_ohpBronEditing = false` aan het begin, zodat na een wisseling automatisch wordt teruggekeerd naar de compacte weergave.

### Niet meegedaan / bewust gelaten
- De Parameters-`<details>`-summary toont de bron-naam al sinds v3.23.0 in het label "· Bron: [naam]" — die regel blijft ongewijzigd en doet z'n werk bij ingeklapt Parameters-blok.
- Geen migratie nodig (alleen UI-aanpassing, geen DB-wijzigingen).

---


De offerte-bijlage voor particuliere klanten is volledig heringericht: in plaats van "uitleg + cijfers eerst, dan persoonlijke details" begint het document nu met het persoonlijke verhaal van de woning, en pas daarna komt het commerciële verhaal. Voor de VvE-variant is alles ongewijzigd.

### Nieuwe pagina-volgorde particulier
**Pagina 1 — het verhaal**
- Persoonlijke aanhef: *"Hierbij ontvangt u het op maat gemaakte Onderhouds garantie+ plan voor uw woning."*
- §01 Wat we aantroffen — automatisch gevuld vanuit `calc.notities` (de notitie in de bron-calculatie)
- §02 Voor uw huis specifiek — de jaar-blokken, met de eerste beurt altijd benoemd als "Startonderhoudsbeurt"

**Pagina 2 — het plan**
- §03 Wat het plan u biedt — lead-tekst, hero met €/maand en de 6 zekerheden
- §04 Welke beurten zitten in het plan — controle- en herschilderbeurt-uitleg
- §05 De planning — alleen de horizontale tijdlijn (geen jaartabel meer)

**Pagina 3 — zekerheid**
- §06 Uw zekerheid — gelijk aan VvE: garantie-items, prijszekerheid/buiten-plan en quotes

### Belangrijke wijzigingen tegenover de oude particulier-versie
- **Totaalbedrag uit de hero gehaald.** De €/maand staat nu centraal; het cumulatieve "totale investering" bedrag is voor particulier weggehaald (was psychologisch afschrikkend). Hero strekt zich uit over de volle breedte met €/maand groot en sub-tekst "gemiddeld over X jaar · YYYY–YYYY · inclusief btw".
- **Jaartabel weggehaald.** De tabel onder de tijdlijn was een derde weergave van dezelfde info (jaartal-rij op tijdlijn + jaar-blokken op p1 + tabel). Voor particulier nu alleen de tijdlijn. Bij VvE blijft de tabel staan (zakelijke context vraagt om expliciete cijfers).
- **Aanhef-zin als prominente opening** vóór alle secties op pagina 1, in groter formaat met onderlijn.
- **Calc-notities-sectie** alleen tonen als er notities zijn ingevuld; anders begint het document direct met §01 Voor uw huis specifiek (sectienummering schuift automatisch op via de bestaande `nextSec()`-helper).

### Reeds-uitgevoerd visueel (gebruikt het v3.24.5 vinkje)
- **Tijdlijn**: kaart, dot, jaartal en verbindingsstem worden in grijze tinten getoond. Na het type-label komt "· reeds uitgevoerd" als gedempt suffix.
- **Jaar-blokken**: hele blok in grijze tint (linker-rand, dot, kop en tekst). Naast de kop een klein rond "reeds uitgevoerd"-badge in uppercase.
- De eerste beurt in het plan heet altijd "Startonderhoudsbeurt" — ongeacht status. Een reeds-uitgevoerde startbeurt blijft dus zichtbaar in het plan, maar duidelijk als verleden gemarkeerd.

### Architectuur
- De template-functie `_ohpBuildOfferteHTML` splitst de body nu in twee varianten via een ternary: één voor particulier (nieuwe omgekeerde volgorde, geen tabel) en één voor VvE (bestaande volgorde, met tabel). CSS, masthead, footer, en alle data-helpers zijn gedeeld.
- Nieuwe CSS-klassen: `.aanhef`, `.tl-card.done` (+ `.amt`, `.type`, `.stem` varianten), `.tl-dot.done`, `.tl-year.done`, `.yearblock.done` (+ `::before` + `.yhead` + `p` varianten), `.done-tag` (tijdlijn-suffix), `.done-badge` (jaar-blok badge).
- Aanhef en aangetroffen-content worden vooraf opgebouwd als variabelen (`aanhefHtml`, `aangetroffenHtml`); de ternary zorgt dat ze alleen voor de particulier-variant in de body terechtkomen, zonder dubbele `nextSec()`-side-effects.

### Niet meegedaan / bewust gelaten
- VvE-variant blijft volledig zoals 'ie was; herinrichting daarvan (indien gewenst, "kritisch kijken naar VvE-document") in een latere ronde.
- De `calc.notities` voor VvE blijft niet getoond — VvE heeft z'n eigen `plan.scopeOmschrijving`-veld voor "Wat valt onder dit plan" (§03 in VvE-variant). Geen overlap of duplicatie.

---


Eerste stap richting de psychologische herinrichting van de particulier-variant van de offerte-bijlage. Deze versie legt alleen de datalaag + UI voor het vinkje; het visuele effect (grijs tonen in tijdlijn/jaarblokken) komt mee in de volgende versie waarin de particulier-bijlage wordt heringericht.

### Vereiste Supabase-migratie (al uitgevoerd)
```sql
ALTER TABLE onderhoudsplan_beurten
  ADD COLUMN IF NOT EXISTS reeds_uitgevoerd BOOLEAN DEFAULT FALSE;
```

### Wijzigingen
**Datamodel:**
- `_mapBeurtFromDB`: leest nieuwe kolom `reeds_uitgevoerd` → JS-veld `reedsUitgevoerd` (boolean, default false).
- `_mapBeurtToDB`: schrijft `reedsUitgevoerd` → `reeds_uitgevoerd` weg.

**UI — bewerk-modal van een beurt:**
- Nieuw vinkje tussen het naam/jaar-blok en de modus-radio's: "Deze beurt is reeds uitgevoerd". Lichtgrijs blokje met uitleg eronder, visueel apart van de rekenkundige instellingen zodat het als status-veld opvalt.
- `_ohpOpenBeurtModal` vult het vinkje; `_ohpMbOpslaan` leest 'm uit en slaat 'm op via de bestaande `_updateBeurt`-flow.

### Architectuur
- Geen nieuwe tabel of query-functie. Enige backend-wijziging is één kolom met sensible default (FALSE), dus bestaande beurten zijn automatisch "nog niet uitgevoerd".
- Het veld doet in deze versie nog niets zichtbaars in de bijlage; dat komt in de volgende stap waarin we voor de particulier-variant de hele bijlage psychologisch omkeren (verhaal eerst, pitch tweede) en de Startonderhoudsbeurt anders weergeven afhankelijk van deze vlag.

---


Het klusdossier kent nu naast notities, taken en foto's ook **documenten**: losse PDF's die je aan een calculatie hangt — bijvoorbeeld een ingescande opname, een getekend formulier of een bestaand MJOP van een VvE. Hiermee is de fotomodule-reeks (fase 1–3) afgerond.

### Vereist (al gedaan)
Privé Storage-bucket `calculatie-documenten` + tabel `calculatie_documenten` met RLS en storage-policies.

### Wat je kunt doen
- In het paneel **"Notities, taken & foto's"** staat onderaan nu een **Documenten**-blok met een **"+ PDF"**-knop. Je kunt één of meerdere PDF's tegelijk kiezen.
- Elk document staat in de lijst met zijn **bestandsnaam**. Klik erop om het in een **nieuw tabblad** te openen; het ×-knopje verwijdert het (met bevestiging).
- De kop-samenvatting toont nu ook het aantal documenten, bv. "✎ · 4 foto's · 2 documenten".
- Bestanden tot 50 MB (grens gratis Supabase-laag); grotere worden netjes geweigerd met een melding.
- Een geüploade PDF gaat **niet** door de Archiveren-printsequentie — het ís al een PDF, dus je opent/downloadt 'm gewoon.

### Onder de motorkap
- PDF's worden as-is in Storage bewaard (geen verkleining), metadata (pad, naam, grootte) in de tabel; meegeladen bij het openen van een calc, net als de foto's.
- Tijdelijke (1 uur) signed link bij openen; om pop-upblokkering te vermijden wordt het tabblad synchroon binnen de klik geopend.
- Dezelfde nette opruiming: verwijder je een document, dan gaan bestand én rij weg; verwijder je een hele calculatie, dan wordt ook de documentmap (én de fotomap) uit Storage geveegd. Geen wezen.

---

## v3.24.3 — Foto-bijlage: grotere foto's
Na de eerste praktijkprint bleef de onderkant van de pagina leeg. De foto's in de bijlage zijn nu flink groter (vakhoogte van 6,5 naar 9 cm), zodat het 2×2-raster de A4 beter vult en details beter zichtbaar zijn. Nog steeds 4 per pagina. Liggende foto's blijven volledig passen (ze worden binnen het vak getoond, niet bijgesneden) en krijgen alleen wat smallere boven/onderranden. De kop op pagina 1 houdt genoeg marge zodat de pagina niet overloopt.

---

## v3.24.2 — Foto-bijlage als PDF · fase 2 (in Archiveren)
De foto's uit het klusdossier kunnen nu als nette PDF-bijlage geprint worden — ondergebracht bij de **Archiveren**-knop, naast Calculatie, Meetstaat, Offerte, Werkbon en Onderhoudsplan. Geen losse knop dus; alle PDF-uitvoer blijft op één plek.

### Wat het doet
- Nieuwe optie **"Foto-bijlage als PDF"** in de Archiveren-modal. Uitgegrijsd met de melding "geen foto's in deze calc" als er geen foto's zijn, in dezelfde stijl als de Meetstaat- en Onderhoudsplan-opties.
- Loopt mee in de bestaande archiveer-sequentie: vink je meerdere bijlagen aan, dan komt de foto-bijlage gewoon als één van de print-dialogen voorbij.
- **Layout:** kop in de stijl van de calculatie-print (Ernes-logo, projectnaam, klant, datum) en daarna **4 foto's per A4 (2×2)** met hun bijschrift eronder. Foto's worden volledig getoond (niet bijgesneden), zodat detail behouden blijft.
- De signed links en de afbeeldingen worden eerst volledig ingeladen vóór de print-dialoog opent, zodat er geen lege vlakken op papier verschijnen.

Hiermee is fase 2 klaar. Rest nog fase 3 (een opname-PDF opslaan), als je dat later wilt.

---

## v3.24.1 — Foto's bij een calculatie · stap 3 (UI in het klusdossier)
Nu zichtbaar en bruikbaar. Het "Notities & taken"-paneel heet voortaan **"Notities, taken & foto's"** en is daarmee een compleet klusdossier per calculatie.

### Wat je kunt doen
- **Foto's toevoegen** met de knop "+ Foto's". Die opent een bestandskiezer waarmee je meerdere foto's tegelijk kiest; op een telefoon biedt dezelfde knop automatisch camera-of-galerij aan. Elke foto wordt vóór upload verkleind, dus ook zware telefoonfoto's gaan vlot.
- **Galerij** met thumbnails in een raster. Onder elke foto een **bijschrift**-veldje ("voorgevel — kozijn rechtsonder rot").
- **Vergroten:** klik op een thumbnail voor een schermvullende weergave (handig om op locatie op je telefoon een scheur te beoordelen). Klik ergens om te sluiten.
- **Verwijderen** met het ×-knopje op de thumbnail (met bevestiging). Haalt het bestand én de regel weg.
- De **samenvatting** in de kop van het paneel toont nu ook het aantal foto's, bv. "✎ · 2/3 taken open · 4 foto's". Heeft een calculatie foto's, dan klapt het dossier vanzelf open.

### Onder de motorkap
- Foto's krijgen tijdelijke (1 uur) signed links, in één call voor de hele galerij opgehaald; verloopt een link tijdens een lange sessie, dan wordt hij bij de eerstvolgende weergave vernieuwd.
- Een uploadteller-knop ("Bezig met uploaden…") voorkomt dubbele acties tijdens het uploaden.

Hiermee is fase 1 compleet. Fase 2 (foto-bijlage printen) en fase 3 (opname-PDF) bouwen later voort op deze galerij.

---

## v3.24.0 — Foto's bij een calculatie · stap 2 (datalaag)
De onzichtbare onderbouw voor foto's per calculatie. Nog niets te klikken — dat komt in stap 3 (het fotoblok in het Notities & taken-paneel). Deze stap zet alleen de leidingen aan.

### Vereist (al gedaan)
Tabel `calculatie_fotos` + RLS, en een privé Storage-bucket `calculatie-fotos` met de bijbehorende policies. Bestanden leven in Storage, de metadata (pad, bijschrift, volgorde) in de tabel.

### Wat erbij komt
- `fotos`-array op elke calculatie, die parallel met de taken/staart/meetstaat wordt meegeladen bij het openen van een calc.
- **Verkleinen vóór upload:** een canvas-stap brengt elke foto terug naar max 1600 px langste zijde, JPEG kwaliteit 0,8 (~250–400 KB), ongeacht de oorspronkelijke grootte.
- **Upload:** verkleinen → naar Storage (`{calculatie_id}/{willekeurig}.jpg`) → metadata-rij. Mislukt de rij, dan wordt het zojuist geüploade bestand teruggehaald — geen wezen.
- **Tonen:** tijdelijke (1 uur) signed links worden in één call voor de hele galerij opgehaald, passend bij de privé-bucket.
- **Bijschrift & verwijderen** per foto; verwijderen haalt eerst het bestand uit Storage, dan de rij.
- **Opruimen van wezen:** bij het verwijderen van een hele calculatie wordt eerst de complete fotomap van die calc uit Storage geveegd, daarna pas de calculatie zelf. Netjes, zoals beloofd.

### Nog niet zichtbaar
De upload-, sign-, bijschrift- en verwijder-functies bestaan al, maar worden pas aangeroepen vanuit de UI in stap 3. Tot dan is er in de app niets veranderd dat je kunt zien of klikken.

---

## v3.23.3 — VvE-variant offerte-bijlage · chunk C (jaartabel + scope-sectie)
Laatste chunk van de VvE-variant. Hiermee is de schakelaar volledig: Particulier en VvE leveren nu elk een complete, passende bijlage.

### Jaartabel met dubbele BTW-kolom (VvE)
- Bij VvE toont de planningstabel twee bedragkolommen: **Excl. btw** en **Incl. btw**, met een totaalregel onder beide. De beheerder kan zo de excl.-bedragen rechtstreeks in de MJOP zetten en de incl.-bedragen voor de reservering gebruiken.
- Bij Particulier blijft de tabel ongewijzigd (één kolom, incl. btw).
- Rekenkern: per beurt wordt nu zowel het excl.- (`basis × indexfactor`) als het incl.-bedrag bijgehouden; de excl.-totaaltelling loopt mee in de lus, dus geen afrondingsdrift t.o.v. de incl.-som.

### Scope-sectie (VvE)
- Het scope-tekstveld uit chunk A verschijnt nu als eigen sectie **"Wat valt onder dit plan"** op pagina 2, vóór de beurt-uitleg. Bedoeld voor de afbakening: welke gevels, kozijnen, houten delen, galerijhekken en bergingen wel/niet onder het plan vallen.
- De sectie verschijnt alleen als het veld is ingevuld. Is het leeg, dan wordt de sectie overgeslagen en schuift de nummering vanzelf terug (VvE zonder scope = 01–05, met scope = 01–06).
- Lege regels in het tekstveld worden alinea's; enkele regelovergangen blijven behouden.

### Getest
Generator-rooktest met gestubde helpers bevestigt de sectienummering in alle drie de gevallen (Particulier, VvE+scope, VvE zonder scope) en de juiste tabelkolommen, hero-getallen en MJOP-notitie per variant.

### Aandachtspunt layout
Pagina 2 draagt bij VvE nu scope + beurt-uitleg + planning. De pagina's hebben een vaste A4-hoogte (overschot wordt afgekapt). Houd de scope-tekst daarom beknopt — een paar regels — zeker bij een lange looptijd met veel tabelrijen.

---

## v3.23.2 — Uitlijning parameters-blok
Kleine UI-fix na de praktijktest van chunk A/B.

- Het label "Type ontvanger" loopt door zijn hinttekst over twee regels. In het parameters-grid duwde dat het dropdown-veld lager dan de andere vier velden (Prijspeil, Looptijd, Indexering, BTW), waardoor de rij scheef oogde.
- Opgelost door de invoervelden in dit grid (`#ohpParamGrid`) onderaan uit te lijnen: labels van verschillende hoogte trekken de velden niet meer scheef. Scoped op alleen het onderhoudsplan-parameters-grid, de overige form-grids in de app blijven ongewijzigd.

---

## v3.23.1 — VvE-variant offerte-bijlage · chunk B (teksten)
De generator splitst nu op `ontvangerType`. Bij Particulier blijft de bijlage exact zoals in v3.22.3; bij VvE wisselen de teksten. Eén codebase, twee varianten.

### Wat wisselt bij VvE
- **§01 lead:** gericht op het complex en het ontzorgen van het bestuur in plaats van de individuele woningeigenaar.
- **Hero-getal:** toont **gemiddeld per jaar te reserveren** (sluit aan op het reservefonds) in plaats van een maandbedrag. De totale investering rechts blijft gelijk.
- **Benefits:** VvE-set — vaste bedragen als MJOP-basis, aansluiting op de reservefonds-begroting, één aanspreekpunt voor bestuur/beheerder, 100% garantie, Vakwerk Plusgarantie met geschillenregeling, bestuur ontzorgd.
- **§02-kop:** "Voor uw complex specifiek" in plaats van "Voor uw huis specifiek".
- **MJOP/ALV-notitie:** callout onder de jaartabel — de bedragen kunnen rechtstreeks in de MJOP en ter besluitvorming naar de ALV; cijfers per onderdeel op verzoek.
- **Quotes:** beheerder/bestuur-gericht. **Let op:** dit is voorlopige voorbeeldtekst — vervang door een echte VvE-referentie zodra je die hebt.

### Techniek
- **Dynamische sectienummering** via een `nextSec()`-teller in plaats van vaste 01–05. Daardoor schuift de nummering vanzelf op zodra in chunk C de scope-sectie erbij komt (alleen VvE).
- Alle variant-teksten staan gebundeld bovenaan `_ohpBuildOfferteHTML` (`leadHtml`, `heroInner`, `benefitsHtml`, `sec02Title`, `mjopNote`, `quotesHtml`), zodat de template-body overzichtelijk blijft.

### Nog niet in deze chunk
De jaartabel toont nog alleen incl. btw (één kolom), en de scope-sectie ontbreekt nog. Dat is chunk C.

---

## v3.23.0 — VvE-variant offerte-bijlage · chunk A (datalaag + schakelaar)
Eerste stap richting een VvE-versie van de offerte-bijlage. Eén generator, twee varianten via een schakelaar; in deze chunk alleen de datalaag en de UI. De bijlage zelf verandert nog niet — dat komt in chunk B (teksten) en C (jaartabel + scope-sectie).

### ⚠️ Eerst in Supabase draaien (vóór testen)
De opslag verwacht twee nieuwe kolommen op `onderhoudsplannen`. Draai deze migratie eerst, anders mislukt het opslaan van plannen:
```sql
alter table onderhoudsplannen
  add column ontvanger_type text not null default 'particulier',
  add column scope_omschrijving text;
```

### Wijzigingen
- **Schakelaar "Type ontvanger" (Particulier / VvE / beheerder)** toegevoegd aan het parameters-blok van de Onderhoudsplan-tab. Default `particulier` — bestaande plannen blijven dus ongewijzigd.
- **Scope-veld** ("wat valt onder dit plan") als textarea, dat alleen verschijnt zodra VvE is gekozen. Bedoeld voor de afbakening van onderdelen (gevels, kozijnen, galerijhekken, bergingen) die in chunk C als aparte sectie op de bijlage komt.
- **Datalaag:** `ontvangerType` en `scopeOmschrijving` toegevoegd aan het plan-object en aan de Supabase-mapping (`ontvanger_type`, `scope_omschrijving`). Lezen, opslaan (debounced) en herladen werken net als de overige parameters.
- Velden zijn alleen bedienbaar als er een bron-calculatie gekozen is, conform de rest van het parameters-blok.

### Nog niet zichtbaar
De offerte-bijlage (`_ohpBuildOfferteHTML`) gebruikt deze velden nog niet — print je nu een bijlage, dan is die identiek aan v3.22.3, ongeacht het gekozen type. Dat is bewust: eerst de datalaag stabiel, dan de presentatie.

---

## v3.22.3 — Offerte-bijlage: logo's ingebed + taalpuntjes
Twee verbeteringen na de praktijktest.

### Logo's nu ingebed (base64) — vallen nooit meer weg
- Beide logo's (`ernes-logo.png` en het Onderhouds garantie+ plan-logo) staan nu als base64 data-URI rechtstreeks in de code, in plaats van als relatief bestandspad.
- Aanleiding: het Ernes-logo verdween uit de geprinte bijlage omdat het bestand niet in de repo stond. Met inbedden is de bijlage volledig self-contained qua afbeeldingen — er hoeven **geen losse logo-bestanden meer naast index.html** te staan voor de offerte-bijlage.
- Logo's vooraf geoptimaliseerd (320px breed) zodat de base64 compact blijft; index.html groeit hierdoor ~50kb.

### Taalcorrecties in de vaste teksten
- **Gedachtestreepjes verwijderd** uit de lopende vaste teksten (§1 en §5): vervangen door punten of komma's waar dat natuurlijker leest. Voorbeeld: "wanneer wat moet — dat doen wij" → "wanneer wat moet. Dat doen wij."
- **Komma vóór "en" weggehaald** in opsommingen (geen Engelse stijl meer): "voeren het op tijd uit, en garanderen" → "…uit en garanderen"; "aangebracht, en bescherming" → "aangebracht en de bescherming".
- Bewust ongemoeid gelaten: het jaartal-bereik in de kop ("2025 — 2035") en de bronvermelding bij de citaten ("— klant Ernes Schilders") — dat zijn functionele streepjes, geen gedachtestreepjes.
- De "voor uw huis"-teksten per beurt blijven vrije invoer; eventuele streepjes daarin typt en bepaalt Gian zelf.

---


Fix na praktijktest: de uit de app geprinte PDF miste de visuele elementen die de proef zo mooi maakten (zwarte hero-balk, oranje gevulde tijdlijn-dots, stems, callout-achtergrond) en gebruikte een verkeerd lettertype. Oorzaak lag in het printgedrag van de browser, niet in de opmaak zelf.

### Wijzigingen
**Achtergrondkleuren printen nu mee:**
- Toegevoegd aan de gescopte bijlage-CSS: `.ob, .ob *, .ob *::before, .ob *::after { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }`.
- Chrome print standaard géén achtergrondkleuren bij `window.print()` (afhankelijk van de "Achtergrondafbeeldingen"-checkbox). Deze regel forceert ze, zodat de hero-balk, oranje dots, stems en callouts altijd verschijnen — ongeacht de printinstelling van de gebruiker.

**Lettertype geladen vóór printen:**
- `_ohpPrintOfferte()` wacht nu met `document.fonts.load(...)` op de vier Libre Franklin-gewichten (400/600/700/900) voordat `window.print()` wordt aangeroepen.
- De app gebruikt zelf Inter; Libre Franklin werd pas opgehaald zodra de bijlage het nodig had. Zonder deze wachtstap printte de browser met een fallback-font omdat het lettertype nog niet binnen was.

### Resultaat
De uit de app geprinte PDF is nu visueel identiek aan de ontwerp-proef: juiste huisstijl-kleuren, juiste lettertype, dynamische tijdlijn met gevulde knopen en verbindings-stems.

---


Fix na de eerste praktijktest met een 10-jaarsplan (2025–2035). Bij veel jaartallen liep de layout vast op twee punten; beide opgelost.

### Wijzigingen
**Tijdlijn — geen overlap meer bij veel jaren:**
- De bedrag-kaartjes staan nu **afwisselend boven en onder** de tijdlijn (klassen `.tl-card.hi` / `.tl-card.lo`), via een `werkIdx`-teller in de generatie-loop. Naburige werkjaren botsen daardoor nooit meer, ongeacht looptijd of onderlinge afstand.
- De "geen werkzaamheden"-sublabels (`.tl-sub`) zijn van de tijdlijn verwijderd — die overlapten bij dicht opeenstaande jaren ("werkzaamhedenwerkzaamheden"). De info staat al volledig in de jaartabel eronder.
- Tijdlijn-hoogte 184px → 200px; as naar het midden; jaartallen consistent onder de as; verbindings-stems per niveau (hi 108px / lo 52px).

**Pagina-indeling — niets valt meer af:**
- De Prijszekerheid / Wat-valt-buiten-blokken zijn van pagina 2 naar pagina 3 verplaatst (onder §5 Uw zekerheid, waar ze thematisch ook passen). Bij 11 tabelrijen vielen ze voorheen buiten pagina 2.
- Tabelrijen compacter (`padding` 7px → 4.5px) en tijdlijn-marges kleiner, zodat tijdlijn + volledige jaartabel + totaalregel samen op pagina 2 passen tot ~15 jaar looptijd.

### Resultaat
Een 10-jaarsplan rendert nu correct op 3 pagina's: p1 plan + voor-uw-huis, p2 beurt-uitleg + tijdlijn + volledige tabel, p3 zekerheid + prijszekerheid + quotes.

---


De tweede en grote chunk: een nieuwe knop "📄 Offerte-bijlage" in de Onderhoudsplan-tab genereert een volledig vormgegeven PDF van 3 pagina's in de Ernes-huisstijl, bedoeld als bijlage bij de Yoobi-offerte. Geen NAW op de bijlage (privacy blijft bij Yoobi); de koppeling loopt via de offerte waaraan de bijlage hangt.

### Vereiste bestanden in de repo (naast index.html)
- `ernes-logo.png` — getrimd Ernes Schilders-logo (wordt apart meegeleverd)
- `onderhouds-garantie-plus.jpg` — bestond al (gebruikt door de oude print)

Het lettertype **Libre Franklin** wordt via Google Fonts geladen (toegevoegd aan de bestaande font-link).

### Wat de bijlage toont
- **Pagina 1:** masthead (Ernes-logo + Onderhouds garantie+ plan-logo), §1 "wat het plan inhoudt" met hero (gemiddeld per maand + totaal), 6 voordelen-bullets, §2 "voor uw huis specifiek" met een jaar-blok per beurt gevuld uit `offerteTekst`.
- **Pagina 2:** §3 uitleg controle-/herschilderbeurt, §4 **dynamische tijdlijn** (gelijkmatig verdeeld over het werkelijke aantal jaren; werkjaren met bedrag + type-label, lege jaren grijs) + jaartabel met totaalregel + prijszekerheid/buiten-plan blokken.
- **Pagina 3:** §5 zekerheid (garantie wel/niet, Vakwerk Plusgarantie, opzegbaar) + 2 klantquotes.

### Nieuwe functies
- `_ohpTypeLabel(naam)`: leidt een kort type-label af ("Controlebeurt"/"Herschilderbeurt"/…) uit de beurt-naam voor tijdlijn-card en jaarblok-kop.
- `_ohpBuildOfferteHTML(plan, calc)`: bouwt de complete bijlage-HTML met ingebedde, gescopte `<style>` (alle CSS onder `.ob` zodat het niet botst met de bestaande print-styling). Hergebruikt de bestaande rekenhelpers (`_ohpBeurtBasisBedrag`, `_ohpIndexFactor`, `_ohpBtwFactor`, `eur`).
- `_ohpPrintOfferte()`: validatie + `printArea` vullen + `window.print()`. Zelfde Chromium-printengine als de ontwerp-proef, dus identieke output.

### Slimme details
- **"Let op:"-conventie**: begint een alinea in een beurt-tekst met "Let op:", dan wordt die automatisch als oranje aandachtsblok (callout) gerenderd.
- **Maandbedrag** volgt de plan-looptijd: `totaalGemiddelde / looptijdJaren / 12`. Bij Penders (looptijd 5) → € 195/maand; pas de looptijd aan om dit te sturen.
- Vaste pagina-hoogte (296mm, `overflow:hidden`) + `page-break-after` houdt het exact op 3 pagina's.

### Architectuur
- Geen backend-wijziging in deze chunk (kolom `offerte_tekst` kwam in v3.21.0).
- De bijlage hergebruikt het bestaande `printArea` + `@media print`-mechanisme; de gescopte `<style>` in de innerHTML overschrijft waar nodig de generieke print-CSS.

---


Eerste bouwsteen voor een automatisch gegenereerde, vormgegeven PDF-bijlage bij de Onderhouds garantie+ plan-offerte. Deze chunk legt de datalaag: een vrij tekstveld per beurt waarin Gian per inspectie noteert wat hij aantrof en wat er gebeurt. De generator zelf (de mooie bijlage-PDF) volgt in chunk 2.

### Vereiste Supabase-migratie (eenmalig, vóór gebruik)
```sql
ALTER TABLE onderhoudsplan_beurten
  ADD COLUMN IF NOT EXISTS offerte_tekst TEXT DEFAULT '';
```

### Wijzigingen
**Datamodel:**
- `_mapBeurtFromDB`: leest nieuwe kolom `offerte_tekst` → JS-veld `offerteTekst` (default leeg).
- `_mapBeurtToDB`: schrijft `offerteTekst` → `offerte_tekst` weg.

**UI — bewerk-modal van een beurt:**
- Nieuw `<textarea id="ohpMbOfferteTekst">` onderaan de modal-body, onder het basisbedrag-blok, met label "Voor de offerte-bijlage — wat troffen we aan / wat gaan we doen" en een voorbeeld-placeholder.
- `_ohpOpenBeurtModal` vult het veld met `b.offerteTekst`.
- `_ohpMbOpslaan` leest het veld en slaat het mee op via de bestaande `_updateBeurt`.

**Architectuur:**
- Geen nieuwe tabel, geen nieuwe query-functie — hergebruik van de bestaande beurt-update-flow. De enige backend-wijziging is één kolom.
- Tekst is optioneel: leeg laten is prima, dan toont de bijlage straks alleen jaar + beurttype.

---


Antwoord op een al lang sluimerende UX-vraag: kun je in een specifieke calc-regel afwijken van de bibliotheek-materiaal zonder een nieuwe bewerking of een nieuw verfsysteem aan te maken? Vanaf vandaag: ja, direct in de calculatie zelf.

### Wijzigingen

**UI in calc-regel-stappen:**
- De voorheen read-only materiaal-tekst (`<span class="regel-stap-mat">${matInfo}</span>` met materiaal-naam + verbruik + matKost als gehavende tekst) is vervangen door drie inline elementen binnen dezelfde grid-kolom:
  1. **Materiaal-dropdown** (`<select>`) met slim groep-filter — toont per default alleen materialen uit de groep die past bij de bewerking-naam (gronden → grondverf, aflakken → dekverf, etc., via de bestaande `_resolveExpectedGroup` mapping van v3.18.5). Inclusief defensief: als het huidige materiaal buiten de filter valt blijft het zichtbaar in de dropdown zodat de selectie niet "verdwijnt".
  2. **Verbruik-input** (`<input type="number" step="0.001">`) — direct naast de dropdown, smal (60px), `disabled` als er geen materiaal gekoppeld is.
  3. **Eenheid-label** (mat-eenheid/bewerking-eenheid, bv. "L/m²") — read-only, alleen ter referentie.
  4. **Filter-knop** (`☰`) — toggle om het groep-filter handmatig uit te zetten en de hele materialen-lijst te tonen. Per-stap state, niet persistent (resetten bij F5).
- De totaal-€-kolom rechts toont nog steeds het stap-totaal (mat + arbeid). De extra `(0.012 L · € 0.85)` preview-info die voorheen onder de materiaal-naam stond is weggevallen — dubbele informatie nu de gebruiker zelf verbruik en materiaal direct ziet en muteert.

**Functies:**
- Nieuwe `updRegelStapMateriaal(hgId, odId, rId, idx, materiaalId)`: pakt naam/eenheid/prijs/groep van het nieuwe materiaal en schrijft alle 5 snapshot-velden in één DB-write weg via `_updateStapSnapshotDB`. Verbruik blijft staan — dat wordt apart aangepast via de bestaande generieke `updRegelStap(hgId, odId, rId, idx, 'verbruik', val)`.
- Nieuwe `toggleMatFilterRegelStap(stapKey)` met eigen Set `_matFilterOffRegelStap` — naast de bestaande `_matFilterOff` van v3.18.5. Twee aparte sets omdat de toggle in de Bewerkingen-tab `renderBewerkingen()` aanroept en de calc-versie `renderCalcStructuur()`.

**Architectuur — waarom dit zonder backend-wijzigingen kon:**
- De `calc_regel_stappen` tabel in Supabase heeft sinds v3.0 elke stap als aparte rij met **alle materiaal-velden als eigen kolommen** (`materiaal_id`, `materiaal_naam`, `materiaal_eenheid`, `materiaal_prijs`, `materiaal_groep`, `verbruik`). Het rekenmodel `calcSnapshotStep` (regel 7373) leest direct uit deze snapshot-velden, niet uit `data.materialen`. Dit is het zogenaamde **snapshot-patroon** — calculaties zijn historische foto's, niet live-views.
- Wat we vandaag hebben gebouwd is dus puur UI: de DB-shape stond al toe wat we nu doen, de update-functie `_updateStapSnapshotDB` schreef alle materiaal-velden al weg. Er was alleen geen control om het te triggeren.

**UX-keuzes vooraf bevestigd:**
- Materiaal + verbruik aanpasbaar (geen prijs-override — daarvoor moet je naar de Materialen-tab).
- Geen visuele "aangepast"-badge — silent override, jouw calc, jouw beslissing.
- Geen "reset naar bibliotheek-default" knop — eens aangepast blijft aangepast tot je 't handmatig terug zet.

### Niet aangepast
- De **bibliotheek** (`data.bewerkingen`, `data.materialen`, `data.systemen`) blijft onaangetast bij elke materiaal-wissel in een calc-regel. Wijzigingen blijven gescoopt op die ene calc-regel-stap.
- De grid-template van `.regel-stap` (`22px 2fr 1.6fr 0.6fr 0.7fr 90px`) blijft hetzelfde — de drie nieuwe elementen passen in de bestaande 1.6fr-materiaal-kolom als inline-flex.
- Print, Werkbon en Yoobi-export gebruiken al de snapshot-data van `calc_regel_stappen` — aangepaste materialen komen automatisch correct mee in alle exports.
- De backwards-compatibiliteit van bestaande calculaties: alle calculaties van vóór v3.20.0 blijven exact zo werken — hun stappen hadden al gewoon `materiaal_id` etc. ingevuld via de snapshot.

### Versie
APP_VERSION: `v3.19.2` → `v3.20.0`. Minor bump want nieuwe functionele feature (per-stap materiaal-override), niet alleen styling.

---

## v3.19.2 — Scheidingslijntjes Meetstaat-samenvattingen donkerder
Kleine maar gerichte UX-tweak op basis van gebruikersfeedback: bij grotere calculaties met veel meetregels werd het volgen van een rij in de "Totalen per calc-regel" en "Project-totaal per regel-type" lijstjes moeilijk omdat de stippellijntjes te licht waren om je oog over de regel te leiden.

### Wijzigingen

- In drie identieke render-plekken (regel 7986, 8033 en 8115 in `index.html`) is de inline `border-bottom: 1px dashed var(--paper-deep);` vervangen door `border-bottom: 1px dashed color-mix(in srgb, var(--paper-deep), var(--muted));` — een 50/50 mix tussen de bestaande lichte tint en de muted-tekstkleur.
- Effectief: de dashed-streep is ongeveer twee keer zo grijs als voorheen. Subtiel genoeg om visueel rustig te blijven, donker genoeg om het oog van de regel-naam links naar het getal rechts te begeleiden.
- Drie plekken meegenomen omdat ze allemaal hetzelfde leesprobleem hebben:
  - "Totalen per calc-regel" — hoofd-render (regel 7986)
  - "Project-totaal per regel-type" — geaggregeerde regel-types over alle onderdelen (regel 8033)
  - "Totalen per calc-regel" — secundair render-pad (regel 8115, bij verversen na meetstaat-mutatie)

### Browser-compatibiliteit
`color-mix(in srgb, ...)` is sinds 2023 ondersteund in alle moderne browsers (Chrome 111+, Safari 16.2+, Firefox 113+). Voor deze app (Chrome op desktop in Limburg in 2026) geen risico.

### Niet aangepast
- Lijn-dikte blijft 1px (niet verdikt naar 2px — Gian vroeg om grijsheid, niet pixel-dichtheid).
- Lijn-stijl blijft `dashed` (niet `solid` of `dotted`).
- Andere scheidingslijntjes elders in de app onaangetast — alleen de drie locaties in de Meetstaat-samenvatting.

### Versie
APP_VERSION: `v3.19.1` → `v3.19.2`. Patch-bump.

---

## v3.19.1 — Versie-geschiedenis uitgebreid (oerjaren + recente sessie)
Data-update voor de versie-tijdlijn op het dashboard: 15 nieuwe entries die het verhaal van de app completer maken. Geen feature-code, geen UI-shifts — alleen `RELEASE_HIGHLIGHTS` aangevuld en de datum-render iets toleranter gemaakt.

### Wijzigingen

**`RELEASE_HIGHLIGHTS` array uitgebreid:**

**Bovenaan** (5 nieuwe recente entries — newest first):
- `v3.19.0` (25 mei): Verfsystemen-tab master-detail layout
- `v3.18.8` (25 mei): Cluster-volgorde ↑/↓ vanuit Bewerkingen-tab
- `v3.18.7` (25 mei): Inklap-clusters Bewerkingen-tab
- `v3.18.6` (24 mei): CSV-import voor bewerkingen — Chunk 3 normenboek
- `v3.18.5` (24 mei): Blauwe normenboek-streep + slimme materiaal-dropdown — Chunk 2 normenboek

**Onderaan** (10 historische entries — toegevoegd na de bestaande `v3.8.2`):
- `v3.7.0`: Calc-vergrendeling bij statussen Gereed/Verzonden/Geaccepteerd/Verloren met snapshot van instellingen
- `v3.5.0`: Multi-user authenticatie via Supabase Auth (tussen-stadium, gemarkeerd)
- `v3.0.0`: Supabase-migratie (van localStorage naar Postgres + RLS, tussen-stadium, gemarkeerd)
- `v2.4.1`: Notities-paneel bugfix + per-calc onthouden van open/dicht
- `v2.3.6`: Meetstaat regel-totalen sync-volgorde bugfix
- `v2.3.5`: Tabellen compacter (kleinere cell-padding)
- `v2.3.4`: Verfsysteem-tegels visueel opgeschoond (emoji → strakke labels)
- `v2.3.3`: Calc-regel hoeveelheid-veld + meetstaat-totaal weer correct met 📐-badge
- `v2.3.2`: Meetstaat m¹ symmetrische lengte (h of b)
- `v2.3.1`: Meetstaat spinner-pijltjes weg + niet meer renderen tijdens typen (Enter-flow)

**Datum-strategie:**
- 5 recente entries: exacte ISO-datums (`2026-05-24` / `2026-05-25`).
- 10 historische entries: vrije tekst `'begin mei 2026'` — geen exacte datums beschikbaar in git log of geheugen.
- `_formatDatumNL()` aangepast om niet-ISO strings letterlijk door te laten i.p.v. lege string te returnen. Bestaande entries (alle 53 daarvoor) blijven exact zo renderen als voor deze release.

**CSS-aanpassing:**
- Datum-span in `renderVersieGeschiedenis()`: `min-width` van 6.5rem → 8.5rem en `white-space: nowrap` toegevoegd, zodat "begin mei 2026" (14 karakters) niet wrapt of zichzelf afkort.

**Tussen-stadia v3.0.0 en v3.5.0:**
- We hebben geen feitelijke `index.html`-bestanden voor deze versies, maar uit de v2.4.1 (0 Supabase-refs) → v3.7.0 (32 Supabase-refs, `<h2>Inloggen</h2>`-panel) sprong is duidelijk dat de Supabase-migratie en de multi-user auth ergens daartussen hebben plaatsgevonden.
- De versienummers v3.0.0 en v3.5.0 zijn pragmatisch gekozen om het gat zichtbaar te overbruggen — de werkelijke nummers kunnen anders zijn geweest. Datums staan ook op "begin mei 2026" tot beter bekend is.

### Niet aangepast
- De render-functie van de versie-tijdlijn (`renderVersieGeschiedenis`) zelf blijft ongewijzigd qua structuur.
- Bestaande 53 entries onaangetast, geen herschrijving van highlights.
- Geen schema-wijzigingen aan Supabase, geen wijzigingen aan andere tabs.

### Versie
APP_VERSION: `v3.19.0` → `v3.19.1`. Patch-bump want puur data + 1 kleine render-tolerantie, geen nieuwe features.

---

## v3.19.0 — Verfsystemen-tab herzien naar master-detail layout
De Verfsystemen-tab is van een grid-van-kaarten omgebouwd naar een master-detail layout met lijst links en detail rechts. Voorbereiding op groei (uitbreiding van het aantal verfsystemen in de komende periode).

### Wijzigingen

**Layout:**
- De `.systems-grid` (3-koloms responsive grid van system-cards) is vervangen door `.sys-master-detail` — een grid met vaste 280px linker-kolom (lijst) en flexibele rechter-kolom (detail).
- Lijst-paneel: `.sys-list` met `.sys-list-tools` bovenaan (zoekbalk + sort-dropdown) en `.sys-list-body` daaronder (scrollbaar tot 70vh).
- Detail-paneel: hergebruikt de bestaande `.system-card` styling 1:1 — uiterlijk van een geselecteerd systeem is identiek aan vroeger.
- Geselecteerde lijst-regel krijgt een 3px linker-accent in `var(--accent)` plus een lichte `var(--paper-warm)` achtergrond (zelfde accent als bv. notitie-blokken).

**Lijst-regels:**
- Elke regel toont alleen `naam` + meta-regel `€ verkoopprijs /eenheid`. Geen stappen-teller, geen badges — kort en scanbaar.
- Klik = `_selectSystem(id)` → detail-paneel wisselt direct.

**Zoeken & sorteren:**
- Zoekbalk (oninput, real-time) filtert op zowel systeem-naam als ondergrond-naam (case-insensitive substring match). Typ "binnendeur" → alle binnendeur-systemen onafhankelijk van of het in de systeem-naam of ondergrond-naam zit.
- Sortering-dropdown met 5 opties:
  - **Op ondergrond (gegroepeerd)** — default. Systemen worden per ondergrond gegroepeerd met een sticky sub-header per groep (`.sys-list-group-header` — small, uppercase, muted color). Binnen elke groep alfabetisch op systeem-naam. Groepen zelf alfabetisch op ondergrond-naam.
  - Naam ↑ / ↓ — platte alfabetische sort.
  - Prijs ↑ / ↓ — platte sort op verkoopprijs (excl. BTW).
- Sticky group-headers gebruiken `position: sticky; top: 0; z-index: 1;` — bij scrollen blijft de header van de huidige groep aan de bovenkant van het lijst-paneel zichtbaar.

**Bestaande Locatie-filter:**
- De `<select id="filterLocatie">` in de panel-head blijft staan en werkt door tegen alle drie de filter-stappen heen (locatie → zoek → sort/groepering).

**Default state na page-load / F5:**
- `_selSystemId = null` → detail-paneel toont empty state: "Klik een systeem links om te bekijken" (of bij volledig lege tab: "Nog geen systemen. Klik op '+ Nieuw Systeem'…").
- Selectie wordt bewust niet in localStorage gepersisteerd — voorspelbaar startgedrag.

**Auto-select:**
- Nieuw systeem aanmaken via "+ Nieuw Systeem" modal → `_selSystemId` springt direct naar het nieuwe systeem zodra modal sluit, zodat je je werk meteen ziet.
- Bestaand systeem opslaan via "Bewerken" modal → idem, blijft / wordt geselecteerd.
- "Opslaan als nieuw" duplicate → het duplicaat wordt geselecteerd.
- Geselecteerd systeem verwijderen → `_selSystemId` reset naar `null`, detail-paneel valt terug op empty state.

### State variabelen
- `let _selSystemId = null;`
- `let _sysZoek = '';`
- `let _sysSortMode = 'ondergrond';`

### Niet aangepast
- Het "+ Nieuw Systeem" werkbank-modal (de uitgebreide editor met percentages, dragbare stappen, etc.) blijft ongewijzigd.
- `calcSystem()` en `_systeemLocatie()` worden hergebruikt zonder wijziging.
- De Calculatie-tab leest nog steeds dezelfde `data.systemen` array en `_snapshotSystem`-output — geen impact op calc-regels.
- De bestaande CSS-class `.systems-grid` is in de stylesheet blijven staan (mocht 'ie ergens anders alsnog opduiken) — maar wordt in de Verfsystemen-tab niet meer gebruikt.

### Versie
APP_VERSION: `v3.18.8` → `v3.19.0`. Minor bump want layout-paradigm shift, niet alleen styling-tweak.

---

## v3.18.8 — Cluster-volgorde wijzigen vanuit Bewerkingen-tab
Bij de cluster-titels staan nu ↑/↓ knoppen waarmee je de volgorde van de clusters direct vanuit de Bewerkingen-tab kunt aanpassen — zelfde patroon als in de Ondergronden-tab, beide tabs blijven synchroon.

### Wijzigingen

**UI:**
- Elke cluster-titel-balk heeft rechts uitgelijnd twee kleine `↑` en `↓` knoppen, naast de "— N bewerkingen" teller.
- Klik op `↑` schuift de cluster één plek omhoog in de zichtbare lijst, klik op `↓` één plek omlaag.
- Aan beide uiteinden wordt de respectievelijke knop disabled getoond (eerste cluster heeft geen `↑`, laatste cluster heeft geen `↓`).
- Klikken op `↑` of `↓` opent of sluit de cluster niet — `event.stopPropagation()` zorgt dat de toggle-actie van v3.18.7 niet meeloopt.

**Gedrag:**
- Onder water: de `volgorde`-velden van de twee betroffen ondergronden worden in `data.ondergronden` geswapt, de array wordt op `volgorde` opnieuw gesorteerd, en beide records gaan persistent in Supabase via `_updateOndDB`.
- Zowel de Bewerkingen-tab als de Ondergronden-tab worden direct opnieuw gerenderd — geen handmatige tabwissel nodig om te zien dat de Ondergronden-tab gelijktijdig is bijgewerkt.

**Skip-logica voor lege ondergronden:**
- Sommige ondergronden hebben (nog) geen bewerkingen — die worden niet als cluster in de Bewerkingen-tab getoond.
- Als ik de ruwe array-volgorde zou gebruiken zou ↓ vanaf een cluster kunnen "lijken stil te staan" wanneer de directe array-buur een lege ondergrond is (in werkelijkheid wel verschoven, maar onzichtbaar).
- Daarom werkt `moveBewCluster` op de **zichtbare lijst** — de ↓-knop springt direct naar de volgende cluster die wél bewerkingen heeft. Het volgorde-veld in Supabase blijft niettemin correct.

### Niet aangepast
- Volgorde-knoppen voor bewerkingen *binnen* een cluster (eveneens `↑/↓`, via `moveBewInOnd`) waren al aanwezig — die blijven precies zoals ze waren.
- De Ondergronden-tab gebruikt nog steeds zijn eigen `moveOnd` — die stapt 1 plek in de ruwe array (inclusief lege ondergronden). Dat is daar het gewenste gedrag. De twee functies leven naast elkaar.

### Versie
APP_VERSION: `v3.18.7` → `v3.18.8`. Welkomstblok-tekst bijgewerkt.

---

## v3.18.7 — Inklap-clusters in Bewerkingen-tab
Met 14 ondergronden en 115+ bewerkingen werd de Bewerkingen-tab een lange verticale muur. Deze release groepeert de tab nu visueel: alle clusters starten dicht, je klapt open wat je nodig hebt.

### Wijzigingen

**UI:**
- De Bewerkingen-tab toont na page-load / F5 alle 14+ ondergronden als compacte, klikbare balken onder elkaar — geen tabellen tot je een cluster opent.
- Klik op een cluster-titel om uit te klappen → de tabel met bewerkingen verschijnt eronder. Pijltje ▸ wordt ▾.
- Klik nog eens op de titel om weer dicht te klappen. Hele balk is klikbaar (grote hitbox), niet alleen het pijltje.
- Hover-effect op de cluster-titel (lichte achtergrondkleur-shift) maakt zichtbaar dat hij klikbaar is.
- Cluster-spacing kleiner gemaakt (1,4rem → 0,5rem) zodat de dichte balken dicht op elkaar staan en je in één schermhoogte alle 14+ ondergronden ziet.

**Slimme auto-opens:**
- "+ Nieuwe Bewerking" → cluster van de eerste ondergrond wordt automatisch geopend zodat de nieuwe rij direct zichtbaar is.
- Bewerking dupliceren (⎘) → cluster van de gedupliceerde bewerking blijft / wordt open.
- Bewerking verplaatsen via de ondergrond-dropdown rechts in de rij → doel-cluster opent automatisch zodat je ziet waar 'ie geland is.
- CSV-import → alle nieuwe / aangevulde clusters openen automatisch in één keer na succesvolle import, zodat je direct controleert wat er binnen is gekomen.

**Edge cases:**
- Orphans-cluster ("⚠ Zonder ondergrond" — vangnet voor bewerkingen zonder geldige ondergrond-FK) wordt altijd open getoond, is niet klikbaar, en heeft geen toggle-pijltje.
- State leeft in geheugen (Set met ondergrond-IDs). Geen localStorage — bewust simpel: na F5 is alles weer dicht. Voorspelbaar gedrag.

### Niet aangepast
- Materialen-tab en Ondergronden-tab houden hun huidige (uitgeklapte) lijst-rendering. Bewust scope-keuze: eerst Bewerkingen, dan kijken hoe het bevalt.
- Geen "Alles uit/inklappen" knop in de panel-head. Bewust minimaal gehouden — als blijkt dat we 'm missen kan hij later in 5 minuten erbij.
- Het bestaande blauwe normenboek-streepje (v3.18.5), de slimme materiaal-dropdown (v3.18.5) en auto-promotie bij wijziging van minuten/verbruik (v3.18.4) werken ongewijzigd binnen de uitgeklapte tabellen.

### Versie
APP_VERSION: `v3.18.6` → `v3.18.7`. Welkomstblok-tekst bijgewerkt; versie-geschiedenis krijgt later een 1-regel entry.

---

## v3.18.6 — CSV-import voor bewerkingen (Normenboek-integratie Chunk 3/4)
Chunk 1 zette de datalaag (`bron` veld + auto-promotie), Chunk 2 maakte normenboek-rijen visueel herkenbaar + de materiaal-dropdown slim. Deze chunk levert de pijp om écht data in bulk binnen te krijgen: een CSV-import-flow met preview, validatie en duplicaat-detectie.

### Wijzigingen in deze chunk

**Nieuwe UI:**
- Knop **"📥 Importeer CSV"** in de panel-head van de Bewerkingen-tab, naast "+ Nieuwe Bewerking".
- Nieuwe modal `#importBewModal` met twee staten: stap 1 (upload + uitleg + CSV-voorbeeld), stap 2 (preview met counts/lijsten + commit-knop).

**Verwacht CSV-formaat:**

```
ondergrond;bewerking;eenheid;minuten;verbruik
Gevelkozijn hout buiten;Afbranden;m²;15;0
Gevelkozijn hout buiten;Afbijten;m²;25;0,10
Hout binnen;Schuren machinaal;m²;8;0
```

- Header-regel verplicht. Volgorde van kolommen vrij — de parser zoekt op naam (case-insensitive). Ontbrekende kolom → hele import geweigerd.
- Scheidingsteken `;` of `,` wordt automatisch gedetecteerd uit de header-regel (NL-Excel exporteert `;` standaard omdat `,` decimaal is).
- Decimaal `,` of `.` wordt per cel gedetecteerd. Bij beide aanwezig: punt wint, komma's worden als duizendtal-separator behandeld.
- BOM (`\uFEFF`) aan het begin van de file wordt automatisch verwijderd — voorkomt issues bij Excel-export als UTF-8.
- Bestand wordt gelezen als UTF-8.

**Validatie — strikt (één fout = hele import geweigerd, Gian-keuze):**
- Eenheid moet exact `m²`, `m¹` of `stuk` zijn.
- Minuten en verbruik moeten numeriek en ≥ 0 zijn.
- Ondergrond en bewerking mogen niet leeg zijn.
- Bij fouten: preview toont rode foutmelding met regelnummer + reden, geen importeer-knop. Gebruiker corrigeert CSV en probeert opnieuw.
- Lege regels worden stil overgeslagen, geen error.

**Duplicaat-detectie binnen de batch:**
- Twee rijen met dezelfde combinatie `ondergrond + bewerking` (case-insensitive) → tweede wordt geskipt.
- Skipped rijen worden in de preview opgesomd met regelnummer en namen.
- **Niet** gecontroleerd tegen bestaande DB-bewerkingen, omdat per Gian-keuze altijd een nieuwe ondergrond wordt aangemaakt — een nieuwe ondergrond kan per definitie geen bestaande duplicaten hebben.

**Bulk-insert in twee Supabase-calls:**
1. **Ondergronden:** unieke ondergrond-namen uit CSV → array met `crypto.randomUUID()` per stuk + `locatie: 'beide'` (default) + oplopende `volgorde` na de bestaande max. Eén `insert()` call.
2. **Bewerkingen:** per geldige CSV-rij een record met FK naar de net-aangemaakte ondergrond-UUID, `materiaal_id = null`, `bron = 'normenboek'`, `volgorde` oplopend per ondergrond (beginnend op 0).

**Foutherstel halverwege:** als stap 1 lukt maar stap 2 faalt, wordt na de fout-toast de lokale data herladen uit de DB (`_fetchOndergrondenFromDB` + `_fetchBewerkingenFromDB`) zodat de UI in elk geval een consistent beeld toont. Eventuele "wees-ondergronden" zonder bewerkingen zijn dan zichtbaar en kan Gian handmatig verwijderen.

**Na succesvolle import:**
- Toast: "X bewerkingen geïmporteerd uit Y ondergronden".
- Lokale `data.ondergronden` + `data.bewerkingen` aangevuld via `_mapOndFromDB` / `_mapBewFromDB`.
- `renderBewerkingen()` opnieuw — nieuwe rijen verschijnen met **blauwe linker-rand** (Chunk 2) en, waar van toepassing, een hamburger-knop voor de gefilterde materiaal-dropdown.

### Architectuur-keuzes (besloten in filosofeer-fase)

- **Geen voorbeeld-template download** in de modal — Gian heeft het niet nodig.
- **Geen suffix `(normenboek)` op aangemaakte ondergronden** — consistent met Chunk 1 besluit dat bron-marker alleen op bewerking-niveau zit, en met Gian-besluit "altijd nieuwe aanmaken, ik ruim later op". Geen extra DB-migratie voor een ondergrond-bron-veld.
- **Strikte validatie** — geen "import wat kan, skip de rest"-modus. Eén stukke rij betekent dat de gebruiker zijn CSV moet corrigeren en opnieuw moet proberen. Dat dwingt schone data af.
- **Materiaal blijft leeg bij import** — gekoppeld blijft de architectuur-keuze uit Chunk 1. De slimme dropdown van Chunk 2 helpt Gian later het juiste materiaal te kiezen.

### Wat (nog) niet inzit

- Geen progress-bar (bulk-insert is sub-seconde voor ~70 rijen).
- Geen rollback / undo na succesvolle import (handmatig per rij verwijderen blijft mogelijk).
- Geen in-modal correctie van CSV-fouten — gebruiker corrigeert het bronbestand.
- Geen export-naar-CSV — alleen import in deze chunk.

### Backlog (carry-over)

- Beter foutmeldingen in `_sbQuery` calls (toast met echte Supabase-error i.p.v. generieke "Verwijderen/Opslaan mislukt") — al lang open.
- v3.18.2 gedragswijziging (afronding-drempel symmetrisch) kan oude calculaties van mini-klusjes (<0,55 dag) anders laten uitkomen bij heropenen.

### Chunk-roadmap

| # | Inhoud | Status |
|---|---|---|
| 1 | DB-veld `bron` + mapper + auto-promotie | ✅ v3.18.4 |
| 2 | UI-cue (blauwe linker-rand) + materiaal-dropdown gefilterd op groep | ✅ v3.18.5 |
| 3 | CSV-import-flow met preview, validatie, duplicaat-detectie, bulk-insert | ✅ v3.18.6 |
| 4 | Test-import van I-1 + I-2 normbladen (afbranden + afbijten gevelkozijn hout, hoogste norm) | volgende sessie |

---

## v3.18.5 — Visuele cue + slimme materiaal-dropdown (Normenboek-integratie Chunk 2/4)
Chunk 1 zette de datalaag op (`bron` veld + auto-promotie). Deze chunk maakt die zichtbaar in de UI én voegt een eerste stuk slimheid toe aan de materiaal-koppeling. Zodra straks de import-flow draait (Chunk 3) zie je in één oogopslag welke bewerkingen vers uit het normenboek komen, en bij het invullen van het materiaal hoef je niet door de hele lijst te scrollen.

### Wijzigingen in deze chunk

**Visuele cue op normenboek-bewerkingen:**
- Elke `<tr>` in `#bewerkingenLijst` krijgt nu een `data-bron="eigen|normenboek"` attribuut.
- CSS-regel: rijen met `data-bron="normenboek"` krijgen een **4px blauwe linker-rand** (via `box-shadow: inset 4px 0 0 var(--blue)` op de eerste cel — verschuift de inhoud niet).
- Eigen rijen blijven volledig neutraal — stil tot je iets importeert.
- Auto-promotie uit Chunk 1 (`updBew` bij wijziging van `minuten` of `verbruik`) maakt dat de blauwe rand vanzelf verdwijnt zodra je een normenboek-rij aanraakt en de cijfers aanpast.

**Statische mapping bewerking → materiaal-groep:**

```js
const NORM_MATERIAAL_GROEP = {
  'afbranden':      null,                          // geen materiaal verwacht
  'afbijten':       'Hulpmiddelen',
  'wassen ammonia': 'Hulpmiddelen',
  'schuren':        'Hulpmiddelen',
  'gronden':        'Grondverf watergedragen',
  'overlakken':     'Dekverf watergedragen',
  'aflakken':       'Dekverf watergedragen',
  'plamuren':       'Non paint',
  'stoppen':        'Non paint',
  'beitsen':        'Vernis/transparante verf',
  'vernissen':      'Vernis/transparante verf'
};
```

Helper-functie `_resolveExpectedGroup(naam)` matcht **substring, case-insensitive**. Bij conflict tussen twee keys (kan in praktijk niet) retourneert het `null`, dus dan geen filter.

**Slimme materiaal-dropdown met override:**
- Bij een bewerkingsnaam waarvan de groep bekend is, toont de materiaal-`<select>` standaard **alleen** materialen uit die groep.
- **Veiligheidsklep:** als het reeds gekoppelde materiaal buiten de filter valt, wordt het bovenaan toegevoegd zodat de selectie niet stilletjes "leeg" lijkt.
- Naast de dropdown verschijnt een klein **☰**-knopje (`.mat-filter-btn`). Klik toggle't het filter aan/uit voor die ene rij. Aan (default): blauw-getint. Uit: neutraal. Title-attribuut legt uit wat de huidige stand doet.
- Het knopje verschijnt **alleen wanneer een mapping bekend is** — bewerkingen zonder verwachte groep ("ontvetten", "isolerend voorstrijken", etc.) krijgen geen knop en zien de volledige materiaal-lijst zoals voorheen.
- Toggle-state (`_matFilterOff` Set) is **in-memory per pageview**. Een refresh reset alles naar default (filter aan) — bewust gekozen om verborgen UI-state niet tussen sessies te slepen.

**Beits/vernis is meegenomen:** in de oorspronkelijke memo stond dat groep nog "niet ingericht" was, maar `MATERIAAL_GROEPEN` heeft wel `'Vernis/transparante verf'`. De mapping wijst daar nu naar — als de groep leeg is werkt de filter nog steeds (lege lijst → klik op ☰ en je hebt alles), als hij later wordt gevuld werkt het direct.

### Wat (nog) niet zichtbaar is

Nog steeds geen import-flow — dat blijft Chunk 3. Geen UI om handmatig `bron` te kunnen wijzigen (niet nodig — auto-promotie regelt dit). De cue is alleen zichtbaar in de Bewerkingen-tab; verfsystemen en stappen tonen geen bron-indicator (architectuur-keuze uit Chunk 1: receptuur is altijd eigen compositie).

### Backlog (carry-over uit v3.18.4)

- Beter foutmeldingen in `_sbQuery` calls (toast met echte Supabase-error i.p.v. generieke "Verwijderen/Opslaan mislukt") — al lang open.
- v3.18.2 gedragswijziging (afronding-drempel symmetrisch) kan oude calculaties van mini-klusjes (<0,55 dag) anders laten uitkomen bij heropenen.
- Normenboek (~150 boekpagina's) nog te scannen door Gian — relevant voor Chunk 3/4.

### Chunk-roadmap

| # | Inhoud | Status |
|---|---|---|
| 1 | DB-veld `bron` + mapper + auto-promotie | ✅ v3.18.4 |
| 2 | UI-cue (blauwe linker-rand) + materiaal-dropdown gefilterd op groep | ✅ v3.18.5 |
| 3 | Import-flow met auto-aanmaak van ontbrekende ondergronden + bulk-insert | volgende |
| 4 | Test-import van I-1 + I-2 normbladen (afbranden + afbijten gevelkozijn hout) | na 3 |

---

## v3.18.4 — Bewerkingen krijgen herkomst-stempel (Normenboek-integratie Chunk 1/4)
Eerste, onzichtbare stap richting volledige normenboek-integratie. Filosoferen-fase afgerond met de conclusie dat de bestaande `bewerkingen` / `ondergronden` / `verfsystemen` / `verfsysteem_stappen` tabellen 1-op-1 mappen op de structuur van het normenboek (Onderdeel × Bewerking × tarieftijd + materiaalverbruik). Er hoeft architecturaal niets veranderd. Enige toevoeging: een herkomst-stempel om straks visueel te scheiden welke bewerkingen uit Gian's eigen ervaring komen en welke uit het normenboek geïmporteerd zijn.

### Wijzigingen in deze chunk

**DB-migratie (handmatig uit te voeren in Supabase SQL-editor):**
```sql
ALTER TABLE bewerkingen ADD COLUMN bron text DEFAULT 'eigen';
UPDATE bewerkingen SET bron = 'eigen' WHERE bron IS NULL;
```

De `DEFAULT 'eigen'` zorgt dat alle bestaande ~48 bewerkingen automatisch als `eigen` gemarkeerd worden — die zijn allemaal door Gian zelf ingevoerd, dus dat klopt.

**Mapper-functies (`_mapBewFromDB` / `_mapBewToDB`):** veld `bron` toegevoegd, met fallback `'eigen'`. Code is **forward-compatible**: werkt voor én na de DB-migratie omdat de fallback altijd terugvalt op `'eigen'`.

**`updBew()` — auto-promotie:** zodra `field === 'minuten'` of `field === 'verbruik'` wijzigt op een bewerking met `bron === 'normenboek'`, wordt automatisch `bron = 'eigen'`. Naam, eenheid, ondergrond en materiaal-koppeling wijzigen veranderen de cijfers zelf niet — daarvoor géén promotie.

**`addBewerking()`:** nieuwe bewerkingen via deze knop krijgen expliciet `bron: 'eigen'` (was al de DB-default, maar nu ook expliciet in de JS).

### Wat (nog) niet zichtbaar is

Geen visuele cue in de UI — dat is Chunk 2. Geen import-flow — dat is Chunk 3. Geen test op echte normenboek-data — dat is Chunk 4. Onder de motorkap is alles klaar om die chunks straks te dragen.

### Chunk-roadmap (verfijning na filosoferen)

| # | Inhoud | Status |
|---|---|---|
| 1 | DB-veld `bron` + mapper + auto-promotie | **deze versie** |
| 2 | UI-cue (kleur/badge) op normenboek-rijen + materiaal-dropdown gefilterd op verwachte groep | volgende sessie |
| 3 | Import-flow met auto-aanmaak van ontbrekende ondergronden | volgende sessie |
| 4 | Test-import van I-1 + I-2 normbladen (afbranden + afbijten gevelkozijn hout, hoogste norm) | na 3 |

### Architectuur-keuzes (besloten in filosofeer-fase)

- **Bron-marker alleen op `bewerkingen`-niveau**, niet op verfsystemen of stappen. Een verfsysteem-receptuur is altijd Gian's eigen compositie, ook al gebruikt hij normenboek-bewerkingen erin.
- **Geen Type A-G dimensie** uit het normenboek — Gian gebruikt altijd de hoogste norm.
- **Geen Systeem I-V dimensie** in de data — Gian rekent standaard op 100%, en `verfsysteem_stappen.percentage` regelt de aanpassing per project-keten.
- **Materiaal-koppeling bij import**: `materiaal_id = null` (Gian kiest zelf het merk). In Chunk 2 wordt de materiaal-dropdown gefilterd op de verwachte groep (statische mapping in code: gronden → Grondverf watergedragen, aflakken → Dekverf watergedragen, etc.).
- **Beits/vernis-groep nog leeg** in Gian's materialen-tabel — wordt later aangevuld.

## v3.18.3 — Reis-label in calc-paneel beschrijft zichzelf
Op het calc-paneel stond bij de reisregel "Reis (20,40 km, binnen rayon) — € 7,14". Het bedrag klopte (2 factureerbare dagen × 5,1 km enkele reis × 2 heen+terug × €0,35/km = €7,14), maar die 20,40 km was een raadsel: je vult 5,1 km in en ziet 20,40 km terug — pas als je weet dat het ×dagen ×2 is, snap je het. Andere regels in het paneel tonen wél hun samenstelling ("klein mat. 10% over materiaal", "afval 0,5% over arbeid+materiaal"). De reis-regel hoort dat ook te doen.

### Wijziging
Eén regel in `renderTotals()` (regel 8928). Het label toont nu de samenstelling i.p.v. een berekend totaal-km-getal:

| Situatie | Voorheen | Nu |
|---|---|---|
| Binnen rayon | `Reis (20,40 km, binnen rayon)` | `Reis (2 dgn × heen+terug, binnen rayon)` |
| Buiten rayon | `Reis (0,8 u + km)` ← km-getal ontbrak sowieso | `Reis (2 dgn × heen+terug + reisuren)` |
| 0 factureerbare dagen | `Reis (0 km, binnen rayon) — €0,00` | `Reis — €0,00` |

Smaak C uit het filosofeer-gesprek: focus op de logica, geen getallenwirwar. Wie het exacte km-getal wil zien kan dat altijd narekenen vanuit de input (5,1 km enkele reis) en de planning (factureerbare dagen).

### Wat niet wijzigt
- De berekening zelf: 100% identiek aan v3.18.2.
- De interne calc-print (regel 5940): blijft `Reis (X u + Y km)` — daar zijn de getallen op hun plaats in een formele document-context.
- De klant-offerte (regel 6402): blijft `${dagenFactureerbaar} dagen × ${reisAfstand} km enkele reis` — was al zelf-beschrijvend.
- Onderhoudsplan-rekenflow (regel 4338-ev): aparte tab, niet aangeraakt.

### Scope-keuze
Bewust beperkt tot het in-app calc-paneel. De PDF-print is een formeel document met een eigen toon (getallen en breakdown horen daar). Het calc-paneel is werkvloer-tool — daar telt leesbaarheid zwaarder.

### Versie-bump checkpoint
4 verplichte plekken bijgewerkt: APP_VERSION (regel 2036), welkomstblok-titel (regel 1439), CHANGELOG (deze), RELEASE_HIGHLIGHTS-top (regel 2398). Optionele 5e: nieuwe paragraaf bovenaan in welkomstblok-inhoud — toegevoegd.

## v3.18.2 — Afronding-drempel werkt symmetrisch ook onder 1 dag
Gian meldde: bij een calculatie van 0,3 werkdagen werd toch "afronding +0,68 dag €765" bijgeteld, terwijl de drempel op 0,55 stond. Z'n verbazing klopte met de UI-tekst van de drempel ("Pas afronden naar boven als overschot ≥ deze waarde") maar niet met het gedrag van de code. Dat was een gat tussen belofte en uitvoering.

### Achtergrond — wat de code écht deed
Op drie plekken stond een expliciete "minimum 1 dag"-regel die de drempel-instelling overrulede zodra werkelijk < 1 dag was:
- regel **4259** in `_ohpDagen` (onderhoudsplan): `if (werkelijk < 1) factureerbaar = 1;`
- regel **6856** in `_calcDaysFactureerbaar` (calc-tab dashboard helper): `if (d < 1) return 1;`  // commentaar: "klusje: altijd minstens 1 dag"
- regel **9509** in een tweede calc-flow: `else if (dagenWerkelijk < 1) dagenFactureerbaar = 1;`  // commentaar: "klein klusje: altijd minstens 1 dag"

Drie plekken, drie identieke comments. Dat was geen bug — het was een vroegere bewuste keuze die nooit in de UI is opgeschreven. Bij doorvragen bleek de bedoelde bedrijfsregel anders: de drempel hoort de enige plaats te zijn die over afronding gaat, ook onder 1 dag.

### Wijzigingen

**1. Alle drie de plekken: minimum-1-dag-regel verwijderd.** Bij `werkelijk < 1` valt de berekening nu in de algemene drempel-tak: `floor(0,3) = 0`, `overschot = 0,3`, `0,3 < 0,55` → `factureerbaar = 0`. Géén afrondingstoeslag.

**2. UI-tekst van de drempel ongewijzigd.** *"Pas afronden naar boven als overschot ≥ deze waarde. Default 0,6 = 'vanaf halve dag werk over → hele dag factureren'."* — matcht nu 1-op-1 met het gedrag.

**3. Reis & dag/week-staart volgen `dagenFactureerbaar` strikt.** Bij `factureerbaar = 0` worden ook reis en daggebaseerde staart €0. Dat is filosofisch zuiver (factureer alleen waar je de klant op aanspreekt), maar betekent dat je bij mini-klusjes met fysieke reisafstand zelf reiskosten in de staart moet plakken als de klant moet bijdragen. Bewuste keuze van Gian (optie Z in het filosofeer-gesprek) boven een automatische fallback-magie die meer verrassingen geeft dan oplost.

### Gedragswijzigingen voor bestaande calculaties
Calculaties met `werkelijk < 1` én `werkelijk < drempel` (typisch: heel kleine klusjes onder 0,55 dag bij default drempel) krijgen vanaf nu een lagere factureerbare basis — geen afrondingstoeslag meer. Reiskosten worden €0 als de klus binnen 1 dag valt. Dit kan verbazend zijn bij heropenen van oude calculaties van mini-klusjes; bewust herzien is dan op zijn plaats.

Calculaties met `werkelijk ≥ 1` zijn ongewijzigd.

### Versie-bump checkpoint
4 verplichte plekken bijgewerkt (APP_VERSION, welkomstblok-titel, CHANGELOG, RELEASE_HIGHLIGHTS-top). Optionele 5e: welkomstblok-inhoud — nieuwe paragraaf bovenaan toegevoegd met uitleg van het nieuwe gedrag.

## v3.18.1 — Datums per versie in de Versie-geschiedenis
In v3.18.0 stond datums per versie nog onder "Niet meegenomen" met als argument: chronologische volgorde maakt al duidelijk wat recent is. Eén dag later toch teruggekomen op dat besluit — bij 49 entries op één lange lijst wordt "lang geleden vs kort geleden" toch grover dan handig. Een datum naast elke versie maakt de tijdlijn instant leesbaar: in welke week/maand viel iets, hoeveel iteratie zat ertussen.

### Wijzigingen

**1. Datum-veld in `RELEASE_HIGHLIGHTS`** (regel ~2396) — elke van de 49 entries krijgt een `d: 'YYYY-MM-DD'` veld. ISO-formaat als opslagvorm zodat sorteren/formatteren altijd consistent blijft.

**2. Datum-bronnen, 3 niveaus van zekerheid:**
- **Getagde commits (24×)**: versie staat in commit-message van GitHub (`V3.18.0 Logboek`, `v3.16.1 — Staartpost-uren`, etc.). Dag-precieze datum uit commit-timestamp. Inclusief typo-correctie (`V.17.4` → v3.17.4, `V.13.3` → v3.13.3, `Versie 3.12.0 Kopieren tussen onderdelen` → v3.13.0 via feature-match).
- **Inferentie uit timing-gat (2×)**: v3.17.5 en v3.17.1 staan niet in een tag, maar er is steeds één untagged upload tussen twee aangrenzende tagged versies — eenduidig toewijsbaar.
- **Cluster-heuristiek voor v3.11.5 en ouder (23×)**: voor de oude batch staan in GitHub alleen anonieme "Add files via upload"-commits. Heuristiek: 74 untagged uploads geclusterd op 30-minuten-vensters → 30 unieke "release-momenten" → eerste 23 toegewezen aan ontbrekende versies in chronologische volgorde, laatste upload van elk cluster als release-tijdstip. De resterende 7 clusters vallen vóór v3.8.2 (= pre-changelog ontwikkeling, klopt).

**3. Render-helper `_formatDatumNL(iso)`** — voor de helper geplaatste vóór `renderVersieGeschiedenis()`. Mapt YYYY-MM-DD naar Nederlandse spelling ("23 mei 2026") via maand-array. Geen toekomstig typo-risico bij nieuwe releases — alleen ISO invoeren, render-functie doet de rest.

**4. `renderVersieGeschiedenis()` aangepast** — datum-pill ingevoegd tussen versie-pill en highlight-tekst. Styling: italic, kleine font (0.72rem), `--muted` kleur, `min-width: 6.5rem` voor uitlijning. Layout switch van `align-items` default naar `align-items: baseline` zodat versie / datum / highlight op één lijn rusten.

### Onderhoudsnoot

Datums voor v3.11.5 en ouder zijn **gegokt op basis van timing**, niet uit commit-message. Als ik bij terugkijken merk dat een datum mis is, gewoon corrigeren in de array — verandert niets aan de render-flow.

## v3.18.0 — 📜 Versie-geschiedenis: tijdlijn-sectie onder welkomstblok
Gian had behoefte aan iets nostalgisch — een leesbare tijdlijn van hoe de app gegroeid is, niet als ontwikkelaars-logboek maar als verhaal. CHANGELOG.md is technisch en lang (DB-mappers, "Les voor mezelf"-secties, bugfixes-details); voor de "groei-van-de-app"-ervaring werkt curated highlights beter.

### Wijzigingen

**1. Nieuwe `RELEASE_HIGHLIGHTS` array** (regel ~2395) — alle 49 versies sinds v3.8, ieder met versienummer + 1-regel highlight in informeel Nederlands. Newest first. Bij elke nieuwe versie wordt 1 regel BOVENAAN toegevoegd in dezelfde sessie als de CHANGELOG-update. Werkt als parallel-bron naast CHANGELOG.md (technisch detail) vs. RELEASE_HIGHLIGHTS (publieksvriendelijk).

**2. Nieuwe collapsable HTML-sectie** "📜 Versie-geschiedenis" direct onder het welkomstblok in de Dashboard-tab. Hergebruikt de bestaande `intro intro-collapsible collapsed` styling-class voor visuele consistentie. Default ingeklapt — wie wil terugkijken, klikt uit. Een korte instructie-zin bovenin: "Hoe de app gegroeid is, 1 zin per versie — newest first."

**3. `renderVersieGeschiedenis()` functie** — rendert de array als verticale lijst. De huidige versie is geaccentueerd met een `--paper-warm` achtergrond en een dikkere `--accent-deep` linker-rand; oudere versies krijgen een dunnere `--paper-deep` rand. Versie-tekst in mono-font, highlight-tekst in normale UI-font, twee kolommen via flexbox.

**4. Aanroep vanuit `renderDashboard()`** — render-call toegevoegd na `renderCalculatiesArchief()` zodat de geschiedenis-lijst altijd actueel is na laden van het dashboard.

### Niet meegenomen

- **Datums per versie**: gedacht aan, niet gedaan. Per versie de exacte release-datum bijhouden voegt onderhoud toe en de chronologische volgorde (newest first) maakt al duidelijk wat recent is. Voor "lang geleden vs kort geleden" volstaat de positie in de lijst.
- **Scroll-naar-onderaan-knop voor "lees vanaf het begin"**: optie 3 in user-input was dit, Gian koos optie 1 (gewoon newest first, scroll voor oudere).
- **Filter op major versies** (alleen v3.X.0 tonen): zou kunnen, maar dan verlies je de geschiedenis van bugfixes en kleine UX-tweaks die juist het verhaal van "constante optimalisatie" vertellen — passend bij Gian's werkstijl.
- **Live-fetch van CHANGELOG.md**: technisch mogelijk maar de markdown is te technisch en te lang voor casual lezen; curated highlights blijven beter.

### Onderhoudsproces voor nieuwe versies

Bij elke versie-bump vanaf nu: 
1. APP_VERSION verhogen (al bestaand)
2. CHANGELOG.md entry bovenaan (al bestaand)
3. Welkomstblok-titel updaten (al bestaand sinds v3.17.4)
4. **NIEUW**: `RELEASE_HIGHLIGHTS` array — 1 regel toevoegen BOVENAAN

Toegevoegd aan persoonlijke checklist: versie-bump = 4 plekken, niet 3.

## v3.17.5 — Twee bugs in werkdagen-flag + afronding-display
Gian zag op een Keim-calc twee anomalieën: afrondingsregel toonde "0,2 dag" terwijl het werkelijke verschil 0,15 dag was, en de v3.16.1 uren-subregel onder "Totaal uren" verscheen niet ondanks dat hij de "Telt mee in werkdagen"-flag had aangezet in de bibliotheek.

### Bug 1 — afronding-display floating-point artefact
**Probleem**: `(1 - 0.85).toFixed(1)` geeft "0.2" door floating-point representatie (`1 - 0.85 = 0.15000000000000002`). Het **bedrag** is correct (gebaseerd op de exacte 0,15 dag), alleen de **display** rondt verkeerd naar 0,2.

**Fix**: in `renderTotals` regel afronding-display gebruikt nu `fmt(dagenVerschil)` (2 decimalen) i.p.v. `fmt1(dagenVerschil)` (1 decimaal). Resultaat: "0,15 dag" — exact wat het is, geen verwarring. Voor grotere afrondingen (bv. 0,76 dag) toont 'ie nu "0,76 dag" i.p.v. "0,8 dag" wat ook eerlijker is.

### Bug 2 — teltInWerkdagen-flag werd nooit naar DB geschreven
**Probleem**: bij v3.16.0 had ik wel `_mapStaartToDB` (voor `staart_lib` tabel) en de `saveStaart`-payload bijgewerkt, maar **`_mapStaartCalcToDB` (voor de `staart` tabel — staartposten per calc) was vergeten**. Daardoor:
- Bij elke save van een staartpost in een calc: `telt_in_werkdagen` werd niet meegestuurd naar Supabase → bleef default FALSE in DB
- Bij reload van de calc: `_mapStaartFromDB` las de DB-waarde correct, maar die was FALSE
- Resultaat: gebruiker zet checkbox aan in de UI → werkt in-memory tijdens deze sessie → bij navigeren naar andere calc en terug verdwijnt de flag

Daarnaast had **`addStaartFromTpl`** (import uit bibliotheek) `teltInWerkdagen` niet in de payload. Dus zelfs als de template-instelling in `staart_lib` correct was opgeslagen (wat ook bij v3.16.0 was gebroken — maar via `_mapStaartToDB` wél gefixt), werd de flag bij het importeren naar een calc niet overgenomen.

**Fixes**:
1. **`_mapStaartCalcToDB`** (regel 3551): `telt_in_werkdagen: !!s.teltInWerkdagen` toegevoegd
2. **`addStaartFromTpl`** (regel 8629): `teltInWerkdagen: !!t.teltInWerkdagen` overgenomen uit template
3. **`addStaartCustom`** (regel 8645): expliciete `teltInWerkdagen: false` default
4. **`addStaartLib`** (regel 8749): expliciete `teltInWerkdagen: false` default
5. **`_insertStaartCalcDB` (via dupCalc)**: gebruikt nu de gefixte mapper, dus bij calc-duplicatie wordt de flag ook correct overgenomen — extra bonus

### Effect op bestaande staartposten in DB
Bestaande staartposten in de `staart` tabel hebben `telt_in_werkdagen = FALSE` (default uit DB-migratie). Bij eerstvolgende save van een staartpost (bv. naam wijzigen) wordt de in-memory waarde nu correct meegeschreven. Dus de **eerstvolgende keer** dat Gian zijn kleinschaligheidstoeslag opslaat (vink aan, klik Opslaan), wordt 'ie blijvend in DB opgeslagen — niet meer "verdwijnen na reload".

### Les voor mezelf
v3.16.0 had **TWEE** mappers die bijgewerkt moesten worden, niet één: `_mapStaartToDB` (voor `staart_lib`) **én** `_mapStaartCalcToDB` (voor `staart`). Ik heb alleen de eerste gefixt. Toevoegen aan persoonlijke checklist: bij elke nieuwe DB-kolom in een gerelateerde dubbel-tabel-structuur (templates + per-calc instances) ALTIJD beide mappers checken via `grep "verstopInEenheidsprijs:"` of vergelijkbaar — zoek alle plekken waar de andere boolean wordt gemapt.

## v3.17.4 — Welkomsttekst gecorrigeerd: liep drie versies achter
Gian spotte tijdens deploy: na de update naar v3.17.3 stond het welkomstblok inhoudelijk nog op v3.17.0 (Archiveren-feature). Alleen de versie-titel ("Welkom bij v3.17.X") was bij elke versie meegerold; de paragrafen zelf waren sinds v3.17.0 niet bijgewerkt. Dus geen melding van:
- v3.17.1 archiveer-modal class-naam fix
- v3.17.2 nieuw materiaal verschijnt bovenaan
- v3.17.3 klikbare sortering op Naam/Merk/Groep in Materialen-tab

**Wijziging**: welkomstblok herschreven met drie paragrafen, nieuwste features bovenaan (consistent met "newest first"-patroon):
1. v3.17.2 + v3.17.3 — Materialen-tab uitbreidingen (vers-bovenaan + klikbare sortering)
2. v3.17.0 — Archiveren in 1 knop + logische bestandsnamen
3. v3.16-serie — samenvatting (staartposten in werkdagen, transparante uren-subregel)

**Les voor mezelf**: bij elke versie-bump altijd controleren of zowel APP_VERSION als CHANGELOG **én welkomsttekst** zijn bijgewerkt. Niet alleen de versie-titel verhogen — de inhoud moet ook actueel zijn. Toevoegen aan persoonlijke check-list.

## v3.17.3 — Materialen-tab: klikbare sortering op Naam, Merk en Groep
De materialen-lijst stond standaard alfabetisch op groep dan naam — prima default, maar bij doorbladeren naar één specifiek materiaal of merk wil je soms anders kunnen sorteren. Patroon volgt het bestaande dashboard-sorterings-patroon voor consistentie.

**Wijzigingen**
- **Nieuwe state** `_matSort = { key, dir }` — `key` null = default-sortering (groep dan naam), of een van `'naam'|'merk'|'groep'`. `dir` is `'asc'|'desc'`.
- **Nieuwe functie `setMatSort(key)`** — 2-klik cyclus: 1e klik op een kolom → asc, 2e klik op zelfde kolom → desc, klik op andere kolom → switch + start asc. Tekst-asc (A→Z) is de natuurlijke startrichting, anders dan dashboard waar datum-desc (nieuwste eerst) start.
- **Klikbare kolomkoppen** alleen voor Naam, Merk en Groep (tekst-kolommen). Eenh., € Inkoop en € Verkoop blijven niet-sorteerbaar zoals afgesproken — minder relevant in deze tab.
- **Sort-indicator**: kleurloos ↕ (opacity 0.4) op inactieve kolommen, gekleurd ↑ of ↓ op de actieve. Identiek aan dashboard-indicator.
- **`renderMaterialen` sortering uitgebreid**: als `_matSort.key` actief → sorteer op die kolom. Anders default (groep dan naam, zoals voorheen). Beide gebruiken localeCompare voor correcte alfabetische volgorde inclusief diakritische tekens en hoofdletter-ongevoeligheid.

**Vers-items v3.17.2 blijven bovenaan ongeacht actieve sortering**, zoals expliciet door Gian gekozen. Een net toegevoegd materiaal blijft dus duidelijk vindbaar, ook als je tussendoor op Merk sorteert om een ander item te zoeken.

**Tab-switch reset uitgebreid**: bij navigeren naar Materialen-tab vanuit een andere tab worden zowel `_materialenVersToegevoegd` als `_matSort` geleegd. Resultaat: schone lijst in default-sortering, geen verrassende state-carryover.

## v3.17.2 — Nieuw materiaal verschijnt bovenaan (newest first), niet alfabetisch midden in lijst
De materialen-tab sorteert alfabetisch op groep dan op naam. Klik op "+ Nieuw Materiaal" maakt een rij met naam "Nieuw materiaal" en groep "Hulpmiddelen" — die landt door de N-letter midden in de Hulpmiddelen-groep, tussen Delta schuurpapier en Schuurpapier korrel 120. Gevolg: je moet scrollen om 'm te vinden en in te vullen.
- **Nieuwe module-level array** `_materialenVersToegevoegd` (lege bij pageload). Houdt ID's bij van materialen die deze sessie via de toevoeg-knop zijn aangemaakt.
- **`addMaterial`** voegt na succesvolle DB-insert de saved-ID toe aan deze array.
- **`renderMaterialen`** sorteert nu in twee stappen: eerst de vers-toegevoegde items in **omgekeerde insertion-order** (newest first) bovenaan, daarna de rest alfabetisch zoals voorheen.
- **`delMat`** filtert de ID ook uit de tracker (anders blijft 'ie als ghost-referentie hangen voor een verwijderd materiaal).
- **Tab-switch handler**: bij navigatie naar de Materialen-tab wordt de tracker geleegd vóór het renderen, zodat de lijst weer compleet alfabetisch is.

**Wanneer komt 'ie alfabetisch op zijn plek?**
- Bij switch naar een andere tab en weer terug naar Materialen
- Bij pagina-refresh (F5 / Cmd-R) — tracker is sowieso weg
- **Niet** bij in-place wijzigingen (naam, merk, groep, eenheid, prijs) — de gebruiker is dan nog actief bezig met die specifieke regel, je wilt 'm niet opeens onder de cursor wegtrekken

**Bewust niet gedaan**: optie "springt naar alfabetisch zodra naam wordt gewijzigd" (was 3e keuze in user-input). Te verstorend tijdens invullen — je typt, klikt buiten het veld, en opeens is de rij weg.

## v3.17.1 — Archiveer-modal: class-naam fix
De v3.17.0 archiveer-knop deed niets bij klikken — `openArchiveerModal()` voegde `classList.add('open')` toe aan het modal-element, maar alle andere modals in de app gebruiken `classList.add('active')`. De CSS heeft geen `.modal-overlay.open { display: flex }` regel, dus de modal bleef onzichtbaar.

**Wijziging**: in `openArchiveerModal()` en `closeArchiveerModal()` de class-naam veranderd van `'open'` naar `'active'`. Klein typefout in de eerste implementatie, makkelijk te missen bij JS-parse-check (de syntax was prima, de string-waarde matchte alleen niet met bestaande conventie).

**Les voor mezelf**: bij toevoegen van nieuwe modals altijd eerst kijken hoe bestaande modals worden geopend (`grep -n "classList\.add" index.html`) i.p.v. te gokken op een class-naam. JS-parse-check vangt dit type fout niet — alleen een functionele test.

## v3.17.0 — 💾 Archiveren: 1 knop, meerdere PDFs in sequentie
Gian's workflow bij het afronden van een calc: alle relevante PDFs opslaan in dezelfde projectmap als extra veiligheidslaag. Voorheen vijf losse knoppen op vijf plekken (vier in de calc-tab + de Onderhoudsplan-print-knop in de OHP-tab). Nu één knop in de calc-tab die naar een modal leidt, waar je vinkjes zet voor welke PDFs je wilt, en daarna sequentieel doorloopt.

### Wijzigingen

**1. UI: vier print-knoppen vervangen door één Archiveer-knop**
- Weg: 📄 Calculatie als PDF, 📐 Meetstaat als PDF, 📋 Offerte (Yoobi), 📋 Werkbon
- Erbij: **💾 Archiveren** met titel-tooltip "Genereer 1 of meerdere PDFs voor in de projectmap"
- De Onderhoudsplan-print-knop in de OHP-tab blijft staan (heeft zijn eigen context daar), maar onderhoudsplan kun je nu OOK vanuit de archiveer-modal in de calc-tab printen

**2. Modal `#archiveerModal`**
Modal met 5 checkboxes, één per PDF-type. Conditioneel gedrag:
- **Calculatie**, **Offerte (Yoobi)**, **Werkbon**: altijd beschikbaar, default aangevinkt
- **Meetstaat**: aangevinkt + beschikbaar als `data.calc.meetstaat.length > 0`, anders disabled met toelichting "geen meetregels in deze calc"
- **Onderhoudsplan**: aangevinkt + beschikbaar als er een compleet plan (prijspeil + looptijdJaren ingesteld) is voor deze calc; gedetecteerd via `_ohpLoad(calcId)` bij openen modal. Anders disabled met toelichting "geen (compleet) onderhoudsplan voor deze calc"
- "Genereer"-knop start de sequentie; "Annuleren" sluit modal

**3. State: `_archiveerCtx`**
```js
{
  running: false,
  cancelled: false,
  queue: [],     // { type, label } per gekozen PDF
  current: 0,
  total: 0
}
```

**4. Sequence-mechanisme via afterprint-event chaining**
`_archiveerVolgende()` doet één PDF tegelijk:
- Check cancelled → stop
- Check queue leeg → klaar (toast "✓ N PDFs aangeboden voor opslag")
- Register `afterprint` handler die `_archiveerVolgende()` opnieuw aanroept na een korte adempauze (600ms)
- Roep de juiste print-functie aan (`printCalc`, `printMeetstaat`, etc.)
- Browser-print-dialoog opent → gebruiker klikt Opslaan/Annuleren → afterprint-event vuurt → volgende dialoog opent automatisch

Belangrijke kanttekening: browsers maken geen verschil tussen "Opslaan" en "Annuleren" in het afterprint-event. Sequentie loopt door tenzij de gebruiker op de Stop-knop drukt in de status-bar.

**5. Status-bar bovenin de pagina**
Fixed-positioned `#archiveerStatusBar` boven aan de viewport, oranje-bruine accentkleur, met tekst "Bezig met PDF X van Y: {Label}" en een witte **Stop sequentie**-knop. Verschijnt zodra de sequentie start, verdwijnt bij klaar of stop. Onzichtbaar in print-CSS (`@media print { display: none !important }`) zodat 'ie niet in de PDFs verschijnt.

**6. Browser-map-onthouden**
Chrome/Edge/Firefox onthouden de gekozen map in de eerste print-dialoog en stellen die als default in voor de volgende dialogen in dezelfde sessie. Hierdoor kost het hele archiveren van een complete calc nog maar 5× "Opslaan" (in dezelfde map) i.p.v. 5× "Opslaan + map kiezen".

### Niet meegenomen

- **Echte 1-klik-PDF-generatie** zonder dialogen (via jsPDF). Vereist herontwerp van alle print-functies in een andere bibliotheek, en de PDF-output zou er anders uitzien dan de huidige browser-print-output (die we de afgelopen versies juist hebben gepoleerd). Voor de minimaal extra moeite (5 klikken vs 1 klik) was Gian's keuze om bij de browser-print-route te blijven.
- **Auto-detectie van annuleren** in de browser-print-dialoog. Browsers onderscheiden niet tussen Opslaan en Annuleren in de event-output, dus de sequentie loopt door tot ze allemaal geprobeerd zijn of tot je expliciet stopt.

## v3.16.2 — Logische bestandsnamen bij print-naar-PDF
Bij "Opslaan als PDF" in de browser-print-dialoog gebruikte elke print-knop dezelfde default-bestandsnaam ("index" of equivalent). Bij meerdere offertes per dag werd het hierdoor lastig om files terug te vinden — `index (3).pdf`, `index (4).pdf` etc.
- **Nieuwe helper `_setPrintTitle(suffix)`**: past tijdelijk `document.title` aan vlak vóór `window.print()`. Browsers gebruiken `document.title` als default-bestandsnaam in de print-dialoog. Na de print-dialoog wordt de oude titel hersteld via het `afterprint`-event (met setTimeout-fallback van 10s voor browsers zonder afterprint-support).
- **Sanitatie**: verboden filename-tekens (`< > : " / \ | ? *`) worden vervangen door `-`. Dat is met name belangrijk omdat veel projectnamen het `|`-teken bevatten (bv. "Deumens | Voorgevel") wat op Windows verboden is in bestandsnamen.
- **Toegepast op 4 print-knoppen** in de calc-tab:
  - `printCalc()` → `{Project}-calculatie`
  - `printMeetstaat()` (beide aftakkingen: normaal en empty-state) → `{Project}-meetstaat`
  - `printOfferteYoobi()` → `{Project}-offerte`
  - `printWerkbon()` → `{Project}-werkbon`
- **Voorbeeld**: "Deumens | Voorgevel" → `Deumens - Voorgevel-calculatie.pdf`. Browser voegt zelf `.pdf` toe.
- **Onderhoudsplan-print** (`_ohpPrint()`) is bewust NIET meegenomen — buiten de scope van Gian's vraag. Indien gewenst in vervolgsessie toevoegen.

## v3.16.1 — Staartpost-uren transparant in calc-paneel
Bij de v3.16.0 implementatie werkten de werkdagen-berekening en de afrondingstoeslag correct: Deumens-voorgevel ging van 4,1 → 4,7 werkdagen, met kleinere afrondingstoeslag (€292,50). Maar Gian's observatie was terecht: "nergens staat wat er bij komt qua uren uit toeslag kleinschaligheid, alleen werkdagen verandert" — de berekening was niet transparant. Het CALCULATIE-paneel toonde "Totaal uren 61,78 u" en daarna "4,7 werkdagen", zonder uitleg waar het verschil vandaan kwam.

**Wijziging**: per staartpost met `teltInWerkdagen=true` wordt nu een sub-regel getoond onder "Totaal uren" in het CALCULATIE-paneel:
```
Totaal uren                          61,78 u
  + Kleinschaligheidstoeslag          9,3 u    ← nieuw
Arbeid                            €4.633,81
  + afronding (0,3 dag)             €292,50
...
```

Consistent patroon met de bestaande "+ afronding (X dag)" sub-regel onder Arbeid: een "+ uitleg" indent-regel die laat zien waar het opbouw-getal vandaan komt. Bij meerdere staartposten met de flag aan zou je meerdere sub-regels zien (één per post).

**Berekening per post**: `bedrag / uurloon`. Voor type `vast` is dat het vast bedrag direct, voor type `percent` het percentage × grondslag-basis. Types `dag`/`week`/`eenheid` worden hier ook niet getoond (consistent met de exclusie in `_extraUrenUitStaart`).

**Alleen tonen wanneer relevant**: regel wordt overgeslagen als er geen staartposten met de flag zijn óf als het berekende uren-getal ≤ 0. Voor calcs zonder gebruik van deze feature is er geen visueel verschil.

**Geen impact op PDF/Yoobi/werkbon**: deze transparantie-regel staat alleen in het in-app calc-paneel. De externe outputs blijven het werkdagen-getal tonen zoals voorheen — voor de klant is "4,7 werkdagen" voldoende, de opbouw is voor interne controle.

## v3.16.0 — Staartpost telt mee in werkdagen — geen dubbeltelling meer
Gian's observatie tijdens Deumens-calc: 3,8 werkdagen wordt berekend uit pure calc-regel uren (klopt). Maar bij gebruik van zowel kleinschaligheidstoeslag (% over arbeid) als afrondingstoeslag (volle dagen factureren) zit er een dubbeltelling — beide mechanismen dekken hetzelfde fenomeen "kleine klus moet relatief duurder zijn", maar werken nu boven op elkaar.

**Oplossing**: per staartpost een nieuwe opt-in checkbox waarmee het toeslag-bedrag wordt teruggerekend naar uren en meegeteld in de werkdagen-berekening. Door de werkelijke dagen-getoond op te hogen, wordt het verschil met de factureerbare dagen kleiner, en valt de afrondingstoeslag automatisch lager uit.

### DB-MIGRATIE VEREIST (vóór deploy)
In Supabase SQL editor uitvoeren:
```sql
ALTER TABLE staart ADD COLUMN telt_in_werkdagen BOOLEAN DEFAULT FALSE;
ALTER TABLE staart_lib ADD COLUMN telt_in_werkdagen BOOLEAN DEFAULT FALSE;
```
Zonder deze migratie zal opslaan/laden van staartposten falen (kolom bestaat niet).

### Wijzigingen

**1. DB-mappers** (`_mapStaartFromDB` / `_mapStaartToDB`)
Nieuwe property `teltInWerkdagen` ↔ DB-kolom `telt_in_werkdagen`. Backward-compat via `!!` (undefined → false).

**2. UI in staart-modal** (regel ±1863)
Tweede checkbox onder de bestaande "Verwerken in eenheidsprijs". Zelfde visuele stijl (paper-warm box met uitleg eronder). Tekst:
> Telt mee in werkdagen-berekening
> Het bedrag wordt teruggerekend naar uren (bedrag / uurloon) en opgeteld bij de werkdagen. Bedoeld voor toeslagen als kleinschaligheid die feitelijk extra arbeid vertegenwoordigen. Voorkomt dubbeltelling met de afrondingstoeslag (volle dagen factureren) — die wordt automatisch herberekend op de verhoogde werkdagen.

**3. Modal-functies** (`openStaartModal`, `saveStaart`)
Laad/save van de checkbox toegevoegd.

**4. Nieuwe helper `_extraUrenUitStaart(staartPosten, t, uurloon)`** — vlak na `calcStaartTotaal`
Loopt door staartposten, voor die met `teltInWerkdagen=true`:
- type `vast`: bedrag direct
- type `percent`: bedrag berekenen op pure calc-totalen (`t.arbeid` etc. uit `calcProjectTotalen`) — geen circulariteit
- type `dag`/`week`/`eenheid`: **stilletjes genegeerd** (zouden circulair worden, en niet zinvol voor deze flag)

Som van alle bedragen / uurloon = extra uren.

**5. `_calcDays()`**
Update om extra uren mee te tellen:
```js
const extraUren = _extraUrenUitStaart(data.calc.staart || [], t, _S().uurloon);
const u = t.uren + extraUren;
```
Doordat alle plekken in de hoofdcalc (in-app PLANNING-blok, PDF-print, Yoobi-export, werkbon) via `_calcDays()` / `_calcDaysFactureerbaar()` lopen, gaat de wijziging automatisch overal door. **Eén plek wijzigen, vier plekken effect** — mooie tegenstelling met v3.14.0 (rayon-drempel) waar ik vier plekken handmatig moest aanpassen omdat de berekening daar inline stond.

**6. `_calcTotaal`** (onderhoudsplan-pad, regel ±4172)
Aparte path want gebruikt `_ohpDagen()` met `t.uren` als parameter:
```js
const extraUrenStaart = _extraUrenUitStaart(calc.staart || [], t, sett.uurloon);
const dg = _ohpDagen(calc, sett, t.uren + extraUrenStaart);
```

### Effect — voorbeeld Deumens-voorgevel
Zonder v3.16.0:
- Werkelijke dagen: 3,8 (uit pure calc-uren)
- Factureerbare dagen: 4 (volle dagen aan)
- Afrondingstoeslag: 0,2 dag × 2 schilders × 7,5 u × €75 = €225
- Kleinschaligheidstoeslag: €500 (= 10% over arbeid)
- **Totaal extra**: €725 — beide mechanismen werken bovenop elkaar

Met v3.16.0 (kleinschaligheid heeft nu `teltInWerkdagen=true`):
- Extra uren: €500 / €75 = 6,67 uur
- Werkelijke dagen: (57 + 6,67) / 2 / 7,5 = 4,24
- Factureerbare dagen: 5 (volle dagen aan)
- Afrondingstoeslag: 0,76 dag × 2 × 7,5 × €75 = €855
- Kleinschaligheidstoeslag: €500 (ongewijzigd, want bedrag wordt op pure calc-arbeid berekend)
- **Totaal extra**: €1.355 — schijnbaar nog hoger?

Wacht — dit klopt niet met het doel. **Let op**: bij volle dagen factureren wordt 4,24 → afgerond naar 5 dagen. Dat is mogelijk zelfs ongewenst hoog. **Praktijktip voor Gian**: combineer `teltInWerkdagen=true` met `volleDagen=uit` voor deze specifieke calc (de override-toggle in calc-instellingen). Dan toont 4,24 werkdagen, wordt 4,24 dag gefactureerd, en heeft de kleinschaligheid zijn werk gedaan zonder dat de afronding er bovenop komt. Dit is een **werkwijze-overweging** — de software ondersteunt nu beide scenario's, jij kiest per calc.

### Beperkingen — v1
- Alleen `vast` en `percent` ondersteund. `dag`/`week`/`eenheid` worden stilletjes genegeerd om circulariteit te voorkomen. Voor Gian's primaire use-case (kleinschaligheidstoeslag = percent over arbeid) volstaat dit.
- Geen visuele indicator in de UI dat een staartpost de werkdagen beïnvloedt. Kan in een vervolgsessie als pill/badge bij de staartpost-row toegevoegd worden.
- Voorbeeld-rekensom hierboven laat zien dat het zelf-uitschakelen van `volleDagen` per calc nodig kan zijn voor het beoogde effect. Mogelijk gewenste vervolgstap: bij actieve `teltInWerkdagen`-post automatisch een visuele waarschuwing tonen als ook `volleDagen` aanstaat ("staat dat zo bedoeld?").

## v3.15.3 — Meetstaat-tab: project-totaal per regel-type
Bij grotere projecten zoals Zieltjens (75 meetregels over 7 kamers) wordt de bestaande "Totalen per calc-regel"-samenvatting al snel een lange lijst. Voor materiaal-bestelling en voortgang-bewaking heb je dan eigenlijk een niveau hoger nodig: hoeveel m² plafond zit er in het hele project (over alle kamers samen)? Hoeveel m¹ kozijn? Hoeveel m² wand?

**Nieuwe sub-samenvatting** in de Meetstaat-tab, direct onder "Totalen per calc-regel":

> **Project-totaal per regel-type**
> Geaggregeerd over alle onderdelen — handig voor materiaal-bestelling en voortgang-bewaking.
>
> **Plafond** · Steenachtig binnen (6 regels in 6 onderdelen, 9 metingen)     119,77 m²
> **Binnenwanden** · Steenachtig binnen (5 regels in 5 onderdelen, 20 metingen)     175,43 m²
> **Binnendeurkozijnen** · Houtwerk binnen (2 regels in 2 onderdelen, 10 metingen)     56,12 m¹
> *etc.*

**Groepering**: regelnaam (case-insensitive, getrimd) + verfsysteem-ID. Zelfde naam + zelfde systeem mag samen, anders niet. Voorkomt dat bv. "Plafond" met systeem "Steenachtig binnen" en "Plafond" met systeem "Buiten houtwerk" per ongeluk worden samengevoegd.

**Zichtbaarheid**: alleen tonen wanneer minstens één groep ≥ 2 unieke calc-regels combineert. Voor projecten waar elk regel-type maar één keer voorkomt (kleine klussen) is deze sectie redundant met de bovenstaande — dan wordt 'ie automatisch weggelaten.

**Sortering**: groepen met meeste calc-regels bovenaan (= meest interessant om te aggregeren).

**Telling**: aantal unieke calc-regels, aantal unieke onderdelen, totaal aantal metingen — drie cijfers die samen vertellen waar de aggregatie vandaan komt.

**Niet in PDF**: alleen in de in-app Meetstaat-tab, op verzoek van gebruiker. De PDF blijft de detailweergave en de per-calc-regel samenvatting.

## v3.15.2 — Meetstaat PDF: witruimte weg, tabellen mogen pagina-breken
De v3.15.0 PDF gebruikte de bestaande `.section` print-CSS class, die `page-break-inside: avoid` toepast om kleine secties bij elkaar te houden. Voor de meetregels-tabel met 75 rijen (Zieltjens-calc) was dat catastrofaal: de browser probeerde steeds de hele tabel op één pagina te houden, gaf op, duwde de hele sectie naar de volgende pagina, waar 'ie ook niet paste, en herhaalde. Resultaat: 9 pagina's met enkele kop, tabel-header-alleen, en lege pagina's tussendoor.
- **Nieuwe CSS-class** `.section-flow` voor lange secties met tabellen die wél mogen breken:
  ```css
  .print-only .section-flow { page-break-inside: auto; }
  .print-only .section-flow h2 { page-break-after: avoid; }     /* h2 niet alleen onderaan */
  .print-only .section-flow table { page-break-inside: auto; }  /* tabel mag breken */
  .print-only .section-flow thead { display: table-header-group; } /* header herhalen */
  .print-only .section-flow tr { page-break-inside: avoid; }    /* één rij blijft samen */
  ```
- **Toegepast** op zowel de Meetregels-sectie als de Samenvatting-sectie in `printMeetstaat`.
- **Effect**: 9 pagina's gaat terug naar ongeveer 3-4 pagina's (afhankelijk van aantal meetregels), zonder witruimte, met **tabelkop automatisch herhaald** bovenaan elke nieuwe pagina, en geen rijen die halverwege over een pagina-grens breken.
- **Niet aangepast**: andere prints (printCalc, printOfferte, printWerkbon) blijven `.section` gebruiken — die zijn klein genoeg om binnen één pagina te passen, daar werkt `page-break-inside: avoid` juist gunstig.
- **Bonus**: de nieuwe class is hergebruikbaar als ooit een andere lange tabel in een print-output komt — even `section-flow` toevoegen aan de class.

## v3.15.1 — In-app calc-paneel: reis-weergave consistent met rayon-status
Bij de v3.14.0 implementatie van de rayon-drempel waren vier berekenings-plekken aangepast én de PDF-tekst (regel 5516). Maar de **in-app calc-samenvatting** (rechter paneel "CALCULATIE" in de calc-tab) toonde nog steeds altijd `"Reis (X u + km)"`, ongeacht of de calc binnen of buiten rayon viel. Het **bedrag** was correct (alleen km bij binnen rayon), maar de **tekst** suggereerde dat er reisuren in het bedrag zaten — verwarrend, en juist het soort visuele inconsistentie waar je vanaf wilt.

Concreet voorbeeld dat Gian spotte op de Zieltjens-calc: 5,7 km (binnen rayon), groene pill toont correct "geen reisuren", maar het in-app paneel toonde "Reis (1,67 u + km) · € 20,43". Klopt vanuit "€ 20,43 is alleen km", maar "1,67 u" hoort daar niet bij genoemd te worden.
- **Wijziging**: regel 8398 in `renderTotals()`. Tekst is nu conditioneel:
  - Binnen rayon: `"Reis (X km, binnen rayon)"`
  - Buiten rayon: `"Reis (X u + km)"` (zoals voorheen)
- **Consistent met PDF-versie** uit v3.14.0 (regel 5516) — beide weergaves gebruiken nu hetzelfde patroon.

**Achtergrond op deze gemiste plek:** v3.14.0 deed 4 berekenings-plekken correct én de PDF-display, maar de in-app totaal-display was de vijfde plek waar reisuren werden getoond. Lesson voor volgende keer: bij display-veranderingen niet alleen op berekenings-plekken zoeken (`reisUren`, `reisKostenUren`), maar ook expliciet zoeken op weergave-strings (`"Reis ("`, `"u + km"`). Toegevoegd aan persoonlijke check-list voor multi-plek-features.

## v3.15.0 — Meetstaat als PDF
Gian wil de meetstaat kunnen meesturen met de offerte: een professionele bijlage die laat zien aan de klant dat er serieus is gemeten en gerekend, niet zomaar een prijs uit de mouw. Tot nu was de meetstaat alleen in-app zichtbaar — geen knop, geen print, geen exporteerbare versie.

**Nieuwe knop in calc-tab:** `📐 Meetstaat als PDF` naast de bestaande print-knoppen (Calculatie als PDF, Offerte Yoobi, Werkbon). Consistent geplaatst, zelfde stijl (`btn-secondary lock-allowed`).

**Functie `printMeetstaat()`** — patroon volgt `printCalc`:
- Vult `#printArea` met opgemaakte HTML
- Roept `window.print()` — gebruikt bestaande print-CSS in de pagina (header-block, section, footer-block, brand-logo print)
- Geen aparte window.open — zelfde stijl-conventies als de rest

**Layout van de PDF:**
1. **Kop** met logo, "Meetstaat" titel en datum
2. **Project-info** sectie: projectnaam, klant, opname-datum, aantal meetregels, aantal calc-regels in meting
3. **Meetregels-tabel**: # · calc-regel · omschrijving · h (cm) · b (cm) · aantal · totaal · opmerking
4. **Samenvatting per calc-regel**: aantal metingen en totaal per regel (geaggregeerd, met juiste eenheid)
5. **Footer**: app-versie + project-naam + klant + print-datum

**Edge cases:**
- Geen meetregels: toont leeg-state-bericht "Geen meetstaat-regels — voeg meetregels toe in de Meetstaat-tab"
- Calc-regel ontbreekt (referentie naar verwijderde regel): toont `— regel ontbreekt —` italic grijs
- **Lege meetrijen** (h=0 én b=0 én aantal=0): worden gerenderd met `opacity:0.4` zodat klant ziet welke regels niet meetellen — transparant in plaats van weglaten
- HTML-escape op alle vrije velden (omschrijving, opmerking) tegen XSS

**Waarom MINOR bump (v3.15.0):** nieuwe afgeronde feature met eigen knop, eigen functie, eigen output-document. Geen breaking change in bestaande data of API, geen DB-migratie nodig (gebruikt bestaande `calc.meetstaat` array). Past niet als PATCH-tweak op v3.14.x.

## v3.14.2 — Rayon-pill: kortere tekst, past nu op één regel
De v3.14.1 indicator-pill paste verticaal goed onder het reisafstand-veld, maar de tekst zelf brak nog over twee regels in de form-grid breedte: "● binnen rayon (≤ 15 km) — geen" / "reisuren". De drempelvermelding "(≤ 15 km)" was bovendien dubbele informatie — die staat ook in Instellingen.
- **Tekst-wijziging**:
  - Binnen rayon: "● binnen rayon (≤ 15 km) — geen reisuren" → **"● binnen rayon — geen reisuren"**
  - Buiten rayon: "● buiten rayon (> 15 km) — volledige reiskosten" → **"● buiten rayon — incl. reisuren"**
- **Drempel in tooltip**: `title`-attribuut op de pill toont de volledige info bij hover ("Reisafstand ≤ 15 km — geen reisuren-arbeid"). Voor wie meer wil weten zonder UI-overload voor wie het niet hoeft te weten.
- **Symmetrie**: beide pills nu vergelijkbaar in lengte en structuur ("● [status] — [gevolg]"), consistent leesbaar.

## v3.14.1 — Rayon-indicator: positie onder input-veld
De v3.14.0 indicator was geplaatst als `<span>` rechts naast het "Reisafstand (km enkele reis)" label. In de praktijk bleek dat de tekst "● binnen rayon (≤ 15 km) — geen reisuren" te lang om naast het label te passen: in normale form-grid kolommen werd hij gebroken over twee regels, met het bolletje rechts boven de uitleg-tekst. Rommelige aanblik die de hele label-rij ontregelt.
- **Verplaatsing**: indicator-element is nu een `<div>` ONDER het input-veld, in dezelfde form-cell. Krijgt eigen regel, zonder de label-rij te ontregelen.
- **Pill-styling**: ongewijzigd (groen voor binnen rayon, oranje voor buiten). Block-element van de div container zorgt voor natuurlijke left-alignment onder het invoerveld.
- **Patroon consistent** met andere secundaire-info-velden in de UI (Risico, Rayon-grens in instellingen) die ook hun uitleg onder het invoerveld tonen.

## v3.14.0 — Rayon-drempel voor reiskosten
Concurrentie-strategie: binnen het natuurlijke werkgebied wil Gian competitief blijven met lokale schilders die geen reiskosten hoeven door te rekenen, maar buiten dat gebied wel de volledige reistijd doorberekenen. Nieuwe instelling + bijbehorende rekenlogica + visuele indicator + transparante offerteweergave.

**Nieuwe instelling: `rayonDrempel`**
- UI: Instellingen → Uurtarieven → "Rayon-grens (km enkele reis)" met uitleg "Binnen deze afstand: alleen km-vergoeding, geen reisuren-arbeid"
- Default: 15 (passend bij Gian's werkgebied vanuit Koperslager 2 Heerlen — dekt heel Parkstad, Heuvelland tot Cadier en Keer, en Aachen-regio)
- Backward-compat: bestaande settings krijgen automatisch `rayonDrempel: 15` bij eerstvolgende load
- Opslag: standaard via `updSetting` → `_saveSettingsDB` → Supabase `settings.snapshot_json`

**Rekenlogica aangepast op vier plekken**
Reiskosten waren tot nu: `reisTotaal = (reisUren × reistijdTarief) + (km × kmTarief)`. Nieuwe regel:
```js
const binnenRayon = reisAfstand <= rayonDrempel;
const reisKostenUren = binnenRayon ? 0 : reisUren * sett.reistijd;
const reisTotaal = reisKostenUren + reisKm;
```
Binnen rayon: alleen km-vergoeding. Buiten rayon: ongewijzigd t.o.v. v3.13.x.

Vier berekenings-plekken (allemaal identieke logica):
- `_calcTotaal` (regel ±4163) — primaire calc-totaal-functie, gebruikt overal
- Tweede berekening voor print/PDF (regel ±5338)
- Derde berekening voor Yoobi-export (regel ±5653)
- Vierde berekening voor werkbon (regel ±8214)

**Visuele indicator naast calcReis-input**
Naast het reisafstand-veld een pill die direct toont waar de calc staat:
- ≤ 0 km: leeg
- ≤ rayonDrempel: groen "● binnen rayon (≤ 15 km) — geen reisuren"
- > rayonDrempel: oranje "● buiten rayon (> 15 km) — volledige reiskosten"

Triggers via `_renderRayonIndicator()`:
- `onchange` op `#calcReis` input
- In `updSetting` als `field === 'rayonDrempel'`
- Aan einde van `openCalc` (init bij laden van calc)

**Print/PDF aangepast**
- Calc-opbouw reis-regel: bij binnen rayon "Reis (X km, binnen rayon)" i.p.v. "Reis (X u + X km)"
- Settings-overzicht onderaan offerte: extra regel "Rayon-grens (geen reisuren-arbeid binnen): 15 km" voor transparantie naar de klant — laat zien dat het bedrag eerlijk is gebaseerd op afstand, geen verborgen toeslag of korting.

**Sessie-aantekening** Implementatie verspreid over vijf logische stappen met tussentijdse `cp` naar `/mnt/user-data/outputs/` als bescherming tegen herhaling van de mount-uitval die in v3.13.6 optrad. Geen uitval voorgekomen tijdens de bouw zelf, maar de CHANGELOG-mount viel uit op het moment van CHANGELOG-update — wat zonder de discipline het hele CHANGELOG-werk verloren had laten gaan. Discipline werkt.

## v3.13.6 — Stap-weergave: materiaal nu op verkoopprijs (consistent met arbeid)
In de stap-weergave binnen een calc-regel werd het materiaal-bedrag (zowel het label achter de materiaalnaam als de bijdrage in het stap-totaal rechts) gebaseerd op de **inkoopprijs**, terwijl de arbeidskosten al op **verkooptarief** stonden (uurloon × uren). Een verborgen inconsistentie: je zag bij Sigmatex `(0,160 L · € 1,33)` en een stap-totaal van € 13,83 per m², terwijl het werkelijke verkoopwaarde (incl. groeps-opslag) hoger ligt. Het **eindtotaal** van de calculatie was wel altijd correct (`_calcTotaal` gebruikt al `matVerkoop` op regel 4185) — het probleem zat puur in de tussen-weergave die de gebruiker gebruikt om regels en stappen te beoordelen.
- **Wijziging**: `const matKost = cs.matInkoop;` → `const matKost = cs.matVerkoop;` in de stap-rendering (renderRegel, regel ±7026).
- **`calcSnapshotStep` levert al beide waarden**: `matInkoop` (basis) en `matVerkoop` (incl. groeps-opslag). De fix kiest alleen de juiste van de twee — geen rekenwijziging, geen DB-migratie.
- **Effect zichtbaar bij**: alle stappen met een materiaal dat in een groep zit met >0% opslag. Stappen zonder materiaal (`matInkoop = matVerkoop = 0`) zijn onveranderd.
- **Achtergrond**: een toekomst-Gian zou hier vrijwel zeker over een maand weer over struikelen ("waarom klopt het stap-totaal niet met wat onderaan staat?") — daarom direct opgelost in plaats van als bekend artefact laten staan.
- **Sessie-aantekening**: deze fix is twee keer gemaakt. Eerste poging ging verloren toen `/mnt/project` tijdens de sessie geremount werd (vermoedelijk getriggerd door wijzigingen aan project knowledge in de Claude.ai UI). Workaround: na elke kritieke wijziging direct `cp` naar `/mnt/user-data/outputs/` zodat de file beschermd is tegen een tweede mount-uitval.

## v3.13.5 — Stap-regel: minuten ook geschaald met percentage
In een calc-regel werd op stap-niveau bij een afwijkend percentage (bv. 50%) maar drie van de vier getallen meegeschaald: prijs per eenheid (€), totale uren in de regel (→ uur) en stap-totaal (€ rechts). Het vierde getal — `minuten per eenheid` — bleef hardnekkig op de bibliotheek-norm staan. Bijvoorbeeld: een stap "Repareren stucwerk" met norm 6 min/m² toonde bij 50% nog steeds `6,00 min` terwijl `(€ 3,75)` ernaast al de geschaalde waarde was (= 3 min × €1,25/min bij uurloon €75). Eén getal bleef hangen op een ander referentiekader dan de rest.
- **Wijziging**: `${fmt(st.minuten)} min` → `${fmt(cs.minuten)} min` in de stap-regel rendering (renderRegel, regel ±7036). Door `cs.minuten` te gebruiken (= `st.minuten × percentage/100`, geleverd door `calcSnapshotStep`) i.p.v. de rauwe norm-waarde, scaled de minuten-weergave automatisch mee met het percentage-veld.
- **Geen impact op berekeningen**: alle reken-output (uren, prijzen, totalen) gebruikt al `cs.uren`/`cs.minuten`, die het percentage al verwerken. Dit is puur een weergave-fix.
- **Bibliotheek-norm**: voor wie de ongeschalde 6,00 min wil zien, blijft die zichtbaar in de bewerkingen-tab. In de calc-regel staat voortaan alleen wat er daadwerkelijk in déze regel wordt gerekend.
- **Effect bij 100%**: geen — daar is `cs.minuten === st.minuten`. De wijziging is alleen merkbaar bij regels die op een ander percentage dan 100% staan.

## v3.13.4 — Duplicaat-uitlog-knop verwijderd uit Instellingen
Er stond nog een tweede `logout()`-knop onderaan in het **Data Beheer**-blok in Instellingen — een restant uit een eerdere versie, vóór de uitlog-knop in de header werd toegevoegd. Semantisch onlogisch (uitloggen ≠ data-beheer) en visueel verstopt — je moest scrollen om 'm te zien, terwijl er al een nette knop rechtsboven in de header staat.
- Knop `⎋ Uitloggen` weggehaald uit de "Data Beheer"-sectie van Instellingen.
- Header-knop `🔒 Uitloggen` blijft op zijn logische plek naast `🔑 Wachtwoord`.
- `logout()`-functie zelf blijft in de code, wordt nog gebruikt door de header-knop en door de auto-signOut bij wachtwoord-recovery.

## v3.13.3 — Materiaal-eenheid 'm' (meter) toegevoegd
De materiaal-eenheid dropdown bood alleen `L`, `kg` en `stuk` — geen `m`. Voor renovlies (Conpart GroundVlies 4090, Erfurt, etc.) klopt geen van die drie: vlies komt op rollen en wordt per lopende meter ingekocht. Verbruik-relatie is daarbij `meter rol per m² muur` (ongeveer 1,2 m per m² afhankelijk van rolbreedte en snijverlies).
- **Wijziging**: `['L','kg','stuk']` → `['L','kg','m','stuk']` in `renderMaterialen()` (regel ±5119). Logische volgorde: vloeibaar / gewicht / lengte / aantal.
- **Info-tekst** boven de materialen-tab bijgewerkt van "L/kg/stuk per eenheid" naar "L/kg/m/stuk per eenheid".
- **Geen DB-migratie nodig**: de `eenheid`-kolom op `materialen` is een vrije string. Bestaande materialen met 'L'/'kg'/'stuk' blijven werken. Materialen die ten onrechte als 'L' waren ingesteld (zoals waarschijnlijk de huidige Conpart GroundVlies bij Gian) kunnen via de dropdown handmatig naar 'm' worden gezet.
- **Automatische weergave in calculaties**: het verbruik-label in bewerkingen wordt opgebouwd als `{materiaalEenheid}/{bewerkingEenheid}`. Een renovlies-materiaal op 'm' bij een bewerking op 'm²' toont voortaan dus `m/m²` (i.p.v. de onjuiste `L/m²`).

## v3.13.2 — Kopieer-icoon groter
Het ⧉-symbool nam in de knop visueel weinig ruimte in vergeleken met de beschikbare ruimte van het kader. In gebruik bleek dat een gemiste kans — er is plaats om het icoon prominenter te maken zonder de knop op te blazen.
- `font-size: 1.05rem` (was 0.72rem via `btn-sm`)
- `line-height: 1` zodat de extra hoogte de knop-hoogte niet beïnvloedt en het symbool netjes verticaal gecentreerd blijft
- Knop-afmetingen onveranderd (padding via `btn-sm` blijft)

## v3.13.1 — Kopieer-icoon zichtbaar gemaakt
Het ⎘-symbool (U+2398 NEXT PAGE) op de onderdeel-kop bleek visueel te vervagen in zijn eigen wit-op-wit knopvak. Op een screenshot tijdens gebruik bleek de knop een leeg kader te lijken, wat de hele feature onvindbaar maakte voor iemand die niet wist dat 'ie er moest zijn.
- **Symbool gewijzigd**: ⎘ → **⧉** (U+29C9, SQUARED TIMES). Twee overlappende vierkanten — de universele "kopieer/dupliceer"-conventie zoals in macOS, Windows en de meeste design-tools. Door bijna iedereen herkend als "kopie maken" zonder verdere uitleg.
- **Kleur**: het symbool krijgt `color: var(--blue)` met `font-weight: 700`, zodat het fel afsteekt tegen de witte knop-achtergrond. Knop-styling zelf blijft `.btn-secondary btn-sm` om visueel ondergeschikt te blijven aan de × verwijder-knop (rood/danger blijft de visueel zwaarste actie).
- **Niet veranderd**: positie (links van ×), tooltip, klikgedrag, modal.

## v3.13.0 — Regels kopiëren tussen onderdelen
**Herstel van een feature die er ooit was en op 20 mei verloren ging bij de versie-merge.** Bij grotere objecten — Siltjens-achtige zorgcentra met 7 vergelijkbare kamers, appartementencomplexen — is het invoeren van alle calc-regels per kamer onwerkbaar. Workflow nu: maak één kamer compleet, klik op het nieuwe `⎘`-icoon in de onderdeel-kop (naast ×), en kies via een modal welke andere onderdelen in dezelfde hoofdgroep de regels moeten erven.
- **Knop**: `⎘` in `.btn-secondary btn-sm` stijl op de `onderdeel-head`, links van de delete-`×`. Tooltip "Regels kopiëren naar andere onderdelen".
- **Modal `#kopieerRegelsModal`**: lijst van alle andere onderdelen in dezelfde hoofdgroep, met checkbox per target. Per target wordt het aantal al bestaande regels getoond (of "(leeg)"). Standaard staan álle checkboxes uit — bewuste keuze door gebruiker. Knoppen "Selecteer alle" / "Deselecteer alle" voor snel werk.
- **Scope**: alleen targets binnen dezelfde hoofdgroep. Wilde je tussen Binnen en Buiten kopiëren, dan zou de UI verwarrend worden (over scrollen heen, niet duidelijk welke set je bekijkt). Voor nu pragmatisch beperkt; uitbreidbaar in een later v3.14.x als er behoefte is.
- **Gedrag**: TOEVOEGEN, niet vervangen. Bron-regels komen achter de bestaande regels van het target. Voor lege targets is er geen verschil; voor targets met eigen werk (bv. een Badkamer met 2 unieke regels) blijft alles staan en kan de gebruiker daarna eventueel overbodige nieuwe regels weghalen.
- **Wat gaat mee**: snapshot-data (systeemNaam/Eenheid/Ondergrond/Locatie), hoeveelheid, toeslag, alle stappen met hun snapshot (bewerking-data, materiaal-data, percentages), en het `actief`-veld van de regel. Volgorde: doortellen vanaf de laatste regel in het target met stappen van 10.
- **Wat NIET mee gaat**: meetstaat-koppelingen. Die zijn per regel-ID en horen per kamer uniek te zijn — een meting van 4 kozijnen in Kamer 1 mag niet stilletjes meegekopieerd worden naar Kamer 2.
- **DB-patroon**: gebruikt `_insertRegelDB(payload, targetOdId)` exact zoals `dupCalc` dat doet — inclusief stappen-array in dezelfde call, geen aparte stap-inserts. Nieuwe regel-IDs komen uit Supabase, consistent client ↔ server.
- **Edge cases**:
  - Bron heeft 0 regels → toast "Geen regels om te kopiëren", modal opent niet.
  - Hoofdgroep heeft maar één onderdeel (= de bron zelf) → toast "Geen andere onderdelen in deze hoofdgroep", modal opent niet.
  - Geen targets aangevinkt bij klik op "Kopieer regels" → toast.
  - Inserts deels mislukt → toast vermeldt dat expliciet, geslaagde inserts blijven staan (geen rollback).
- **Lock-status**: knop is altijd zichtbaar, ook in vergrendelde calcs (verzonden/geaccepteerd) — consistent met `delOd` dat ook geen lock-check doet. Pragmatisch: in de praktijk komt deze use case vooral voor in concept-fase.
- **Feedback**: toast met "X regels gekopieerd naar Y onderdelen" bij succes, ok-kleur. Bij gedeeltelijk falen err-kleur met "(sommige inserts mislukt)".

## v3.12.0 — Dashboard: groepering per status + sorteerbare kolommen
De calculatie-lijst groeide onhandig: tientallen rijen door elkaar, met "Verloren" en oude "Geaccepteerd"-calcs die boven nieuwe Concepten konden eindigen zodra `gewijzigd` ergens werd geraakt. Nu wordt de lijst opgebroken in vijf secties — Concept, Gereed, Verzonden, Geaccepteerd, Verloren — elk met een klikbare kop (▸/▾), telling, status-bolletje in de kleurcode, en sectie-totaal incl. BTW.
- **Default open**: Concept + Gereed. **Default dicht**: Verzonden, Geaccepteerd, Verloren. Lege secties worden niet getoond (geen "Verloren (0)"-spookjes).
- **State**: alleen in geheugen — geen `localStorage`. Elke nieuwe sessie reset naar deze defaults. Bewust: als je de browser sluit en terugkomt, vind je het werk-in-uitvoering bovenin en het archief uit de weg.
- **Sorteerbare datakolommen**: Opname, Deadline, Gewijzigd, Totaal incl. BTW. Klik op de kolomkop schakelt tussen ↑ en ↓ (2-klik cyclus, zoals afgesproken). Niet-actieve kolommen tonen een dof ↕-indicator. Naam en Status blijven niet-sorteerbaar — die zijn geen "data" in dezelfde zin (Naam is alfabetisch wat al via groeperen onlogisch wordt; Status is juist de groeperings-as).
- **Sorteer-keuze geldt over alle secties tegelijk**, niet per sectie apart. Anders ontstaat een visueel inconsistent beeld waarbij Concept aflopend op datum staat en Verzonden oplopend op bedrag.
- **Default sortering** per sessie: Gewijzigd ↓ (identiek aan v3.11.x-gedrag).
- **Lege waarden zakken altijd naar onderaan**, ongeacht op- of aflopend. Calcs zonder opname-datum of zonder bedrag verdwijnen anders bovenaan een ↑-sortering en duwen je actieve werk weg. De richting bepaalt alleen de volgorde van de niet-lege waarden.
- **Sectie-totaal incl. BTW** in de kop berekent zich op dezelfde manier als de bedrag-cel: live `_calcTotalForArchive` voor geladen calcs, anders de `totaalInclBtw`-cache uit DB. Calcs zonder bekend totaal tellen voor 0 mee en tonen — in hun bedrag-cel.
- **Behouden**: actieve-calc highlight, deadline-kleuren (rood verstreken / oranje binnen 3 dgn), "op tijd / +X dg"-label op Gewijzigd voor verzonden/geaccepteerd, inline status-dropdown, actie-knoppen rechts.

## v3.11.6 — Bandering-contrast verdubbeld
De 4%-zwart-overlay uit v3.11.5 was visueel te subtiel om in de praktijk te functioneren — Gian's oog kon de regel-rij nog steeds niet onderscheiden van de stappen-bewerkingen eronder. Tint verdubbeld naar `rgba(0, 0, 0, 0.08)` (8% zwart). Nog steeds geen schreeuwerige bandering, wel het oog-prikkelende contrast dat nodig is om verfsystemen visueel als blokken te zien.

## v3.11.5 — Verfsysteem-bandering nu écht zichtbaar
De v3.11.3-poging om de regel-rij subtiel donkerder te maken landde op `.calc-regel`, maar die selector wordt overschreven door een specifiekere regel `.calc-regel-wrap .calc-regel { background: var(--paper); }` die de basis-styling herstelt nadat de wrapper-div was toegevoegd voor de v3.11.0 aan/uit-vinkjes feature. CSS-cascade-issue: de v3.11.3-styling stond er wel, maar verloor in de browser.
- **Fix**: bandering verplaatst naar de winnende selector `.calc-regel-wrap .calc-regel` op regel 612. Nu schemert de 4%-zwart-overlay door, zoals oorspronkelijk bedoeld.
- **Opgeruimd**: de dode v3.11.3-styling op `.calc-regel` is teruggedraaid naar `var(--paper)` om verwarring te voorkomen.
- **Les voor toekomstige sessies**: bij CSS-wijzigingen op elementen die in een wrapper zijn gepakt (zoals na v3.11.0 met `.calc-regel-wrap`), altijd checken welke selector daadwerkelijk wint in de cascade. Een `grep -n "\.calc-regel"` voor je wijzigt scheelt deze hele false start.

## v3.11.4 — Bugfix: staartkosten uit template verdwenen
Wanneer een staartkost (winterschilder, afdekvilt, en andere standaard-toeslagen) via de template-dropdown aan een calculatie werd toegevoegd, verdween deze in een volgende sessie weer. Concreet werd de post wel zichtbaar in de browser-tab maar nooit in Supabase opgeslagen. Bij herladen of in een nieuwe sessie viel de calc terug op de DB-staat en waren de templates-uit-dropdown weer weg.
- **Oorzaak**: `addStaartFromTpl()` pushte de nieuwe post wel naar `data.calc.staart` in geheugen maar riep geen `_insertStaartCalcDB` aan. Een vergeten DB-write. De `saveData()`-call die volgde werkt alleen de gewijzigd-timestamp van de calculatie bij, niet de staart-tabel.
- **Fix**: functie veranderd naar `async`, en het patroon uit `saveStaart()` overgenomen — eerst payload bouwen, dan `_insertStaartCalcDB` aanroepen, dan met het uit DB teruggekregen object in de lokale array zetten. Hiermee is het ID consistent tussen client en server, en blijft de post na herladen bestaan.
- **Andere routes ongewijzigd**: handmatig toegevoegde staartkosten (via "Nieuw +" → modal → opslaan) deden de DB-insert al correct via `saveStaart()`. Bij dupliceren van een calc werd ook al correct geïnsert. Verwijderen via het kruisje en bewerken via de modal werkten ook goed. Dit was een bug die uniek voor de template-shortcut bestond.
- **Bestaande "verdwenen" posten zijn definitief weg** — die zijn nooit in de DB geweest. Voor Francot binnenwerk en eventuele andere calcs waarbij dit voorkwam: opnieuw toevoegen met v3.11.4 actief, dan blijven ze blijven.

## v3.11.3 — Verfsysteem-rij subtiel gemarkeerd
Bij calculaties met meerdere verfsystemen onder één onderdeel verdwijnt de structuur visueel in een grijs vlak van stappen en cijfers — het oog vindt moeilijk waar een verfsysteem begint en het volgende eindigt. De **regel-rij** (met locatie-input, systeemnaam, hoeveelheid, % staat en uren/materiaal/verkoop) krijgt nu een subtiele bandering die als visueel anker fungeert voor het bijbehorende verfsysteem-blok eronder.
- `.calc-regel` krijgt `background: rgba(0,0,0,0.035)` — 3,5% zwart-overlay op de bestaande paper-tint. Net donker genoeg dat het oog de scheiding tussen verfsystemen oppakt, niet zo donker dat het schreeuwt.
- Bordjes en hoeken blijven ongewijzigd. Bestaande inactief-styling (v3.11.0 doorstreping) schemert er gewoon doorheen omdat `is-inactief` in een hogere cascade-positie staat.
- **Onderweg fout gecorrigeerd**: in een eerste poging werd het strookje "BEWERKINGEN IN DEZE REGEL — wijzigingen blijven binnen deze calculatie" gestyled. Bij het zien van het resultaat bleek dat niet de juiste rij. De stylering van dat strookje is teruggedraaid naar v3.11.2-stijl en de bandering is verplaatst naar de regel-rij waar 'm bedoeld was.

## v3.11.2 — Default indexering onderhoudsplan van 3,5% naar 6,5%
Op basis van een filosofische analyse van de loon- en materiaalprijsontwikkeling in de Nederlandse schildersbranche over de afgelopen 20 jaar is geconcludeerd dat de oude default-indexatie van 3,5% per jaar onvoldoende toekomstig risico afdekt. Met name in lange onderhoudsplannen (10-15 jaar) liep de cumulatieve mismatch tussen werkelijke kosteninflatie (5-8% gemiddeld sinds 2020) en de gehanteerde indexatie op tot 18-21% verlies van marge. Nieuwe default is 6,5% — voorzichtig genoeg om de markt niet uit te prijzen, ruim genoeg om CAO-schokken en materiaalprijs-volatiliteit op te vangen.
- Drie plekken gewijzigd: HTML-input default (`value="6.5"`), JS-fallback in de "bestaand plan zonder indexeringPct"-tak, en de "nieuw plan zonder data"-tak in dezelfde functie.
- **Bestaande onderhoudsplannen** met een opgeslagen indexering (3,5% of anders) blijven ongewijzigd — hun `indexeringPct` is per plan opgeslagen en bindt de offerte zoals 'ie destijds is verstrekt aan de klant. Alleen nieuwe plannen krijgen vanaf nu standaard 6,5%.
- Geen DB-migratie nodig: dit is puur een UI/JS-default. Gebruiker kan per plan altijd nog aanpassen.

## v3.11.1 — Welkomstblok inklapbaar
- Welkomstboodschap op het dashboard is nu standaard ingeklapt en wordt op één regel getoond als `▸ Welkom bij v3.11.X`. Klikken op de titel klapt het blok open of dicht, met een meedraaiende caret als visuele feedback. Geen `localStorage`: bij elke sessie start het blok weer ingeklapt — als je de nieuwsbrief al gelezen hebt, hoef je hem niet weer dicht te klikken, maar hij verdringt ook niet langer permanent het werk eronder.
- Implementatie via klasse `intro-collapsible` op de wrapper-div met `collapsed`-state, en een aparte `.intro-body`-div voor de paragrafen. CSS verbergt de body via `display: none` in collapsed-state en draait de caret 90° met `transform: rotate(90deg)` als-ie open is. Geen JavaScript-state nodig.
- De welkomsttekst zelf is ongewijzigd t.o.v. v3.11.0.

## v3.11.0 — Aan/uit-vinkjes per onderdeel (onderhandel-modus)
Nieuwe feature voor het keukentafel-gesprek na het uitbrengen van een offerte. Wanneer een klant kiest om bepaalde delen niet te laten uitvoeren — een gevel, een kamer, of zelfs specifieke kozijnen terwijl de deuren wél meedoen — kan de actuele offerteprijs nu live worden bijgesteld door simpelweg vinkjes uit te zetten. De oorspronkelijke offerte blijft daarnaast bewaard als bevroren referentie, zodat altijd zichtbaar is wat oorspronkelijk verstuurd is en wat het verschil is met de aangepaste uitvoering. Werkt op drie niveaus, in elke status (concept én vergrendeld), en is volledig terug te draaien.

### DB-migratie
Drie kolommen toegevoegd aan Supabase:
- `hoofdgroepen.actief` — `boolean NOT NULL DEFAULT true`
- `onderdelen.actief` — `boolean NOT NULL DEFAULT true`
- `calc_regels.actief` — `boolean NOT NULL DEFAULT true`
- `calculaties.totaal_offerte_origineel` — `numeric` (nullable, bevroren bedrag bij eerste vergrendeling)

`NOT NULL` + `DEFAULT true` zorgt ervoor dat bestaande data automatisch als "actief" wordt gezien zonder migratie van bestaande rijen. Geen RLS-aanpassingen nodig, bestaande policies dekken automatisch de nieuwe kolommen.

### Datamodel-laag
- Helper `_isActief(item)` toegevoegd — defensieve check die `true` retourneert tenzij `actief === false` expliciet aanwezig is. Werkt ook met oude data zonder veld.
- Mappers `_mapHgFromDB/ToDB`, `_mapOdFromDB/ToDB`, `_mapRegelFromDB/ToDB` aangevuld met `actief`.
- `_mapCalcHeaderFromDB` aangevuld met `totaalOfferteOrigineel`. Bewust **niet** in `_mapCalcHeaderToDB` opgenomen om accidentele overschrijving via reguliere saves te voorkomen — wordt enkel via dedicated query gezet in `setCalcStatus`.

### Rekenkern
- `calcOnderdeelTotalen` filtert nu inactieve regels via `_isActief` (eerste filter-niveau).
- `calcHoofdgroepTotalen` filtert inactieve onderdelen (tweede niveau).
- `calcProjectTotalen` filtert inactieve hoofdgroepen (derde niveau).
- Parallelle `calcOnderdeelTotalenOrigineel` / `calcHoofdgroepTotalenOrigineel` / `calcProjectTotalenOrigineel` sommeren *alles* zonder filter — voor het oorspronkelijk-bedrag op de PDF en in het scenario-blok.
- `_calcTotalForArchive(c, includeInactief = false)` kreeg een tweede parameter. Default filtert hij; met `includeInactief = true` rekent hij alles mee — dezelfde berekenpath voor beide doelen, geen duplicatie.

### UI — vinkjes
Vinkjes (`<input type="checkbox" class="actief-toggle">`) toegevoegd op drie plaatsen:
- In `renderHoofdgroep`, vóór de uitklap-caret.
- In `renderOnderdeel`, vóór de uitklap-caret.
- In `renderRegel`, vóór de verfsysteem-naam (vóór "Binnendeur hout - onderhoud" e.d.).

De wrapper-divs (`.hoofdgroep`, `.onderdeel`, `.calc-regel-wrap`) krijgen voorwaardelijk de klasse `is-inactief`. CSS regelt visueel doorgestreepte tekst (opacity 0.45 + line-through) op de titel/stats, en lichte transparantie (0.55) op de body. Bestaande gridstructuur blijft intact — vinkjes vloeien netjes in de bestaande title-spans.

### UI — lock-uitzondering
Vinkjes blijven werken in vergrendelde calculaties via een CSS-uitzondering op `#calculatie.is-locked input.actief-toggle` (pointer-events: auto, opacity 1, cursor pointer). Andere inputs blijven netjes geblokkeerd. Dit maakt de onderhandelmodus mogelijk in een al verzonden of geaccepteerde offerte zonder de offerte structureel te moeten ontgrendelen.

### Handlers
- `toggleHgActief(hgId)` — invert `actief`, sla op via `_updateHgDB`, sync cache via `_syncCalcTotalToDB`, hertekenen op drie niveaus (calc-structuur, totalen, dashboard).
- `toggleOdActief(hgId, odId)` — idem voor onderdeel.
- `toggleRegelActief(hgId, odId, rId)` — idem voor regel.

### Scenario-blok (calc-tab)
Onder "Totaal incl." in de rechterkolom verschijnt een oranje kadertje wanneer er ergens iets uitgezet is. Drie regels: "Oorspronkelijk volledig" — "Aangepast (actuele offerte)" — "Verschil (vervalt)" in vet oranje met scheidingslijn. Verschijnt niet als alles aan staat (geen onnodige clutter). Berekent het origineel-bedrag via `_calcTotalForArchive(data.calc, true)` zodat alle reis-/staart-/btw-berekeningen kloppen op basis van het volledige werk.

### Status-flow — bevriezen origineel
In `setCalcStatus`, bij elke nieuwe vergrendeling (concept → verzonden/geaccepteerd/etc), wordt het volledige origineel-bedrag berekend met `_calcTotalForArchive(c, true)` en weggeschreven naar `totaal_offerte_origineel`. Bij hervergrendelen na een terug-naar-concept wordt het overschreven — de laatste uitgebrachte versie is de "echte" oorspronkelijke offerte. Bij terug-naar-concept blijft het bedrag gewoon staan (geschiedenis behouden).

### PDF
- Hoofdgroep-, onderdeel- en regel-rijen krijgen voorwaardelijke styling (opacity 0.5 + line-through) als ze inactief zijn. Een uitgezette parent zet erfelijk alle kinderen visueel uit, ongeacht hun eigen actief-status.
- Subtotaal- en hoofdgroep-totaalregels van inactieve hg's zijn ook half-transparant.
- Subtotalen tonen het *origineel*-bedrag (`calcHoofdgroepTotalenOrigineel`, `calcOnderdeelTotalenOrigineel`) — de PDF presenteert immers de volledige offerte met streepjes door wat vervalt.
- Onderaan het totalenoverzicht verschijnt, als er iets uitgezet is, een driedelig blok in lichte oranjetint: "Oorspronkelijk volledig offertebedrag" — "Vervalt op verzoek" — "Aangepast offertebedrag". Voor de klant transparant en zonder dat 'ie zelf moet rekenen.

### Bewuste keuzes (zie eerdere ontwerpsessie)
- **Geen vinkje op stap-niveau** binnen een regel — stappen vormen samen een verfsysteem; losse stappen uitzetten breekt dat. Een regel = bundel, aan-of-uit als geheel.
- **Origineel-bedrag overschrijven bij hervergrendelen** — pragmatischer dan "eerste verzending is heilig" en aansluit bij het normale werkproces (aanpassen → opnieuw uitbrengen).
- **Yoobi-export en werkbon** nog níet aangepast — komt in een latere versie. Voor nu volstaan dashboard + calc-UI + PDF om aan tafel met de klant te werken.

## v3.10.4 — Dashboard-totalen consistent
Twee samenhangende bugs in de "Totaal incl. BTW"-kolom van het dashboard opgelost. Concept-calcs toonden willekeurig `€ 0,00` of `—` voor hetzelfde inhoudelijke geval (leeg), en verzonden/geaccepteerde calcs verloren hun bedrag na een nieuwe sessie waardoor het dashboard de volgende dag weer streepjes liet zien.
- **Oorzaak 1 — `€ 0,00` vs `—`**: het renderpad checkte `cl.totaalInclBtw != null`, waardoor een DB-waarde van exact `0` (van calcs die ooit zonder regels zijn opgeslagen) als `€ 0,00` werd getoond, terwijl `NULL` als `—` verscheen. Inhoudelijk identiek, visueel verschillend.
- **Oorzaak 2 — verdwijnen na sessie**: de cache-write naar `totaal_incl_btw` in Supabase gebeurde alleen op specifieke momenten (concept-save via `_touchCalc`, of bij vergrendelen vanuit een al geladen calc). Verzonden/geaccepteerde calcs konden zo nooit hun bedrag in de DB krijgen als ze niet `__loaded` waren op het moment van statuswissel — dashboard toonde tijdens de sessie wel het live-berekende bedrag, maar de volgende dag (nieuwe sessie, `__loaded` = false) viel het weer terug op de lege DB-cache.
- **Fix A — Cache-write bij elk openen**: nieuwe centrale helper `_syncCalcTotalToDB(c)` die het actuele totaal naar `totaal_incl_btw` schrijft, ongeacht status. Wordt automatisch aangeroepen in `openCalc` direct na het laden van de body. Alleen schrijven als de waarde verandert (geen onnodige DB-writes). Stille fail bij berekeningsfouten — beïnvloedt UI niet.
- **Fix B — Lazy-load bij vergrendelen**: in `setCalcStatus`, als een nog niet geladen calc naar een vergrendelde status gaat (gereed/verzonden/geaccepteerd/verloren), wordt de body alsnog ingeladen via `_loadCalcBody` vóór het cachen. Voorkomt structureel dat verzonden-calcs ooit nog zonder bedrag in het dashboard belanden.
- **Fix C — Display 0 == ∅**: in `renderCalculatiesArchief` worden zowel `null` als `0` nu als `—` getoond (`tot != null && tot > 0`). Cosmetische pleister bovenop de structurele fix; een lege calc oogt rustig in plaats van met een verwarrende `€ 0,00`.
- **Inhaalslag**: één keer alle bestaande calcs openen (klik op Openen, even kijken, terug naar dashboard) → de cache wordt voor alle calcs in één rondje bijgewerkt en het dashboard is voorgoed consistent. Daarna onderhoudt het zichzelf.

## v3.10.3 — Standaard werkdag-lengte 7,5 uur
- **Fallback voor `uurDag` over de hele codebase van 8 naar 7,5 uur**, op alle 17 plekken waar deze waarde wordt gebruikt: de initiële calc-constructor, beide DB-mappers (`_mapCalcHeaderFromDB` / `_mapCalcHeaderToDB`), `loadCalc`-default, alle afrondingstoeslag-berekeningen (calculatie-tab, werkbon, archief-totaal, onderhoudsplan), dagen-helpers, dupliceer-flow, JSON-import-flow en de print-labels op de Calculatie- en Werkbon-prints.
- **Effect**: nieuwe calculaties starten standaard op 7,5 u/dag. Bestaande calculaties met een expliciet ingevulde waarde blijven ongewijzigd — alleen calcs waar `uurDag` om welke reden ook leeg/null is, vallen nu terug op 7,5 in plaats van 8.
- **Geen instellingen-veld toegevoegd** (zoals besproken): 7,5 u/dag is een vaste praktijknorm voor Ernes Schilders. Mocht dit ooit moeten variëren per scenario, dan kan later een echt instellingen-veld onder Uurtarieven worden toegevoegd dat deze hardcoded fallback overneemt.

## v3.10.2 — Scroll-naar-boven bij openen calculatie
- **Schoonheidsfout opgelost**: bij klikken op "Openen" in het dashboard sprong de Calculatie-tab open op de scroll-positie van het dashboard, waardoor de paneel-header en projectnaam-velden boven de viewport-rand uitvielen. Eén regel `window.scrollTo({ top: 0, behavior: 'smooth' })` toegevoegd in `openCalc`, na de tab-switch.
- **Bewust alleen in `openCalc`**, niet in de generieke nav-tab-handler: bij gewoon tussen tabbladen wisselen kan een gebruiker bewust ergens scrollen en willen terugkeren op die positie. Bij `openCalc` is de actie expliciet "ik open een ander item", dus "begin bovenaan" past daar.
- **`'smooth'`** in plaats van een harde sprong: de korte animatie verbindt de klik visueel aan de scroll-beweging en voelt minder schokkerig.

## v3.10.1 — Opname-datum & offerte-deadline
- **Twee nieuwe velden per calculatie**: `opname_datum` (handmatig) en `deadline_datum` (auto-berekend = opname + 14 dagen, vrij aan te passen). Beide nullable, `date`-type in Supabase. Bestaande calculaties blijven leeg (geen inhaalslag) en tonen `—` in het dashboard.
- **Auto-vul-logica**: bij wijzigen van de opname-datum vult de deadline automatisch op opname + 14. Als de deadline daarna handmatig is overschreven (afwijkt van de auto-waarde) blijft die bij volgende opname-wijzigingen staan. Wis de deadline en wijzig opname → vult weer auto. Geen popup, geen bevestiging, het gedrag is intuïtief.
- **Calculatie-detailscherm**: twee `<input type="date">` velden toegevoegd aan de header form-grid naast Uren/werkdag. Korte hint "(+14 dgn)" achter het deadline-label om de auto-relatie te suggereren zonder de regel te laten wikkelen.
- **Dashboard-tabel uitgebreid** met twee kolommen tussen Naam en Gewijzigd: Opname en Deadline. Bij Concept/Gereed-status kleurt de deadline subtiel mee: grijs (> 3 dagen weg), oranje (≤ 3 dagen, dreigend), rood vetgedrukt (verstreken). Bij Verzonden/Geaccepteerd komt de deadline grijs als referentiewaarde, en verschijnt naast de Gewijzigd-datum een klein label: `op tijd` (groen) of `+N dg` (rood) op basis van het verschil tussen de gewijzigd-timestamp en de deadline. Zo functioneert "Gewijzigd" automatisch als verzonden-stempel + prestatie-indicator t.o.v. de afspraak met de klant (twee weken na opname).
- **Mappers uitgebreid**: `_mapCalcHeaderFromDB` en `_mapCalcHeaderToDB` nemen de twee nieuwe kolommen mee. Snake_case in DB (`opname_datum`, `deadline_datum`), camelCase in JS-model (`opnameDatum`, `deadlineDatum`). Geen RLS-aanpassing nodig, bestaand beleid op `calculaties` dekt automatisch ook de nieuwe kolommen.
- **Helper `_addDays`** toegevoegd voor pure YYYY-MM-DD datum-arithmetiek, omzeilt de tijdzone-valkuilen van `new Date('2026-05-17')` (die als UTC-midnight parst en in NL een dag terug springt).
- **Geen breaking changes** aan bestaande functionaliteit. Bestaande calcs werken ongewijzigd; alleen de twee nieuwe velden zijn beschikbaar.

## v3.10.0 — Onderhoudsplan
- **Nieuwe tab "Onderhoudsplan"** tussen Ondergronden en Instellingen. Stel een meerjaren-onderhoudsplan op op basis van een opgeslagen calculatie, bedoeld als verkoopinstrument voor klanten die periodiek schilderwerk willen onderbrengen in een onderhoudscontract.
- **Datamodel**: twee nieuwe Supabase-tabellen: `onderhoudsplannen` (1-op-1 gekoppeld aan een calculatie, met prijspeil, looptijd, indexering, BTW-override, notities) en `onderhoudsplan_beurten` (n-op-1, met jaartal, naam, modus, scaling als jsonb, en `mee_in_gemiddelde`-vlag). RLS via `auth.uid()`.
- **Bron-picker**: zoekveld + statusfilter (concept/gereed/geaccepteerd default aan, verzonden/verloren default uit). Gesorteerd op meest recent gewijzigd. Hele Parameters-blok inklapbaar via een `<details>`-toggle die de bronnaam in de kop toont, default ingeklapt als er een werkend plan is.
- **Drie schaal-modi per beurt**:
  - *Algemeen*: één percentage op het hele project. Voor controlebeurten (15%) en eerste behandelingen (100%).
  - *Per regel*: per regel een eigen percentage, met snelinvuller per hoofdgroep ("zet alle Buitenwerk-regels op 25%"). Default per regel = 100%.
  - *Per stap*: per stap een eigen percentage, regels uitklapbaar om scherm leesbaar te houden, samenvattend label rechts (alles 100% / variabel / uit). Voor onderhoudsbeurten waarbij afbranden of machinaal schuren uit moet, maar eindlaag wel mee gaat.
- **Rekenkern** spiegelt letterlijk de structuur van de calculatie-tab: regels (arbeid + matVerkoop) + reiskosten + afrondingstoeslag bij volle dagen + kleinMat/afval/arbo + staart → directe kosten → × risico → excl. BTW. Voor de print: × BTW = incl. BTW. Geen winst-per-regel meer (dat gaf 0,5% afwijking ten opzichte van de offerte). Werkt op een snapshot van de calc-settings, zodat het plan niet meebeweegt als jij later uurloon aanpast.
- **BTW-veld** per plan, default = BTW van de bron-calculatie. Override mogelijk voor het nieuwbouw → onderhoud-scenario (nieuwbouw-calc 21%, daaropvolgende onderhoudsbeurten 9%). Hint achter het veld laat zien of je op de bron-waarde zit of afwijkt.
- **"Mee in gemiddelde"-vinkje per beurt**: zo niet, dan telt de beurt wel in de jaartabel maar niet in totaal/gemiddeld jaarbedrag. Voor de eerste behandeling die de klant separaat afrekent (Ernes is geen bank).
- **"Kopieer uit andere beurt"-knop** in de bewerk-modal: dropdown met alle andere beurten van dit plan (eerdere én latere), met modus en samenvatting per item. Klik = kopieer modus + scaling naar de huidige beurt. Beurt-typen volgen elkaar zelden direct op, dus directe-vorige-kopie was te beperkt.
- **Resultaatblok**: gemiddeld per jaar (incl. BTW), jaartabel met visueel onderscheid tussen meegerekende beurten (blauw accent) en eenmalige (grijs).
- **Print-functie** als verkoopdocument: header met logo, kerncijfers (gemiddeld per maand prominent, looptijd), jaartabel, project-specifieke notities. Geen handtekening-blok (Yoobi doet dat digitaal), geen generieke uitleg-tekst (zit in de Yoobi-offerte zelf), geen beurten-tabel met aanpak-info (dubbeling met jaartabel, te veel detail voor klant).
- **Notities-veld** op het plan voor klant-specifieke afspraken die op de print verschijnen.
- **Volgordefix tijdens ontwikkeling**: rekenkern eerst gebouwd (zodat bedragen testbaar waren in de lijst), modal pas daarna. Dat bleek essentieel voor het tijdig vinden van de 0,5% afwijking en de ontbrekende afrondingstoeslag/reiskosten in de eerste rekenkern.
- **Geen breaking changes** aan bestaande tabs of functionaliteit. Alle wijzigingen geïsoleerd in nieuwe DB-tabellen en eigen JS-module met `_ohp`-prefix.

## 2026-05-15 — GitHub-beveiliging op orde (geen code-wijziging)
- **Geen versie-bump** want er is geen functionaliteit aan de app toegevoegd of gewijzigd. Deze entry documenteert dat de **GitHub-repo en het account erachter zelf** vandaag in één sessie van drie beveiligingslagen zijn voorzien. Doel: voorkomen dat de live-app via een account-takeover beschadigd of vervangen kan worden.
- **Laag 1 — Authenticatie aangescherpt**: 2FA aangezet op het `GianErnes` GitHub-account met TOTP-codes via een wachtwoord-manager + een passkey als sterkere en phishing-bestendige tweede methode. Recovery codes zijn op papier opgeslagen op een fysiek veilige locatie buiten elk digitaal apparaat.
- **Laag 2 — Toegangshygiëne**: alle externe toegangsroutes geïnventariseerd en opgeruimd. Op de repo zelf staan geen collaborators. Op accountniveau zijn geen Personal Access Tokens (classic én fine-grained), geen SSH/GPG-keys, geen door mij gebouwde OAuth-apps, geen geïnstalleerde of geautoriseerde GitHub-Apps, en geen geautoriseerde OAuth-Apps actief. Eén niet-gebruikte third-party koppeling is ingetrokken.
- **Laag 3 — Branch protection**: ruleset *"Bescherm main branch"* aangemaakt en op `Active` gezet, gericht op de default branch (`main`). Twee regels actief: *Restrict deletions* (main kan niet worden verwijderd) en *Block force pushes* (commit-geschiedenis kan niet worden herschreven of vervalst). Een bypass voor de rol *Repository admin* zorgt dat de eigenaar van de repo onbelemmerd kan blijven werken zoals voorheen.
- **Wat dit oplost**: bij een eventueel toekomstig incident waarbij iemand alsnog toegang krijgt zonder admin-rechten — bijvoorbeeld via een gekaapt token of een gestolen sessie zonder volledige account-takeover — kan `main` niet worden gewist en de geschiedenis niet worden vervalst. Combinatie met 2FA + passkey op Laag 1 maakt account-overname zelf bovendien substantieel moeilijker.
- **Wat dit niet oplost**: een volledige takeover van het admin-account (wachtwoord + 2FA + passkey + bypass-rechten) blijft theoretisch destructief. De drie lagen zijn defense-in-depth, geen absolute garantie. De papieren back-up van de recovery codes en het feit dat de Supabase-data los van GitHub staat, vormen de laatste vangnetten.
- **Geen wijziging aan `index.html`, `APP_VERSION` of de live-app**. Volgende sessie: zelfde drie lagen toepassen op het `administratie@ernes.nl` GitHub-account (voorraad-app).

## v3.9.6.4 — Hotfix #4 (laatste): foutmeldingen weer in net Nederlands
- **Bug**: na v3.9.6.2/3 verschenen foutmeldingen bij wachtwoord wijzigen als generieke "Wijzigen mislukt: HTTP 400" in plaats van duidelijke Nederlandse meldingen als "Huidig wachtwoord klopt niet" of "Nieuw wachtwoord moet anders zijn dan het huidige".
- **Diagnose via DevTools** (Network tab → Response): de server-response bleek deze structuur te hebben:
  ```json
  { "code": 400, "error_code": "current_password_invalid", "msg": "Current password required when setting new password." }
  ```
  Maar mijn vertaal-code in v3.9.6.2 las `body.code` en `body.message`. Resultaat: `code` was de HTTP status (400) i.p.v. de error-string, en `message` bestond niet. Mijn `if`-takken matchten nooit, fallback gaf altijd "HTTP 400".
- **Fix**: drie veldnamen aangepast:
  - `body.code` → `body.error_code || body.code` (gotrue gebruikt snake_case)
  - `body.message` → `body.msg || body.message || ...` (idem)
  - Extra error-code `current_password_invalid` toegevoegd (verschillend van `current_password_required` — eerste = klopt niet, tweede = ontbreekt; beide vertalen we naar "Huidig wachtwoord klopt niet")
- **Lessen uit de saga (vier hotfixes voor één feature)**:
  - Library-docs zijn niet altijd accuraat over wire-format (camelCase in docs, snake_case in werkelijkheid)
  - Server-side response-velden zijn ook snake_case en wijken af van wat ik verwachtte
  - DevTools Network-tab is onmisbaar bij elke auth-debug, niet pas als laatste redmiddel
  - Toast-aanroepen direct na async calls kunnen door interne library-effects worden onderbroken; toast eerst, async daarna
- **Geen nieuwe functionaliteit, alleen betere foutafhandeling**. Wachtwoord wijzigen werkt sinds v3.9.6.2; v3.9.6.3 fixte de toast; v3.9.6.4 fixt nu de foutmelding-tekst.

## v3.9.6.3 — Hotfix #3: bevestigings-toast verscheen niet na wachtwoord wijzigen
- **Bug**: in v3.9.6.2 werkte het wachtwoord wijzigen functioneel correct (server-call slaagde, wachtwoord daadwerkelijk gewijzigd, nieuw wachtwoord bruikbaar bij login), maar de groene bevestigings-toast "Wachtwoord gewijzigd..." verscheen niet. De modal sloot gewoon zonder feedback, waardoor het voor de gebruiker leek alsof er niks gebeurde.
- **Theorie/diagnose**: in `submitChangePassword` stond de volgorde van calls in v3.9.6.2 als volgt:
  1. `await fetch(...)` (slaagt)
  2. `await _sb.auth.refreshSession()` (probeert nieuwe tokens te halen)
  3. `closeChangePasswordModal()`
  4. `_toast(...)`
  Vermoeden: stap 2 (refreshSession) gooit intern in supabase-js een fout omdat de oude refresh-token na de server-side wachtwoord-wijziging niet meer geldig is. Mijn `try/catch` ving zichtbare exceptions wel op, maar interne async errors of unhandled promise rejections konden de UI-render-thread alsnog kort onderbreken — net lang genoeg om de toast onzichtbaar of niet-rendered te laten.
- **Fix**: volgorde van calls omgedraaid:
  1. Modal sluiten
  2. Toast tonen
  3. `refreshSession()` op de achtergrond (zonder `await`, met `.catch()` voor losse error-logging)
  
  Toast verschijnt nu meteen, sessie-refresh gebeurt zonder de gebruiker te laten wachten.
- **Bonus diagnostiek**: `console.log('[v3.9.6.3] Wachtwoord gewijzigd, toast tonen')` toegevoegd vóór de toast-aanroep, plus `console.warn` als refreshSession alsnog ergens faalt. Niet zichtbaar voor de gebruiker, alleen voor toekomstige debug-sessies.
- **Geen bewijs van oorzaak** — alleen een waarschijnlijke theorie. Mocht de toast nog steeds niet verschijnen na deze fix, dan zit het probleem ergens anders en moeten we verder kijken (DOM-element-id-conflict, z-index-stacking, CSS-overwrite).

## v3.9.6.2 — Tweede hotfix: supabase-js camelCase/snake_case bug omzeild met directe fetch
- **Bug**: na v3.9.6.1 bleef de "Wachtwoord wijzigen"-modal de melding "Huidig wachtwoord klopt niet" geven, ook bij het correct ingetypte wachtwoord (zelfs het wachtwoord dat zojuist had gewerkt bij login).
- **Diagnose via DevTools**: in de Network-tab toonde de **Payload** van de PUT /auth/v1/user call deze JSON:
  ```json
  { "password": "...", "currentPassword": "..." }
  ```
  Maar de server-**Response** klaagde:
  ```json
  { "code": "current_password_required", "message": "Current password required when setting new password." }
  ```
  Conclusie: supabase-js v2 stuurt de parameter als `currentPassword` (camelCase) naar de server, terwijl gotrue/auth-server `current_password` (snake_case) verwacht. De camelCase-key wordt door de server genegeerd, alsof hij niet was meegestuurd. Bekend [supabase-discussie-item](https://github.com/supabase/gotrue/issues/608) — de library converteert tussen casing voor sommige endpoints inconsistent.
- **Fix**: voor deze ene call (PUT /auth/v1/user) wordt de library overgeslagen. Directe `fetch()` naar `${SUPABASE_URL}/auth/v1/user` met de juiste `current_password` snake_case sleutel in de body. Authorization-header met access_token uit de huidige sessie, en `apikey`-header met de anon key. De rest van de app blijft de library gebruiken zoals voorheen — alleen deze call is direct.
- **Verbeterde foutafhandeling**: error-detectie nu op `code`-veld van de server-response (`current_password_required`, `same_password`, `weak_password`, `invalid_credentials`) in plaats van tekst-matchen op de message. Codes zijn stabieler dan vertaalde tekst.
- **Na succes**: `_sb.auth.refreshSession()` zodat de lokale supabase-js-sessie nieuwe tokens krijgt en verder normaal blijft werken. Zonder deze stap zou er een mismatch ontstaan tussen wat de server weet en wat de lokale sessie denkt te weten.
- **Waarom geen library-upgrade?** De script-tag laadt `@supabase/supabase-js@2` (laatste 2.x). De bug zit in een actuele versie, dus upgraden lost niets op. Een specifieke versie pinnen zou alleen werken als ik kon garanderen dat de bug daar opgelost was — dat kon ik op basis van de changelog niet bevestigen. Directe fetch is robuuster en hangt niet af van library-quirks.

## v3.9.6.1 — Hotfix: wachtwoord wijzigen werkte niet met "Secure password change"
- **Bug**: in v3.9.6 verscheen bij elke poging om het wachtwoord te wijzigen via de nieuwe in-app modal de foutmelding `Current password required when setting new password`, ook al was het huidige wachtwoord correct ingevuld. De feature was effectief stuk.
- **Oorzaak**: `submitChangePassword()` gebruikte een aanpak met twee Supabase-calls — eerst opnieuw inloggen met het huidige wachtwoord (`signInWithPassword`) om dit te verifiëren, dan apart `updateUser({ password: nieuw })` aanroepen. Maar de Supabase-instelling "Require current password when updating" (server-side aangezet in v3.9.5) eist dat het huidige wachtwoord in **dezelfde call** wordt meegestuurd als parameter — niet via een aparte re-auth. Het twee-stappen-patroon dat ik koos was achterhaald (was de oude manier vóór supabase-js v2.102.0).
- **Fix**: één enkele call `_sb.auth.updateUser({ password: nieuw, currentPassword: huidig })`. Supabase valideert het huidige wachtwoord server-side. Schoner, sneller, en werkt mét de strikte instelling aan.
- **Bonus**: Supabase-foutmeldingen worden nu vertaald naar nette Nederlandse meldingen — "Huidig wachtwoord klopt niet" in plaats van Engelse technische tekst. Detectie via keyword-matching op de error message van Supabase (`current password`, `invalid login`, etc.).
- **Geen wijziging in flow B (vergeten-link)** — die had dit probleem niet omdat de recovery-sessie zelf al een verificatie is.
- **Geen DB-wijziging**, geen Supabase-config-wijziging — alleen JS in `submitChangePassword()`.

## v3.9.6 — Wachtwoord beheren in de app (wijzigen + vergeten-flow)
- **Aanleiding**: bij het reset-wachtwoord-experiment in v3.9.5 bleek dat de Supabase-resetlink in de mail de gebruiker direct ingelogd doorstuurt naar de app, zonder de kans een nieuw wachtwoord in te stellen. De recovery-flow was effectief stuk omdat de app geen UI had voor "stel nieuw wachtwoord in". Tegelijk was er sowieso geen in-app manier om een wachtwoord te wijzigen — moest via Supabase dashboard, wat omslachtig is en niet werkt voor medewerkers zonder dashboard-toegang.
- **Flow A — Wachtwoord wijzigen (ingelogd)**: nieuwe knop **🔑 Wachtwoord** rechtsboven naast Uitloggen. Opent modal met huidig + nieuw + bevestiging. Re-authenticeert met het huidige wachtwoord vóór `updateUser` wordt aangeroepen (voorkomt dat iemand bij een open laptop snel een ander wachtwoord instelt). Na succes: gebruiker blijft ingelogd, toast bevestigt de wijziging.
- **Flow B — Wachtwoord vergeten (uitgelogd)**: nieuwe link **Wachtwoord vergeten?** onder het inlog-formulier. Klap open → e-mail invullen → `resetPasswordForEmail`. Bewust generieke succes-melding ("Als dit e-mailadres bekend is...") om niet te lekken of een account bestaat.
- **Flow B — Recovery-landing**: bij klik op resetlink uit de mail detecteert de app het `PASSWORD_RECOVERY`-event van Supabase via `onAuthStateChange` en opent automatisch een aparte modal om een nieuw wachtwoord in te stellen (niet sluitbaar via X — wel via Annuleren, die uitlogt en terug naar login brengt). De URL-hash met access_token wordt na succes opgeschoond zodat een refresh niet opnieuw recovery triggert. `detectSessionInUrl` op de Supabase-client staat nu aan (was uit).
- **Wachtwoordregels (zelfde overal)**: minimaal 10 tekens, minstens 1 letter, minstens 1 cijfer. Identiek aan wat Supabase server-side afdwingt sinds v3.9.5. Centrale validatie via `_validatePasswordRule()` zodat regels op één plek wijzigen als ze later strenger of milder worden.
- **Tip in de UI**: hint-tekst onder het nieuw-wachtwoord-veld wijst op zinnetjes (`kwast-en-roller-99`) als sterker alternatief dan korte complexe wachtwoorden. Lengte > complexiteit, conform [NIST 800-63B](https://pages.nist.gov/800-63-3/sp800-63b.html).
- **Bug-fix meegepakt**: de `auth-card` CSS styleerde alleen `input[type="email"]`, niet `[type="password"]`. Daardoor zag het wachtwoord-veld op het inlog-scherm er anders uit dan het e-mailveld. Nu beide types (+ `[type="text"]`) consistent gestyled.
- **Supabase dashboard-actie (door eigenaar)**: Site URL en Redirect URLs in `Authentication → URL Configuration` moeten op `https://gianernes.github.io/schilders-calc/` staan, anders verwijst de resetmail naar het verkeerde domein. Verifiëren bij eerste reset-test.
- **Bewust niet toegevoegd (mogelijk later)**: toon-wachtwoord-oogje, sterkte-meter, e-mailadres wijzigen, rate-limiting in UI (Supabase heeft eigen rate limits server-side).
- **Nieuwe functies**: `_validatePasswordRule`, `_showMsg`, `openChangePasswordModal`, `closeChangePasswordModal`, `submitChangePassword`, `toggleForgotPanel`, `submitForgotPassword`, `openRecoveryModal`, `cancelRecovery`, `submitRecoveryPassword`. Init-blok aangepast met `onAuthStateChange`-listener.

## v3.9.5 — Database-hardening (security-audit Supabase mei 2026)
- **Aanleiding**: Supabase-aankondiging dat vanaf 30 oktober 2026 nieuwe tabellen in `public` niet meer automatisch toegankelijk zijn via de Data API. Audit gedaan in het hele schema; meerdere kleine security-issues meteen meegepakt.
- **Geen JS- of UI-wijzigingen** (behalve `APP_VERSION` bump + welkomsttekst). Alle wijzigingen zitten in de Supabase-database, niet in de app-code. App-gedrag is identiek aan v3.9.4.
- **DB-wijziging 1 — `set_updated_at` veilig gezet**: de trigger-functie had geen vaste `search_path`, wat theoretisch schema-injectie mogelijk maakte. Nu vastgezet op `public, pg_temp` via `ALTER FUNCTION`.
- **DB-wijziging 2 — `anon`-rechten ingetrokken**: de rol `anon` had op alle 16 tabellen volledige rechten (SELECT/INSERT/UPDATE/DELETE/TRUNCATE). Dat werd al afgevangen door RLS (geen anon-policies), maar dat was een fragiele single-layer-verdediging. Nu defense-in-depth: `REVOKE ALL FROM anon` op alle bestaande tabellen. De app vereist altijd login (rol `authenticated`), dus geen impact op functionaliteit.
- **Niet uitgevoerd (bewust)**: hernoemen van de "anon alles xxx"-policies naar consistente namen. Werkt correct, alleen verwarrend genoemd vanuit een eerdere migratie. Cosmetische actie met klein risico, geen meerwaarde.
- **`app_settings` ongewijzigd**: single-row tabel met bedrijfsinstellingen, geen DELETE-policy is bewust ontwerp (rij mag niet weg).
- **Nieuwe map `/sql/`**: alle migratiescripts bewaard voor traceerbaarheid. Twee herbruikbare bestanden voor de toekomst: `template_nieuwe_tabel.sql` (correct grants + RLS + policy bij elke nieuwe tabel — vereist vanaf 30 okt 2026) en `audit_query_periodiek.sql` (kwartaal-check voor regressie).
- **Auth-instellingen aangescherpt** (Supabase dashboard, Email-provider): minimum wachtwoordlengte van 6 naar 10 karakters · password requirements op "Letters and digits" (afgewogen tegenover de zwaardere optie met symbolen — wachtwoord-zinnen zijn beter te onthouden en evengoed veilig) · "Require current password when updating" aan (voorkomt snel wijzigen op een open laptop). Bestaande wachtwoorden blijven werken; nieuwe regels gelden bij wijziging of nieuwe account.
- **Niet uitgevoerd — Pro plan vereist**: leaked password protection via HaveIBeenPwned.org is alleen beschikbaar op Pro plan en hoger ($25/mnd). Risico-afweging: signups staan uit, accounts worden handmatig aangemaakt, en de gestrengde wachtwoordregels dekken het meest waarschijnlijke aanvalsoppervlak (zwakke wachtwoorden zoals `welkom123` zijn nu sowieso geblokkeerd). Bij eventuele upgrade naar Pro plan voor andere redenen (backups, hogere limieten) alsnog aanzetten.

## v3.9.4 — Referentie-blokken normenboek bij staartkosten (kleine objecten + klimtijd)
- **Doel**: rekenhulp voor twee veelgebruikte toeslagen uit het normenboek, zonder automatische toepassing. Pure transparantie: jij ziet de richtwaarde, jij beslist welk percentage je in de toeslag-post invult.
- **Blok 1 — Toeslag kleine objecten**:
  - Berekent op basis van het totaal arbeidsuren van de calculatie de richtwaarde uit het normenboek
  - Tabel: ≤ 10 uur = 30% · ≤ 25 uur = 25% · ≤ 50 uur = 20% · ≤ 100 uur = 15% · ≤ 150 uur = 10% · > 150 uur = 0%
  - De huidige geldige rij wordt visueel benadrukt
- **Blok 2 — Toeslag klimtijd**:
  - Kies hoogste woonlaag (1 t/m 5) via knoppen, optioneel +6% voor doorlopende balkons/galerij
  - Tabel: 1 laag = 6% · 2 lagen = 13% · 3 lagen = 17,5% · 4 lagen = 20% · 5 lagen = 24%
  - Toont samengestelde richtwaarde (basis + galerij-opslag indien aangevinkt)
  - Woonlaag-keuze en galerij-vinkje worden lokaal in localStorage bewaard tussen sessies (geen DB-veld)
- **Bewuste afbakening**: géén automatische invulling van de toeslag-post. Dat zou suggereren dat de norm wet is — terwijl het een vuistregel is die jij interpreteert. Bij gemengde projecten (mix van hoogtes, mix van klein/groot werk) past de gebruiker zelf het juiste percentage toe.
- **Plaatsing**: tussen het "Staartkosten"-kopje en de staartkosten-lijst, in het calculatie-paneel.
- **Geen DB-wijziging** — pure UI met afgeleide berekeningen uit bestaande data.
- **Nieuwe functies**: `_normPctKleineObj`, `_setNormKlimLaag`, `_setNormKlimGalerij`, `renderNormRefs`. Nieuwe constanten `NORM_KLEIN_OBJ`, `NORM_KLIMTIJD`.

## v3.9.3 — Nieuwe bewerking ter plekke aanmaken in verfsysteem-formulier
- **Doel**: vlot bewerkingen toevoegen tijdens het opbouwen van een verfsysteem, zonder tab-switch naar het bewerkingen-tabblad. Cruciaal voor het on-the-job vullen van de bibliotheek waarbij tientallen bewerkingen uit het normenboek moeten worden ingevoerd.
- **Knop "+ Nieuw"** naast de bewerking-dropdown in het verfsysteem-formulier. Klik opent een mini-modal met velden: naam, eenheid, minuten/eenheid, ondergrond, materiaal, verbruik.
- **Slimme defaults**: eenheid en ondergrond worden voorgevuld op basis van het verfsysteem waar je in werkt — spaart typewerk.
- **Materiaal-veld**: dropdown met bestaande materialen + "geen". Verbruik-veld is alleen actief als een materiaal is gekozen. Bij geen of weinig materialen verschijnt een hint dat de materialen-bibliotheek apart bijgewerkt kan worden via het Materialen-tabblad.
- **Na opslaan**: nieuwe bewerking wordt aangemaakt in `data.bewerkingen` (DB-insert), automatisch toegevoegd als stap (`modalSteps`) aan het verfsysteem-in-wording, dropdown wordt ververst, mini-modal sluit. De gebruiker werkt direct verder met de stap-percentage instellen.
- **Z-index 200** op de mini-modal zodat hij netjes bovenop het verfsysteem-formulier staat (modal-in-modal-stapeling).
- **Bewuste afbakening (geen nested materiaal-aanmaak)**: binnen de bewerking-mini-modal is géén "+ Nieuw materiaal"-knop. Drie modals diep wordt te veel cognitieve belasting voor gebruikers, en materialen-bibliotheken zijn doorgaans kleiner/stabieler dan bewerkingen-bibliotheken. Indien deze beperking knelt in de praktijk, kan dit alsnog worden toegevoegd.
- **Nieuwe functies**: `openNewBewModal()`, `closeNewBewModal()`, `_toggleNewBewVerbruik()`, `saveNewBewFromSystem()`.

## v3.9.2 — Bugfix: nieuw verfsysteem vanuit calc-regel wordt nu auto-ingevoegd
- **Bug**: bij het aanmaken van een nieuw verfsysteem vanuit de "Verfsysteem toevoegen"-modal (knop "+ Nieuw systeem aanmaken") verscheen het zojuist opgeslagen systeem niet automatisch in de calc-regel. De gebruiker moest het systeem nogmaals handmatig kiezen via de keuzemodal.
- **Oorzaak**: in `openSystemFromAdd()` werd `modalSysContext` éérst gezet (met de calc-context: hoofdgroep + onderdeel), en daarna pas `openSystemModal()` aangeroepen. Maar `openSystemModal()` reset `modalSysContext = null` als allereerste regel. Daardoor was de context verloren tegen de tijd dat `saveSystem()` controleerde of er een auto-invoeg moest gebeuren. De volledige auto-invoeg-logica bestond al — werd alleen nooit getriggerd.
- **Fix**: volgorde omgedraaid — eerst `openSystemModal()`, daarna pas `modalSysContext` zetten. Daarmee werkt de bestaande auto-invoeg-flow zoals oorspronkelijk bedoeld: na opslaan wordt automatisch een nieuwe regel met snapshot van het verse systeem aangemaakt in het juiste onderdeel, calculatie wordt bijgewerkt, modal sluit.
- **Effect op werkflow**: maakt het on-the-job vullen van de bibliotheek wezenlijk soepeler. Geen "klik systeem opnieuw aan"-stap meer. Cruciaal voor de fase waarin de verfsystemen tijdens echte calculaties worden opgebouwd.

## v3.9.1 — Materiaalverbruik per regel (kleurzone-niveau)
- **Per regel een materiaalblokje** direct na de stappentabel — dit is het kleurzone-niveau. Voor projecten met verschillende kleuren binnen één onderdeel (bv. witte deuren + zwarte kozijnen in dezelfde "Hal BG") zie je nu per regel exact hoeveel materiaal nodig is.
- **Visuele hiërarchie** op de Werkbon:
  - **Regel-blokje** (nieuw): klein, grijs lettertype, dunne linker-rand — zit visueel "binnen" de regel
  - **Onderdeel-blokje**: prominenter, lichte achtergrond, dikkere linker-rand — som van alle regels binnen het onderdeel
  - **Projecttotaal**: onveranderd, gegroepeerd per materiaalgroep, onderaan de werkbon
- **Altijd alle niveaus tonen**, ook bij onderdelen met maar één regel. Voor consistente layout — je weet altijd waar je moet kijken.
- **Begripsverheldering**: in v3.9.0 stond per ongeluk de aggregatie alleen op onderdeel-niveau, omdat de term "onderdeel" voor verschillende structuren wordt gebruikt. In jouw werkwijze geldt: hoofdgroep = ruimte (bv. "Binnen"), onderdeel = element-type (bv. "Hal BG"), regel = uitvoering met eigen verfsysteem + kleur. Het kleurzone-niveau is dus de regel — daar zit de uitsplitsing nu.

## v3.9.0 — Materiaalverbruik op Werkbon (boodschappenlijst voor bestellen)
- **Werkbon toont nu materiaalverbruik op twee niveaus**:
  1. **Per onderdeel** — onder elk onderdeel een compacte tabel met materiaal, totaal verbruik en eenheid. Geaggregeerd over alle regels van dat onderdeel (dus aflak die zowel in tussen- als eindlaag zit, telt op).
  2. **Projecttotaal onderaan** — een aparte sectie "Materiaal totaal voor project", gegroepeerd per materiaalgroep (Verven, Hulpmiddelen, Kit, etc.) volgens de volgorde uit `groepOpslagen`. Dit is de boodschappenlijst voor het bestellen.
- **Rekenregel**: `regel.hoeveelheid × stap.verbruik × (stap.percentage / 100)`. **Staat-toeslag wordt NIET meegerekend** — alleen basisverbruik (theoretisch minimum), zodat de gebruiker zelf bepaalt hoe royaal hij bestelt.
- **Aggregatie-sleutel**: `materiaalId` uit de stap-snapshot. Vergrendelde calcs blijven dus correct ook als een materiaal later hernoemd of verwijderd wordt in de bibliotheek.
- **Stappen zonder materiaal** (`materiaalId = null`, bv. "Ontvetten" of "Afplakken") worden overgeslagen in de aggregatie.
- **Sortering binnen het projecttotaal**: groepen in volgorde van `groepOpslagen`-keys, dan alfabetisch op materiaalnaam.
- **Knop hernoemd**: "📋 Werkbon printen" → "📋 Werkbon" (printen is een vanzelfsprekendheid).
- **Geen DB-wijziging nodig** — alle benodigde data zat al in de stap-snapshots (`materiaalNaam`, `materiaalEenheid`, `materiaalGroep`, `verbruik`).
- **Nieuwe functies**: `_aggregeerMateriaalVerbruik(regels)` en `_renderMateriaalTabel(rows, opts)`.

## v3.8.2 — Dashboard-totalen gecached + vergrendeling-fix
- **Dashboard toont nu het totaal voor alle calculaties**, niet alleen de actieve.
  Het bedrag wordt gecached in nieuwe DB-kolom `calculaties.totaal_incl_btw`
  (NUMERIC(12,2), nullable).
- **Concept-calcs**: bij elke wijziging wordt het totaal opnieuw berekend en
  gesaved via `_touchCalc()`. Live waarde altijd up-to-date.
- **Vergrendelde calcs (gereed/verzonden/geaccepteerd/verloren)**: het totaal wordt
  éénmalig berekend op het moment van vergrendelen (in `setCalcStatus()`) en daarna
  bevroren. Het bedrag verandert NIET als uurloon, BTW of opslagen later wijzigen.
- **Bug-fix in `_calcTotalForArchive()`**: dashboard-archief gebruikte voor álle
  calcs de live `data.settings`, ook voor vergrendelde calcs. Nu pakt het de
  `settingsSnapshot` indien vergrendeld — consistent met `_S()` in het rekenmodel.
- **Render-strategie in `renderCalculatiesArchief()`**:
  1. Geladen calc → live berekenen (meest actuele waarde)
  2. Niet-geladen calc met cache → cached bedrag uit DB
  3. Geen cache (NULL) → gedachtestreepje (—) met tooltip "Open en sla op om te berekenen"
- **Backfill**: bestaande calcs vullen zichzelf bij eerstvolgende save (concept) of
  vergrendel-wijziging (anders). Geen migratie-script nodig.
- **DB-migratie** (al uitgevoerd): `ALTER TABLE calculaties ADD COLUMN totaal_incl_btw NUMERIC(12,2)`.
