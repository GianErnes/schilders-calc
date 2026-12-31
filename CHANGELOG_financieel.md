# Changelog — financieel.html

## v1.3.0 — 31-12-2026
Gebouwd op v1.2.0, live opgehaald van GitHub op 31-12-2026 om 13:03 uur. Alleen `financieel.html` en een nieuw testbestand. Geen SQL, geen Edge Function.

**Aanleiding**
- Vraag Gian 30-12-2026: wat doet de app als we naar een nieuw jaar gaan? De Yuki-vuller schakelt op 1 januari vanzelf om naar het nieuwe jaar, maar de opschriften in de pagina niet: "Boekjaar 2026", "Omzet 2026", "Resultaat 2026" en "2026 tegen 2025" stonden er vast in. Dit is de eerste jaarwissel van de app.
- Besluiten Gian 31-12-2026: de btw-aangifte gaat per maand; eerst dit deel (alleen de pagina), het deel met drie jaren naast elkaar komt later als eigen versie.

**Wijziging**
- Jaartallen lopen mee met de cijfers. Alle opschriften met een jaartal lezen het jaar uit het tijdstip waarop de cijfers zijn ververst (`cijferPeil`), niet uit de klok van het toestel. In de uren tussen middernacht en de eerste verversing van 1 januari staat er dus nog het oude jaar boven de oude cijfers.
- Btw-blok: het opschrift "Lopend kwartaal (Q2 2026)" is vervangen door "Lopende maand" met maand en jaar. De berekening was al per maand en is niet gewijzigd.
- Tegels Omzet en Resultaat: in januari geen pijltje met percentage, maar de regel "vergelijking volgt na januari". Het pijltje zet het lopende jaar tot vandaag af tegen het vorige jaar tot en met het einde van dezelfde maand; in januari is dat een paar dagen tegen een hele maand.
- Werkvoorraad: de knoppen zijn nu "T/m dit jaar", "Alleen volgend jaar", "T/m volgend jaar" (standaard) en "Alles", met de jaartallen erin. Werk dat in een eerder jaar is gestart en nog open staat, telt mee bij "T/m". Met het oude filter op precies een jaar viel dat werk bij de jaarwissel uit de standaardtelling (`wvJaarToets` vervangt `wvJaren`).

**Getest**
- `test_financieel_jaarwissel_v1.3.0.js`: de pagina in een testbrowser met nagebootste cijfers en de klok op 30-12-2026, nieuwjaarsnacht, 2-1-2027 en 10-3-2027, plus een stand zonder tijdstip. 39 controles goed op v1.3.0; op v1.2.0 loopt dezelfde test vast.
- JS-parse (node) en tagbalans (div 112/112, span 48/48).

**Niet getest**
- De echte app met echte cijfers. Dat kan pas na de eerste verversing van 1 januari 2027.
- Of Yuki omzet en kosten per boekjaar op nul zet. De vuller is daarop gebouwd; begin januari te zien aan de tegel Omzet.

**Bekend en niet in deze versie**
- 2025 verdwijnt op 1 januari uit beeld, en de jaartotalen van 2026 ook; de vuller levert alleen het lopende en het vorige jaar. Drie jaren naast elkaar vraagt een wijziging van de vuller en komt als eigen versie.
- De voetnoot onder Omzet & resultaat noemt de verversing van 07:00 en 12:00 uur; er zijn er inmiddels drie per dag.

## v1.2.0 — 18-09-2026
- Jaarfilter boven het blok Werkvoorraad: knoppen "Dit jaar (2026)", "Volgend jaar (2027)", "2026 + 2027" (standaard) en "Alles". Het filter kijkt naar de startdatum van het Yoobi-project (`wvSelecteer`, `wvJaren`); de drie totalen (aanneemsom, nog te maken uren, aantal projecten) rekenen voortaan over de gefilterde set (`wvTotalen`) in plaats van de totalen uit de sync over te nemen.
- Nieuwe kolom Start naast Eind in de projecttabel; sortering blijft op einddatum.
- Projecten zonder startdatum in Yoobi staan apart onder de hoofdtabel, met kop "Zonder startdatum in Yoobi (n) · aanneemsom · uren — niet in de totalen hierboven". Geen projecten in de gekozen periode: melding "Geen projecten met een startdatum in deze periode."
- De stand uit `fin_werkvoorraad` wordt één keer geladen (`WV_STAND`) en in de browser gefilterd (`toonWerkvoorraad`), zodat een knopdruk geen nieuwe query kost. Yoobi-datums zijn dd-mm-jjjj, gelezen met de bestaande `wvDatum`.
- Geen wijziging aan Edge Function of database.
- Deze entry is op 01-11-2026 achteraf opgebouwd uit het verschil tussen de commits van 16-09-2026 (v1.1.2) en 18-09-2026 (1.2.0) op GitHub; een eerdere reconstructie van 03-10-2026 is nooit in de repo beland. Wat er destijds getest is, is niet vastgelegd.

