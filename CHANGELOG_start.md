# CHANGELOG — start.html

Startpagina voor de iMac: één tegel per app met het live versienummer en een
synchroon-check tegen de changelog, drie ochtendtellers na inloggen, en het
systeemstatus-blok "Achter de schermen" (opruimpunt 5 uit SYSTEEM.md).
Hoort bij `sql/start_01_systeem_status.sql`.

## v0.5.0 — Tegel Verzekeringen, link naar Claude (03-12-2026)

- Nieuwe tegel **Verzekeringen** na Voorraad, kleur donkerblauw `#1e3a8a`.
  De tegel is alleen een link naar de Verzekeringsmap in Claude
  (`https://claude.ai/artifact/9pAMGPyJnXFFGfXYjsKmce`). De map zelf is niet
  gewijzigd en staat niet in de repo of in Supabase.
- Nieuw veld `extern` op een tegel in `APPS`. Staat het er, dan haalt
  `haalVersie` niets op: het versievak toont de tekst uit `extern`
  ("in Claude") en de regel eronder "buiten de suite · geen versiecheck",
  zonder foutkleur. Tegels zonder `extern` werken als voorheen.
- De tegel staat er voor iedereen, ook uitgelogd (besluit Gian 03-12-2026).
  De map is in Claude alleen voor Gian open: de tegel werkt alleen in een
  browser waarin hij bij Claude is ingelogd.
- Getest: JS parse (node), div- en scripttagbalans, en `haalVersie` uit het
  gepatchte bestand gesneden en gedraaid met een nagemaakte pagina
  (externe tegel: geen fetch, geen foutklasse; gewone tegel: als voorheen).
  Niet in de browser en niet op de iMac getest.

## v0.4.0 — Tegel Wagenpark (22-11-2026)

- Nieuwe tegel **Wagenpark** (`wagenpark.html`, changelog `CHANGELOG_wagenpark.md`) na Personeel. Verder ongewijzigd.

## v0.3.0 — Tegel Klantenkaart (15-10-2026)

- Nieuwe tegel **Klantenkaart** (`kaart.html`, changelog `CHANGELOG_kaart.md`) na Klanten. Verder ongewijzigd.

## v0.2.3 — Taken-tegel krijgt changelog-check (09-09-2026)

- Tegel Taken vergelijkt nu `APP_VERSION` in `taken.html` met de bovenste
  entry in `CHANGELOG_taken.md` (nieuw bestand, aangemaakt 09-09-2026).
  Daarmee heeft elke eigen app op de startpagina een changelog-check;
  Voorraad blijft de banner-vergelijking houden.
- Getest: JS parse (node); de leesregel van de changelog gecontroleerd op
  de tekst van `CHANGELOG_taken.md`. Niet in de browser.

## v0.2.2 — Teller heet Actueel (09-09-2026)

- Label "taken actueel", detail "plus N op de rol (achterstand)" — dezelfde
  woorden als de rubrieken in taken.html.

## v0.2.1 — Taken-teller telt zoals taken.html (09-09-2026)

- De teller volgde alleen `toegewezen_aan` en miste daardoor Yoobi-taken
  (die lopen via `username` → persoon uit `taken_rollen.yoobi_naam`). Nu
  dezelfde regels als "Vandaag" in taken.html v0.18.0: op mijn naam en vandaag
  gepland tenzij vandaag weggezet, plus wat via `taak_dagkeuze` naar Vandaag is
  gehaald. Achterstand ("Op de rol") apart geteld en rood.
- Teller telt voor de ingelogde persoon; als `administratie` zie je dus niet
  gian's taken.

## v0.2.0 — Achter de schermen (09-09-2026)

- Blok onder de tegels, alleen voor rol `alles`, via databasefunctie
  `systeem_status()` (security definer; de browser mag niet bij `cron.*` en
  `storage.objects`). Bovenaan het echte bewijs: backupbestand in bak `backups`
  (`updated_at`, grootte), `fin_dashboard.bijgewerkt_op`, laatste geslaagde
  `yoobi_sync_log`. Daaronder alle cronjobs uit `cron.job` met laatste
  succeeded-run en drempel per job; bij `net.http_post`-jobs staat er bewust
  "verzoek verstuurd", niet "gelukt". Drempels uit SYSTEEM.md §3.4.
- Bolletje in de tabbladtitel bij rood of oranje.
- `sync_state` bewust buiten het scherm gelaten tot bekend is welke functie
  hem schrijft (stond 09-09-2026 op `fase = 'mislukt'`).

## v0.1.1 — Alles opent in een nieuw venster (09-09-2026)

## v0.1.0 — Eerste versie (09-09-2026)

- Acht tegels: Calculatie, Planning, Taken, Financieel, Oplevering, Klanten,
  Personeel, Voorraad (eigen repo `voorraad-app`, via de doorstuurpagina).
- Per tegel `APP_VERSION` live uit het bestand; bovenste entry uit de
  changelog ernaast: groen gelijk, oranje achter (tegel krijgt oranje rand),
  grijs "geen changelog" bij Taken. Voorraad vergelijkt met de banner bovenin.
- Voorraad-badge "N laag" / "op peil" via de publieke sleutel van de
  voorraad-app.
- Na inloggen (eigen `storageKey: sb-start-auth`): taken voor vandaag,
  lopende ziekmeldingen en certificaten binnen de termijn (die twee alleen met
  `ziet_personeel`).
