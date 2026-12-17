# Ontwerp — Werkzaamheden in de offerte uit de calculatie (klantzin per bewerking)

Status: GEBOUWD op 11-12-2026 als index.html v4.134.0 (zie het slot van dit document en de CHANGELOG). De database staat live en v4.134.0 staat sinds 11-12-2026, 19:36 uur op GitHub. Dezelfde avond v4.134.1: de regelnaam staat altijd in het kopje (besluit 4 is daarmee gewijzigd). Het ontwerp zelf is van 9-12-2026 (20:40 uur).
Basis bij het ontwerpen: index.html v4.133.0, live opgehaald van GitHub op 9-12-2026.

## Aanleiding

Gian, 9-12-2026: de verfsystemen in de calculatie een eigen beschrijving geven die per calculatie aanpasbaar is, zoals nu bij de opties, en die in het offerteblok over werkzaamheden terechtkomt (en misschien per onderdeel). Doel in zijn woorden: "Zo kan een beschrijving die ik nu nog handmatig maak nooit meer uit de pas lopen met de berekening."

## Aangescherpte vakregel

De regel van 13-11-2026 ("verfsysteem hoort niet op de offerte") blijft gelden voor de technische opbouw. Een klantvertaling mag wel op de offerte. (Bevestigd door Gian, 9-12-2026.)

## Werkwijze van Gian waar het ontwerp op moet passen

Bij de opname zet hij de verfsystemen omwille van de snelheid volledig en onaangepast in de calculatie; de percentages past hij in de regel pas aan bij de uitwerking. (Gian, 9-12-2026.)

Gevolg voor het ontwerp: de tekst wordt NIET vastgelegd op het moment dat het systeem op de regel komt. Hij wordt steeds opnieuw samengesteld uit de percentages zoals ze op dat moment staan (in het Offerte-blok, het voorbeeld en het document). Pas als Gian de tekst met de hand aanpast, ligt die ene tekst vast.

## Besluiten van Gian (9-12-2026)

1. De tekst hangt aan de bewerking, niet aan het verfsysteem. Elke bewerking krijgt een klantzin in twee vormen: volledig en "waar nodig".
2. Het percentage van een bewerking bepaalt de vorm:
   - 0: de zin vervalt.
   - tussen 0 en 100: de vorm "waar nodig".
   - 100 of meer: de volledige vorm (110/120 is een toeslag, geen ander werk voor de klant).
   - klantzin leeg: de bewerking wordt nooit genoemd.
3. Percentages staan nooit op de offerte.
4. Kopje boven een tekst: het onderdeel (met hoofdgroep waar nodig), niet de ondergrond; de regelnaam erbij alleen als regels binnen één onderdeel een verschillende tekst hebben. Een lege regelnaam geeft nooit een leeg kopje. (Gewijzigd op 11-12-2026, v4.134.1: de regelnaam staat altijd in het kopje; zie het slot.)
5. Hulpbewerkingen die bij een andere bewerking horen (voorbeeld: "Schuren plamuur" bij "Plaatselijk plamuren") krijgen in het concept een lege klantzin; het werk staat in de zin van de hoofdbewerking. Claude markeert in de lijst welke zo zijn samengevoegd, zodat Gian het kan terugdraaien.
6. Opeenvolgende "waar nodig"-zinnen worden door de app één zin. De "waar nodig"-vorm wordt daarom geschreven als zinsdeel zonder begin; de app zet er "Waar nodig" voor en rijgt ze aan elkaar.
7. Gian beheert de klantzinnen op de plek waar hij nu de bewerkingen beheert.
8. Vóór livegang krijgt Gian de samengestelde tekst van alle 49 systemen als lijst te zien.
9. Zolang een tekst niet met de hand is aangepast, volgt hij de percentages vanzelf. Een met de hand aangepaste tekst krijgt het label "aangepast" en een knop om terug te gaan naar de samengestelde tekst (zelfde patroon als de bibliotheekteksten in het Offerte-blok). Wordt daarna een percentage gewijzigd, dan waarschuwt de app en overschrijft hij niets. ("Perfect!", 9-12-2026.)
10. Bij de opname blijft Gian het volledige verfsysteem koppelen; niet alleen een naam. Volgorde bij de uitwerking: eerst de percentages, als laatste de tekst bijschaven.