## v1.1.2 — 16-09-2026
- Eigen icoon op het iPhone-beginscherm: `apple-touch-icon` naar het nieuwe `apple-touch-icon-financieel.png` (Ernes-logo met paarse band "Financieel", 180×180). Icoon dat er al staat: verwijderen en opnieuw toevoegen. Verder alleen het versienummer. Getest: JS-parse (node), tagbalans. Niet getest: iPhone.

## v1.1.1 — 30-07-2026
- Rekening 23000 Betalingen onderweg wordt voortaan uit een saldibalans per 31 december gelezen. Betaalbatches worden geboekt op hun uitvoerdatum, en die ligt in de toekomst; de balans per vandaag zag die boekingen niet en miste daardoor 11.613 aan geagendeerde batches. Het banksaldo stond met dat bedrag te hoog terwijl de formule zelf klopte.
- Alle andere cijfers blijven per vandaag opgevraagd, anders zou toekomstige omzet in het dashboard lekken. Het is één extra SOAP-aanroep.
- De lopende maand in de banksaldografiek krijgt hetzelfde gecorrigeerde cijfer als de tegel. Afgesloten maanden blijven per maandeinde, daar zijn de batches van toen allang afgeletterd.
- Alleen de Edge Function rekent anders; in financieel.html is enkel het versienummer opgehoogd.

## v1.1.0 — 28-07-2026
- Banksaldo klopt weer met Yuki. De vuller telt nu de bankrekeningen (11xxx en 12xxx), de creditcard (15000) en rekening 23000 Betalingen onderweg bij elkaar op. Dat is exact de formule achter het Huidig saldo in Yuki, nagerekend op twee verschillende momenten.
- De omweg uit v1.0.3 is vervallen. Die berekende het geagendeerde deel als saldo 16000 min de openstaande crediteuren, maar zodra een factuur in een betaalbatch gaat verlaat hij 16000 en komt hij op 23000 te staan. Die twee bleven dus altijd gelijk en het verschil was bijna nul. Daardoor stond het banksaldo een kleine twintigduizend te hoog.
- Rekening 23000 staat in de 2-reeks en viel om die reden buiten de oude optelling. Yuki toont dat saldo in het banksaldo-scherm onder de kop Interne overboekingen onderweg, terwijl het in het grootboek Betalingen onderweg heet.
- De noot onder de tegel Banksaldo vermeldt voortaan hoeveel er aan betalingen onderweg af is, in plaats van de vaste tekst na geplande betalingen.
- Nieuwe voetnoot onder Liquiditeit, met uitleg waarom je bankapp hoger staat dan dit cijfer en wat het betekent als dat verschil oploopt.
- Werkkapitaal en het banksaldoverloop in de grafiek volgen dezelfde formule, ook voor de historische maandeindes. De opbouwstrook toont nu een echt banksaldo, zonder verstopt stuk leveranciersschuld.
- De vuller haalde per maandeinde de openstaande crediteuren apart op. Dat is niet meer nodig en scheelt ruim twintig SOAP-aanroepen per run.
- Vereist het bijwerken van de Edge Function. Geen SQL.

## v1.0.3 — 21-07-2026
- Banksaldo toont voortaan het vrij besteedbare saldo. De Yuki-vuller trekt de creditcard (grootboek 15000) en het geagendeerde deel van de leveranciersschuld af (saldo 16000 min de openstaande crediteuren). De app volgt daarmee het Huidig saldo van Yuki. Geplande betalingen waarvan de inkoopfactuur nog niet is ingeboekt kan de Yuki-API niet zien; dat restverschil verdwijnt zodra die facturen zijn geboekt.
- Werkkapitaal en het banksaldo-verloop in de grafiek rekenen op dezelfde manier, ook voor historische maandeindes.
- Label bij de banksaldo-tegel gewijzigd van "stand vandaag" naar "na geplande betalingen".
- Tweede dagelijkse verversing om 12:00 naast de bestaande om 07:00. Voetnoot onder Omzet & resultaat hierop aangepast.

## v1.0.2 — 21-07-2026
- Werkvoorraad-sync verplaatst van maandagochtend naar dinsdagochtend. Maud werkt maandagmiddag op kantoor. Met de oude maandagochtend-sync belandde haar administratie pas een week later in de werkvoorraad. Nu staat haar maandagmiddag de volgende ochtend al in het dashboard.

## v1.0.1 — 17-07-2026
- Voetnoot onder het blok Omzet & resultaat: de cijfers zijn de stand van de ochtendverversing en Yuki Monitor telt de afschrijving van de lopende maand alvast mee, waardoor het resultaat hier tijdens de maand iets hoger ligt. Vergelijken met Yuki doe je het zuiverst in de ochtend.

## v1.0.0 — 15-07-2026
- Eerste versienummer voor de financieel-app, zichtbaar in de kopregel.
- Nieuw blok Werkvoorraad: totalen (aanneemsom, nog te maken uren, aantal projecten) en de projectlijst uit Yoobi, gesorteerd op einddatum. Gevoed door de tabel `fin_werkvoorraad`, die elke maandagochtend automatisch wordt ververst door de Edge Function `fin-werkvoorraad-sync`.
- Voetnoot toont hoeveel interne of al lang verlopen Yoobi-projecten buiten de telling vallen.