## Voorbeeld (systeem "Plint hoog", bewerkingen en percentages uit de database; klantzinnen en onderdeelnamen verzonnen)

Intern: Reinigen 100, Machinaal schuren 100, Plaatselijk plamuren 25, Schuren plamuur 25, Gronden incl. licht schuren 25, Aflakken incl. licht schuren 100.

Offerte:

**Woonkamer en hal: plinten**
De plinten worden gereinigd en geschuurd. Waar nodig plamuren wij beschadigingen, schuren wij deze glad en brengen wij een grondlaag aan. Tot slot lakken wij de plinten af.

Met plamuren op 0 in één onderdeel krijgt dat onderdeel een eigen kopje zonder de plamuurzinnen. Gian vond dit voorbeeld goed ("Ja", 9-12-2026).

## Voorstel van Claude, nog niet afzonderlijk door Gian bevestigd

- Nieuw blok "Uit de calculatie" in de sectie Werkzaamheden, standaard uit. Bestaande offertes veranderen niet; de bibliotheektekst blijft de terugval.
- Optieregels doen niet mee in dit blok; die houden hun eigen omschrijving voor de klant.
- De sectie Onderdelen blijft voorlopig zoals ze is; opnieuw bekijken na een paar echte offertes.
- Ontbreekt een klantzin bij een gebruikte bewerking, dan meldt de Controleer-knop dat. Nooit valt de interne tekst ervoor in de plaats.
- Staat een hoofdbewerking op 0 terwijl haar hulpbewerking nog aan staat, dan meldt de Controleer-knop dat.
- Hebben meerdere regels of onderdelen exact dezelfde tekst, dan staan hun namen samen in één kopje boven één tekst (zo getoond in het voorbeeld).
- Claude maakt een concept voor de klantzinnen van de 88 bewerkingen die in een verfsysteem zitten; Gian loopt één lijst na.

## Open punten

- Hoe vaak zet Gian in een calculatie een bewerking op 0? Niet gemeten.
- Het samenvoegen van "waar nodig"-zinnen is een ontwerp en nog niet getest.
- Volgt een nog niet verstuurde offerte een latere wijziging van een klantzin in de bibliotheek, of gaat de zin als momentopname mee met de regel (zoals de bewerkingsgegevens nu)? Nog te kiezen.

## Metingen (database schilders-calc, 9-12-2026, via de Supabase-koppeling)

- 49 verfsystemen.
- 278 stappen in de bibliotheek: 262 op 100; 8 op 10, 25 of 35 (in 4 systemen); 8 op 110 of 120 (in 2 systemen); geen enkele op 0.
- 556 bewerkingen, waarvan 88 in een verfsysteem gebruikt.

## Uit de code gelezen, niet getest (index.html v4.133.0)

- Een verfsysteem heeft naam, ondergrond, eenheid en notities (`_mapSysToDB`); er is geen klantveld.
- Een regel neemt een momentopname van zijn systeem en stappen mee, met per stap het percentage (`_snapshotSystem`, `_snapshotStap`).
- Werkzaamheden en Onderdelen zijn stapelbare tekstsecties uit de bibliotheek (`OFFERTE_SECTIES`).
- Opties hebben per optie een `klanttekst`; de Controleer-knop meldt een lege.
- Bibliotheekteksten in het Offerte-blok hebben al een geel "aangepast"-label en een knop terug naar de bibliotheek (welkomsttekst v3.58.0).

## Aanname, eerst meten bij de bouw

- Regels zijn te groeperen op systeem plus bewerkingen en percentages, zoals de werkbon doet (`_aggregeerVerfPerSysteem`).

## Gebouwd op 11-12-2026 (index.html v4.134.0, SQL klantzin_01_bewerkingen)

Bron van wat hier staat: de CHANGELOG bij v4.134.0 en SYSTEEM.md, sectie van 11 december 2026.

Keuzes van Gian op 11-12-2026: de lijst met klantzinnen nagelopen (drie opmerkingen); twee gelijke zinnen direct na elkaar worden "twee lagen"; hele zinnen aaneenrijgen, hooguit drie per zin; de offerte volgt de klantzin uit de bibliotheek tot de link is gemaakt, daarna ligt de tekst vast in de PDF.

Wat er staat:
- Drie kolommen op `bewerkingen`: `klantzin`, `klantzin_waar_nodig`, `klantzin_dekt`. 85 zinnen en 9 verwijzingen gevuld (live, GEMETEN 11-12-2026).
- Beheren bij Bewerkingen, vinkje Klantzinnen tonen.
- In het Offerte-blok, sectie Werkzaamheden: de keuze "Uit de calculatie" in de keuzelijst van een blok.
- De sheet *Concept klantzinnen bewerkingen* (artifact van Gian) heeft twee tabbladen: de nagelopen zinnen en de samengestelde tekst van alle 49 systemen.

Afwijkingen van dit ontwerp (redenen in de CHANGELOG):
- Geen apart schakelaartje maar een keuze in de keuzelijst van het blok.
- Nieuw veld "deze zin noemt ook het werk van" (nodig voor de controle op hulpbewerkingen).
- "Waar nodig": hooguit vier delen per zin in plaats van altijd één zin (GEMETEN: echte calculaties hebben tot acht stappen achter elkaar op 25 of 50%).
- De klantzin reist niet mee in de regel; hij wordt opgezocht in de bibliotheek.
- Kopje (v4.134.1, besluit Gian 11-12-2026 na zijn eerste proef in de echte app): de regelnaam staat altijd achter het onderdeel, bijvoorbeeld "Voorgevel: Gevelvlakken". Reden: in zijn calculaties is het onderdeel de plek en de regel het bouwdeel (GEMETEN in vier calculaties); zonder de regelnaam stond nergens wat er geschilderd wordt. Heten de regels in alle onderdelen van een stuk hetzelfde, dan staat de naam één keer achter de onderdelen.

De open punten van hierboven:
- Hoe vaak staat een bewerking op 0: GEMETEN 11-12-2026, 324 van 2185 stappen in 120 dagen (50 van 72 calculaties); 781 stappen staan tussen 0 en 100.
- Het samenvoegen van "waar nodig"-zinnen: getest (147 controles, tegenproef van 21).
- Volgen of momentopname: volgen (besluit Gian 11-12-2026).

Nog open na de bouw:
- De proef van Gian in de echte app met v4.134.1 (staat in de uploadtaken van 12-12-2026).
- (Afgehandeld op 11-12-2026 's avonds, op het ja van Gian: de eerste stap van `Plafond glad stucwerk` is vervangen door `Reinigen`; bestaande calculaties houden hun eigen stappen.)
- `Balkon onderkant` en `Balkon onderkanten`: twee stappen zonder bewerking. `Behangwerk` onder Steenachtig binnen eindigt op inlijmen.
- De sectie Onderdelen: Gian wil haar laten vervallen in offertes met het blok (11-12-2026). Dat kan per offerte met het vinkje; er is niets voor gebouwd. Beperking: een regel zonder verfsysteem of zonder hoeveelheid staat niet in de samengestelde tekst en wordt niet gemeld.
- Dezelfde bewerking eerst gedeeltelijk en dan volledig geeft twee bijna gelijke zinnen achter elkaar (gezien in de proef van Gian). Opgelost in de klantzinnen voor de drie muurverf-bewerkingen (13-12-2026) en de drie gevelverf-bewerkingen (17-12-2026): waar nodig "werken wij bij met muurverf/gevelverf", volledig "Wij werken af met een laag muurverf/gevelverf." (formulering Gian). Voor andere bewerkingen niet nagelopen.
- Inleidende zin (v4.138.0, 17-12-2026, besluit Gian 13-12 en 17-12): boven het blok "Uit de calculatie" staat vanzelf de bibliotheektekst "Inleiding bij Uit de calculatie" ("Hieronder leest u per onderdeel welke werkzaamheden in onze prijs zijn opgenomen."). Niet dubbel als de zin al in de sectie staat; leeg maken zet hem uit. Details in de CHANGELOG bij v4.138.0. Nog open: de proef van Gian in de echte app (uploadtaak van 18-12-2026).
- Na een paar echte offertes opnieuw bekijken: het aantal kopjes bij veel regels met eigen percentages.
