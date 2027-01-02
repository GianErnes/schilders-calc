# SYSTEEM.md

**Technisch continuiteitsdossier Ernes Schilders**

Dit bestand beschrijft hoe de eigengebouwde bedrijfssoftware van Ernes
Schilders in elkaar zit. Het is geschreven voor drie soorten lezers: Gian
zelf als er iets stukgaat, Max of Maud als Gian onbereikbaar is, en een
buitenstaander die het ooit koud moet overnemen.

Opgesteld 26 juli 2026, laatst bijgewerkt 5 oktober 2026. Alle zes
hoofdstukken zijn ingevuld.

> **De enige regel die dit document in leven houdt**
>
> Dit bestand hoort in dezelfde repo als de code, en het wordt bijgewerkt
> in dezelfde handeling als de wijziging zelf. Wordt er een cronjob
> toegevoegd, een Edge Function verwijderd of een app verplaatst, dan
> verandert dit bestand mee. Gebeurt dat niet, dan is dit binnen drie
> maanden een museumstuk, en een fout continuiteitsdocument is
> gevaarlijker dan geen, want in nood handelt iemand ernaar.

Overal waar **[TE CONTROLEREN]** staat, is de informatie nog niet
geverifieerd en moet die worden ingevuld of nagekeken.

---

## 1. Landkaart

### 1.1 De apps

Alle apps zijn eenbestandstoepassingen: HTML met JavaScript erin, zonder
bouwstap, zonder framework. Ze worden gehost op GitHub Pages en praten
rechtstreeks met Supabase.

| App | Bestand | Repo | Adres | Versie |
|---|---|---|---|---|
| Schilders Calc | `index.html` | `GianErnes/schilders-calc` | https://gianernes.github.io/schilders-calc/ | v4.138.0 (17-12-2026) |
| Taken | `taken.html` | `GianErnes/schilders-calc` | https://gianernes.github.io/schilders-calc/taken.html | v0.30.0 (05-12-2026) |
| Financieel | `financieel.html` | `GianErnes/schilders-calc` | https://gianernes.github.io/schilders-calc/financieel.html | 1.3.0 (31-12-2026) |
| Oplevering | `oplevering.html` | `GianErnes/schilders-calc` | https://gianernes.github.io/schilders-calc/oplevering.html | v0.4.0 (12-10-2026; eerdere rijen staan nog op 14-09) |
| Planning | `planning.html` | `GianErnes/schilders-calc` | https://gianernes.github.io/schilders-calc/planning.html | v0.33.0 (06-12-2026) |
| Personeel | `personeel.html` | `GianErnes/schilders-calc` | https://gianernes.github.io/schilders-calc/personeel.html | v0.5.0 |
| Klanten | `klanten.html` | `GianErnes/schilders-calc` | https://gianernes.github.io/schilders-calc/klanten.html | v0.4.0 |
| Klantenkaart | `kaart.html` | `GianErnes/schilders-calc` | https://gianernes.github.io/schilders-calc/kaart.html | v0.1.0 (15-10-2026) |
| Start | `start.html` | `GianErnes/schilders-calc` | https://gianernes.github.io/schilders-calc/start.html | v0.5.0 (03-12-2026) |
| Wagenpark | `wagenpark.html` | `GianErnes/schilders-calc` | https://gianernes.github.io/schilders-calc/wagenpark.html | v0.2.0 (12-12-2026) |
| Wachtwoord | `wachtwoord.html` | `GianErnes/schilders-calc` | https://gianernes.github.io/schilders-calc/wachtwoord.html | v0.1.1 (30-12-2026); geen tegel op de startpagina |
| Voorraad | `voorraad-app_2.html` | `GianErnes/voorraad-app` | https://gianernes.github.io/voorraad-app/voorraad-app_2.html | 2.27.4 (28-12-2026) |
| Verzekeringsmap | geen bestand in een repo | geen: draait in Claude (claude.ai), account van Gian | https://claude.ai/artifact/9pAMGPyJnXFFGfXYjsKmce | geen `APP_VERSION`; zie de sectie van 3 december 2026 |

Versies in deze tabel zijn op 14 september 2026 uit de live bestanden
gelezen (`APP_VERSION`); Personeel, Klanten en Start ontbraken tot dan in
de tabel. Let op: `planning.html`, `financieel.html` en `klanten.html`
schrijven hun versie zonder de letter v.

**Let op bij Voorraad.** In die repo staat geen `index.html`. Het korte
adres `gianernes.github.io/voorraad-app/` werkt daarom niet. Je moet de
volledige bestandsnaam kennen, inclusief de `_2`. Zolang dat zo is, is de
app alleen te vinden door wie het adres nog heeft. Op de opruimlijst staat
dit als punt 4.

**Oplevering** is er op 22 augustus 2026 bij gekomen. Een losse app voor
de opleverlijst op locatie: per project een lijst met punten, elk punt een
foto met open genummerde ringen, een omschrijving en een vinkje. Bewust
zonder koppeling met Taken en zonder koppeling met een calculatie. De
klantgegevens tik je met de hand in. Richting de klant gaat het lijstje
via Yoobi, dus er zit geen PDF-uitvoer in.

**Planning** is er op 6 september 2026 bij gekomen, nadat Yoobi zijn
planningsmodule vernieuwde en het overzicht daar verloren ging. Een
jaarbord met dagkolommen: projecten uit de laatste stand in
`fin_werkvoorraad` (Yoobi), daaronder per medewerker de geplande uren per
dag, onderaan per medewerker het restant per dag. Yoobi blijft de bron
voor projecten, aanneemsom, budget en geboekte uren; wie wanneer werkt en
wat de klant is beloofd staat bij ons, in de vier `plan_`-tabellen van 1.2.
Yoobi's eigen planning wordt niet meer gebruikt en er wordt niets naar
Yoobi teruggeschreven: een verschoven datum zet Gian zelf in Yoobi.
Eigen changelog: `CHANGELOG_planning.md`. Zie het dagverslag van
6 september onderaan.

**Wagenpark** is er op 22 november 2026 bij gekomen. Beheer van de vier
eigen bussen: voertuigkaart, logboek met onderhoudsfacturen, incidenten
die de mannen zelf melden, storingen (tot v0.2.0 van 12 december 2026
"aandachtspunten") met een formulier voor de garage, en
termijnen (APK, onderhoud, verzekering). Incidenten, termijnen en storingen
die eerder naar de garage moeten worden
taken in de Takenapp; dat regelt de database, niet de pagina. Eigen
changelog: `CHANGELOG_wagenpark.md`. Eigen beginscherm-icoon:
`apple-touch-icon-wagenpark.png`. Zie de drie secties over het wagenpark
van 21 en 22 november en de sectie van 12 december 2026 onderaan.

**Gevelscanner** is op 26 juli 2026 bewust buiten dit document gelaten.
Dat is een besluit en geen vergissing. Bestaat die app nog en raakt hij
bedrijfsgegevens, dan hoort hij hier alsnog in.

### 1.2 De databases

Twee Supabase-projecten, allebei in dezelfde organisatie **Gian Ernes**,
abonnement **Pro**, allebei op AWS in regio `eu-west-1`, allebei
computegrootte Nano.

| Project | Verwijzing | Gebruikt door |
|---|---|---|
| `schilders-calc` | `gjcjpigirqbpkjkymbio` | Calc, Taken, Financieel, Oplevering |
| `schilder-voorraad` | `rcwlbcfuvfprnnkypbba` | Voorraad |

Adres van een project is altijd `https://<verwijzing>.supabase.co`.

**schilders-calc** telt 46 tabellen, 7 opslagbakken, 21 triggers, 16 Edge
Functions en 9 cronjobs. De grootste tabellen zijn `calc_regel_stappen`
(1959 rijen), `meetstaat` (747) en `bewerkingen` (548). De 36 tabellen
van toen zijn geteld op 2 augustus 2026 met `information_schema.tables`
op schema `public`, type `BASE TABLE`; `opname_boekingen` is er op
8 augustus bijgekomen en de negende cronjob op 9 augustus, zie 3.1.
Op 22 augustus 2026 kwamen `opleveringen` en `oplever_punten` erbij voor de
opleverapp, met de bak `oplever-fotos` en twee `set_updated_at`-triggers,
aangelegd met `sql/oplever_tabellen.sql`. Op 6 september 2026 kwamen
`plan_medewerkers`, `plan_projecten`, `plan_uren` en `plan_gesloten_dagen`
erbij voor de planningsapp, elk met een `set_updated_at`-trigger,
aangelegd met `planning_01_tabellen.sql` (twintig controleregels, alle
GOED). Op 7 september kwam `plan_verlof` erbij (verlof per medewerker per
dag, `planning_02_verlof.sql`, vijf controleregels GOED) en `plan_fasen`
(project in fasen knippen, `planning_04_fasen.sql`) en `plan_middelen`
(hulpmiddelen per project of fase, `planning_05_middelen.sql`). Op 4 oktober 2026 kreeg `plan_projecten` de kolom `toon_ondanks_regel` (`planning_06_paraplu.sql`): overrule op de naamregel in `planning.html` v0.17.0 die hoofdprojecten "Onderhoudsplan jjjj-jjjj" en "Onderhouds garantie+ Plan jjjj-jjjj" standaard van het bord houdt (regel verruimd in v0.17.1). Op 12 oktober 2026 kwam `houtrot_tarieven` erbij (`sql/houtrot_01_tarieven.sql`, herstelmethodes met richtprijs, beheerd in Calc v4.90.0 onder Instellingen) en kregen `opleveringen` en `oplever_punten` de houtrot-opgave erbij (`sql/houtrot_02_opgaven.sql`): kolom `soort` ('oplevering'/'houtrot') op beide, op `opleveringen` `klant_email`, `btw_pct` (9/21), `opgave_nummer`, `verzonden_op`, en op `oplever_punten` `plek`, `tarief_id` → houtrot_tarieven (on delete set null), `methode`, `methode_tekst`, `eenheid`, `aantal`, `prijs_eenheid`, `bedrag`. Daarbij is de check op `opleveringen.status` vervangen door `opleveringen_status_check`, die naast lopend/afgerond ook concept/verzonden/akkoord/afgewezen toestaat. Geen nieuwe tabel voor de opgave zelf: bewust besluit van Gian, zodat `oplevering.html` v0.3.0 de camera-, foto- en ringcode hergebruikt. Die getallen zijn opgeteld bij de meting van 2 augustus en niet
opnieuw geteld.

Op 21 november 2026 kwamen `wp_voertuigen`, `wp_logboek`, `wp_bijlagen`,
`wp_aandachtspunten` en `wp_termijnen` erbij voor het wagenpark, met de bak
`wagenpark` en negen triggers (vier keer `set_updated_at`, vijf eigen),
aangelegd met `wagenpark_01_tabellen.sql` (elf controleregels, alle GOED).
GEMETEN op 21-11-2026 direct na die aanleg: 77 tabellen in `public`
(`information_schema.tables`, `BASE TABLE`), 9 opslagbakken
(`storage.buckets`) en 76 triggers op tabellen in `public` (`pg_trigger`
zonder de interne). De getallen aan het begin van deze alinea zijn dus
verouderd. Zie de sectie van 21 november 2026 achteraan.
Op 22 november 2026 kwamen daar vijf triggers bij met
`wagenpark_02_incident_taak_km.sql`, waarvan twee op `taken`. GEMETEN op
22-11-2026 na die aanleg: 77 tabellen, 9 opslagbakken, 81 triggers op
tabellen in `public`. Zie de sectie van die dag over bestand 02.
Op 12 december 2026 kwamen er drie triggers bij op `wp_aandachtspunten`
met `wagenpark_03_storingen.sql` (storingen), en vier kolommen. GEMETEN op 12-12-2026 om 23:30 uur na die aanleg: 82 tabellen in `public`, 9 opslagbakken, 89 triggers op tabellen in `public`.
Zie de sectie van 12 december 2026 over het wagenpark.
Op 29 november 2026 kwam `taak_top5` erbij voor de Top 5 in de takenapp,
met één trigger (`taak_top5_max_vijf`), aangelegd met `sql/taak_top5.sql`.
GEMETEN op 29-11-2026 direct na die aanleg: 79 tabellen in `public` en 83
triggers op tabellen in `public`. Zie de twee secties van 29 november 2026
over `taak_top5` en `taken.html` v0.29.0 achteraan.

> **Twee triggertellingen spreken elkaar tegen.** Hier staat 14, de
> herbouwtabel in 4.8 komt op 13. Dat verschil bestond al voor de
> opleverapp (12 tegen 11) en is nooit verklaard. Bij beide is dezelfde
> twee opgeteld, dus het gat is niet groter geworden. Welke van de twee
> klopt is **[TE CONTROLEREN]** met een telling over `pg_trigger` zonder
> de interne triggers.

Hier stond tot 9 augustus "19 Edge Functions, geteld op 2 augustus". Dat
getal spoort niet met de vijftien waar 3.2 diezelfde week op uitkwam en
het verschil is nooit verklaard. Welke telling klopt is
**[TE CONTROLEREN]** door de functielijst in Studio na te tellen; de 16
hierboven volgt de administratie van 3.2.

**schilder-voorraad** telt 9 tabellen en verder niets. Geen opslagbakken,
geen triggers, geen cronjobs, geen enkele achtergrondtaak. De tabellen
zijn `history` (1643 rijen), `products` (708), `bus_targets` (169),
`bus_stock` (100), `projects` (51), `categories` (15), `suppliers` (13),
`buses` (4) en `employees` (4).

Dat verschil is belangrijk. In schilders-calc houden triggers zoals
`set_updated_at` de administratie sluitend, ongeacht wat de app doet. In
voorraad staat geen enkele trigger, dus de tabel `history` wordt volledig
door de app zelf bijgehouden. Slaat de app een keer over, dan mist die
regel en merkt niets het. Dat is geen fout, wel een andere garantie.

### 1.3 Opslagbakken

Alleen in schilders-calc.

| Bak | Openbaar | Inhoud |
|---|---|---|
| `accord-pdf` | **ja, bewust** | getekende akkoorden, 66 bestanden |
| `calculatie-fotos` | nee | 114 bestanden |
| `calculatie-documenten` | nee | 32 bestanden |
| `taken-documenten` | nee | 1 bestand |
| `taken-fotos` | nee | 2 bestanden |
| `oplever-fotos` | nee | foto's bij de opleverpunten, leeg bij aanleg |
| `personeel` | nee | bestanden bij `personeel.html` (constante `BUCKET`), 0 bestanden (GEMETEN 22-11-2026 in `storage.buckets`; deze rij ontbrak tot die dag in deze tabel) |
| `wagenpark` | nee | facturen en foto's bij het wagenpark, leeg bij aanleg (21-11-2026). In de spiegelbackup vanaf `backup-dump` v8, zie de sectie van 22 november 2026 |
| `backups` | nee | nachtelijke dumps, 156 bestanden |

GEMETEN 21-11-2026 (`storage.buckets`): er zijn 9 bakken. Deze tabel telt
er 8; de negende is `personeel`, die hier nooit is bijgeschreven.

`accord-pdf` staat openbaar omdat de klant er met een link bij moet.
**[TE CONTROLEREN sinds 1 november 2026]** Het herbouwbestand van die dag
toont voor deze bak `public = false`. Of de klantlinks met getekende
URL's werken of de bak ooit stilletjes dicht is gezet, is niet
uitgezocht.
kunnen. Of die bestandsnamen te raden zijn is **[TE CONTROLEREN]**. Zijn
het lange willekeurige codes, dan is het veilig. Staan er klantnamen in,
dan liggen getekende offertes met bedragen open op internet voor wie het
adres kent.

`taken-fotos` hoort bij geen enkele tabel. Wat die twee bestanden daar
doen is **[TE CONTROLEREN]**.

### 1.4 Koppelingen naar buiten

| Dienst | Waarvoor |
|---|---|
| Yoobi | CRM en projectadministratie, REST API |
| Yuki | boekhouding, voedt het financiele dashboard |
| Craft.do | werkvoorbereidingsdocumenten |
| Resend | verzenden van alle e-mail uit het systeem |
| Anthropic | leescontrole op offertes en de vraagbaak in de app |
| Google Agenda en Google Drive | boekingen voor de opnames lezen én elke nacht de backup wegschrijven naar een map in de Drive van `administratie@ernes.nl`, via één serviceaccount met drie bereiken (`calendar.readonly`, `calendar.events.owned`, `drive.file`); sinds 11 oktober 2026 schrijft de koppeling ook het adres terug in het locatieveld van de afspraak. Zie 4.7 |
| PDOK Locatieserver | adressen opzoeken, gratis; sinds 15 oktober 2026 ook het geocoderen van klantadressen voor `kaart.html` |
| PDOK BRT-Achtergrondkaart (Kadaster) | kaarttegels onder de klantenkaart, gratis, zonder sleutel; `kaart.html` valt bij tegelfouten terug op OpenStreetMap |
| OpenRouteService | rijafstand berekenen |

---

## 2. Toegang

Dit hoofdstuk noemt **geen wachtwoorden**. Het beschrijft welke sleutels
bestaan en waar de echte waarde ligt.

### 2.1 GitHub

Eén account: **GianErnes**. Daaronder hangen drie repositories. Er is
geen tweede GitHub-account in gebruik.

| Repo | Zichtbaar | Wat erin staat |
|---|---|---|
| `schilders-calc` | **openbaar** | de vijf appbestanden, `sql/`, dit document |
| `voorraad-app` | **openbaar** | de voorraad-app (het Supabase-project erachter heet `schilder-voorraad`) |
| `ernes-edge-functions` | **besloten** | de broncode van de zestien Edge Functions, plus de twee knoppen |

`ernes-edge-functions` is bewust besloten. Daar staat de herbouwset, en
die kan onbedoeld geheimen bevatten. Alles wat op een uitdraai lijkt gaat
naar deze repo en niet naar een openbare.

De twee openbare repositories zijn **openbaar**. Dat betekent dat iedereen op
internet het adres van je Supabase-projecten kan lezen en de publieke
sleutel die de apps gebruiken. Bij Supabase is dat normaal en op zichzelf
geen probleem, **maar alleen** omdat op alle tabellen in beide projecten
rijbeveiliging aanstaat en elke tabel een policy heeft.

> **Zet nooit RLS uit.** Doe je dat, dan ligt op hetzelfde moment de hele
> administratie op straat, want de sleutel om binnen te komen staat
> openbaar in de repo. Dit is de belangrijkste veiligheidsregel van het
> hele systeem.

**Claude kan in deze repositories schrijven (sinds 20 december 2026).**
Op het GitHub-account GianErnes is de Claude GitHub App geïnstalleerd,
met "Only select repositories": `schilders-calc` en `voorraad-app`.
`ernes-edge-functions` is op 20 december 2026 om 13:34 uur bewust weer
weggehaald (zie het blok hieronder). De koppeling loopt via het Team-account Ernes
schilders bij Claude (Organisatie-instellingen, Organisatie,
Git-providers), niet via Gians persoonlijke gratis Claude-account en niet
via de plug-in "github". Een chat onder dat Team-account kan daarmee
zelf bestanden lezen en takken en voorstellen (pull requests) maken.

| Wat | Stand op 20 december 2026 |
|---|---|
| Rechten van de app, alleen lezen | Dependabot alerts, administration, commit statuses, merge queues, metadata |
| Rechten van de app, lezen en schrijven | actions, checks, code, discussions, issues, pull requests, repository creation, repository hooks, workflows |
| Wat Claude niet kan | een tak verwijderen (GitHub weigert met 403), instellingen van de repo wijzigen |
| Regel op `main` | "Bescherm main branch" (sinds 15 mei 2026, aangescherpt op 20 december 2026): `main` kan niet verwijderd worden, de geschiedenis kan niet overschreven worden en een wijziging kan alleen via een voorstel (pull request), met 0 verplichte goedkeurders. Niemand mag de regel omzeilen, ook de beheerder niet |

> **De afspraak (besluit Gian, 20 december 2026).** Claude schrijft nooit
> rechtstreeks in `main`. Elke wijziging komt op een tak die begint met
> `claude/`, met een voorstel in gewoon Nederlands. Alleen Gian drukt op
> de goedkeurknop en pas dan staat het live, want alles in `main` wordt
> direct door GitHub Pages uitgeserveerd. Een chat voegt nooit zelf samen
> en komt niet aan het slot. De volledige afspraak staat in `CLAUDE.md`
> in de root van deze repo; elke chat die de repo koppelt krijgt dat
> bestand te lezen. Wordt de afspraak geschonden, dan trekt Gian de
> toegang in.

> **Het slot.** Gian heeft op 20 december 2026 besloten dat `main` op
> slot gaat: "Require a pull request before merging" in de regel
> "Bescherm main branch", zonder uitzondering voor de beheerder. Dan kan
> niemand meer rechtstreeks in `main` schrijven, ook Gian niet via "Add
> files via upload": hij kiest bij het uploaden voor een nieuwe tak met
> voorstel en keurt dat zelf goed. Gian stelt het slot zelf in; Claude
> kan dat niet (GETEST op 20 december: GitHub weigert met 403). Het slot
> staat erop sinds 20 december 2026, 12:54 uur: de lijst met
> uitzonderingen is leeg en GitHub meldt voor de toegang van Claude
> "omzeilen: nooit" (GELEZEN via de API). Het eerste voorstel is er op
> 20 december om 13:16 uur doorheen gegaan met de goedkeurknop van Gian
> (GETEST). Om 13:19 uur heeft Claude, met uitdrukkelijk akkoord van
> Gian en eenmalig, geprobeerd een lege wijziging rechtstreeks in `main`
> te zetten. GitHub weigerde met GH013, "Changes must be made through a
> pull request"; `main` bleef op `612369c` (GETEST). Het slot stopt een
> vergissing, geen opzet: een voorstel staat op naam van Gian en een
> verplichte tweede goedkeurder kan daarom niet.

> **`ernes-edge-functions` hoort niet bij de Claude-app (besluit Gian,
> 20 december 2026).** Op een besloten repo geeft GitHub met het gratis
> abonnement geen regels op `main` (GELEZEN: "Upgrade to GitHub Pro or
> make this repository public"), en een slot zou ook de zondagse
> ophaalknop breken, want die schrijft zelf rechtstreeks in `main`. In
> die repo staan de twee knoppen, die werken met de sleutel voor het
> hele Supabase-account, en de Claude-app mag werkstromen wijzigen en
> starten. Daarom is de repo weggehaald bij de app. GETEST om 13:35
> uur: lezen en schrijven worden geweigerd (403), de repo staat niet
> meer in de lijst. Een chat leest de functies via de Supabase-koppeling.
> Zet deze repo niet terug bij de app zonder dit opnieuw te wegen.

> **`voorraad-app` heeft hetzelfde slot en dezelfde afspraak.** Regel
> "Protect main", aangescherpt op 20 december 2026 om 13:31 uur: geen
> uitzonderingen, wijzigen alleen via een voorstel. `CLAUDE.md` staat
> er sinds 13:33 uur in `main` (voorstel 1 van die repo, goedgekeurd
> door Gian).

> **Intrekken.** Op GitHub: Settings, Applications, Installed GitHub
> Apps, Claude, Uninstall (of daar een repository weghalen). Of bij
> Claude: Organisatie-instellingen, Git-providers, "Verbreek verbinding".
> Na intrekken kan geen enkele chat meer schrijven; uploaden via de
> website van GitHub blijft gewoon werken.

> **Waarom dit ertoe doet voor de controleur.** `rolinstructie_controleur.md`
> staat in `schilders-calc` en stuurt een taak die elke zondag zelfstandig
> draait en sinds 20 december 2026 de Supabase-koppeling gebruikt. Wie in
> `main` kan schrijven, bepaalt dus wat die taak doet. De regel "alleen
> select" staat in dat bestand zelf en is geen technische grens.

**De twee knoppen in `ernes-edge-functions`.** Sinds 27 juli 2026 staan
daar twee werkstromen onder `.github/workflows/`. Allebei te bedienen via
het tabblad Actions, dus zonder Terminal en zonder installatie op de iMac.

| Knop | Wanneer | Wat hij doet |
|---|---|---|
| **Functies ophalen uit Supabase** | elke zondag 03:00 UTC, en met de hand | haalt de broncode van alle functies op en legt die vast in de repo, plus `functies-overzicht.json` met de instelling per functie |
| **Functies uitrollen naar Supabase** | alleen met de hand, en alleen na `JA` kiezen | rolt de functies uit deze repo uit naar een op te geven project, alles tegelijk of een enkele als proef |

De ophaalknop is de belangrijkste van de twee, ook al is de andere de
rampknop. Hij zorgt dat de repo nooit meer achterloopt op wat er
werkelijk draait. Voorheen werd een functie in de Studio-editor gewijzigd
en verouderde de kopie in de repo stilletjes.

De uitrolknop leest `functies-overzicht.json` en zet daaruit per functie
de wachtwoordcontrole terug. **Dat is geen detail.** Zonder dat bestand
komt die controle overal op de standaardwaarde te staan, en bij de
functies die met een eigen sleutel werken zoals `x-aftap-key` is dat fout.
Die weigeren dan alles met een 401 zonder duidelijke reden.

> **De toegangssleutel voor die knoppen.** In `ernes-edge-functions` staat
> onder Settings, Secrets and variables, Actions een geheim met de naam
> `SUPABASE_ACCESS_TOKEN`. Dat is een persoonlijke toegangssleutel van
> Supabase en die **verloopt nooit**. Dat is bewust: een rampknop met een
> verlopen sleutel is geen rampknop.
>
> Die sleutel geeft toegang tot het hele Supabase-account. Vermoed je een
> lek, trek hem dan in op `supabase.com/dashboard/account/tokens` en maak
> een nieuwe onder dezelfde naam. De knoppen werken daarna weer.
>
> Er is een kanarie: de ophaalknop draait elke zondag. Klopt de sleutel
> niet meer, dan loopt die job rood en stuurt GitHub daarover een mail.

> **De rampknop heeft nog nooit gedraaid.** GEMETEN op 3 augustus 2026:
> onder Actions staat bij **Functies uitrollen naar Supabase** nul runs.
> Hij is op 27 juli geschreven en staat sindsdien in 4.8 als stap 5, op
> de plek waar anders uren klikwerk stond. Dat is de gevaarlijkste soort
> geruststelling: in het draaiboek is gerekend met een knop waarvan niet
> bewezen is dat hij werkt.
>
> Wat wel bewezen is, is de helft die hij deelt met de ophaalknop: de
> sleutel, `actions/checkout` en `supabase/setup-cli`. Die draaien elke
> zondag. Onbewezen is het eigen deel: of `functions deploy` zonder
> functienaam werkelijk alles pakt, en vooral of de wachtwoordcontrole
> goed terugkomt op de functies die op `false` staan. Gaat dat mis, dan
> stáán de functies er wel maar weigeren ze alles met een 401.
>
> **Zo test je hem zonder iets te breken.** Draai eerst de ophaalknop met
> de hand. Dan is de repo gelijk aan Supabase en is uitrollen inhoudloos:
> dezelfde code, alleen een nieuw versienummer. Vul daarna bij de
> uitrolknop bij **alleen deze functie** een naam in, bijvoorbeeld
> `reisafstand`, want die is klein en heeft geen cronjob. Kijk in de
> laatste stap of de wachtwoordcontrole klopt met wat je verwachtte.

**Wat de knoppen controleren sinds 3 augustus 2026.** Allebei de
werkstromen zijn die dag herschreven nadat gemeten was dat ze fouten
stilzwijgend konden doorlaten.

De **ophaalknop** schrijft het overzicht eerst naar een tijdelijk bestand
en zet het pas over als het een bruikbare lijst is. Daarvoor ging de
uitvoer van `curl` rechtstreeks het bestand in, en omdat `>` een bestand
leegmaakt vóór het commando draait, maakte één hikje van de API het goede
overzicht leeg. De stap stond bovendien op `continue-on-error`, dus dat
gebeurde groen. Nu blijft bij een fout het oude bestand staan en loopt de
job aan het eind alsnog rood.

Daarnaast legt de ophaalknop na afloop de mappen naast het overzicht. Loopt
dat uiteen, dan loopt de job rood. Dat is met opzet luidruchtig: een
archief dat stilletjes scheef staat merk je pas bij een ramp. Loopt de
zondagsjob rood, lees dan eerst welke stap het is. Gaat het om **Archief
naast het overzicht leggen**, dan is er niets mis met de sleutel.

De **uitrolknop** stopt nu waar hij eerst doorrolde:

| Wat er mis is | Wat er nu gebeurt |
|---|---|
| `functies-overzicht.json` ontbreekt | stopt, want anders komt de wachtwoordcontrole overal op de standaardwaarde |
| het overzicht is geen leesbare JSON | stopt |
| het overzicht is wel JSON maar geen functielijst | stopt |
| het overzicht bevat nul functies | stopt |
| er staat een map die niet in het overzicht staat | stopt, tenzij **toch doorgaan** op `JA` |
| er staat een functie in het overzicht zonder map | stopt, tenzij **toch doorgaan** op `JA` |
| bij **alleen deze functie** staat een naam zonder map | stopt |

Die eerste vier zijn geen keuze. `toch doorgaan` en de proefstand komen er
niet omheen, want een leeg overzicht is nooit een reden om door te rollen.

Na afloop meldt de uitrolknop welke functies er in het doelproject draaien
zonder broncode in de repo. Draai je hem tegen het gewone project, dan lees
je daar dus meteen af of het archief compleet is.

Wat bewust **niet** dichtgezet is: het projectveld blijft vrije tekst. Een
keuzelijst met de twee bekende projecten zou precies het scenario
blokkeren waarvoor de knop bestaat, want bij een echte herbouw is het
project nieuw. Besluit van Gian, 3 augustus 2026.

### 2.2 Supabase

Eén organisatie, **Gian Ernes**, abonnement Pro. Beide projecten hangen
eronder. Eén factuur, één toegang, geen los tweede account.

Aanmelden gebeurt met **[TE CONTROLEREN: welk e-mailadres]**.

### 2.3 Gebruikers van de apps

Aanmelden in de apps gaat via Supabase Auth met e-mailadres en
wachtwoord. Er zijn accounts voor gian, max, maud, jens en bjorn, allemaal
op `@ernes.nl`, plus `administratie@ernes.nl`. In de tabel `taken_rollen`
staan 6 regels, wat daarmee klopt.

De rollen bepalen wat iemand ziet. `alles` ziet alles, `eigen` ziet alleen
de eigen taken, afgedwongen door rijbeveiliging in de database. Stand van
`taken_rollen` op 14 september 2026 (query van Gian):

| persoon | rol | ziet_klant |
|---|---|---|
| administratie | alles | nee |
| gian | alles | nee |
| max | eigen | nee |
| maud | eigen | ja |
| jens | eigen | nee |
| bjorn | eigen | nee |

Let op: eerdere aantekeningen zetten Max op `alles`; dat was fout, de
database is de waarheid. Wil Max ieders taken zien, dan is dat één UPDATE
op `taken_rollen`.

De leespolicy `taken_lezen` (gelezen uit `pg_policies`, 14 september):
rol `alles` leest alles; rol `eigen` leest taken met `bron` in eigen,
offerte, dossier, verzuim of certificaat als `toegewezen_aan` de eigen
persoon is, en Yoobi-taken op de eigen Yoobi-naam. Daarnaast laat
`taken_klant_zicht` Yoobi-taken lezen aan wie `ziet_klant` heeft (Maud).

**Actueel in de takenapp is per aangemeld account, niet per filter.** In
Actueel landt wat op de naam van het aangemelde account voor vandaag
gepland staat plus wat dat account zelf met de pijl heeft gehaald
(`taak_dagkeuze`, per persoon). De persoonsknoppen bovenin sturen alleen
de rubrieken eronder. Op het administratie-account is Actueel daarom
altijd leeg; dat is geen fout. Gian meldt zich in de takenapp aan als
`gian`. Bewust besluit 14 september: hier niets aan veranderen.

**De Calculatie-app leest sinds v4.68.0 (14 september 2026) uit `taken`.**
Alleen lezen, alleen beltaken (`bron = 'offerte'`, `bron_ref` =
calculatie-id, `bron_kenmerk` `opvolg-bel` of het oudere `nabellen`), om
Mauds afvinkmelding in het Accordeerlink-venster te tonen. Dat werkt omdat
het administratie-account rol `alles` heeft; zou dat account ooit op
`eigen` gaan, dan verdwijnt het nabelblok stil (de functie geeft dan een
lege lijst, geen foutmelding).

Kleuren per persoon, gebruikt door de hele suite: Gian blauw `#2563eb`,
Max oranje `#f97316`, Maud zalm `#f28b82`, Jens geel `#eab308`, Bjorn
groen `#16a34a`.

**De Calculatie-app (`index.html`) laat sinds v4.64.0 (10 september 2026)
alleen `administratie@ernes.nl` binnen.** Andere accounts worden bij
inloggen of sessieherstel direct uitgelogd met een melding. Reden: de
tabel `onderhoudsplannen` heeft als enige calculatie-tabel een
persoonlijke policy (`eigen plannen alles`, `user_id = auth.uid()`,
gecontroleerd in `pg_policies` op 10 september), alle plannen staan op
naam van administratie, en wie als gian of max inlogt ziet een leeg
formulier zonder foutmelding. De lijst staat in de constante
`TOEGESTANE_ACCOUNTS`; de poort zit in `_showApp()`. Dit is een
app-controle, geen database-beveiliging. De andere apps blijven met
persoonlijke accounts werken en lezen de plannen-tabellen niet
(gecontroleerd met grep op alle html-bestanden, 10 september).

### 2.4 Sleutels en geheimen

Waar de werkelijke waarden liggen: **[TE CONTROLEREN: welke kluis]**.
Vastgesteld is wel dat Max en Maud daar toegang toe hebben, dus als Gian
onbereikbaar is komt men erbij. Dat was de belangrijkste vraag van dit
hele hoofdstuk en het antwoord is goed.

Welke sleutels bestaan (waarden staan in de kluis, niet hier):

- Supabase, per project een publieke sleutel en een servicesleutel
- Yoobi, OAuth2-inloggegevens, gebruiker `yoobiernes2`
- Yuki, koppelingsgegevens voor de boekhouding
- Resend, sleutel voor het verzenden van mail
- Resend, Signing secret van de webhook (`RESEND_WEBHOOK_SECRET`, `whsec_…`), voor `planning-kennisgeving-status` (sinds 9 oktober 2026)
- Anthropic, sleutel voor de leescontrole en de vraagbaak
- Craft.do, koppelingsgegevens
- Google, het serviceaccount voor de agenda- en Drive-koppeling:
  `GOOGLE_SA_JSON` (het complete sleutelbestand), `GOOGLE_AGENDA_GEBRUIKER`
  (`administratie@ernes.nl`) en sinds 15 september 2026
  `GOOGLE_DRIVE_BACKUP_MAP` (de id van de Drive-map waar de backup heen
  gaat), als Edge Function secrets in `schilders-calc`. Het serviceaccount
  heeft in de Workspace-beheerconsole drie bereiken: `calendar.readonly`
  (agenda lezen), `calendar.events.owned` (sinds 11 oktober 2026: het
  locatieveld van afspraken in de eigen agenda zetten) en `drive.file`
  (alleen bestanden die het zelf aanmaakt).
  Zie 4.7 voor waarom die map-id door de functie zelf is aangemaakt en
  niet met de hand
- `AFTAP_SECRET`, waarmee de cronjobs `backup-nachtelijk`,
  `taken-mail-melding` en `werkvoorraad-sync-wekelijks` de Edge Functions
  van binnenuit mogen aanroepen. Gaat mee in de header `x-aftap-key`
- `OPVOLG_KEY`, hetzelfde maar dan voor `offerte-opvolging-werkdagen`.
  Gaat mee in de header `x-opvolg-key`

De volledige lijst zoals die werkelijk in Supabase staat is
**[TE CONTROLEREN]**. Die is te vinden in Supabase Studio onder Edge
Functions, Secrets, per project.

**Twee plekken waar geheimen staan.** Naast de Secrets bij Edge Functions
heeft Supabase ook een eigen kluis, `vault`. Sinds 27 juli 2026 halen
**de acht cronjobs van dat moment** hun sleutel daaruit op. De negende,
`opname-boekingen-dagelijks` van 9 augustus 2026, draagt zijn sleutel
bewust leesbaar in de opdrachttekst: dat is de publieke publishable key
die toch al op regel 3541 van de openbare `index.html` staat. De
kluisregel geldt voor geheime sleutels en dit is er geen. In de kluis
staan drie geheimen:

| Naam in de kluis | Hoort gelijk te zijn aan | Gebruikt door |
|---|---|---|
| `maandbericht_key` | **[TE CONTROLEREN]**, gaat mee als `Authorization: Bearer` | `maandbericht-maandelijks`, `yuki-vuller-dagelijks`, `yuki-vuller-middag`, `yuki-vuller-avond` |
| | **Let op:** die laatste drie roepen `smooth-function` aan, niet `maandbericht`. Eén sleutel doet hier dus twee verschillende functies. Vervang je `maandbericht_key`, dan stopt óók je financiele dashboard met bijwerken, en cron blijft gewoon `succeeded` melden. Bevestigd uit `cron.job` op 30 juli 2026. | |
| `aftap_secret` | de Edge Function secret `AFTAP_SECRET` | `backup-nachtelijk`, `taken-mail-melding`, `werkvoorraad-sync-wekelijks`, `offerte-wachtrij-5min` (sinds 6 november 2026), en de trigger `trg_taak_melding_signaal` |
| `opvolg_key` | de Edge Function secret `OPVOLG_KEY` | `offerte-opvolging-werkdagen` |

**Elk van deze drie staat op twee plekken en die moeten gelijk blijven.**
Werk je er eentje bij, werk dan altijd allebei de plekken bij. Doe je dat
niet, dan weigert de functie het verzoek van de cronjob met een 401 en
merk je dat pas als het werk niet gedaan blijkt.

Bij een herbouw moet die kluis met de hand opnieuw gevuld worden, want
hij zit niet in de backup. Zie 4.8.

> **Geleerd op 27 juli 2026, op de harde manier.** Drie cronjobs droegen
> de AFTAP-sleutel **letterlijk leesbaar** in hun opdrachttekst. Bij het
> maken van een schema-uitdraai kwam die sleutel mee, en dat bestand is
> even in de openbare repo terechtgekomen.
>
> Gevolg: de sleutel moest vervangen worden. Dat is dezelfde dag gedaan,
> en het is te zien in de aanroepen van `taken-mail-melding`: twee
> weigeringen om 08:32 en 08:34, daarna weer alles goed.
>
> **Twee regels die daaruit volgen:**
>
> 1. Een uitdraai van de database kan geheimen bevatten. Doorzoek zo'n
>    bestand op sleutels **voordat** het ergens heen gaat, en zet het
>    nooit ongezien in een openbare repo.
> 2. Verwijderen uit een repo is niet genoeg, want de geschiedenis
>    onthoudt het. Alleen de sleutel vervangen helpt echt.
>
> **Opgelost op 27 juli 2026, later diezelfde dag.** Het waren er geen
> drie maar vier: ook `offerte-opvolging-werkdagen` droeg een sleutel
> letterlijk, onder de naam `x-opvolg-key`. Dat was bij het opstellen van
> de opruimlijst over het hoofd gezien omdat er alleen op het woord
> `secret` gezocht was, en die heet `key`.
>
> Alle vier halen hem nu uit de kluis. Beide sleutels zijn daarbij
> opnieuw vervangen, want de oude waarden waren nergens meer terug te
> vinden en Supabase toont ze niet. Zie de opruimlijst, punt 14.

### 2.5 Waar meldingen binnenkomen

Alle mail uit het systeem en alle waarschuwingen van leveranciers komen
binnen op een **gedeelde mailbox** die Gian, Max en Maud alledrie lezen:
`info@ernes.nl`. Het systeem verstuurt sinds 20 oktober 2026 ook zelf vanaf
`info@ernes.nl` (daarvoor `offerte@ernes.nl` en `planning@ernes.nl`; omgezet
na het spam-onderzoek, zie CHANGELOG v4.98.1). De mail wordt via Resend
verstuurd en met het domein ernes.nl ondertekend. DMARC op ernes.nl staat op
`p=reject` met strikte DKIM-uitlijning (`adkim=s`), rapporten gaan naar
`postmaster@` en `dmarc@ernes.nl`; gemeten 20 oktober 2026 met mail-tester
(10/10) en een DMARC-lookup.

Dat is bewust zo. Kwam die post op een persoonlijk adres binnen, dan zou
het systeem alleen werken zolang die ene persoon zijn mail leest.

De nachtelijke backup stuurt elke maandag een statusbericht naar
`info@ernes.nl`. Tot 14 september 2026 zat daar de gegevensbackup als
bijlage bij en was die bijlage de enige kopie buiten Supabase. Sinds
15 september 2026 gaat de kopie elke nacht naar Google Drive en meldt de
maandagmail alleen nog of dat gelukt is. Het schemabestand zit nog wel als
bijlage bij die mail. Zie 4.7.

### 2.6 Betalingen

De abonnementen lopen via de creditcard bij **Knab**. Max heeft toegang
tot de bankzaken en kan daar dus bij.

De meeste leveranciers waarschuwen zelf ruim voor een kaart verloopt, en
die waarschuwing komt op de gedeelde mailbox binnen. **Uitzondering: de
Anthropic-sleutel loopt op tegoed en waarschuwt niet netjes vooraf.**
Raakt dat tegoed op, dan stopt de leescontrole op offertes zonder dat
iemand een bericht krijgt.

### 2.7 Domein en e-mail

Het domein `ernes.nl`, de website en de e-mail worden beheerd door Ed
Mordant. Zie hoofdstuk 6.

---

## 3. Wat draait er automatisch

Dit hoofdstuk beschrijft alles wat werk doet zonder dat iemand erop
drukt. Vastgesteld door uitdraai op 26 juli 2026.

Er zijn **drie soorten** automatiek, en dat onderscheid is belangrijk,
want ze staan op drie verschillende plekken en gaan op drie verschillende
manieren stuk.

1. **Cronjobs.** Staan in de database. Roepen op vaste tijden een Edge
   Function aan.
2. **Edge Functions.** Los draaiende programmaatjes bij Supabase. Sommige
   worden door cron aangeroepen, andere door de apps, een paar door niets.
3. **Triggers.** Zitten vast aan een tabel en vuren op het moment dat er
   een rij verandert.

In het project `schilder-voorraad` bestaat **geen enkele** van de drie.
Daar draait niets automatisch. Alles wat daar gebeurt komt uit de app.

### 3.1 De cronjobs (GEMETEN 08-11-2026: 14. Hieronder staan er 12; `yoobi-backup-nacht` (30 1 * * 1-6) en `yoobi-backup-week` (0 0 * * 0) ontbreken nog in deze tabel, zie Ontwerp_Yoobi_backup.md **[AANVULLEN]**)

Allemaal in `schilders-calc`, allemaal actief. (Negen tot 3 oktober 2026; de tiende is `planning-kennisgeving-taken-dagelijks`, zie de sectie van 4 oktober 2026; de elfde is `prullenbak-opruimen`, zie de sectie van 19 oktober 2026.)

> **Alle tijden hieronder staan in UTC.** Dat is de tijd waarin cron
> werkt en waarin de logboeken van Supabase de runs tonen. UTC schuift
> niet mee met de zomertijd en onze klok wel, dus het verschil is 's
> zomers twee uur en 's winters één uur. Reken altijd om voordat je
> concludeert dat er iets niet gedraaid heeft.

| Naam | UTC | Bij ons, zomer | Bij ons, winter | Roept aan | Wat het doet |
|---|---|---|---|---|---|
| `backup-nachtelijk` | 02:00 | 04:00 | 03:00 | `backup-dump` | dump van de database en het schema naar de bak `backups`, kopie van beide naar Google Drive, spiegel van de acht bestandsbakken uit `SPIEGEL_BRONNEN` (stand v8, 22 november 2026). Stuurt maandag een statusmail en bij een mislukte Drive-kopie of schemadump direct een foutmail |
| `opname-boekingen-dagelijks` | 03:45 | 05:45 | 04:45 | `opname-boekingen` | leest de klantboekingen uit de Google agenda en werkt de tabel `opname_boekingen` bij. Bijgekomen 9 augustus 2026 |
| `yuki-vuller-dagelijks` | 05:00 | 07:00 | 06:00 | `smooth-function` | haalt de standen uit Yuki en vult het financiele dashboard |
| `yuki-vuller-middag` | 10:00 | 12:00 | 11:00 | `smooth-function` | zelfde, tweede keer op de dag |
| `yuki-vuller-avond` | 17:00 | 19:00 | 18:00 | `smooth-function` | zelfde, derde keer op de dag. Bijgekomen 1 augustus 2026 |
| `offerte-opvolging-werkdagen` | ma t/m vr 06:30 | 08:30 | 07:30 | `offerte-herinnering` | herinnert aan openstaande offertes |
| `taken-mail-melding` | elke 2 minuten | | | `taken-mail-melding` | stuurt push, anders mail, als de piep-tijd van een taak is bereikt; sinds v4 (05-12-2026) ook een push vooraf, zie de sectie van die dag achteraan |
| `offerte-wachtrij-5min` | elke 5 minuten | | | `offerte-wachtrij` | verstuurt ingeplande offertes (uitgesteld verzenden, v4.110.0). Sleutel uit `vault.aftap_secret`, header `x-aftap-key`. Bijgekomen 6 november 2026 |
| `werkvoorraad-sync-wekelijks` | dinsdag 06:00 | 08:00 | 07:00 | `fin-werkvoorraad-sync` | haalt de werkvoorraad uit Yoobi. Enige job via `extensions.http`; sinds 27 september 2026 met 60 s wachttijd (`CURLOPT_TIMEOUT_MS`), zie de sectie van die datum |
| `maandbericht-maandelijks` | de 7e, 07:00 | 09:00 | 08:00 | `maandbericht` | stelt het maandbericht op |
| `planning-kennisgeving-taken-dagelijks` | 06:35 | 08:35 | 07:35 | `planning-kennisgeving-taken` | zet per kennisgevingssignaal uit de planning een taak bij Maud in de taken-app en sluit taken waarvan het signaal weg is. Bijgekomen 3 oktober 2026 als `…-werkdagen` (ma–vr), sinds 4 oktober dagelijks. Sinds 20 november 2026 (v1.6) ook de taak *Afsluitmail sturen* bij Gian, de werkdag na de laatste geplande dag van een project |
| `prullenbak-opruimen` | maandag 03:15 | 05:15 | 04:15 | de SQL-functie `prullenbak_opruimen(90)`, geen Edge Function | gooit kopieën in de tabel `prullenbak` weg die ouder zijn dan 90 dagen. Bijgekomen 19 oktober 2026 |

**Twee dingen om te weten.**

`smooth-function` staat in de lijst met Edge Functions als **`yuki-test`**.
Dat is geen test. Die functie vult tweemaal daags het financiele
dashboard. Wie ooit opruimt en een ding tegenkomt dat naar test heet,
gooit dat weg, en dan valt financieel.html om zonder dat iemand snapt
waarom. Zie de opruimlijst.

`taken-mail-melding` draait elke twee minuten, ruim 700 keer per dag. Dat
kost geen geld van betekenis, maar het laat de logtabellen hard vollopen.

### 3.2 De Edge Functions (GEMETEN 08-11-2026 via de functielijst: 28, inclusief `push-test` en de oude `steiger-aanvraag` die na de test van `onderaannemer-aanvraag` nog weg mag; het oude kopje zei "zestien", stand 9 augustus. Een naamloze kopie `bright-endpoint` van 29-10-2026, identiek aan `onderaannemer-aanvraag` en nooit aangeroepen vanuit de app, is op 08-11-2026 door Gian in Studio verwijderd)

Het waren er achttien tot 27 juli 2026. Toen zijn `taken-meldingen`,
`yoobi-kijkglas` en `yoobi-project-probe` verwijderd, alle drie na
vaststelling dat ze zesentwintig dagen lang nul keer waren aangeroepen.
Op 2 augustus is `taken-agenda` gevolgd, waarmee het er veertien werden.
Op 3 augustus kwam `taak-afvinkmelding` erbij, zie opruimpunt 21. Daarmee
stond de teller weer op vijftien. Op 9 augustus 2026 is
`opname-boekingen` aan dit overzicht toegevoegd, zie verderop, en staat
de teller op zestien.

> **Het getal in dit document klopte niet.** GEMETEN op 3 augustus 2026:
> het woord "achttien" stond er twaalf keer, waarvan zes keer over de
> stand van vandaag. Die zes zijn gecorrigeerd, waaronder de knoppentabel
> van 2.1 en het herbouwdraaiboek van 4.8.
>
> Dat is een verraderlijke fout. Je rolt bij een herbouw uit, telt na,
> komt op vijftien, en gaat op je knieën zoeken naar drie functies die
> niet bestaan. Waar "achttien" nu nog staat gaat het over de situatie
> van juli 2026 en is dat met opzet.

De broncode staat sinds 26 juli 2026 in de besloten repo
`GianErnes/ernes-edge-functions`. Dat is nodig, want een backup van
Supabase neemt Edge Functions **niet** mee. Sinds 27 juli houdt de
ophaalknop die repo wekelijks vanzelf bij, zie 2.1.

> **`smooth-function` heet in de lijst `fin-dashboard-sync`.** Een Edge
> Function heeft twee namen: een adresnaam die in de URL staat en die
> vastligt, en een weergavenaam die vrij te wijzigen is. Bij deze functie
> zijn die verschillend:
>
> | Waar | Naam |
> |---|---|
> | in de lijst van Studio | `fin-dashboard-sync` |
> | in de URL, in de cronjobs, in de repo | `smooth-function` |
>
> Tot 27 juli 2026 was de weergavenaam `yuki-test`. Dat was gevaarlijk,
> want wie opruimt gooit iets dat naar test heet zonder aarzelen weg, en
> dan valt financieel.html om. De adresnaam veranderen kan niet zonder
> een nieuwe functie te maken en de cronjobs om te zetten, en dat is een
> operatie van dagen voor een cosmetisch probleem. Vandaar deze twee
> namen. **Zoek je hem in de cronjobs, zoek dan op `smooth-function`.**

**Aangeroepen door cron** (zie de tabel hierboven): `backup-dump`,
`smooth-function`, `offerte-herinnering`, `taken-mail-melding`,
`fin-werkvoorraad-sync`, `maandbericht`, `opname-boekingen`.

**`fin-werkvoorraad-sync`, versie 5 sinds 6 september 2026.** Twee
toegangswegen: de cron komt binnen met `x-aftap-key` zoals altijd, en een
ingelogde gebruiker komt binnen met zijn Supabase-sessietoken, dat de
functie zelf controleert via `/auth/v1/user`. Zo kan planning.html straks
een knop "Yoobi verversen" krijgen zonder dat de aftap-sleutel in een
openbaar bestand staat. Verify JWT blijft UIT, anders weigert de cron. De
stand kreeg twee velden: `gestart_door` (`cron` of `gebruiker:<mail>`) en
`zonder_code`. Dat laatste telt projecten waarvan Yoobi een lege code
levert; die krijgen nu een noodsleutel `yoobi-id-<projectid>` in plaats
van `""` (in de stand van 1 september waren dat er twee: Simons 2029 en
Wilpshaar 2032). Of Yoobi werkelijk een `projectid` meegeeft is een
aanname tot de eerste run van v5; verwacht `zonder_code` = 0. Broncode:
`fin-werkvoorraad-sync_v5_index.ts` in de projectkennis en in
`ernes-edge-functions`.

**`opname-boekingen`, de agendakoppeling.** Versie 5 sinds 11 oktober
2026 (v4 was van 9 augustus). Leest de primaire agenda van
`administratie@ernes.nl` via een Google-serviceaccount: cloudproject
`ernes-agenda`, serviceaccount
`schilders-calc-agenda@ernes-agenda.iam.gserviceaccount.com`,
domeinbrede machtiging met `calendar.readonly` en sinds v5 ook
`calendar.events.owned`. De sleutels staan
als secrets in Supabase, zie 2.4. De functie herkent klantboekingen aan
"geboekt door" in de omschrijving, kijkt 180 dagen terug, zet postcode
plus huisnummer via PDOK om naar straat en woonplaats en groepeert
boekingen per e-mailadres, zodat `eerste_created` het echte
aanvraagmoment vasthoudt, ook na een verzetting.

Zonder parameter is elke aanroep een droogloop: de functie leest de
tabel, vergelijkt en meldt wat hij zou doen (nieuw, bijgewerkt,
ongewijzigd), maar verandert niets. Alleen met `?schrijf=1` schrijft hij
naar de tabel `opname_boekingen`, en die parameter geeft alleen de
cronjob mee.

Sinds v5 zet de schrijfrun ook het **locatieveld van de Google-afspraak**:
"Straat nr, postcode Plaats", uitsluitend als straat en woonplaats van
PDOK komen, en alleen bij een bevestigde boeking met leeg locatieveld
die vandaag of later begint. Hoogstens 25 per run, met `sendUpdates=none`
zodat de klant geen mail krijgt. Een door Gian zelf ingetikte locatie
wordt nooit overschreven. De droogloop toont de lijst onder
`locatie.zou_zetten`; `?locatie=0` zet de stap uit. Een patch verandert
`updated` van de afspraak, dus de volgende run meldt zo'n boeking één
keer als bijgewerkt op `google_updated`. Mislukt een patch, dan gaat de
sync gewoon door en staat de fout in `locatie.fouten`.

**`backup-dump`, versie 6 sinds 15 september 2026.** Doet alles wat v5
deed (dump naar de bak, schemadump, spiegel van vijf bakken, opruimen,
maandagmail) en zet daarna de gegevensbackup en het schemabestand ook in
Google Drive, in de map Backups Schilders Calc van `administratie@ernes.nl`.
Hij meldt zich daarvoor aan met hetzelfde serviceaccount als
`opname-boekingen`, met het bereik `drive.file`, namens administratie@;
de aanmeldcode is uit `opname-boekingen` overgenomen. Upload in twee
stappen (Drive weigert bestanden boven 5 MB via de gewone weg). Staat er
al een bestand met dezelfde naam, dan gaat dat eerst naar de prullenbak.
Bestanden ouder dan 60 dagen gaan naar de prullenbak van Drive, niet
definitief weg (keuze Gian). Mislukt de Drive-stap, dan loopt de backup
in de bak gewoon door en gaat er direct een mail "Drive-upload MISLUKT"
uit. Testaanroep `?drive=test`: zonder secret `GOOGLE_DRIVE_BACKUP_MAP`
maakt hij de map aan en meldt de id, met secret zet hij een klein
testbestand in de map. Raakt in beide gevallen bak noch database. Zie 4.7.

Mengregels bij het bijwerken van een bestaande rij:

- de vier appkolommen `calculatie_id`, `verwerkt_op`,
  `annulering_gemeld_op` en `created_at` worden door de sync nooit
  aangeraakt, die zijn van de app
- `eerste_created`: de oudste waarde wint, zodat het aanvraagmoment niet
  meeschuift wanneer een oudere boeking uit het venster van 180 dagen
  valt
- klant-, adres- en notitievelden: gevuld wint en een lege nieuwe waarde
  laat de oude staan. Vangnet tegen een PDOK-storing, want bij de nieuwe
  formuliervorm komen straat en woonplaats alleen uit PDOK
- status- en tijdvelden: de laatste run wint
- een rij waar niets aan verandert wordt niet geschreven, dus
  `updated_at` betekent laatst inhoudelijk gewijzigd door de sync
- de kolom `gegevens` (jsonb) bevat het complete boekingsobject zoals de
  laatst schrijvende run het zag

De tabel `opname_boekingen` is aangemaakt op 8 augustus 2026, telt 24
kolommen, heeft een unieke sleutel op `google_event_id` en verwijst met
`calculatie_id` naar `calculaties`, on delete set null. Op 9 augustus
gevuld met de eerste 30 boekingen. Het blokje in de app dat deze
boekingen toont bestaat sinds v4.40.0 van diezelfde dag: knop
Calculatie aanmaken (naam Achternaam | werksoort uit het formulier,
alleen de achternaam in klant, deadline op opname plus veertien dagen,
adres, e-mail, telefoon en de aanvraagtekst in de notities) en knop
Wegtikken met een terugzetlijst. Zie de CHANGELOG bij v4.40.0 tot en
met v4.40.2.

**Bewust besluit van 9 augustus 2026.** Zodra die knop er is komt de
aanvraagtekst van de klant in `calculaties.notities` en daarmee
standaard onder het kopje Bevindingen op de offerte. Er komt geen
waarschuwing bij het aanmaken van de accordeerlink; Gian schrijft de
notitie tijdens de opname over. Dit is gekozen en geen vergeten risico.

**Aangeroepen vanuit de apps:**

| Functie | Vanuit | Wat het doet |
|---|---|---|
| `app-hulp` | Calc | vraagbaak in de app |
| `craft-werkvoorbereiding` | Calc | werkvoorbereidingsdocument in Craft: tekst, foto's, kozijntekeningen en sinds v4 (5 oktober 2026) de werkbon-PDF onder het kopje Documenten |
| `offerte-accord` | Calc | akkoordverklaring en ondertekende PDF; sinds 29-08-2026 ook planakkoorden |
| `offerte-leescontrole` | Calc | controleert de offerte op fouten |
| `offerte-verzenden` | Calc | verstuurt de offerte of het onderhoudsplan |
| `offerte-wachtrij` | Calc | verstuurt ingeplande offertes uit `offerte_verzendwachtrij` door `offerte-verzenden` aan te roepen (v4.110.0, 6 november 2026) |
| `onderaannemer-aanvraag` | Calc | offerteaanvraag per mail aan een of meer onderaannemers van één vakgebied (steiger, timmerwerk, glas, installatie, stucwerk en eigen vakgebieden) met foto's, elk bedrijf een eigen mail; ontvangers uit `app_settings.data.onderaannemers`; per mail een logrij in `calculatie_aanvragen`, per aanroep één opvolgtaak; sinds 29-10-2026, versie 7 sinds 12-12-2026 (zie de sectie van 12 december 2026 over onderaannemers), versie 8 sinds 21-12-2026: de functie controleert zelf dat de aanroeper een ingelogde medewerker is (zie de sectie van 21 december 2026 over deze functie) |
| `reisafstand` | Calc | rijafstand naar het werkadres |
| `yoobi-klant` | Calc | klantgegevens uit Yoobi lezen; sinds v4.112.0 ook relatie + contactpersoon aanmaken vanuit een boeking (aparte schrijfkoppeling, alleen POST customers/getCustomerByEmail; poort `YOOBI_SCHRIJF_AAN=1`, anders droogloop). Functieversie 38 (08-11-2026): slot `opname_boekingen.yoobi_bezig_op` tegen dubbel aanmaken, status `aangemaakt_niet_teruggeschreven`. Functieversie 41 (01-12-2026): de leesroute `?code=` geeft per contactpersoon ook `voorletters`, `voornaam`, `tussenvoegsel` en `achternaam` los mee; `naam` blijft erbij voor een app van voor v4.132.2 |
| `yoobi-taken-sync` | Taken | taken en projectnamen uit Yoobi |

`offerte-herinnering` wordt zowel door cron als vanuit de app aangeroepen.

**Aangeroepen door een trigger.** Eén functie hangt niet aan de klok en
niet aan een app, maar aan de database zelf.

| Functie | Vanuit | Wat het doet |
|---|---|---|
| `taak-afvinkmelding` | trigger `trg_taak_melding_signaal` op `taken` | mailt Gian de melding die iemand achterliet bij het afvinken (sinds 27 oktober 2026 niet als Gian zelf afvinkt) |

Die functie mailt altijd naar Gian, ongeacht wie de taak had. Het adres
staat niet in de code maar wordt opgezocht in `taken_rollen` bij persoon
`gian`, met een kleine letter. Verandert dat adres, dan is dat de enige
plek om aan te passen. Staat er geen adres, dan stopt de functie met een
fout in het logboek. Dat is hier met opzet strenger dan bij
`taken-mail-melding`, want daar is geen adres soms de bedoeling (Maud) en
hier nooit.

> **Hij heette tot 3 augustus 2026 `taak-melding-mail`.** Hernoemd bij
> opruimpunt 21, omdat die naam dezelfde drie woorden bevatte als
> `taken-mail-melding` in een andere volgorde en de twee in de lijst pal
> onder elkaar stonden. De werking is geen letter gewijzigd. Kom je de
> oude naam ergens tegen, dan is dat een plek die is blijven staan.

> **De schrijfwijze stond hier eerst met een hoofdletter.** Alle waarden in
> `taken_rollen` zijn kleine letters; dat zijn ook de sleutels die
> `taken.html` gebruikt. `taak-afvinkmelding` zoekt inmiddels
> hoofdletteronafhankelijk (`ilike`), dus het gaat hoe dan ook goed, maar de
> tekst wees naar een waarde die niet bestaat.
>
> Let op het verschil met `taken-mail-melding`: die zoekt wél
> hoofdlettergevoelig, met een gewone opzoeking op `taken_rollen.persoon`.
> Komt daar ooit een naam met een hoofdletter in, dan valt die persoon stil
> in de tak `onbekende_persoon`. Sinds v2 van 2 augustus 2026 staat dat wel
> in het logboek, met de naam erbij.

**Bewust niet samengevoegd met `taken-mail-melding`.** Die functie is een
poller die zoekt op verstreken piep-tijd en mailt naar de toegewezen
persoon. Deze is het omgekeerde: aangeroepen op het moment zelf, altijd
naar Gian, andere tekst. Samenvoegen zou één functie opleveren die twee
dingen doet. Bijkomend: `taken-mail-melding` staat op de nominatie om van
de klok naar een trigger te gaan (opruimlijst punt 6), en bouwen in iets
dat gaat verschuiven is dubbel werk.

**Aangeroepen door niets.** Op 26 juli 2026 nagekeken in de
aanroeplogboeken. Deze vier staan op de nominatie om te verdwijnen en
staan bewaard in de archiefrepo.

| Functie | Wat het was |
|---|---|
| `taken-agenda` | taken tonen via een agenda-abonnement, verlaten |
| `taken-meldingen` | eerste poging tot taakmeldingen |
| `yoobi-kijkglas` | overblijfsel van de Yoobi-verkenning |
| `yoobi-project-probe` | overblijfsel van de Yoobi-verkenning |

> **Meldingen over taken lopen via mail.** Er zijn drie generaties van
> hetzelfde probleem geweest: `taken-meldingen`, toen `taken-agenda`, en
> uiteindelijk `taken-mail-melding`. De eerste twee zijn verlaten. Niet
> opnieuw bouwen.

Bij alle vier staat de wachtwoordcontrole uit. Ze zijn dus zonder
inloggegevens bereikbaar voor wie de naam raadt, en de twee Yoobi-functies
kunnen bij de Yoobi-inloggegevens van het project, want alle functies in
een project delen dezelfde geheimen. Dat is de reden om ze op te ruimen,
niet de netheid.

### 3.3 De twaalf eigen triggers, plus vijftien prullenbak-triggers

Allemaal op tabellen in `schilders-calc`, allemaal actief. De twaalf hieronder zijn elk apart gemaakt; de vijftien prullenbak-triggers (sinds 19 oktober 2026) staan eronder in één alinea, want het zijn kopieën van elkaar.

| Trigger | Op tabel | Wat het doet |
|---|---|---|
| `trg_offerte_taken` | `calculaties` | maakt taken aan als een offerte van status wisselt, en plant de taak Offerte uitbrengen als opnamedatum of deadline wijzigt; functie `offerte_taken_sync` v4 sinds 22 november 2026 (`sql/offerte_taken_sync_v4.sql`), met hulpfunctie `offerte_uitbreng_moment` (v2 sinds 8 december 2026: de dag na de opname om 08:00, `sql/offerte_uitbreng_moment_v2.sql`) |
| `trg_todo_taken` | `todos` | spiegelt een todo uit de calculatie naar de takenapp |
| `trg_taken_todo_terug` | `taken` | spiegelt terug van taak naar todo |
| `bescherm_eigen` | `taken` | voorkomt dat iemand andermans taak aanpast |
| `bevries_yoobi` | `taken` | beschermt velden die uit Yoobi komen |
| `zet_bijgewerkt` | `taken` | zet de bijwerkdatum |
| `trg_taak_melding_signaal` | `taken` | mailt Gian als iemand een taak afvinkt met een melding erbij; sinds 27 oktober 2026 niet als `voltooid_door` = gian (`planning_09_afvinkmelding_gian.sql`) |
| `trg_taak_meldtaak_gian` | `taken` | sinds 16 november 2026: maakt van een afvinkmelding een taak op naam van Gian (`taken_28_meldtaak_gian.sql`); niet als `voltooid_door` = gian; staat naast `trg_taak_melding_signaal`, vervangt die niet |
| `trg_bewerkingen_upd` | `bewerkingen` | zet de bijwerkdatum |
| `trg_materialen_upd` | `materialen` | zet de bijwerkdatum |
| `trg_ondergronden_upd` | `ondergronden` | zet de bijwerkdatum |
| `trg_settings_upd` | `settings` | zet de bijwerkdatum |
| `trg_verfsystemen_upd` | `verfsystemen` | zet de bijwerkdatum |
| `trg_eerst_gemaild_op` | `offerte_accorderingen` | legt het stempel van de eerste mail vast (`eerst_gemaild_op`) en laat het daarna niet meer wijzigen; stond niet in deze lijst, GEMETEN 6-12-2026 |
| `trg_reservering_bij_verzenden` | `offerte_accorderingen` | sinds 6 december 2026 (`sql/accord_06_reservering.sql`): zet bij de eerste mail van een offertelink met een reservering één rij in `plan_reserveringen`; vangt elke fout, houdt het verzendstempel nooit tegen |

De kop zegt twaalf; met de twee regels op `offerte_accorderingen` hierboven staan er vijftien in de tabel (geteld 6-12-2026).

**De vijftien prullenbak-triggers** heten `<tabel>_prullenbak` en staan als `before delete` op `calculaties`, `hoofdgroepen`, `onderdelen`, `calc_regels`, `calc_regel_stappen`, `meetstaat`, `staart`, `calculatie_documenten`, `calculatie_fotos`, `offerte_accorderingen`, `onderhoudsplannen`, `onderhoudsplan_beurten`, `onderhoudsplan_externe_posten`, `todos` en `calculatie_tijd`. Ze roepen allemaal dezelfde functie `prullenbak_vang()` aan, die de rij als JSON in de tabel `prullenbak` legt en daarna het verwijderen gewoon laat doorgaan; gaat het kopiëren mis, dan komt er een NOTICE in het logboek en wordt er tóch verwijderd. Terugzetten: `prullenbak_herstel(id)`; opruimen: `prullenbak_opruimen(dagen)`; de app leest de view `prullenbak_overzicht`. Aangelegd met `prullenbak_01_tabellen.sql`, `_02_externe_posten.sql` en `_03_calculatie_tijd.sql`. Zie de sectie van 19 oktober 2026.

**De vijf wagenpark-triggers** (sinds 21 november 2026, `wagenpark_01_tabellen.sql`) staan allemaal op de `wp_`-tabellen, geen enkele op `taken`: `wp_logboek_voor_insert` (before insert op `wp_logboek`: vult de melder in en maakt bij een incident een taak voor Gian), `wp_termijn_taak_zet` (before insert/update op `wp_termijnen`: maakt of werkt de gekoppelde taak bij), `wp_termijn_taak_weg` (after delete op `wp_termijnen`: haalt de open taak weg), `wp_aandachtspunt_voor_insert` (before insert op `wp_aandachtspunten`: vult de melder in) en `wp_aandachtspunten_naar_taak` (after insert/update/delete op `wp_aandachtspunten`: zet de open punten onderaan de notitie van de open onderhoudstaak). Ze schrijven wel ín `taken`, als `security definer`. Zie de sectie van 21 november 2026 achteraan. **Sinds 22 november 2026 klopt "geen enkele op `taken`" niet meer:** `wagenpark_02_incident_taak_km.sql` zet er twee op `taken` (`wp_incident_taak_gewijzigd`, after update of `voltooid_op`; `wp_incident_taak_verwijderd`, after delete), beide met een WHEN-voorwaarde op `bron_kenmerk like 'wagenpark-incident:%'`, en drie op `wp_logboek` (`wp_logboek_status_naar_taak`, `wp_logboek_taak_weg`, `wp_logboek_km_naar_voertuig`). Zie de sectie van 22 november 2026 over bestand 02. **Sinds 12 december 2026** staan er drie bij op `wp_aandachtspunten` (`wp_storing_taak`, `wp_storing_taak_weg`, `wp_storing_km_naar_voertuig`, uit `wagenpark_03_storingen.sql`); op `taken` is toen niets gewijzigd. Zie de sectie van 12 december 2026 over het wagenpark.

**De Top 5-bewaking** (sinds 29 november 2026, `sql/taak_top5.sql`): `taak_top5_max_vijf`, before insert op `taak_top5`, functie `public.taak_top5_max_vijf()`. Weigert een zesde punt voor dezelfde persoon op dezelfde dag met de melding "Top 5 is vol voor deze dag" (foutcode `check_violation`). Een bestaand punt verplaatsen telt niet als nieuw. Blijft binnen de database, belt niet naar buiten.

Triggers zijn het makkelijkst te vergeten onderdeel van dit systeem,
omdat ze nergens zichtbaar zijn en geen logboek bijhouden. Ze doen werk
waarvan iedereen denkt dat de app het doet.

> **`trg_taak_melding_signaal` is de eerste trigger die de deur uit
> belt.** Alle andere blijven binnen de database. Deze roept via
> `net.http_post` de Edge Function `taak-afvinkmelding` aan, en haalt
> daarvoor de sleutel `aftap_secret` uit de kluis. Daarom staat hij op
> `security definer` met een vast `search_path`: een gewone ingelogde
> gebruiker mag niet bij die kluis.
>
> **Aflevertijd, gemeten op 2 augustus 2026:** taak afgevinkt om 23:23, mail
> binnen om 23:24. Dus binnen een minuut. Dat is een meting en geen
> schatting; eerder die dag is in een gesprek een looptijd van een halve
> seconde per mailaanroep verzonnen die nooit gemeten was, en dat is de
> aanleiding voor de bewijsregel in 5.6.
>
> Twee dingen om te weten als je hem ooit moet nakijken. Hij staat op
> **insert én update**, want een herhalende taak wordt afgevinkt door een
> historiekopie aan te maken die meteen voltooid is; zonder insert zou
> juist daar de mail uitblijven. En hij is **after**, zodat een storing
> in het mailen het afvinken zelf nooit tegenhoudt. Ontbreekt de sleutel,
> dan komt er een waarschuwing in het logboek en gaat het afvinken
> gewoon door: de tekst staat dan bij de taak, alleen ongelezen.

### 3.4 Hoe je ziet dat het nog draait

Dit is het lastigste stuk, want een geschreven pagina kan niet vertellen
of de backup vannacht gelopen heeft. Tot er een statusscherm is (punt 5
van de opruimlijst) gaat het handmatig.

**De uitdraai.** Draai `inventarisatie_automatiek.sql` in de SQL-editor.
Die geeft in één resultaat alle cronjobs met hun laatste run, alle
triggers, alle opslagbakken en alle tabellen. Dit is het snelste
totaalbeeld en het is puur lezen.

> **Waar die query staat.** In de map `sql/` van deze repo, onder de
> herbruikbare scripts. Allemaal read-only, ze veranderen niets:
>
> - `inventarisatie_automatiek.sql` — het totaalbeeld, voor `schilders-calc`
> - `inventarisatie_zonder_cron.sql` — dezelfde uitdraai zonder de
>   cronblokken. Nodig voor `schilder-voorraad`, want daar staat pg_cron
>   niet aan en dan breekt de eerste query af met een melding over
>   `cron.job`
> - `exacte_rijtelling.sql` — telt per tabel het werkelijke aantal rijen.
>   Gebruikt om te controleren of een herstel geslaagd is
> - `schema_sleutelscan.sql` — zoekt op patroon naar sleutels die
>   letterlijk in de structuur staan. Toont nooit de gevonden waarde
> - `schema_sleutelscan_2.sql` — meet de lengte van elke tekstwaarde.
>   Vangt sleutelsoorten die het patroon niet kent
> - `schema_sleutelscan_3.sql` — kijkt naar de vorm van de tekst. Een
>   sleutel heeft geen spaties en mengt hoofd- en kleine letters
> - `audit_query_periodiek.sql` — bestond al. Kijkt naar rechten en
>   rijbeveiliging, eens per kwartaal. Zie de waarschuwing hieronder
>
> Supabase Studio toont bij meerdere SELECT-opdrachten alleen het laatste
> resultaat. Daarom geven de eerste drie alles in één antwoord terug.

> **Waarschuwing bij `audit_query_periodiek.sql`.** Dat bestand bestaat
> uit vier losse SELECT-opdrachten. Supabase Studio toont daarvan alleen
> de laatste. Wie hem draait ziet dus uitsluitend de tabellen met
> rijbeveiliging zonder policy, en **niet** het rechtenoverzicht, niet de
> controle op tabellen zonder rijbeveiliging, en niet de controle op
> anon-rechten. Dat zijn juist de twee waarvoor de audit bedoeld was.
> Moet nog samengevoegd worden tot één resultaat, zie de opruimlijst.

**Een bekende uitzondering.** De tabel `sync_state` heeft rijbeveiliging
aan en **nul policies**. Volgens `sql/README.md` is dat een rode vlag.
Hier is het bewust: die tabel wordt alleen door Edge Functions gevuld, en
die werken met de servicesleutel en gaan langs de rijbeveiliging heen.
**Zet er geen policy op om het te repareren.** Dan open je hem voor
iedereen die is ingelogd.

> **Bijgewerkt op 2 augustus 2026.** Hier stond `taken_melding_sleutels`
> als tweede uitzondering. Die tabel is op 27 juli verwijderd, wat
> verderop in de opruimlijst ook staat, maar deze passage was niet
> meegegaan: twee plekken in hetzelfde bestand die elkaar tegenspraken.
> Gevonden door de lijst met tabelnamen uit de database naast dit
> document te leggen. Dat is een controle die zichzelf terugverdient, en
> die verder geen enkele andere afwijking opleverde: elke tabel die dit
> document bij naam noemt, bestaat.

Waar je op let in blok 2, de laatste runs:

- `taken-mail-melding` hoort op minuten te staan, niet op uren
- `backup-nachtelijk` en de twee yuki-vullers op hoogstens een etmaal
- `werkvoorraad-sync-wekelijks` op hoogstens acht dagen
- `maandbericht-maandelijks` op hoogstens vijfendertig dagen

**Ontbreekt een job helemaal in blok 2, dan heeft hij nog nooit
gedraaid.** Dat is niet hetzelfde als een oude laatste run en het is
ernstiger. Op 26 juli 2026 was dat het geval bij
`offerte-opvolging-werkdagen`, en dat bleek te kloppen: die was dat
weekend gebouwd en moest maandag voor het eerst vuren.

**Per Edge Function.** In Supabase Studio, Edge Functions, functie
aanklikken, tabblad **Invocations**. Zet het tijdvenster ruim. Daar zie je
per aanroep de datum en of hij gelukt is. Dit is de enige plek waar je
ziet of iets van buitenaf een functie aanroept, en dat is hoe op 26 juli
bleek dat `taken-agenda` nog springlevend was terwijl hij in geen enkel
bestand voorkwam.

**Waar je niet naar moet kijken.** De tabel `net._http_response` lijkt
bruikbaar maar is dat niet: alle functies staan er door elkaar op
volgorde van tijd en je trekt er makkelijk de verkeerde conclusie uit.

> **De blinde vlek van cron.** Acht van de negen cronjobs gebruiken
> `net.http_post`. Dat stuurt het verzoek de deur uit en gaat meteen
> door, zonder op antwoord te wachten. **Cron meldt daarom "succeeded"
> zodra het verzoek verstuurd is, ook als de functie het daarna weigert.**
>
> Gezien op 27 juli 2026: cron meldde succeeded terwijl de functie
> tweemaal 401 teruggaf omdat de sleutel niet klopte.
>
> Een groene laatste run betekent dus alleen dat cron het verzoek heeft
> verstuurd. Wil je weten of het werk ook echt gedaan is, kijk dan bij
> Invocations van de functie zelf. Daar staat 200 of een foutcode.
>
> `werkvoorraad-sync-wekelijks` gebruikt `extensions.http` en wacht wél
> op antwoord, maar sinds `fin-werkvoorraad-sync` v5 (6 september 2026)
> antwoordt de functie direct met 202 en doet het werk daarna op de
> achtergrond. **"Succeeded" betekent bij deze job dus "verzoek
> aangenomen", niet "Yoobi opgehaald".** Hier stond tot 27 september dat
> een mislukte run bij deze job wél iets zegt; dat klopte alleen voor
> v4. Het bewijs is de laatste stand in `fin_werkvoorraad`, en die staat
> sinds 27 september als bewijsregel bovenaan het blok "Achter de
> schermen" in start.html. Een mislukte run zegt nog steeds iets, maar
> alleen over de opstart van de functie (zie de sectie van 27 september).

> **Drie valse signalen bij de nachtelijke backup.** Van alle
> achtergrondtaken is `backup-nachtelijk` de belangrijkste, en juist die
> laat zich het slechtst controleren. Er zijn drie manieren om er de
> verkeerde conclusie uit te trekken, en ze wijzen twee kanten op.
>
> 1. **Het groene vinkje bij de cronjob zegt niets.** Zie het blok
>    hierboven. Groen betekent alleen dat het verzoek verstuurd is
> 2. **De timeout van vijf seconden is normaal.** `net.http_post` wacht
>    vijf seconden en kapt dan af. De dump duurt langer, dus in
>    `net._http_response` staat bij deze job **altijd** `Timeout of 5000
>    ms reached` met een lege statuscode. De functie draait aan de andere
>    kant gewoon door. Wie dat niet weet, denkt dat de backup al maanden
>    stuk is
> 3. **`created_at` in `storage.objects` schuift niet mee.** De functie
>    schrijft één bestand per dag, `backup-JJJJ-MM-DD.json`, en
>    overschrijft dat bij een tweede run. Bij een overschrijving blijft
>    `created_at` staan op het eerste moment. Sorteer je daarop, dan lijkt
>    er niets gebeurd te zijn. **Kijk naar `updated_at`**
>
> Signaal 1 en 3 laten een werkende backup er stuk uitzien of andersom.
> Dat is de reden dat punt 5 van de opruimlijst, het statusscherm, geen
> luxe is.
>
> **De enige echte controle** is kijken of er een vers bestand in de bak
> staat:
>
> ```sql
> select name,
>        round((metadata->>'size')::numeric / 1024 / 1024, 2) as mb,
>        updated_at at time zone 'Europe/Amsterdam' as laatst_geschreven
> from storage.objects
> where bucket_id = 'backups' and name like 'backup-%'
> order by updated_at desc
> limit 5;
> ```
>
> Het bestand is ongeveer 8,3 MB en groeit met zo'n 0,13 MB per dag.

---

## 4. Als het stukgaat

De volgorde hieronder is de volgorde waarin je hem doorloopt. Begin
altijd bovenaan, ook als je denkt te weten wat het is.

### 4.0 Eerste handeling, altijd

1. **Werkt het bij iemand anders ook niet?** Werkt het wel bij een
   collega, dan zit het in de browser of het apparaat, en niet in het
   systeem. Laat de pagina hard verversen met cmd-shift-R.
2. **Staat Supabase zelf overeind?** Kijk op `status.supabase.com`. Ligt
   het daar, dan is er niets te repareren en wachten we.
3. **Draai de uitdraai.** `inventarisatie_automatiek.sql` uit de map
   `sql/` van deze repo. Binnen een minuut weet je of de
   achtergrondtaken nog lopen.

Pas daarna ga je zoeken.

### 4.1 Yoobi geeft overal foutmeldingen

**Beeld:** meerdere Yoobi-koppelingen geven tegelijk fout 500. Niet één,
maar allemaal.

**Eerste handeling:** niets zelf repareren. Als álle koppelingen tegelijk
omvallen, ligt het niet aan ons. Dit is eerder gebeurd en de oorzaak was
een kapotte API-gebruiker aan de kant van Yoobi.

**Bellen:** Yoobi, en bij geen doorpakken Vincent Egt. Zie hoofdstuk 6.

**Wat werkt intussen niet:** klantgegevens ophalen in Calc, taken uit
Yoobi, en de wekelijkse werkvoorraad. De rest van het systeem draait door.

### 4.2 Het financiele overzicht staat op nul

**Beeld:** financieel.html toont nullen of een oude stand.

**Eerste handeling:** kijk in de uitdraai wanneer `yuki-vuller-dagelijks`,
`yuki-vuller-middag` en `yuki-vuller-avond` voor het laatst gedraaid
hebben. Staan die op vandaag, dan ligt het aan Yuki en niet aan ons.

**Let op:** de tabel `fin_dashboard` bevat één regel die drie keer per dag
overschreven wordt. Er is geen geschiedenis: wat er gisteren stond is weg.
De maandberichten blijven wel bewaard in `fin_berichten`.

**Sinds 1 augustus 2026 overschrijft een mislukte run niets meer.** Geeft
Yuki een foutcode, dan breekt de vuller af. Komt het banksaldo op precies
0,00 uit, dan weigert hij te schrijven. In beide gevallen blijft de stand
van de vorige run staan, inclusief de oude `bijgewerkt_op`. Daarvóór
werden in dat geval nullen weggeschreven en was de goede stand weg.

**Zie je een oude stand, kijk dan eerst naar de tijdstempel.**
financieel.html toont bovenin Bijgewerkt met datum en tijd, rechtstreeks
uit `fin_dashboard.bijgewerkt_op`. Staat die op een eerdere run, dan heeft
de vuller bewust niets weggeschreven en staat de reden bij Invocations van
`smooth-function`. Er gaat met opzet geen mail uit: die tijdstempel is het
enige signaal, en die zie je vanzelf zodra je het dashboard opent.

**Verschil met Yuki zelf is normaal, behalve bij het banksaldo.** De app
maakt een momentopname om 07:00, om 12:00 en om 19:00, 's winters telkens
een uur eerder. Yuki Monitor telt de boekingen van gedurende de dag mee,
en afschrijvingen. Voor omzet en
resultaat vergelijk je daarom vlak na een verversing, dan kijken beide
naar dezelfde stand.

Het **banksaldo** hoort wél gelijk te zijn aan het Huidig saldo in Yuki,
op de boekingen van na de verversing na. Wijkt dat structureel af, dan is
er iets stuk. Sinds 28 juli 2026 rekent de vuller het zo:

| Onderdeel | Grootboek |
|---|---|
| bankrekeningen en spaarrekeningen | alles dat begint met 11 of 12 |
| creditcard | 15000 |
| betalingen onderweg | 23000 |

Die drie bij elkaar opgeteld is exact het Huidig saldo van Yuki. Rekening
23000 heet in het grootboek Betalingen onderweg, maar Yuki toont het
saldo in het banksaldo-scherm onder de kop Interne overboekingen
onderweg. Dat is dezelfde post.

**Rekening 23000 moet uit een saldibalans per 31 december komen,** niet
per vandaag. Betaalbatches worden geboekt op hun uitvoerdatum en die
ligt in de toekomst; een balans per vandaag ziet ze niet. Op 30 juli
2026 miste de balans per vandaag daardoor 11.613 aan geagendeerde
batches en stond de tegel met dat bedrag te hoog. De vuller haalt sinds
v1.1.1 één extra saldibalans per jaareinde op, alleen voor deze
rekening. Al het andere blijft per vandaag, anders lekt toekomstige
omzet het dashboard in.

> **Waarom dit een halve avond gekost heeft.** Tussen 21 en 28 juli 2026
> stond het banksaldo bijna twintigduizend te hoog. De vuller berekende
> het geagendeerde deel als saldo 16000 min de openstaande crediteuren.
> Dat kan niet werken: zodra een factuur in een betaalbatch gaat verlaat
> hij 16000 en komt hij op 23000 te staan, dus die twee bleven altijd
> gelijk en het verschil was nul. Rekening 23000 viel buiten beeld omdat
> de optelling alleen naar 11 en 12 keek en 23000 in de 2-reeks staat.
>
> **De les:** wil je weten hoe Yuki aan een getal komt, tel het dan na op
> de proef- en saldibalans in plaats van het uit de schermen af te
> leiden. De koppen in de schermen dekken de grootboeknamen niet.
>
> **Tweede les, van 30 juli:** een saldibalans heeft een peildatum en
> boekingen kunnen in de toekomst liggen. De jaaruitdraai waarop de
> formule bewezen werd bevatte de augustusboekingen, de API-aanroep per
> vandaag niet. Hetzelfde grootboek, twee getallen. Bij het narekenen
> hoort dus ook: over welke periode kijkt deze uitdraai, en over welke
> kijkt de code.

**Je bankapp staat altijd hoger.** Daar staat wat de bank verwerkt heeft,
hier staat wat geboekt is. Loopt dat verschil op, kijk dan in Yuki bij de
bankrekeningen naar de laatste transactiedatum per rekening. Staat er een
week tussen twee banken, dan wordt er ergens niet ingelezen.

### 4.3 Een achtergrondtaak draait niet meer

**Beeld:** geen mail meer bij nieuwe taken, geen maandbericht, geen
werkvoorraad.

**Eerste handeling:** uitdraai draaien en kijken naar blok 2. Staat de
laatste run te ver terug, of ontbreekt de job helemaal, dan is dat de
oorzaak.

**Daarna:** open de betreffende Edge Function in Studio en kijk bij
Invocations en Logs wat er misging. Meestal is het een sleutel die niet
meer werkt of een dienst aan de andere kant die niet antwoordt.

**Denk aan het tegoed.** De Anthropic-sleutel loopt op tegoed en
waarschuwt niet netjes vooraf. Raakt dat op, dan stopt de leescontrole op
offertes stilletjes.

### 4.4 Bestanden zijn weg

**Beeld:** foto's, documenten of getekende akkoorden zijn verdwenen.

**Dit is het zwakste punt van het hele systeem en dat moet je weten
voordat het gebeurt.**

De platformbackup van Supabase bevat **uitsluitend de database**, geen
bestanden. Dat staat letterlijk in het backupscherm. De eigen nachtelijke
kopie pakt alleen `calculatie-fotos` en `calculatie-documenten`.

Dat betekent dat `accord-pdf`, `taken-documenten` en `taken-fotos` op dit
moment **geen enkele backup** hebben. De 66 getekende akkoorden zijn
daarmee het enige onvervangbare in het systeem. Zie de opruimlijst,
punt 1.

**`taken-fotos` is in gebruik**, niet slapend. Op 27 juli kwam er een
bestand bij. Er hoort alleen geen tabel bij die weet welke foto bij welke
taak zit, en hij zit in geen enkele kopie. Twee dingen om uit te zoeken en
allebei nog **[TE CONTROLEREN]**.

**De maandagse statusmail meldt hierover ten onrechte groen.** Er staat
"Spiegel fotobuckets: achterstand 0", en dat klopt voor de twee bakken die
hij spiegelt. Over `accord-pdf` zwijgt hij. Je krijgt dus elke week een
bericht dat vertrouwen wekt dat je niet hebt. Bij het oppakken van punt 1
moet die mail vermelden wélke bakken hij meeneemt.

### 4.5 De database is weg of kapot

**Dit is geoefend op 26 juli 2026 en het werkt.** Doorlooptijd was een
half uur.

1. Supabase, het getroffen project, **Database**, onder PLATFORM
   **Backups**.
2. Tabblad **Restore to new project**. Niet de andere twee tabbladen,
   want die schrijven over het bestaande project heen.
3. Kies de gewenste dag en klik **Restore**.
4. Geef het nieuwe project een naam. **Let op dat de browser dat veld niet
   zelf invult met een e-mailadres**, dat gebeurde bij de oefening.
5. Wachten. Reken op een half uur.

**Het nieuwe project verschijnt niet meteen in de projectenlijst.** Die
toont alleen projecten die al actief zijn. Wil je weten of hij bestaat,
kijk dan bij de organisatie: daar staat het aantal projecten, en dat telt
hem wel mee. Verversen met cmd-shift-R helpt.

**Controleren of het gelukt is:** draai `exacte_rijtelling.sql` in het
nieuwe project en leg de aantallen naast de laatst bekende telling.

Bewaartermijn van de platformbackup is **zeven dagen**, voor beide
projecten.

### 4.6 Wat herstel niet terugbrengt

Dit is het belangrijkste deel van dit hoofdstuk. Een herstel geeft je je
gegevens terug, niet je systeem. Het volgende moet met de hand opnieuw:

| Wat | Waar je het terugvindt |
|---|---|
| Edge Functions | de besloten repo `ernes-edge-functions` |
| Cronjobs | hoofdstuk 3.1, opnieuw aanmaken |
| Triggers | komen wel mee, die zitten in de database |
| Per ongeluk verwijderde calculatie, hoofdgroep, onderdeel of regel | daar is geen herstel voor nodig: onderaan de calculatielijst, groep Prullenbak, 90 dagen lang (sinds 19 oktober 2026) |
| Bestanden in de opslagbakken | de bak `backups`, en voor accord-pdf: nergens |
| Geheimen en sleutels | de kluis |
| Instellingen van aanmelden | met de hand |

Reken dus niet op één knop. Reken op een knop plus een dag werk met deze
lijst ernaast.

### 4.7 De eigen nachtelijke dump

Bijgewerkt 15 september 2026, na de bouw van `backup-dump` v6.

**Wat hij doet.** Elke nacht om 02:00 UTC schrijft `backup-dump` de
volledige inhoud van de database weg als `backup-JJJJ-MM-DD.json` in de
bak `backups` (60 dagen bewaard) en het herbouwbestand van de structuur
als `schema/schema-JJJJ-MM-DD.sql` (30 dagen). Daarna zet hij beide
bestanden ook in Google Drive, en tot slot spiegelt hij de acht
bestandsbakken uit `SPIEGEL_BRONNEN` (`accord-pdf` voorop, `wagenpark`
achteraan; stand v8 van 22 november 2026) naar `bestanden/` in dezelfde bak.

**Waar de kopie buiten Supabase staat.** In de Google Drive van
`administratie@ernes.nl`, map **Backups Schilders Calc**, sinds
15 september 2026. Elke dag komt er een JSON van ruim 30 MB en een SQL
van ongeveer 265 kB bij (gemeten 1 november 2026: 31,3 MB en 264 kB; in
september was dat nog 15 MB en 60 kB, de groei zit in de `yoobi_*`-
tabellen en de releases sindsdien); na 60 dagen gaan ze naar de
prullenbak van Drive
(Google leegt die zelf na 30 dagen). Reken op ongeveer 1 GB aan
Drive-ruimte. De maandagmail meldt of de kopie van die nacht gelukt is en
geeft een link; mislukt de kopie op welke nacht dan ook, dan komt er
direct een mail "Drive-upload MISLUKT" op `info@ernes.nl`.

Vóór 15 september was de kopie buiten Supabase de bijlage bij de
maandagmail. Die grens lag op 15 MB (`BIJLAGE_MAX` in de functie, niet de
25 MB die hier eerder stond) en is op 14 september 2026 overschreden.
Sindsdien ging alleen het schemabestand nog mee. Oorzaak van de groei,
gemeten op 14 september: `offerte_accorderingen` was 13 MB bij 47 rijen,
omdat de kolom `snapshot` per accordeerlink de complete HTML van het
document met plaatjes als tekst bevatte (ongeveer 195 kB per offertelink,
1 MB per planlink). Gedicht in `index.html` v4.69.0: nieuwe links slaan
alleen nog de PDF op. Daarnaast kwamen op 9 september de `yoobi_*`-tabellen
erbij (ongeveer 19 MB), een eenmalige trap. **Nog open:** de 44 bestaande
offerterijen met PDF bevatten 8,5 MB HTML die nooit meer getoond wordt;
opruimen kan met één update op `snapshot`, met projectcheck-guard en telling
vooraf. Gian heeft daar nog geen ja op gegeven. Oude planlinks en de drie
offertelinks zonder `pdf_path` hebben hun HTML wél nodig.

**Vier dingen die je moet weten voordat je hierop vertrouwt.**

**1. De functie ziet in Drive alleen wat hij zelf heeft aangemaakt.** Dat
komt door het bereik `drive.file`, bewust gekozen omdat het geen toegang
geeft tot de rest van de Drive. De map is daarom op 15 september door de
functie zelf aangemaakt via `?drive=test`, en de id staat in de secret
`GOOGLE_DRIVE_BACKUP_MAP`. Verplaats, hernoem of vervang die map nooit met
de hand: hernoemen kan, verplaatsen binnen Mijn Drive ook, maar een nieuwe
map maken in Drive en de secret daarop zetten werkt niet ("File not
found"). Nieuwe map nodig? Secret leegmaken, `?drive=test` aanroepen,
nieuwe id in de secret.

**2. Als het misgaat, kijk in deze volgorde.** (a) Staat het bestand van
vannacht in de Drive-map? Nee: (b) is er een mail "Drive-upload MISLUKT" op
info@? De fout staat erin. De drie oorzaken tot nu toe bedacht: het bereik
`drive.file` ontbreekt bij de domeinbrede machtiging in de
Workspace-beheerconsole (foutmelding `unauthorized_client`), de secret
`GOOGLE_DRIVE_BACKUP_MAP` is leeg of wijst naar een map die de functie niet
kent (`File not found`), of de Google Drive API is in cloudproject
`ernes-agenda` uitgezet (`accessNotConfigured`). (c) Geen mail en geen
bestand: dan is de hele run niet gedraaid, zie 3.4 en 4.3.

**3. Testen zonder de nacht af te wachten.** In de SQL Editor, met de
sleutel uit de kluis:

```sql
select extensions.http_set_curlopt('CURLOPT_TIMEOUT_MS', '60000');
select status, content
from extensions.http((
  'GET',
  'https://gjcjpigirqbpkjkymbio.supabase.co/functions/v1/backup-dump?drive=test',
  array[extensions.http_header('x-aftap-key',
    (select decrypted_secret from vault.decrypted_secrets where name = 'aftap_secret'))],
  null, null
)::extensions.http_request);
```

Verwacht: status 200 en `"stap":"klaar"` met een link. Dit is op
15 september 2026 twee keer met dit resultaat gedraaid. Dezelfde vorm
zonder `?drive=test` start een echte nachtelijke run (met `?mail=1` ook
de weekmail); dat heeft dan wel een minuut nodig.

**4. Hij is op 1 november 2026 voor het eerst teruggezet, en het werkt.**
JSON plus schemabestand in een leeg project geven alle zes apps werkend
terug. De procedure, de bevindingen en wat er nog niet gedekt is staan
in 4.9. Tot die dag was dit de belangrijkste openstaande vraag van dit
document.

### 4.8 Herbouwen vanaf nul

Backup en herstel zijn twee verschillende dingen. De vorige paragrafen
gaan over het terughalen van gegevens. Deze gaat over de vraag die
daarachter zit: **hoe krijg je alles weer draaiend.**

Er zijn drie soorten ramp en je staat er per soort heel anders voor.

| Ramp | Wat er gebeurd is | Hoe je ervoor staat |
|---|---|---|
| **1** | iets stuk in de database | **gedekt**, zie 4.5, half uur, bewezen |
| **2** | het Supabase-project is weg | half gedekt, de structuur zit nog in de platformbackup |
| **3** | geen toegang meer tot Supabase | **niet gedekt**, alles moet opnieuw |

Ramp 1 is verreweg de waarschijnlijkste en die is af. Ramp 3 is
onwaarschijnlijk maar totaal: account geblokkeerd, betaalgeschil, of
Supabase houdt op te bestaan.

#### Wat er allemaal moet gebeuren bij ramp 2 en 3

| Onderdeel | Staat het buiten Supabase? | Tijd |
|---|---|---|
| De vier appbestanden | ja, GitHub | minuten |
| Broncode Edge Functions | ja, `ernes-edge-functions` | — |
| Structuur van de database | ja, `schema/`, Google Drive en de maandagbijlage | half uur |
| Inhoud van de database | ja, de JSON in Google Drive (60 dagen), zie 4.7 | minuten |
| **De zestien functies uitrollen** | n.v.t. | **uren klikwerk** |
| De negen cronjobs | ja, hoofdstuk 3.1 | half uur |
| De geheimen | ja, de kluis | half uur |
| De zes inlogaccounts, `administratie@ernes.nl` als eerste | nee | half uur, zie waarschuwing en 4.9 |
| **Adres in `taak_melding_signaal`** (databasefunctie) | — | vijf minuten, wordt óók vergeten, zie 4.9 |
| Opslagbakken en hun rechten | ja, zitten in de schemadump | minuten |
| **De bestanden zelf** | deels, `accord-pdf` niet | zie de noot hieronder |
| **Adres en sleutels in de apps** | — | **half uur, wordt altijd vergeten** |

> **De stille moordenaar.** Een nieuw Supabase-project krijgt een **ander
> adres en andere sleutels**. Die staan hard in alle vier de
> HTML-bestanden. Pas je die niet aan, dan draaien je apps vrolijk door
> tegen een database die niet meer bestaat, zonder duidelijke foutmelding.
> Dit is de laatste stap van elk herstel en tegelijk de makkelijkst
> vergeten stap.

> **Let op de inlogaccounts. Dit is uitgezocht op 27 juli 2026 en het
> klopt: de rollen hangen aan de interne id's.** De functies `taken_rol()`,
> `taken_persoon()`, `taken_mijn_rol()`, `taken_mijn_persoon()` en
> `taken_yoobi_naam()` zoeken allemaal in `taken_rollen` op `user_id =
> auth.uid()`.
>
> Nieuwe accounts krijgen nieuwe id's. De tabel `taken_rollen` komt uit de
> backup met de **oude** id's. Die passen dan bij niemand. Gevolg:
> `taken_rol()` geeft leeg terug voor iedereen, en dan ziet **niemand nog
> één taak**, blijft het financiele dashboard leeg en werken de sjablonen
> niet. Alles staat er wel, en niemand kan erbij.
>
> **De reparatie is zes regels SQL**, maar alleen als je weet dat het
> nodig is: werk na het aanmaken van de accounts in `taken_rollen` de
> kolom `user_id` bij met de nieuwe id's. Dat moet in de SQL-editor, want
> `taken_rollen` heeft alleen een leespolicy en is dus niet via de app te
> bewerken.

> **Over `accord-pdf`, bijgesteld op 27 juli 2026.** Hier stond dat die
> akkoorden bij een herbouw verloren zijn. Dat is te somber. De akkoorden
> van gewonnen offertes gaan naar Yoobi bij het project, die van verloren
> offertes naar Yoobi bij verkoop. Ze liggen dus buiten Supabase zodra
> Maud ze verwerkt heeft.
>
> **Het gat zit in het wachtvenster.** Tussen tekenen en verwerken zit tot
> een week, want Maud doet een halve dag. Alles wat in dat venster valt
> bestaat op één plek en is bij een ramp weg. Zie opruimlijst punt 1.

**Eerlijke schatting met wat er vandaag ligt: één tot twee dagen werk.**
Niet enkele uren.

#### Wat er nodig is om het wél in uren te doen

Het inzicht: **je herstelt niet snel door terug te zetten, je herstelt
snel door te kunnen herbouwen.** Herbouwen kan alleen als alles bestaat
als bestand dat je opnieuw kunt afspelen. Drie dingen ontbreken.

**1. Een schemadump.** ~~Dit is het grootste gat.~~ **Gedicht op 30 juli
2026.** Eén SQL-bestand dat alle tabellen, sleutels, indexen, triggers,
functies, policies en rechten opnieuw aanlegt, elke nacht opnieuw gemaakt
door `public.schema_dump()`. Wat blijft staan is de proef: het bestand is
teruggezet in een nagebouwde database, nog niet in een echt leeg
Supabase-project.

**Migrations is leeg.** Nagekeken op 27 juli 2026. Alle SQL is
rechtstreeks in de editor geplakt, dus er bestaat geen opbouwgeschiedenis
en de dump moet uit de database zelf gegenereerd worden.

**Wat er wel en niet ligt, stand 30 juli 2026.** Alles hieronder komt uit
`public.schema_dump()`, elke nacht weggeschreven naar `schema/` en elke
maandag meegestuurd als bijlage.

| Onderdeel | Ligt er | Uitvoerbaar |
|---|---|---|
| 39 tabellen | `schema_dump()` | ja |
| 86 policies op `public` | `schema_dump()` | ja |
| **21 policies op `storage.objects`** | `schema_dump()` | ja |
| 29 indexen | `schema_dump()` | ja |
| 17 databasefuncties | `schema_dump()` | ja |
| 13 triggers | `schema_dump()` | ja |
| rechten en rijbeveiliging | `schema_dump()` | ja |
| 8 opslagbakken | `schema_dump()` | ja |
| 25 verwijssleutels | `schema_dump()` | ja, onderaan als `ALTER TABLE` |
| 1 reeks (`taak_dagkeuze_id_seq`) | `schema_dump()` | ja, plus `setval` |
| 9 cronjobs | `schema_dump()` en 3.1 | ja, adres handmatig aanpassen |
| views | n.v.t., er zijn er geen | — |
| de drie kluissleutels | **nee, met opzet** | met de hand |

> **Splits altijd per schema bij het tellen van policies.** Het getal 69
> uit de inventarisatie van 27 juli is geen 69 policies op `public` maar
> 53 op `public` plus 16 op `storage.objects`. Sinds 2 augustus 2026 zijn
> het er 52 plus 16, samen 68: opruimpunt 17 haalde een dubbele weg. Sinds
> 22 augustus 2026 zijn het er 54 plus 17, samen 71, door de twee tabellen
> en de bak van de opleverapp. Op 1 november 2026 gemeten met
> `sql/audit_query_periodiek.sql`: 86 op `public` (68 tabellen met policy,
> plus `sync_state` zonder) plus 21 op `storage.objects`, samen 107, en 8
> bakken, alle besloten. Gelijk aan de telling van de hersteltest in 4.9.
> Op 30 juli 2026 werd een
> telling over alleen `public` bijna aangezien voor volledig, waarna de
> zestien opslagregels stilzwijgend uit het herbouwbestand waren gevallen.
> Gevolg zou zijn geweest: na een herbouw staan de zes bakken er wel, maar
> komt de app er niet in. Een totaal waar twee soorten in zitten is geen
> controle maar een dekmantel.

> **`sql/schema_tabellen.sql` blijft staan als leesdocument.** Hij is niet
> uitvoerbaar en wordt dat ook niet meer. Voor herbouw gebruik je het
> bestand uit `schema/` of de maandagbijlage, nooit dit bestand.

**Punt 15 en punt 10 zijn één bouwsteen.** Punt 15 is de query die de
structuur uitleest en omzet naar opdrachten waarmee je hem opnieuw
aanlegt. Punt 10 is diezelfde query, elke nacht. Bouw punt 15 daarom als
databasefunctie en niet als los bestand, dan is punt 10 daarna klein.

**De uitvoer wordt schoon.** Op 27 juli 2026 is met drie onafhankelijke
scans vastgesteld dat er nergens in de structuur een sleutel letterlijk
staat: niet op patroon, niet op lengte, niet op vorm. De langste
onschuldige tekstwaarde in de hele database is 45 tekens. De scans staan
in `sql/` en horen herhaald te worden voordat een uitdraai ergens heen
gaat. Zie 3.4.

**2. Een manier om de functies snel uit te rollen.** ~~Achttien keer
klikken in de browser-editor kost uren.~~ **Opgelost op 27 juli 2026.**
In `ernes-edge-functions` zit een knop die alle functies in één keer
uitrolt naar een op te geven project. Zie 2.1. Wat uren klikwerk was is nu
één handeling van een halve minuut. Let op de waarschuwing in 2.1: die
knop heeft nog nooit gedraaid.

De opdrachtregel van Supabase is daarmee **niet** nodig op de iMac. Die
draait op de servers van GitHub. Er hoeft niets geïnstalleerd te worden
en er valt niets te leren op het verkeerde moment.

**3. De bestanden echt buiten de deur.** De bak `backups` zit in hetzelfde
project dat bij ramp 3 verdwenen is. De gegevens en het schema staan sinds
15 september 2026 wel buiten, in Google Drive (zie 4.7), maar de foto's,
documenten en getekende akkoorden in `bestanden/` niet. Die zitten nog
uitsluitend in het project zelf.

#### De volgorde bij een echte herbouw

Doe het in deze volgorde. Andersom werkt niet, want elke stap heeft de
vorige nodig.

1. Nieuw Supabase-project aanmaken, regio `eu-west-1`
2. Schemadump draaien: tabellen, policies, triggers, rechten.

   > **Let op, dit werkt nog niet.** `sql/schema_tabellen.sql` is de
   > schemaweergave van Studio en zegt bovenaan zelf dat hij niet
   > bedoeld is om te draaien: de tabelvolgorde en de constraints
   > kloppen niet voor uitvoering. Vastgesteld op 27 juli 2026.
   >
   > Er is op dit moment dus **geen uitvoerbare schemadump**. Wie hier
   > komt voordat punt 15 af is, moet de 37 tabellen met de hand
   > opbouwen met dat bestand als leidraad. Reken op een dag.
   >
   > Eén ding dat je dan zeker vergeet: `taak_dagkeuze.id` gebruikt de
   > sequence `taak_dagkeuze_id_seq`. Die wordt in het bestand wel
   > gebruikt en nergens aangemaakt, dus daar breekt hij af. En na het
   > terugzetten van de data moet de teller met `setval` op de hoogste
   > bestaande id gezet worden, anders botst de eerste nieuwe regel.
   > Alle 36 andere tabellen gebruiken uuid en hebben dit niet.
3. Extensies aanzetten, waaronder pg_cron en pg_net
4. Geheimen invoeren, op **twee** plekken: bij Edge Functions onder
   Secrets, en in de kluis `vault` van Supabase zelf. In de kluis horen
   drie namen: `maandbericht_key`, `aftap_secret` en `opvolg_key`. Die
   moeten gelijk zijn aan de gelijknamige Edge Function secrets. Zie 2.4
5. Edge Functions uitrollen: ga naar `ernes-edge-functions`, tabblad
   Actions, **Functies uitrollen naar Supabase**, Run workflow. Vul bij
   het project het **nieuwe** ref in, kies bij bevestiging `JA`, laat
   "alleen deze functie" leeg en laat "toch doorgaan" op `nee`. Klaagt hij
   over het archief, lees dan wat er staat voordat je `JA` kiest. Zie 2.1
6. Cronjobs opnieuw aanmaken volgens hoofdstuk 3.1
7. Opslagbakken aanmaken, met de goede openbaar-instelling per bak
8. Data terugzetten uit de JSON met `herstel.html`, zie 4.9
9. Bestanden terugzetten voor zover die er zijn
10. De zes inlogaccounts aanmaken, **`administratie@ernes.nl` als eerste**:
    de Calculatie-app laat alleen dat adres binnen (accountpoort in
    `index.html`, v4.64.0) en de onderhoudsplannen hangen eraan
11. **In `taken_rollen` de kolom `user_id` bijwerken met de nieuwe id's,
    en `onderhoudsplannen`, `onderhoudsplan_beurten` en
    `onderhoudsplan_externe_posten` op het id van administratie zetten;
    `push_subscriptions` leegmaken.** Sla je dit over, dan ziet niemand
    één taak of plan en lijkt alles stuk
12. **Adres en sleutels aanpassen in alle zes de HTML-bestanden, én het
    adres in de databasefunctie `taak_melding_signaal`**
13. Aanmelden testen, in elke app, met het account dat er in live ook
    voor gebruikt wordt; een calculatie openen, een taak afvinken

**De herbouwset staat in `sql/`**, behalve het deel met de extensies,
rechten, functies, triggers, indexen, policies, bakken en cronjobs. Dat
laatste bestand is op 27 juli tijdelijk in de openbare repo beland omdat
er een sleutel in stond, en is daarom weggehaald. Het moet opnieuw
gemaakt worden en dan in de **besloten** repo `ernes-edge-functions`. Zie
de opruimlijst.

#### Het alternatief: een tweede project dat klaarstaat

Alles hierboven is herbouwen. Er is een andere weg: een tweede Supabase-
project dat structureel gelijk is en periodiek de data meekrijgt. Gaat er
iets mis, dan pas je in vier bestanden het adres en de sleutel aan en je
draait weer. **Dat is een uur in plaats van twee dagen.**

Kosten: een tweede Nano-project, ordegrootte tien tot vijfentwintig dollar
per maand. Extra werk: het synchroon houden, en dat is een cronjob.

**Het eerlijke tegenargument:** dat tweede project hangt aan hetzelfde
account, dus het dekt ramp 3 niet. Voor ramp 2 is het uitstekend, voor
ramp 3 heb je alsnog de herbouwmap nodig.

**Advies: eerst de herbouwmap.** Die dekt alle drie de rampen en kost geen
abonnement. Een warm reserveproject is een luxe die je later kunt
overwegen als een dag stilstand te veel blijkt.

**Stand 1 november 2026:** de herbouwmap is er en is geoefend (4.9), en
het tweede project bestaat sinds die dag ook: `schilders-calc-hersteltest`
(`xcrhzxeqdlbtwpmiagwk`, eu-west-1, $10 per maand). Het is nu een
oefenplek met een momentopname van 1 november. Een warme reserve wordt
het pas als de verse JSON er elke nacht automatisch in geladen wordt;
dat is nog niet gebouwd (besluit Gian 1 november: wel gewenst, nog niet
ontworpen). Let daarbij op: de cronjobs en triggers van een reserve
mogen nooit naar buiten mailen of naar live wijzen.

**Stand 15 november 2026:** het oefenproject is verwijderd (besluit Gian,
door hem zelf uitgevoerd; gemeten via de Supabase-koppeling: het project
staat niet meer in de projectenlijst). Er is dus geen tweede project
meer. Aanleiding: het bevatte een kopie van de echte gegevens en was
slechter afgesloten dan live, zie de laatste punten van 4.9. Gian kiest
voor de warme reserve een andere route; die is nog niet bepaald.

### 4.9 Herstel met de eigen backup, geoefend op 1 november 2026

**Wat er is bewezen.** De Drive-JSON van 1 november (31,3 MB, 69 tabellen,
18.618 rijen) plus het herbouwbestand van `schema_dump()` zijn in een
nieuw, leeg Supabase-project (`schilders-calc-hersteltest`,
`xcrhzxeqdlbtwpmiagwk`, Postgres 17.11) teruggezet. Daarna werkten alle
zes apps (Calculatie, Taken, Planning, Klanten, Financieel, Personeel)
op lokale kopieën van de HTML-bestanden met het nieuwe adres en de
nieuwe sleutel. Structuur en rijtelling zijn tegen live gelegd: 69
tabellen, 793 kolommen, 2 views, 46 functies, 57 triggers, 126
beperkingen, 46 verwijssleutels, 154 indexen, 86 policies, 21
bakpolicies, 8 bakken, allemaal gelijk; de 19 rijen verschil waren
rijen die op 1 november na 02:00 in live zijn bijgekomen. Alle 46
verwijssleutels gingen er zonder fout op, dus de dump is ook
referentieel compleet. Doorlooptijd van de hele oefening, inclusief
het bouwen van het gereedschap: een middag; met het gereedschap in de
hand is het ongeveer een uur, de Edge Functions en de cronjobs niet
meegerekend.

**Het gereedschap.**

- `schema_dump()` v2 (live sinds 1 november): met views, met
  `set check_function_bodies = off` vóór de functies, kop zegt "vier
  tabellen aan auth.users". Het bestand van elke nacht is dus bruikbaar.
- `herstel.html` in de repo: één bestand dat je lokaal opent. Kies de
  backup-JSON, vul het adres van het doelproject in, klik eerst "Alleen
  vergelijken", dan "Laden". Toont per tabel aangeboden/ingevoegd/na,
  groen of rood. **Sinds 2 januari 2027 via een hulpfunctie**: de pagina
  stuurt de porties naar de tijdelijke Edge Function `herstel-hulp` in
  het doelproject, met een herstelwachtwoord dat de pagina zelf maakt; er
  komt geen sleutel van Supabase meer in de browser. Op 1 november 2026
  is geoefend met de oude weg (de legacy service-sleutel van het
  doelproject rechtstreeks naar de database); die zit nog als tweede
  keuze in de pagina tot de nieuwe weg in het echt geoefend is. Zie
  "Herstel zonder oude sleutel" hieronder.
- `herstel-hulp` (Edge Function, alleen voor een nieuw project, **niet
  in live en niet in de gewone functielijst**): staat in de besloten repo
  `ernes-edge-functions`, buiten de map die de uitrolknop meeneemt. Kan
  twee dingen: tellen en een portie laden, via de twee databasefuncties
  hieronder. Werkt alleen met de twee secrets `HERSTEL_WACHTWOORD` en
  `HERSTEL_EINDTIJD`, en alleen tot die eindtijd.
- `herstel_laad_tabel(tabel, rijen)` en `herstel_tel()` in de database
  (live sinds 1 november, dus ook in elk herbouwbestand). Alleen
  aanroepbaar met de service-sleutel. Zetten per tabel de triggers uit,
  voegen de rijen in met `jsonb_populate_recordset`, zetten de triggers
  weer aan. Dubbele rijen worden overgeslagen, dus opnieuw draaien kan.

**De procedure, in de volgorde die werkt.** Wijk niet af van de volgorde:
de verwijssleutels staan onderaan het herbouwbestand opdat de
tabelvolgorde bij het laden niet uitmaakt, en de triggers moeten uit
staan tijdens het laden (zie "waarom" hieronder).

1. Nieuw project aanmaken, zelfde regio (eu-west-1).
2. Het herbouwbestand (`schema-JJJJ-MM-DD.sql` uit Drive) in de SQL
   Editor van het nieuwe project plakken, **maar in drie delen**:
   A. alles tot aan het blok CRONJOBS; B. het blok VERWIJSSLEUTELS; C. de
   `setval`-regels onderaan. Draai nu alleen A. Het blok CRONJOBS sla je
   over tot de Edge Functions er staan en de adressen zijn omgezet
   (waarschuwing 2 in de kop van het bestand). De controle vooraf breekt
   af als het project niet leeg is; dat is de bedoeling.
3. **Het nieuwe project dichtzetten** (zie "Gevonden op 15 november
   2026" hieronder), en dan pas de gegevens: `herstel-hulp` uitrollen,
   `herstel.html` openen, wachtwoord en eindtijd laten maken en als
   secrets zetten, backup-JSON laden, controleren dat elke tabel "klopt"
   zegt, en `herstel-hulp` en de twee secrets weer verwijderen. De
   handelingen staan uitgeschreven in `INSTAP.md` hoofdstuk 5, stap 2a
   en 3.
4. Deel B draaien, op de vier sleutels naar `auth.users` na (die falen
   zolang er geen accounts zijn); daarna deel C.
5. Inlogaccounts aanmaken, **`administratie@ernes.nl` als eerste** (zie
   4.8 stap 10 en 11), daarna de vier sleutels naar `auth.users`.
6. Edge Functions uitrollen, secrets, cronjobs, adressen (4.8 stap 4 tot
   en met 7 en 12), en dan pas het blok CRONJOBS uit het herbouwbestand,
   met de adressen omgezet.
7. Bestanden terugzetten uit de bak `backups` van het oude project, als
   die nog bestaat.
8. Testen in elke app met het account dat er in live ook voor wordt
   gebruikt.

**Waarom de triggers uit moeten.** Er staan 41 triggers op insert of
update. `calculaties.trg_offerte_taken` maakt taken aan, en
`trg_taak_spiegel`, `trg_todo_spiegel`, `trg_todo_taken` en
`trg_taken_todo_terug` spiegelen taken en todo's over en weer. Laad je
met die triggers aan, dan krijg je elke taak dubbel. De 25
`set_updated_at`-triggers zouden bovendien alle `updated_at`-datums op
het herstelmoment zetten. `herstel_laad_tabel` regelt dit zelf.

**Bevindingen van 1 november, verwerkt in dit document.**

- De Calculatie-app laat alleen `administratie@ernes.nl` binnen
  (accountpoort `TOEGESTANE_ACCOUNTS` in `index.html`, v4.64.0) en de
  onderhoudsplannen hangen aan dat account. Stond nergens; nu in 4.8.
- Vier tabellen hangen aan `auth.users`, niet drie: `push_subscriptions`
  was vergeten. Die tabel mag bij een herbouw leeg.
- `taak_melding_signaal` heeft het live adres in zijn code. Na een
  herbouw aanpassen, anders roept elke afgevinkte taak het oude project
  aan. Nu in 4.8.
- Het herbouwbestand miste de twee views (`pers_verzuim_dagen`,
  `prullenbak_overzicht`). Gerepareerd in `schema_dump()` v2.
- De rechten in het herbouwbestand komen neer op: alles aan
  `authenticated` en `service_role`, niets aan `anon`,
  `kleur_analyse_log` alleen-lezen voor `authenticated`. Het blok van 1129
  regels klopt, maar dit is wat het zegt.
- Vier `CREATE UNIQUE INDEX`-regels in het herbouwbestand missen
  `IF NOT EXISTS` (de vervangregel in `schema_dump()` pakt alleen
  `CREATE INDEX`). In een leeg project geen probleem; bij opnieuw draaien
  wel. **Nog te repareren** in een v3.
- In de besloten repo `ernes-edge-functions` stonden tot 1 november
  verouderde zips uit juli naast de actuele code in `supabase/functions/`.
  Gian greep er twee keer naar. Weggehaald, README herschreven.

**Wat deze oefening niet dekt.**

- Edge Functions, secrets en cronjobs: niet uitgerold in de test. De
  stappen staan in 4.8, maar zijn niet geoefend.
- De bestanden (foto's, documenten, akkoord-PDF's): de spiegel staat in
  de bak `backups` en gaat niet mee naar Drive. Valt Supabase weg (ramp
  3), dan zijn de bestanden weg. Dit is het grootste overgebleven gat.
- De inlogaccounts zelf (wachtwoorden): moeten opnieuw; dat is
  onvermijdelijk en bekend.

**Herstel zonder oude sleutel (2 januari 2027).** De pagina vroeg om de
legacy service-sleutel van het nieuwe project. Supabase voert die sleutels
af, en de nieuwe geheime sleutel wordt vanuit een browser geweigerd. De
herstelroute had dus een andere weg nodig, niet alleen een andere sleutel.
Gekozen: de pagina blijft het gereedschap en praat met een tijdelijke
hulpfunctie in het nieuwe project; de geheime sleutel van dat project
blijft binnen Supabase. De databasefuncties, de volgorde (deel A, laden,
deel B en C) en de uitkomsttabel zijn niet veranderd.

- **Stand:** gebouwd en getest in een nabootsing (de functie tegen een
  nagemaakte database; de pagina in een testbrowser, lokaal geopend,
  tegen de code van de functie). **Nog niet geoefend in een echt nieuw
  project.** Tot die hersteltest gelukt is, geldt de nieuwe weg niet als
  bewezen en blijft de oude weg in de pagina staan.
- **Wat de hersteltest moet laten zien:** het hele draaiboek in een nieuw,
  leeg project met de backup van die nacht, elke tabel "klopt", tellingen
  gelijk aan live op het backupmoment; de zwaarste tabel
  (`offerte_accorderingen`) erin binnen de tijdgrens van een Edge
  Function; de functie één keer uitgerold via het dashboard, zonder
  Claude; minstens één app werkt op het herstelde project; na afloop zijn
  functie, secrets en proefproject weg.
- **Als het stukgaat:** de meldingen staan in `INSTAP.md` hoofdstuk 5,
  stap 3. De vorige `herstel.html` (alleen de oude weg) staat in de
  geschiedenis van GitHub.
- **Kopie buiten GitHub:** `herstel.html` en `herstel-hulp/index.ts`
  horen ook in de herbouwmap op Drive.
- De tests (`functie.test.mjs`, `pagina.test.mjs`) staan bij de functie in
  `ernes-edge-functions`. Het ontwerp en de afwegingen staan in de
  projectkennis van het Claude-project, niet hier.

**Gevonden op 15 november 2026: een herbouwd project is slechter
afgesloten dan live.** Gemeten in het oefenproject, vlak voor het werd
verwijderd. `schema_dump()` neemt drie dingen niet mee:

- **uitvoerrechten op databasefuncties.** In het oefenproject kon de rol
  `anon` (iemand zonder inlog) 36 functies met verhoogde rechten
  aanroepen, waaronder `backup_dump_tabel`, die een hele tabel teruggeeft,
  en `schema_dump` zelf. Op live zijn die twee dicht
- **de beveiligingsoptie van views.** `pers_verzuim_dagen` en
  `prullenbak_overzicht` hebben op live `security_invoker=true`; in het
  oefenproject ontbrak die
- **de standaardrechten.** Op live krijgt `anon` geen rechten op een
  nieuwe tabel; in het oefenproject wel

**Nog te repareren** in `schema_dump()`. Tot dat gedaan is geldt bij een
echte herbouw: trek na het draaien van het herbouwbestand de
uitvoerrechten van `anon` op alle functies in, zet de optie op de twee
views en vergelijk met `sql/audit_query_periodiek.sql`, vóórdat er
gegevens in het nieuwe project geladen worden.

---

## 5. Releaseregels

Deze regels zijn niet vrijblijvend. Ze zijn allemaal ontstaan uit een
fout die daadwerkelijk een halve dag of meer heeft gekost.

### 5.1 Sessiestart-check

**Waarom deze bestaat:** op 20 mei 2026 bleken er drie verschillende
versies van `index.html` in omloop, omdat er in verschillende gesprekken
op verschillende uitgangspunten was doorgebouwd. Een halve dag kwijt aan
uitzoeken welke de echte was.

Voor elke wijziging, zonder uitzondering:

1. Haal de **live** versie op uit de repo, niet uit een projectbijlage en
   niet uit een oud gesprek.
2. Vergelijk de constante `APP_VERSION` met de bovenste regel van
   `CHANGELOG.md`.
3. Komen ze niet overeen, meld dat en synchroniseer eerst. Bouw niets.
4. Bouw uitsluitend verder op de live versie.

Loopt er tegelijk een ander gesprek over dezelfde app, meld dat vooraf.
Vlak voordat een nieuwe versie klaargezet wordt, wordt de live
`APP_VERSION` nog eenmaal opgehaald. Is die inmiddels veranderd, dan wordt
er opnieuw gebouwd op de nieuwe live versie en gaat het versienummer
verder omhoog.

> **Deze regel geldt ook voor dit document zelf. Toegevoegd 27 juli 2026,
> na een bijna-misser.** SYSTEEM.md was tot dat moment het enige bestand
> in de repo waarvoor geen versiecontrole gold, terwijl het het
> botsingsgevoeligste bestand van allemaal is.
>
> Dat volgt uit de onderhoudsregel bovenaan: dit document wordt in
> **elke** sessie aangeraakt, want elke wijziging aan het systeem hoort
> er meteen in. `index.html` wordt niet elke sessie aangeraakt. Twee
> gesprekken die tegelijk aan verschillende dingen werken, botsen dus
> eerder hier dan in de app.
>
> Wat er gebeurde: SYSTEEM.md werd aan het begin van de sessie opgehaald
> en uren later bewerkt. Intussen had een ander gesprek er een hele
> sessie werk in gezet, waaronder vier afgeronde opruimpunten. De
> bewerking klopte, de ondergrond niet. Bij uploaden was dat werk
> teruggedraaid en had niemand het gemerkt, want het bestand zou er
> compleet uitzien.
>
> **De regel: haal SYSTEEM.md opnieuw op vlak voordat je hem klaarzet,
> niet aan het begin van de sessie.** Vergelijk het aantal tekens met wat
> je ophaalde. Wijkt dat af, bouw de wijziging dan opnieuw op de verse
> versie. Dit kostte nu niets omdat de vraag toevallig gesteld werd.

> **Verscherpt op 2 augustus 2026: het bleef niet bij een bijna-misser,
> en het geldt voor elk bestand.** Diezelfde dag stond SYSTEEM.md live op
> 95994 tekens tegenover 92302 in de kopie van eerder in dezelfde sessie.
> Het verschil was werk van een ander gesprek op 1 augustus: een achtste
> cronjob (`yuki-vuller-avond`) en een hele dagsectie. Patchen op de oude
> kopie had dat stilzwijgend teruggedraaid.
>
> **Twee vaste momenten, voor elk bestand uit de repo:** bij sessiestart,
> en opnieuw direct voordat er een wijziging op gemaakt wordt. Altijd met
> cache-omzeiling (`?c=` plus een tijdstempel). Leg de tekens van de
> verse ophaling naast de eerdere kopie en meld het verschil voordat je
> patcht.
>
> Dit is werkpatroon en geen oplettendheid. Een regel die alleen werkt
> als iemand er toevallig aan denkt, is geen regel. Wie hem toepast, hoeft
> dat niet te melden als verdienste; het hoort er gewoon bij.

> **Verscherpt op 27 oktober 2026: de check geldt ook voor Edge
> Functions, en een versie in een CHANGELOG is geen bewijs.** Op
> 22 oktober beschreef CHANGELOG_planning v0.22.0 een `planning-kennisgeving`
> v3.2 met `fase_id`. Op 27 oktober stond in dashboard én besloten repo
> nog v3.1. Vijf dagen lang zijn alle mails voor fase 2 en hoger zonder
> fase opgeslagen en telden ze als fase 1; bij Massop leidde dat tot een
> "overgeslagen" op een mail die al verstuurd én bevestigd was. Niemand
> zag het, want de app werkte en de mail kwam aan.
>
> **De regel:** raakt een release een Edge Function, dan hoort bij de
> eerstvolgende sessiestart ook de kopregel van die `index.ts` uit het
> dashboard (Edge Functions → functie → Code) naast de CHANGELOG. Een
> Edge Function kun je niet uit de openbare repo halen; die regel plakt
> Gian. En de code hoort dezelfde dag in `ernes-edge-functions`, anders
> is de volgende sessie weer op v3.1 aan het bouwen.

### 5.2 De vijf ankers

Bij elke uitgave van Schilders Calc moeten **vijf** plaatsen hetzelfde
versienummer dragen. Klopt er één niet, dan is de release fout.

1. De constante `APP_VERSION`
2. De welkomstkop in het dashboard
3. De openingsalinea van de introtekst
4. De bovenste regel van `RELEASE_HIGHLIGHTS`
5. De bovenste regel van `CHANGELOG.md`

### 5.3 Kwaliteitspoorten

Voor elke oplevering:

- Ontleedcontrole op de JavaScript in het bestand
- Aantal geopende en gesloten `div`-elementen vergelijken met de live
  versie, het verschil moet nul zijn
- Controle dat alle scripttags in balans zijn
- Controle dat de vijf ankers hetzelfde nummer dragen

### 5.4 Werkwijze bij bouwen

De volgorde is: eerst filosoferen over wat er moet gebeuren, dan
samenvatten, dan bevestigen, en pas dan bouwen. Niet meteen wijzigen.

Databasewijzigingen gaan altijd eerst, als los SQL-bestand, en pas als dat
gedraaid is en bevestigd wordt de code aangepast. SQL is altijd
herhaalbaar te draaien zonder schade, en eindigt met een controleregel
zodat je kunt zien dat het gelukt is.

Code voor Edge Functions bevat geen accolade-aanhalingstekens, omdat de
editor in de browser daarover struikelt.

Is een onderdeel geblokkeerd doordat er iets ontbreekt, dan wordt dat
opgeschreven en stopt het werk daar. Er wordt niet omheen gebouwd en er
wordt niet gegokt.

### 5.5 Uitrollen

Gian doet alle uitrol zelf, altijd handmatig:

- SQL: plakken in de SQL-editor van Supabase Studio
- Edge Functions: via de editor in de browser in Supabase Studio, niet via
  een opdrachtregel
- Appbestanden: via de website van GitHub, bestand erin slepen

### 5.6 De bewijsregel

**Waarom deze bestaat:** op 30 juli 2026 stelde een gesprek vast dat er
sleutels in de cronjobs stonden. Dat was onjuist. Het liep goed af omdat
het een vermoeden werd genoemd met een query erbij. Was er meteen gebouwd,
dan was er een oplossing gekomen voor een probleem dat niet bestond. Op 31
juli 2026 werd in dit dossier een looptijd van een halve seconde per
mailaanroep genoemd, twee berichten lang, zonder dat die ooit gemeten was.

Bij elk getal, elke bestandsnaam, elk regelnummer en elke bewering over
dit systeem hoort een bron. Drie soorten:

- **gemeten:** uit een bestand dat is opgehaald, of uit een query die
  gedraaid is. De vindplaats staat erbij
- **vermoeden:** het woord staat er, plus de meting die het zou beslissen
- **aanname:** die wordt zo genoemd

Aannemelijke details zonder aanleiding zijn het gevaarlijkst. Een precies
getal of een exact regelnummer dat klopt koopt vertrouwen, en dat
vertrouwen wordt daarna uitgegeven aan iets wat niet klopt.

Een vermoeden promoveert nooit tot feit door herhaling. Blijft het
ongemeten, dan blijft het label staan, ook drie berichten later, ook als
het intussen handig zou zijn dat het waar was. Wordt iets uit een eerder
bericht teruggehaald, dan gaat het label mee.

Nooit bouwen na een diagnose van een regel. Eerst meten. Bij twijfel komt
er een query en geen oplossing.

### 5.7 Een nieuwe tabel krijgt altijd rijbeveiliging

**Waarom deze bestaat:** op 10 november 2026 mailde Supabase dat in het
oefenproject `schilders-calc-hersteltest` een tabel openstond:
`herstel_oude_rollen`, een hulptabel die bij de hersteltest was aangemaakt
zonder rijbeveiliging. Een tabel in `public` zonder rijbeveiliging is te
lezen door iedereen die het projectadres en de publieke sleutel kent.

De regel: elke nieuwe tabel krijgt in dezelfde opdracht rijbeveiliging,
ook een hulptabel en ook in een oefenproject. Gebruik
`sql/template_nieuwe_tabel.sql`.

**Het slot.** Sinds 15 november 2026 dwingt de database dit zelf af. De
event trigger `ensure_rls` (functie `public.rls_auto_enable`, bestand
`sql/rls_auto_slot.sql`) gaat af na elke `create table`, `create table as`
en `select into` in `public` en zet de rijbeveiliging aan. Lukt dat niet,
dan wordt de tabel niet aangemaakt.

Wat het slot niet doet:

- het maakt geen policy. Een nieuwe tabel is dicht voor iedereen, ook voor
  de app, tot er een policy op staat. Het sjabloon blijft dus nodig
- het raakt bestaande tabellen niet aan
- het werkt alleen in `public`

Noodschakelaar, als het slot ooit in de weg zit:
`alter event trigger ensure_rls disable;` en daarna weer `enable`.
Zet hem niet uit zonder hem dezelfde dag weer aan te zetten.

---

## 6. Wie te bellen

### Ed Mordant

Domein `ernes.nl`, de website en de e-mail. Bel hem als mail niet
aankomt, als de website eruit ligt, of als er iets met het domein moet
gebeuren. Bel hem **niet** voor de apps of de database, daar gaat hij niet
over.

Contactgegevens: **[TE CONTROLEREN]**

### Vincent Egt, Yoobi

Managing partner bij Yoobi, het hoogste aanspreekpunt. Inzetten als de
gewone ondersteuning niet doorpakt.

Eerder voorgevallen: toen alle Yoobi-koppelingen tegelijk foutmelding 500
gaven, lag dat aan een kapotte API-gebruiker aan de kant van Yoobi, niet
aan ons. Gebeurt dat opnieuw, meteen contact opnemen en niet zelf gaan
zoeken.

Contactgegevens: **[TE CONTROLEREN]**

### Supabase

Geen telefoonnummer. Ondersteuning loopt via het dashboard, en het
Pro-abonnement geeft recht op het aanmelden van een storing. Ga naar
supabase.com, meld aan, en gebruik Support onderin het menu.

Voor herstel van gegevens is geen ondersteuning nodig, dat kan zelf. Zie
hoofdstuk 4.

### Yuki en Knab

**[TE CONTROLEREN: hoort hier een aanspreekpunt bij]**

---

## Opruimlijst per 27 juli 2026

Werk dat uit de inventarisatie van 26 juli naar voren kwam en nog open
staat.

**Afgerond op 26 juli:** de broncode van alle achttien Edge Functions
staat nu in de besloten repo `ernes-edge-functions`, en het terugzetten
van een backup is één keer echt geoefend en werkte.

1. ~~**`accord-pdf` opnemen in de nachtelijke backup.**~~ **Gedaan op 30
   juli 2026**, en het bleek groter dan de titel zegt. Niet één bak zonder
   backup maar **drie**: naast `accord-pdf` hadden ook `taken-fotos` en
   `taken-documenten` er geen. Er werden er twee gespiegeld van de vijf
   bronbakken. Alle vijf staan nu in `SPIEGEL_BRONNEN` in `backup-dump` v5.
   Eerste run: 70 bestanden bijgekopieerd, achterstand 0.

   **Hoe de twee eisen uit de oorspronkelijke omschrijving zijn afgedekt.**
   - *Niet mee in de rotatie van zestig dagen.* Was al geregeld en niet
     door deze wijziging: de opruimer kijkt alleen naar `backup-*.json` in
     de hoofdmap en raakt de map `bestanden/` nooit aan
   - *Eigen ruimte binnen de limiet van honderd per nacht.* Opgelost met de
     **volgorde** in plaats van met een aparte quotaregeling.
     `accord-pdf` staat vooraan in de lijst, dus bij een drukke dag vallen
     de foto's achteraan af en nooit de akkoorden. Een foto die een nacht
     later meegaat is niet erg, een akkoord dat blijft liggen wel

   **Het wachtvenster, vastgesteld op 27 juli 2026**, is hiermee gedicht.
   Een akkoord stond in `accord-pdf` tot Maud het verwerkte, en zij doet
   een halve dag per week. Er zat dus tot een week tussen tekenen en
   veiligstellen, langer bij vakantie of ziekte. In dat venster bestond
   het akkoord op precies één plek. Nu op twee, vanaf de eerstvolgende
   nacht.

   **Komt er ooit een bak bij, dan hoort hij in `SPIEGEL_BRONNEN`**,
   anders heeft hij stilzwijgend geen backup. Blok 5 van de kwartaalaudit
   toont welke bakken er zijn; leg die lijst naast die regel in de code.
   Dat deze drie bakken zo lang zijn gemist komt doordat niemand die twee
   lijsten ooit naast elkaar had gelegd.

   De openbare stand van `accord-pdf` is een apart punt geworden: zie
   opruimpunt 19.
2. ~~**`smooth-function` hernoemen.**~~ **Gedaan op 27 juli 2026.** De
   weergavenaam is nu `fin-dashboard-sync`. De cronjobs hoefden niet mee:
   die roepen de URL aan en de adresnaam is niet gewijzigd. Zie 3.2.
3. ~~**Nog één ongebruikte Edge Function verwijderen: `taken-agenda`.**~~
   **Gedaan op 2 augustus 2026.** Gian had de agenda-abonnementen van alle
   toestellen gehaald. Invocations toonde daarna nul over een dag, en
   sterker: nul sinds de laatste uitrol, vijfentwintig dagen eerder.

   Op 27 juli 2026 waren `taken-meldingen`, `yoobi-kijkglas` en
   `yoobi-project-probe` al verwijderd, alle drie na vaststelling van nul
   aanroepen over zesentwintig dagen. De code van alle vier blijft bewaard
   in de zips in de hoofdmap en in de geschiedenis van de repo.

   **Vier stappen, in deze volgorde:**
   1. Functie verwijderen in Supabase Studio
   2. Map `supabase/functions/<naam>` verwijderen in `ernes-edge-functions`.
      Kan in één keer via het menu rechtsboven, "Delete directory"
   3. Pas dán de bijbehorende tabel opruimen. Voor deze:
      `sql/taken_melding_sleutels_opruimen.sql`, gedraaid en teruggelezen
      met `bestaat_nog = false`
   4. De uitzondering uit `sql/audit_query_periodiek.sql` halen

   De tabel `taken_melding_sleutels` is weg. Hij hoorde bij
   `taken-meldingen` én `taken-agenda`; dat laatste bleek uit de broncode,
   die hem las om de sleutel uit de aanroep te controleren. Gemeten voor
   het verwijderen: nul treffers op die tabelnaam in `index.html`,
   `taken.html`, `financieel.html` en `voorraad-app_2.html`. Er stonden
   vijf sleutels in, één per persoon.
4. ~~**`index.html` toevoegen aan de voorraad-repo**, zodat het korte adres
   werkt en de app vindbaar blijft zonder de exacte bestandsnaam.~~
   **Gedaan op 2 augustus 2026.** Een doorstuurpagina van drie regels, geen
   tweede exemplaar van de app. `gianernes.github.io/voorraad-app/` stuurt
   nu door naar `voorraad-app_2.html`. Bestaande bladwijzers blijven werken.

   Drie wegen naar de app zodat het niet van één ding afhangt: een
   meta-refresh die ook zonder JavaScript werkt, een `location.replace()`
   in het script, en een zichtbare knop als beide falen. `replace()` en
   niet `href`, anders komt de terugknop in een lus.

   **De bestandsnaam staat op drie plekken in dat bestand.** Komt er ooit
   een `voorraad-app_3.html`, dan moeten ze alle drie mee. Een
   doorstuurpagina die naar een verdwenen bestand wijst is erger dan geen:
   dan lijkt het stuk in plaats van afwezig. Die waarschuwing staat als
   kader in het bestand zelf, want daar leest iemand hem wel.
5. **Systeemstatus-scherm bouwen.** Een pagina die per achtergrondtaak
   toont wanneer die voor het laatst goed gelopen is. Geen geschreven
   pagina kan vertellen of de backup vannacht gedraaid heeft, een scherm
   wel.
6. ~~**`taken-mail-melding` van de klok halen.**~~ **Gesloten op 3
   augustus 2026 na meting. De afronding staat onderaan dit punt; de
   redenering hieronder is bewaard omdat hij twee keer van kant
   gewisseld is.** Die draait nu elke twee minuten, ruim 700 keer per
   dag.

   **Op 27 juli 2026 wisselde dit punt van kant.** Het stond hier als
   *minder vaak laten draaien*, maar dat maakt het erger. Het echte
   bezwaar is namelijk niet de logboeken maar dat de gebruiker de
   vertraging moet compenseren: zet je om 16:14 een taak en gaan Jens en
   Bjorn om 16:15 naar huis, dan haalt de mail het niet. Je moet dus
   terugrekenen en vroeger noteren dan je bedoelt, en dat werkt tot de dag
   dat je haast hebt.

   Vandaar de omgekeerde richting: een trigger op de tabel `taken` die de
   functie aanroept op het moment dat er iets wordt opgeslagen. Dan is de
   melding onderweg voordat je je telefoon weglegt.

   Daarbij hoort een vangnet, want **polling is zelfherstellend en een
   trigger niet.** Faalt de functie nu een keer, dan probeert hij het twee
   minuten later opnieuw. Bij een trigger is die melding weg. Dus: de klok
   blijft draaien, maar om het halfuur, om op te pakken wat de trigger
   gemist heeft.

   Lost drie dingen tegelijk op: de vertraging bij het noteren, de
   volgelopen logboeken, en de Invocations-lijst die door 700 aanroepen
   per dag onbruikbaar is als diagnosemiddel. Dat laatste is geen detail,
   want op dat scherm hebben we op 27 juli drie keer moeten vertrouwen om
   te bewijzen dat een functie werkte.

   Eerst de code van `taken-mail-melding` lezen voor er iets gebouwd wordt.

   **Stand 2 augustus 2026: de constructie is beproefd.** Voor de
   afvinkmelding is `trg_taak_melding_signaal` gebouwd, een trigger op
   `taken` die via `net.http_post` een Edge Function aanroept met de
   sleutel uit de kluis. Dat is exact het patroon dat dit punt nodig
   heeft, en het draait nu op iets kleins: een paar meldingen per week in
   plaats van de hele dagelijkse werking. Gaat er iets mis, dan merk je
   het zonder dat de mailbox volloopt. Wie dit punt oppakt kan die
   triggerfunctie als voorbeeld nemen in plaats van vanaf nul te
   beginnen. Het vangnet blijft wel nodig: bij de afvinkmelding is er met
   opzet geen, omdat de tekst dan bij de taak blijft staan en er dus
   niets verloren gaat, maar een gemiste taakmelding is wél weg.

   **Gesloten op 3 augustus 2026. Het probleem bestaat niet.** Gemeten
   over alle 120 piep-taken in de tabel:

   | piep-tijd staat | aantal |
   |---|---|
   | direct bij opslaan | 6 |
   | binnen het uur | 1 |
   | binnen een dag | 55 |
   | binnen een week | 17 |
   | verder weg | 41 |

   Vijf procent piept direct. Alleen die zes zou een trigger sneller
   maken. De cron van `*/30` zou de overige 114 tot achtentwintig
   minuten trager maken. Dat is de omgekeerde ruil van wat hierboven
   staat.

   **De gemeten vertraging nu is 1 tot 6 seconden** na het gekozen
   tijdstip, over zestien echte meldingen. De twee uitschieters van 62
   seconden hadden een `piep_op` op een oneven minuut terwijl de cron op
   even minuten draait. Dat is ontwerp en geen storing.

   Gians maatstaf, in zijn eigen woorden op 3 augustus: er moet een
   melding komen op of nabij het tijdstip dat hij gekozen heeft, de rest
   is ballast. Dat gebeurt al.

   > **Het voorbehoud hoort erbij.** Die vijf procent kan onderdrukte
   > vraag zijn: misschien zet Gian zelden een taak die meteen moet
   > piepen juist omdát het nu traag voelt, en verzet hij hem uit
   > gewoonte naar een rond tijdstip. Dat is uit deze data niet uit te
   > sluiten. Komt het gevoel terug dat een melding te laat is, meet dan
   > opnieuw en kijk of die zes gegroeid zijn.

   **Wat er in plaats hiervan kán, als het logboek ooit stoort.** De
   echte klacht was dat de Invocations-lijst onbruikbaar is als
   diagnosemiddel. Laat de rapportregel alleen wegschrijven als er iets
   gebeurd is. Dat raakt de klok niet. Valkuil: stuur daarbij op
   `verstuurd`, `mislukt` of `onbekende_persoon` en **niet** op
   `gevonden`, want die teller staat permanent boven nul (zie 3
   augustus, de taken van Maud).
7. ~~**`sql/audit_query_periodiek.sql` samenvoegen tot één resultaat.**~~
   **Gedaan op 27 juli 2026.** Alles komt nu in één resultaat, in drie
   blokken met de rode vlaggen bovenaan. `sync_state` en
   `taken_melding_sleutels` staan apart als bewuste uitzondering, zodat ze
   niet elke keer als vlag opkomen en niemand ze per ongeluk repareert.
   Er is een regel *geen rode vlaggen gevonden* toegevoegd, want een leeg
   resultaat lijkt te veel op een query die niet gelopen heeft. De README
   in `sql/` is meegewijzigd. **Eerste schone controle: 27 juli 2026, 37
   tabellen, geen enkele vlag.**
8. ~~**`sql/template_nieuwe_tabel.sql` alsnog maken.**~~ **Gedaan op 27
   juli 2026.** Het sjabloon maakt de tabel, zet rijbeveiliging aan, legt
   de policy en de rechten aan, trekt de rechten voor anon in, hangt de
   trigger `set_updated_at` eronder en sluit af met vijf controleregels
   die op GOED horen te staan.

   > **Bij het bouwen ging het bijna mis en dat is het onthouden waard.**
   > De eerste versie maakte `set_updated_at` opnieuw aan **zonder** de
   > regel `set search_path = public, pg_temp`. Die is er op 26 mei 2026
   > bij gekomen in v3.9.5, zie `sql/02_fix_set_updated_at.sql`. Het is
   > één gedeelde functie, dus wie dat sjabloon had gedraaid, had die
   > beveiliging voor **alle** tabellen tegelijk teruggedraaid, stilletjes.
   > Gevonden doordat dat oude bestand toevallig in beeld kwam.
   >
   > Daarom staat er nu een vijfde controleregel in die kijkt of die
   > beveiliging er nog op zit. Die vangt niet alleen deze fout maar elke
   > toekomstige keer dat iemand die functie opnieuw aanmaakt.
9. ~~**De maandagbijlage vervangen door iets dat blijft werken.**~~
   **Gedaan op 15 september 2026.** `backup-dump` v6 zet de backup en het
   schema elke nacht in Google Drive; de bijlage is uit de maandagmail.
   Zie 4.7. De schatting hieronder van 2 augustus ("ongeveer 1 jaar") is
   niet uitgekomen: de grens in de functie was 15 MB (`BIJLAGE_MAX`), niet
   20 of 25 MB gecodeerd, en die is op 14 september 2026 overschreden door
   HTML in `offerte_accorderingen.snapshot`, niet door gewone groei. De
   les van 2 augustus, "meet opnieuw voordat je hierop bouwt", geldt
   dubbel: ook de grens zelf moet je in de code nakijken.
   **Opnieuw gemeten op 2 augustus 2026: dit speelt niet dit jaar en de
   oude schatting zat er een factor acht naast.**

   Hier stond dat het bestand met 0,13 MB per dag groeit en begin
   december tegen de grens loopt. Die 0,13 was correct gemeten, maar over
   vijf dagen (17 t/m 21 juli). Over de laatste zeven dagen is het
   **0,018 MB per dag**.

   | periode | groei per dag |
   |---|---|
   | 17 t/m 23 juli | 0,05 tot 0,86, schokkerig |
   | 24 juli t/m 2 augustus | 0,00 tot 0,05 |
   | laatste drie dagen | vrijwel nul |

   Op 22 juli sprong het 0,86 omhoog en op 24 juli **0,35 omlaag**. Een
   backup die krimpt betekent dat er iets uit de database verdwenen is.
   Dat was de Yoobi-sync die zijn opruimregel draaide, dezelfde die op 2
   augustus als lek werd ontdekt (zie opruimpunt 19 en de dagsectie).

   > **De les zit niet in het getal maar in de vorm.** Deze reeks groeit
   > niet gelijkmatig maar met sprongen die horen bij wat er in het bedrijf
   > gebeurt. Vijf dagen meten en doortrekken geeft een voorspelling die er
   > compleet naast zit, in welke richting dan ook. Meet opnieuw voordat je
   > hierop bouwt.

   **De grenzen, opgezocht op 2 augustus 2026.** Resend staat 40 MB per
   mail toe, inclusief bijlagen ná Base64-codering. Die codering maakt een
   bestand ongeveer een derde groter, dus 40 MB gecodeerd is een echt
   bestand van ongeveer 30 MB. Maar de ontvangende mailbox is de kleinste
   schakel, niet Resend: gangbare grenzen liggen op 20 tot 25 MB
   gecodeerd.

   Het bestand is nu 8,44 MB, oftewel ongeveer 11,2 MB gecodeerd. Bij de
   huidige groei:

   | grens (gecodeerd) | echt bestand | bereikt over |
   |---|---|---|
   | 20 MB (strengste gangbare) | 15,0 MB | ongeveer 1 jaar |
   | 25 MB (ruimste gangbare) | 18,8 MB | ongeveer 1,6 jaar |
   | 40 MB (Resend zelf) | 30,1 MB | ongeveer 3,3 jaar |

   **[TE CONTROLEREN] Welke mailprovider draait achter `info@ernes.nl`?**
   Dat bepaalt welke van de drie regels geldt. Vraag het aan Ed Mordant.
   Zonder dat antwoord is de veilige aanname een jaar.

   **Wat er niet verandert.** Loopt hij ooit tegen de grens, dan stopt de
   enige kopie buiten Supabase zonder dat iemand het merkt. Dat blijft de
   reden dat dit punt bestaat. Alternatief: comprimeren, of wegschrijven
   naar een plek buiten Supabase in plaats van meesturen. Zie 4.7.
10. ~~**Een schemadump toevoegen aan de nachtelijke backup.**~~
    **Gedaan op 30 juli 2026.** `backup-dump` v4 roept `public.schema_dump()`
    aan en schrijft de uitvoer weg als `schema/schema-JJJJ-MM-DD.sql` in de
    bak `backups`. Eén bestand per dag, dertig dagen bewaren. De dump gaat
    ook als **tweede bijlage** mee met de maandagmail, want de bak zelf zit
    in hetzelfde project dat bij ramp 3 verdwijnt. Mislukt de schemadump,
    dan gaat er direct een mail uit, ook buiten maandag, en loopt de
    gegevensbackup gewoon door. Zie 4.7 en 4.8.
11. **Nakijken of Database, Migrations gevuld is.** ~~Staat daar de
    opbouwgeschiedenis~~ **Gedaan op 27 juli: leeg.** Alle SQL is
    rechtstreeks in de editor geplakt, dus er is geen opbouwgeschiedenis.
    De schemadump moet daarom uit de database zelf gegenereerd worden.
    `sql/schema_tabellen.sql` bevat inmiddels alle 37 tabellen.
12. **Uitzoeken of de rollen aan de interne id's hangen.** **Gedaan op 27
    juli: ja, dat is zo.** Opgenomen als stap 11 van de herbouwvolgorde in
    4.8. Geen verder werk nodig, wel weten.
13. ~~**De opdrachtregel van Supabase inrichten voor het uitrollen van
    Edge Functions.**~~ **Gedaan op 27 juli 2026, maar anders dan bedacht.**
    Niet met de opdrachtregel op de iMac, maar met twee knoppen in
    `ernes-edge-functions` die op de servers van GitHub draaien. Geen
    installatie, geen Docker, geen Terminal. Zie 2.1.
14. ~~**De drie cronjobs de sleutel uit de kluis laten halen.**~~
    **Gedaan op 27 juli 2026.** Het waren er vier, niet drie: ook
    `offerte-opvolging-werkdagen` droeg een sleutel letterlijk. Alle zeven
    cronjobs halen hun sleutel nu uit `vault`. Geen enkele opdrachttekst
    bevat nog een geheim, dus een uitdraai van `cron.job` is voortaan
    vanzelf schoon. Zie 2.4.
15. ~~**De schemadump maken.**~~ **Gedaan op 30 juli 2026.** Gebouwd als
    `public.schema_dump()`, in twee brokken plus een naderhand gevonden
    derde. Bewezen door de uitvoer in een tweede lege database terug te
    zetten en daarna de catalogus van allebei regel voor regel te
    vergelijken: kolommen, types, standaardwaarden, beperkingen, indexen,
    policies, rechten, reeksen, triggers en bakken alle gelijk. Op de
    echte database daarna geteld: 37 tabellen, 69 policies, 25
    verwijssleutels en 7 cronjobs, alle vier gelijk aan wat erin zit.
    **Nog niet gedaan: de terugzettest in een echt leeg Supabase-project.**
    Zolang die niet gedraaid is, is 4.8 stap 2 bewezen op een nabootsing
    en niet op het echte werk.

    *Oorspronkelijke omschrijving.* Was bedoeld als aanvulling op
    `sql/schema_tabellen.sql`. Op 27 juli 2026 bleek dat bestand niet
    uitvoerbaar, dus het is geen aanvulling maar het geheel: tabellen,
    extensies, rechten, rijbeveiliging, functies, triggers, indexen,
    policies, bakken en cronjobs. Bouwen als databasefunctie
    `public.schema_dump()`, want dan is punt 10 daarna klein.
    **Reken op twee sessies, niet op een uur.**

    *Stap 0 is gedaan op 27 juli 2026.* Drie scans, drie keer schoon: er
    staat nergens een sleutel letterlijk in de structuur. De uitvoer kan
    dus veilig gemaakt worden. De scans zelf staan in `sql/` en blijven
    de poort voor elke uitdraai.

    Vier eisen aan de bouw, alle vier uit het scanwerk:
    - **Vaste sortering.** Anders lijkt elke nacht alles veranderd en is
      de wijzigingsmelder ruis
    - **Verwijssleutels helemaal onderaan** als losse `ALTER TABLE`. Dan
      doet de tabelvolgorde er niet toe en vervalt een hele klasse fouten
    - **De functie niet voor iedereen aanroepbaar.** Een functie in
      `public` staat standaard open, en de publieke sleutel van de apps
      staat openbaar in de repo
    - **Het bestand draagt zijn eigen waarschuwingen**: de lege kluis, de
      `user_id` in `taken_rollen`, de `setval` op `taak_dagkeuze_id_seq`
      en de zeven cronjobs met het projectadres erin. Om twee uur 's
      nachts leest niemand dit document, men draait het bestand

    **Vijfde eis, erbij gekomen op 30 juli 2026 na een bijna-misser.** Het
    herbouwbestand begint met een leegtecontrole die afbreekt zodra schema
    `public` al tabellen bevat. Aanleiding: een uitdraai uit een
    testdatabase werd per ongeluk in de SQL Editor van de echte database
    geplakt. Er is niets gebeurd, want de editor draait zo'n plak als één
    transactie die bij de eerste fout helemaal terugdraait, maar had hij
    doorgelopen dan had `cron.schedule` de nachtelijke backup en de
    taakmeldingen overschreven met opdrachten naar een verkeerd adres.
    Vertrouw niet op die terugdraai, vertrouw op de controle.

    **De scan zit in de functie, niet ernaast.** `schema_dump()` kijkt naar
    zijn eigen uitvoer voordat hij die teruggeeft en weigert alles zodra er
    iets in staat dat op een sleutel lijkt. Daarmee is de scan een poort en
    niet iets waar iemand aan moet denken.

    **De reeks is geen open punt meer.** De dump haalt reeksen niet uit de
    catalogus maar uit de standaardwaarden van de kolommen. Daardoor komt
    `taak_dagkeuze_id_seq` er hoe dan ook in, ook al staat hij in geen
    enkel opbouwscript, en staat de bijbehorende `setval` uitgecommentarieerd
    onderaan het bestand klaar.
16. ~~**De namen van de oude policies opschonen.**~~ **Gedaan op 2 augustus
    2026.** Het waren er vijftien, niet "een stuk of tien". Alle vijftien
    heetten `anon alles <tabel>` terwijl ze `ALL TO authenticated` zijn,
    een overblijfsel van vóór 13 mei 2026. Ze heten nu `ingelogd alles
    <tabel>`. Die vorm was niet verzonnen: `offerte_accorderingen` had al
    `ingelogd alles offerte_accorderingen`. Alleen de naam veranderde,
    niet het commando, de rol of de voorwaarde. Zie `sql/policies_opschonen.sql`.
17. ~~**Dubbele policy op `offerte_controle_log` opruimen.**~~ **Gedaan op
    2 augustus 2026.** De twee waren op elk meetbaar punt gelijk: SELECT,
    `TO authenticated`, permissive, voorwaarde `true`. `offerte_controle_log_select`
    is gebleven, de zin in gewone taal is weg.

    **De beschrijving hierboven klopte niet helemaal.** `app_help_log`
    werd genoemd als tweede geval, maar die twee policies zijn een INSERT
    en een SELECT en dus geen duplicaat. De audit telde aantallen en er is
    een conclusie aan gehangen die er niet in zat. Een tabel met twee
    policies is normaal zodra er twee verschillende commando's op staan.
18. ~~**Automatische taken rond offerte en akkoord.**~~ **Gedaan op 2
    augustus 2026.** Twee taken die vanzelf ontstaan, beide voor Maud,
    beide gepland op de eerstvolgende maandag 13:30 net als de bestaande
    nabeltaak. Maud verwerkt op maandagmiddag, dus het moment van ontstaan
    doet er niet toe.

    | `bron_kenmerk` | ontstaat bij | onderwerp |
    |---|---|---|
    | `yoobi-verkoop` | status naar `verzonden` | Stukken in Yoobi bij verkoop zetten |
    | `yoobi-akkoord` | status naar `geaccepteerd` | Getekende offerte in Yoobi zetten |

    Doel is **vindbaarheid**, niet bewaring. Een PDF in een backupbak is
    iets dat je terug kunt halen als je weet dat je het kwijt bent. Iets
    in Yoobi is een archief waar je in kunt zoeken als een klant er over
    twee jaar over belt. Gian voegde daaraan toe: daarmee is Yoobi ook een
    tweede plek waar de gegevens staan.

    **Het ruis-argument uit de oude tekst was onjuist.** Daar stond dat de
    eerste taak ruis wordt bij meer dan een paar offertes per week.
    Weerlegd door Gian op 2 augustus: bij deze taak moet Maud werk
    verrichten dat anders niet gebeurt, en die stukken komen niet vanzelf
    in Yoobi. Vier per week is dan gewoon vier keer werk. Het ruis-argument
    telt bij een taak die alleen bevestigt dat er iets gebeurd is, niet bij
    een taak die werk aanstuurt.

    **Drie ontwerpbesluiten, alle drie in de kop van
    `sql/offerte_taken_sync_yoobi.sql`:**
    1. `ON CONFLICT DO NOTHING` in plaats van `DO UPDATE`. Opnieuw
       versturen van dezelfde offerte levert geen nieuw werk op. Bij
       `nabellen` is dat andersom en met opzet: opnieuw versturen is een
       reden om opnieuw te bellen, niet om dezelfde stukken nog een keer
       klaar te zetten
    2. Deze twee vervallen nooit bij een statuswisseling. Ook een verloren
       offerte hoort in het archief
    3. Bij het verwijderen van de calculatie vervallen ze wel, via het
       bestaande DELETE-blok. Is de calculatie weg, dan zijn de stukken er
       ook niet meer

    **Hoe het bewezen is.** Een testcalculatie doorlopen: verzonden gaf
    twee taken voor Maud, geaccepteerd liet `nabellen` vervallen en gaf de
    derde. Voor het `DO NOTHING`-gedrag was het scherm géén bewijs: alle
    drie de taken stonden op dezelfde dag gepland, dus `DO UPDATE` had er
    identiek uitgezien. Beslist op de kolom `bijgewerkt`, die door de
    trigger `zet_bijgewerkt` bij elke UPDATE wordt gezet:

    | kenmerk | aangemaakt | bijgewerkt | aangeraakt |
    |---|---|---|---|
    | `nabellen` | 14:41:03 | 14:44:01 | ja, heropend |
    | `yoobi-verkoop` | 14:41:03 | 14:41:03 | nee |
    | `yoobi-akkoord` | 14:42:23 | 14:42:23 | nee |

    Op de microseconde gelijk, terwijl blok C er in die drie minuten twee
    keer overheen ging.

    **Niet met terugwerkende kracht.** Alleen nieuwe gevallen. De 31
    bestaande accorderingen krijgen niets; dat zou 31 taken ineens op
    Maud's maandag opleveren.

19. ~~**De accord-pdf's achter een verlopende link zetten.**~~ **Gedaan op
    2 augustus 2026.** De bak `accord-pdf` staat niet meer openbaar.
    `offerte-accord` v4.40.0 maakt bij elke opening een ondertekende link
    van zestig minuten. Zie de dagsectie van 2 augustus voor het verloop.

    **De uitzondering in `sql/audit_query_periodiek.sql` mag weg.** Die
    stond er om te voorkomen dat de vlag elk kwartaal onterecht afging op
    een openbare bak. Er is nu geen openbare bak meer, dus als de audit
    er ooit weer een meldt, is dat echt nieuws. Nog niet uitgevoerd, dit
    is het eerstvolgende kleine karweitje.

    **De 28 uit de oorspronkelijke tekst was fout.** Dat was het aantal
    rijen met een `pdf_path`, niet het aantal bestanden. In de bak stonden
    er 66. Het verschil van 38 zijn wezen: bestanden waar geen rij meer
    naar wijst. Zie de dagsectie van 2 augustus.
20. **Zes policies staan op rol `public` in plaats van `authenticated`.**
    Gevonden op 2 augustus 2026 bij het opschonen van punt 16. In Postgres
    betekent `public` alle rollen, dus ook `anon`. De audit ziet dit niet:
    die kijkt naar rechten (grants) en niet naar de rol in de policy zelf.

    Het gaat om `onderhoudsplan_beurten` (`eigen beurten alles`),
    `onderhoudsplannen` (`eigen plannen alles`) en alle vier op
    `taak_sjablonen`.

    **Bekeken op 2 augustus 2026, bewust niets aan gedaan.** Dit punt is
    afgesloten. Het staat hier zodat niemand het over drie maanden opnieuw
    uitzoekt.

    **Twee sloten, allebei dicht.** Het eerste: `anon` en `public` hebben
    nul rechten op tabelniveau in `public`. Het tweede: geen van de zes
    heeft voorwaarde `true`. De twee onderhoudsplan-tabellen gebruiken
    `user_id = auth.uid()`, de vier op `taak_sjablonen` gebruiken
    `taken_rol()`. Die functie is wel `SECURITY DEFINER`, maar zoekt op
    `user_id = auth.uid()` en geeft dus leeg terug zonder inlog.

    Een niet-ingelogde komt er dus niet in, ook niet als die grants ooit
    per ongeluk opengaan.

    **Wat mijn eerste redenering fout maakte.** Er stond hier eerst dat
    deze zes bereikbaar zouden worden bij een fout in de grants. Dat klopt
    niet: de voorwaarde houdt ze hoe dan ook tegen. De redenering was
    gebouwd op de rol in de policy zonder de voorwaarde erbij te lezen.

21. ~~**`taak-melding-mail` en `taken-mail-melding` uit elkaar halen.**~~
    **Gedaan op 3 augustus 2026.** De afronding staat onderaan dit punt;
    de redenering hieronder is bewaard omdat het punt onderweg van omvang
    veranderd is.
    Twee Edge Functions met dezelfde drie woorden in een andere volgorde,
    die in de lijst ook nog pal onder elkaar staan. Ze doen iets
    verschillends: de een gaat af op een verstreken piep-tijd en mailt de
    toegewezen persoon, de ander gaat af bij het afvinken en mailt Gian.

    Het gevaar zit hem er juist in dat ze verwant klinken. Bij twee
    functies die niets met elkaar te maken hebben valt een verwisseling
    meteen op. Hier ziet iemand die de verkeerde openslaat een functie die
    mail verstuurt over taken, en denkt dat hij goed zit.

    Betere namen verwijzen naar de aanleiding en niet naar het onderwerp,
    bijvoorbeeld `taak-piep-mail` en `taak-afvinkmelding`. Hernoemen kan
    niet: je maakt een nieuwe functie en verwijdert de oude. Bij de eerste
    moet de cronjob mee, bij de tweede de triggerfunctie
    `taak_melding_signaal`, en dit bestand op vier plekken.

    **Het beste moment is samen met punt 6**, want dan gaat
    `taken-mail-melding` toch op de schop. Vastgelegd 2 augustus 2026,
    dezelfde dag dat de tweede functie gemaakt werd, omdat de naam toen al
    niet deugde.

    **Bijgesteld op 3 augustus 2026: dat moment komt niet, want punt 6 is
    gesloten.** Punt 21 staat dus alleen. Besluit van Gian: hernoem er
    één en niet allebei. De verwarring komt niet van de namen op zichzelf
    maar van de gelijkenis, dus één naam wijzigen is genoeg.

    Het wordt `taak-melding-mail` naar `taak-afvinkmelding`.
    `taken-mail-melding` houdt zijn naam, want die staat op de meeste
    plekken genoemd. Daarmee blijft de cronjob ongemoeid, hoeft alleen de
    triggerfunctie `taak_melding_signaal` mee, en beperkt het risico zich
    tot de afvinkmelding van een paar keer per week in plaats van tot de
    dagelijkse werking.

    **Uitgevoerd op 3 augustus 2026.** De volgorde was: nieuwe Edge
    Function `taak-afvinkmelding` aanmaken met dezelfde code en Verify JWT
    uit, die los aanroepen vanuit de SQL-editor met `net.http_post`
    terwijl de trigger nog naar de oude wees, pas daarna
    `taak_melding_signaal` omzetten, dan een echte afvinktest, en pas
    daarna de oude functie verwijderen. Die volgorde is bewust: zo test je
    één wijziging tegelijk en blijft de terugweg tot het laatst open. De
    SQL staat in `sql/taak_afvinkmelding_omzetten.sql`.

    Gemeten die dag: de losse testaanroep gaf status 200 met
    `{"verstuurd":1}`, en de afvinktest was om 13:17 afgevinkt met de mail
    om 13:17 binnen. In de besloten repo stond geen map
    `supabase/functions/taak-melding-mail/`, want de wekelijkse
    ophaalactie van 2 augustus draaide voordat die functie bestond. Daar
    viel dus niets te verwijderen.

    Wat overblijft is dat `TO public` misleidend leest en dat iemand het
    patroon zou kunnen kopiëren zonder de voorwaarde. Besluit van Gian:
    geneuzel, niet aan beginnen.

22. **Het archief in `ernes-edge-functions` klopt niet meer met Supabase.**
    Vastgelegd 3 augustus 2026, gevonden bij het afronden van punt 21.
    Het loopt twee kanten op tegelijk.

    **Het mist wat er wel draait.** De map
    `supabase/functions/taak-melding-mail/` heeft nooit bestaan: de
    ophaalknop draaide op 2 augustus voordat die functie gemaakt werd, en
    daarna is er geen ophaalactie meer geweest. Voor `taak-afvinkmelding`
    geldt hetzelfde tot de eerstvolgende zondag. Een functie die op maandag
    gemaakt wordt en op dinsdag stukgaat, staat die hele week nergens.

    **Het bewaart wat er niet meer is.** In de hoofdmap staan zips van
    `taken-agenda`, `taken-meldingen`, `yoobi-kijkglas` en
    `yoobi-project-probe`, alle vier verwijderd uit Supabase. Ze dragen de
    datum 26-07-2026 en zien er dus even geldig uit als de rest.

    **Waarom dat erger is dan het lijkt.** De uitrolknop rolt uit wat er in
    de repo staat. Wie na een ramp op die knop drukt krijgt het systeem
    terug zoals het bij de laatste ophaalactie was, met de dode functies
    erbij en zonder de nieuwste. Niemand die dan aan het herstellen is gaat
    eerst de lijst nalopen.

    **Gemeten op 3 augustus 2026.** Het overzicht telde veertien functies,
    de mappenlijst vijftien. Het verschil is precies `taken-agenda`. De
    download werkt dus goed en het archief loopt niet leeg; het gat is
    alleen het venster van zeven dagen plus mappen die blijven staan.

    **Half gebouwd op 3 augustus 2026.** Allebei de knoppen leggen nu de
    mappen naast het overzicht. De ophaalknop loopt rood als ze uiteenlopen
    en de uitrolknop weigert dan uit te rollen. Zie 2.1. Daarmee is
    "meten in plaats van onthouden" er, en wordt een scheef archief
    zichtbaar op de zondag erna in plaats van bij een ramp.

    **Wat er nog open staat.** Het venster van zeven dagen zelf. Een
    functie die op maandag gemaakt wordt en op dinsdag stukgaat, staat die
    hele week nergens. De ophaalknop vaker laten draaien is een oplossing
    zonder meting: eerst weten hoe vaak Edge Functions werkelijk wijzigen.
    Uit de wijzigingsdatums van 2 augustus blijkt dat de meeste functies
    weken tot maanden onaangeraakt blijven en dat er af en toe een dag is
    waarop er twee wijzigen.
---

## Wat er nog niet in staat

- **De zestien plekken met [TE CONTROLEREN]**, geteld op 9 augustus
  2026. Vooral de kluis, het adres van de gedeelde mailbox, wie welke
  rol heeft, en de contactgegevens van Ed en Vincent.
- **Een test van de eigen nachtelijke dump.** Zie 4.7. Dit is de
  belangrijkste openstaande vraag van het hele document.
- **De A4-noodkaart.** Eén vel om naast de iMac te hangen, met alleen de
  eerste handelingen uit 4.0 en de telefoonnummers uit hoofdstuk 6.
- **Gevelscanner.** Bewust buiten beschouwing gelaten op 26 juli 2026.
- **Versdatum van de bankboekingen in financieel.html.** Yuki toont per
  bankrekening een laatste transactiedatum. Stond die in de app, dan is
  een verschil met de bankapp meteen verklaard in plaats van een raadsel.
  De twee SOAP-aanroepen die de vuller nu doet leveren dat veld niet.
  Uitzoeken of de Yuki-API er een ingang voor heeft, en het niet bouwen
  zolang dat niet zeker is.
- **Rekening 13691, vooruitbetalingen onderhoudsplan.** Stond op 28 juli
  2026 op 7.175,16 credit. Dat is geld dat klanten vooruit betaald hebben
  en dat nog omgezet moet worden in werk. Het zit nergens in het
  werkkapitaal, dus dat cijfer staat met dat bedrag te gunstig. Geen
  haast, wel een gat.

---

## Wat er op 26 juli 2026 gedaan is

Voor wie later wil weten waar dit document vandaan komt.

- Volledige uitdraai van beide Supabase-projecten: cronjobs, triggers,
  opslagbakken, tabellen met exacte rijaantallen
- Alle achttien Edge Functions nagelopen op wie ze aanroept, via de
  broncode van de apps en via de aanroeplogboeken
- Alle achttien Edge Functions veiliggesteld in de besloten repo
  `ernes-edge-functions`, met leeswijzer
- Een herstel uit backup daadwerkelijk uitgevoerd op een apart
  testproject, geverifieerd op rijaantallen, en daarna opgeruimd

Vier dingen kwamen daarbij aan het licht die niemand wist: dat
`smooth-function` doorgaat voor een test terwijl hij het dashboard vult,
dat de getekende akkoorden geen enkele backup hebben, dat `taken-agenda`
nog tientallen keren per dag werd aangeroepen terwijl hij als verlaten
gold, en dat Edge Functions buiten elke backup vallen.

---

## Wat er op 27 juli 2026 gedaan is

- De schemadump gemaakt. `sql/schema_tabellen.sql` bevat nu alle 37
  tabellen. De aanvulling moet nog opnieuw, zie opruimlijst punt 15
- Vastgesteld dat Migrations leeg is, dus dat er geen opbouwgeschiedenis
  van de database bestaat
- Vastgesteld dat de rollen aan de interne id's van de inlogaccounts
  hangen, en wat dat betekent bij een herbouw
- Hoofdstuk 4.8 geschreven, herbouwen vanaf nul
- De AFTAP-sleutel vervangen nadat die in een uitdraai in de openbare repo
  terecht was gekomen. Zie 2.4
- Bevestigd dat `offerte-opvolging-werkdagen` draait. Eerste run 27 juli
  06:30 UTC
- Vastgesteld dat cron "succeeded" meldt ook als de functie het verzoek
  weigert. Zie 3.4

**De belangrijkste les van die dag:** een groene melding is geen bewijs
dat het werk gedaan is, en een uitdraai van de database kan geheimen
bevatten. Allebei staan ze nu opgeschreven op de plek waar iemand ze
zoekt.

Later diezelfde dag, in een tweede sessie:

- Opruimlijst punt 14 afgemaakt. Alle zeven cronjobs halen hun sleutel nu
  uit de kluis. `AFTAP_SECRET` en `OPVOLG_KEY` zijn daarbij opnieuw
  vervangen, want Supabase toont bestaande waarden niet meer
- Ontdekt dat het er vier waren en niet drie. `offerte-opvolging-werkdagen`
  stond niet op de lijst omdat er op het woord `secret` gezocht was en die
  sleutel `key` heet
- Bewezen met een echte aanroep dat `taken-mail-melding`, `backup-dump` en
  `fin-werkvoorraad-sync` de nieuwe sleutel accepteren
- Twee nieuwe valse signalen bij de nachtelijke backup gevonden: de
  timeout van vijf seconden die er altijd is, en `created_at` dat bij een
  overschreven bestand niet meeschuift. Zie 3.4
- Opruimlijst punt 13 afgemaakt, langs een andere weg dan bedacht. Twee
  knoppen in `ernes-edge-functions` in plaats van de opdrachtregel op de
  iMac. Zie 2.1
- De achttien functies staan nu per stuk in een eigen map in die repo, in
  plaats van achttien zips die allemaal naar `source` uitpakken. Dat was
  handwerk dat hoe dan ook moest gebeuren en de ophaalknop deed het in
  eenentwintig seconden
- Punt 7 afgemaakt: de auditquery geeft alles in één resultaat en de
  README is mee. Eerste schone controle gedraaid, 37 tabellen, geen vlag
- Punt 8 afgemaakt: `sql/template_nieuwe_tabel.sql` bestaat nu, met vijf
  controleregels. Zie de noot bij punt 8, daar ging het bijna mis
- Punt 2 afgemaakt: `yuki-test` heet nu `fin-dashboard-sync`. De cronjobs
  hoefden niet mee, die roepen de adresnaam aan en die is niet gewijzigd
- Punt 3 grotendeels afgemaakt: drie functies verwijderd na vaststelling
  van nul aanroepen over zesentwintig dagen, in Supabase én in de repo.
  `taken-agenda` blijft staan tot het agenda-abonnement van de telefoons is
- Punt 1 en punt 6 zijn niet gebouwd maar wel van kant gewisseld. Bij
  punt 1 kwam het wachtvenster van een week aan het licht, bij punt 6 dat
  minder vaak draaien het probleem juist groter maakt. Beide zijn met de
  nieuwe redenering herschreven
- Punt 18 toegevoegd: automatische taken rond offerte en akkoord

In een derde sessie diezelfde dag, aan het eind van de middag:

- Vastgesteld dat `sql/schema_tabellen.sql` **niet uitvoerbaar is.** Het
  is de schemaweergave van Studio en zegt dat zelf bovenaan. De
  herbouwset had daarmee geen enkele werkende schemadump, terwijl 4.8
  stap 2 zei dat je hem moest draaien. Dat is rechtgezet
- Punt 15 daardoor opnieuw afgebakend: geen aanvulling maar het geheel,
  en twee sessies in plaats van een uur
- Drie onafhankelijke sleutelscans gebouwd en gedraaid, alle drie schoon.
  De vijf verdachte plekken uit de eerste bleken loze alarmen: de vier
  omgezette cronjobs lezen aantoonbaar uit de kluis en
  `taken_bescherm_eigen` noemt alleen de rolnaam
- De aantallen uit de inventarisatie onafhankelijk bevestigd: 17
  databasefuncties, 11 triggers, 69 policies, 7 cronjobs
- Drie dingen gevonden die niemand wist. `taak_dagkeuze` gebruikt een
  sequence die nergens aangemaakt wordt, er bestaat geen enkele view, en
  alle zeven cronjobs dragen het projectadres letterlijk

- **Bijna-misser met dit document.** De wijzigingen hierboven waren
  gebouwd op de versie van 's ochtends, terwijl een ander gesprek er
  intussen een hele sessie werk in had gezet: de punten 2, 7 en 8
  afgerond, punt 3 grotendeels, de punten 1 en 6 herschreven en punt 18
  toegevoegd. Aan het bestand was niets te zien. Ontdekt doordat Gian
  vroeg op welk document de wijziging gebaseerd was. Zie 5.1, daar staat
  nu de regel die dit voortaan vangt

**Twee lessen van die derde sessie.**

Een bestand dat er compleet uitziet is niet hetzelfde als een bestand dat
draait. Dat verschil merk je pas op het moment dat je het nodig hebt, en
dan is het te laat. Daarom is de proefdraai geen luxe.

En: **de regel die de app beschermt beschermde dit document niet, terwijl
dit document vaker verandert dan de app.** Bescherming die op de
verkeerde plek zit voelt als bescherming en is het niet. Dat is hetzelfde
patroon als het groene vinkje van cron uit 3.4, alleen dan bij het
versiebeheer.

**Open, morgenochtend controleren:** `offerte-opvolging-werkdagen` draait
28 juli om 06:30 UTC, dat is 08:30 bij ons. Dat is de enige van de vier
die niet vooraf getest kon worden, want die stuurt mail naar klanten en
die trap je niet af om te kijken of het werkt. Kijk bij Edge Functions,
`offerte-herinnering`, Invocations. Staat daar 401, dan klopt `opvolg_key`
niet met de Edge Function secret `OPVOLG_KEY`. Er is dan niets ergs
gebeurd, want een geweigerd verzoek verstuurt geen mail. Deze faalt de
goede kant op en daarom is hij bewust niet vooraf getest.

---

## Wat er op 28 juli 2026 gedaan is

**Het banksaldo in financieel.html rechtgezet.** Het stond bijna
twintigduizend te hoog. De vuller telde alleen de grootboeken 11 en 12 op
en corrigeerde met een constructie die niets mat. Rekening 23000,
Betalingen onderweg, viel buiten beeld. Vanaf v1.1.0 is de formule 11xxx
plus 12xxx plus 15000 plus 23000, en dat is exact het Huidig saldo van
Yuki. Nagerekend op twee momenten, tot op de cent. Zie 4.2.

**Meegenomen opruiming.** De vuller haalde per maandeinde de openstaande
crediteuren apart op om die oude constructie te voeden. Dat is vervallen
en scheelt ruim twintig SOAP-aanroepen per run.

**De opbouwstrook liegt niet meer.** Daar stond bank met een bedrag waar
stilzwijgend een stuk leveranciersschuld in verwerkt zat. Het
werkkapitaal kwam goed uit, maar de regel klopte niet met zijn eigen
naam. Nu is bank echt bank.

> **Vier keer misgezeten op één avond.** De diagnose is drie keer op een
> aanname gebouwd en drie keer omgevallen: een dubbeltelling in het
> werkkapitaal die er niet was, een hangende ING-koppeling terwijl ING
> juist het verst bij was, en een profit-first-overboeking die in
> werkelijkheid de betaalbatches waren. Pas de proef- en saldibalans
> gaf uitsluitsel, en dat is één uitdraai uit Yuki.
>
> **De les:** bij een cijfer dat niet klopt, eerst de bron opvragen en
> dan pas redeneren. Schermen en changelogteksten beschrijven wat iemand
> dacht te bouwen, de saldibalans beschrijft wat er staat.

---

## Wat er op 30 juli 2026 gedaan is

### Schemadump gebouwd en aan de nacht gehangen (opruimpunt 15 en 10)

- **`public.schema_dump()` gebouwd.** Leest de inrichting van de database
  en zet die om in SQL waarmee je hem opnieuw aanlegt. Vaste volgorde:
  leegtecontrole, extensies, reeksen, tabellen, sleutels en beperkingen,
  indexen, functies, triggers, rijbeveiliging, policies, rechten,
  opslagbakken, opslagpolicies, cronjobs, en als laatste de
  verwijssleutels
- **Bewezen door terug te zetten, niet door te kijken.** De uitvoer is in
  een tweede lege database gedraaid en daarna zijn beide catalogi regel
  voor regel vergeleken. Kolommen, types, standaardwaarden, 22
  beperkingen, indexen, policies, rechten, reeksen, triggers en bakken:
  alle gelijk
- **`backup-dump` naar v4.** Schrijft `schema/schema-JJJJ-MM-DD.sql` weg,
  dertig dagen bewaren, en stuurt hem mee als tweede bijlage bij de
  maandagmail. Dat laatste is het punt: de bak `backups` zit in hetzelfde
  project dat bij ramp 3 verdwijnt, de mail niet
- **Mislukking wordt meteen gemeld.** Een mislukte schemadump breekt de
  gegevensbackup niet af maar stuurt direct een mail, ook op een dinsdag.
  Een schemadump die een week stilletjes niet werkt is erger dan een mail
  te veel

### Drie dingen die niemand wist

- **Zestien policies stonden op `storage.objects`, niet op `public`.** Het
  getal 69 uit de inventarisatie van 27 juli is 53 plus 16. Bij een
  telling over alleen `public` vielen de zestien opslagregels
  stilzwijgend uit het herbouwbestand. Zonder die regels staan na een
  herbouw de zes bakken er wel, maar komt de app er niet bij de foto's,
  documenten en getekende akkoorden
- **`smooth-function` draait op `maandbericht_key`.** De twee
  yuki-vullers dragen de sleutel van het maandbericht. Werkt, maar
  vervang je die sleutel dan ligt het financiele dashboard stil en meldt
  cron gewoon `succeeded`
- **Er lopen twee verschillende extensies.** Zes cronjobs gebruiken
  `net.http_post` uit `pg_net`, `werkvoorraad-sync-wekelijks` gebruikt
  `extensions.http()`. Bij een herbouw moeten allebei aan staan, anders
  draaien er zes en ligt de zevende stil zonder foutmelding

### Bijna-misser: een testuitdraai in de echte SQL Editor

Een herbouwbestand uit een nagebouwde testdatabase is per ongeluk in de
SQL Editor van de echte database geplakt en gedraaid. De tabelnamen in
die nabootsing waren verzonnen zonder na te denken en botsten met echte
namen, en de nagemaakte cronjobs heetten `backup-nachtelijk` en
`taken-mail-melding`. Was het bestand doorgelopen, dan had `cron.schedule`
allebei die jobs overschreven met opdrachten naar `https://x.supabase.co`.

Er is niets gebeurd. Hij struikelde bij de tweede index en de SQL Editor
draait zo'n plak als één transactie die bij een fout helemaal terugdraait.
Nagekeken met een leesquery: geen index, geen policy, en beide cronjobs
nog met het juiste adres.

Sindsdien draagt elk gegenereerd herbouwbestand een leegtecontrole
bovenaan die afbreekt zodra schema `public` al tabellen bevat. Dat is de
vijfde eis bij opruimpunt 15.

### Twee keer een vals groen licht bij het meten zelf

Bij het vergelijken van bron en doel meldde de controle "beperkingen
gelijk". Dat klopte, maar beide bestanden bevatten een foutmelding in
plaats van gegevens omdat de vergelijkingsquery een schrijffout had. Twee
lege uitkomsten zijn ook aan elkaar gelijk. Pas bij het tellen kwam er 22
uit.

Losstaand daarvan gaf de dekkingscontrole eerst 38 tabellen en 8
cronjobs bij 37 en 7 in de database. Verklaring: `schema_dump()` is zelf
een van de zeventien databasefuncties, dus zijn broncode staat in de
uitvoer, en in die broncode staan de zinnetjes waarop geteld werd.

**Les.** Vraag nooit "zijn ze gelijk", vraag "hoeveel zijn het er". Dit is
3.4 maar dan toegepast op het meetgereedschap in plaats van op het
systeem. Een controle die alleen "goed" kan zeggen kan ook zwijgen als er
niets is.

### Nog open

- **De terugzettest in een echt leeg Supabase-project.** Wegwerpproject in
  `eu-west-1`, de vijftien functies uitrollen, het herbouwbestand draaien,
  de drie kluissleutels opnieuw aanmaken, kijken of de app start, project
  weg. Zolang die niet gedraaid is, is 4.8 stap 2 bewezen op een
  nabootsing met elf tabellen en niet op de zevenendertig van het echte
  werk
### Auditquery naar v2

De kwartaalaudit keek helemaal niet naar opslag. `storage.objects` en de
zes bakken vielen er buiten, dus de zestien opslagregels waren met geen
enkele controle te zien. Uitgebreid met:

- **twee nieuwe rode vlaggen:** een bak die openbaar staat, en nul
  policies op `storage.objects`
- **blok 4 telt policies per schema** in plaats van als één totaal, met
  het samengestelde getal eronder en de verwijzing naar 4.8
- **blok 5 zet de bakken op een rij** met per bak besloten of openbaar

Getest door de vlaggen echt te laten afgaan en daarna weer te laten
zakken, niet door te kijken of hij groen gaf.

### Drie bakken zonder backup, niet één (opruimpunt 1)

`backup-dump` naar v5. De spiegel pakte twee van de vijf bronbakken.
`accord-pdf`, `taken-fotos` en `taken-documenten` hadden geen enkele
kopie. Van die drie is de eerste het ergst: getekende overeenkomsten met
naam, adres, bedrag en handtekening, het enige in het systeem met
juridische waarde.

Eerste run 70 bestanden, achterstand 0. De akkoorden staan vooraan in de
lijst zodat ze bij een drukke dag nooit achter de foto's aansluiten.

**Waarom dit zo lang gemist is.** De lijst `SPIEGEL_BRONNEN` in de code en
de lijst met bakken in Supabase zijn nooit naast elkaar gelegd. Beide
lijsten zagen er op zichzelf compleet uit. Dat is dezelfde soort fout als
de zestien opslagpolicies hieronder: een lijstje dat klopt tot je het
naast de werkelijkheid houdt. Blok 5 van de audit toont voortaan de
bakken, juist om dit te kunnen naleggen.

**En hij vond meteen iets.** Op zijn eerste echte run bleek `accord-pdf`
openbaar te staan. Dat is geen ongeluk maar de manier waarop het
accorderen werkt sinds v3.79.0, en dichtzetten zou het breken. Opgenomen
als opruimpunt 19 en als bekende uitzondering in de audit, met een derde
vlag erbij die afgaat zodra die uitzondering niet meer nodig is. Zo kan
een tijdelijke ontheffing niet stilletjes blijven staan.


**De naschok van het banksaldo.** Na de reparatie van 28 juli stond de
tegel nog steeds ruim elfduizend te hoog. Oorzaak: de vuller vroeg de
saldibalans per vandaag op, en betaalbatches staan geboekt op hun
uitvoerdatum in de toekomst. Rekening 23000 stond daardoor op 1.915
terwijl Yuki 13.529 liet zien, en het gat was tot op de cent de som van
de drie augustusbatches. Sinds v1.1.1 leest de vuller rekening 23000
uit een extra saldibalans per 31 december. Beide standen, per vandaag
en per jaareinde, zijn zichtbaar in de debugstand.

**Waarom het bewijs van 28 juli niet deugde.** De proef- en saldibalans
waarop de formule werd nagerekend was een jaaruitdraai, inclusief de
toekomstige boekingen. Daardoor klopte hij op papier en niet in de API.
Er bleef toen al een onverklaard restje van 2.671,68 over dat is
weggeredeneerd in plaats van uitgezocht. Een restverschil dat je niet
kunt verklaren is een meetfout die je nog niet gevonden hebt.


## Wat er op 31 juli 2026 gedaan is

De dag begon aan opruimpunt 6 en eindigde bij een lek dat daar niets mee
te maken had. Punt 6 staat nog precies waar het stond. Er is niets aan
gebouwd.

### De bewijsregel vastgelegd

Zie 5.6. Aanleiding waren twee gokken op een dag: het cronjobvermoeden van
30 juli, en een verzonnen looptijd van een halve seconde per mailaanroep
die twee berichten lang als feit meeliep zonder ooit gemeten te zijn.

### De Yoobi-sync veegde offerte-taken weg

**Het mechanisme.** `yoobi-taken-sync` sluit een voltooide ronde af met
een opruimregel:

    DELETE /taken?laatst_gezien=lt.{sweep_marker}

Er staat geen filter op `bron` bij. De kolom `laatst_gezien` heeft als
standaardwaarde `now()`, dus **elke** rij in `taken` krijgt bij aanmaak
een stempel, ook rijen die niets met Yoobi te maken hebben. Bij elke
voltooide ronde lagen alle oudere rijen dus onder de marker.

Wat dat opving was de trigger `bescherm_eigen` op `taken`, BEFORE DELETE.
Die blies de verwijdering af, maar keek alleen naar `old.bron = 'eigen'`.
Rijen met `bron = 'offerte'` vielen er doorheen.

**Wat er dus verdween.** Alle offerte-taken ouder dan de laatste ronde:
uitbrengtaken, nabeltaken voor Maud, en de todo-spiegels die
`todo_taken_sync` vanuit Calc aanmaakt. Vermoedelijk al maanden. Het viel
niet op omdat een taak die verdwijnt voordat je hem mist, niet gemist
wordt.

**Hoe het aan het licht kwam.** Niet door een storing. Er werd gemeten of
de Yoobi-bulk een trigger voor punt 6 zou kunnen laten overlopen. Daarbij
kwam de kolom `laatst_gezien` in beeld, en de vraag waarom de eigen taken
die verwijdering overleefden.

**De reparatie.** `taken_bescherm_eigen()` kijkt sinds vandaag naar
`old.bron <> 'yoobi'` in plaats van `= 'eigen'`. Bewust een uitsluiting en
geen opsomming: een bron die er later bij komt is dan vanzelf beschermd.
Precies de fout die hier gerepareerd werd. De trigger zelf is ongewijzigd,
`create or replace` laat hem op zijn plek. Teruggelezen met
`pg_get_functiondef` en niet afgegaan op *Success. No rows returned*.

**Wat bewezen is en wat niet.** Het mechanisme is gemeten: de code van de
sync, de oude triggerfunctie, de standaardwaarde van de kolom, en de
datums. Dat de todo-spiegels ook werkelijk zijn aangemaakt en daarna
verdwenen is **niet** bewezen. Er is geen logboek dat dat vasthoudt. Het
is een verklaring die alles dekt, geen bewijs.

**De trigger is dezelfde avond nog getest.** Een nieuwe todo in een lopende
calculatie leverde meteen een spiegel op: toegewezen aan `gian`, status
actueel, niet voltooid. `todo_taken_sync` werkt dus. Daarmee valt de
verklaring *die spiegels zijn er nooit geweest* af en blijft over dat ze
er waren en zijn opgeruimd. Strikt open blijft het geval dat die vier
todo's ouder zijn dan de trigger zelf. Niet te meten zonder de
aanmaakdatum van de trigger, en zonder gevolg: alle vier horen bij
verloren offertes en hadden volgens blok D van `offerte_taken_sync` toch
op vervallen gestaan.

**Tweede test loopt vanzelf.** Die nieuwe spiegel staat op 31 juli 18:33,
ruim na de sweep van 22 juli. Bij de eerstvolgende voltooide Yoobi-ronde
ligt hij onder de nieuwe marker. Staat hij er daarna nog, dan is de
reparatie in productie bewezen en niet alleen teruggelezen.

> **Bijgewerkt op 13 augustus 2026.** Die ronde is er geweest: de
> eerste voltooide ronde van de herbouwde sync, met opruimbeurt. De
> spiegel en de offerte-taken staan er nog. Daarmee is de reparatie in
> productie bewezen, zie de sectie van 13 augustus.

### Wat er onderweg nog meer gemeten is

- **De standaardwaarde van `taken.bron` is `'yoobi'`.** Wie ergens een rij
  in `taken` zet zonder `bron` mee te geven, maakt een Yoobi-taak die
  onder de opruimregel valt. `taken.html` zet hem expliciet op `eigen`.
  Voor elk nieuw stuk dat ooit in deze tabel schrijft is dit een valkuil
- **Het ketenslot in `yoobi-taken-sync` werkt niet.** De kop belooft dat
  een tweede aanroep weigert als er al een keten loopt. De controle staat
  er, maar het blok erachter bevat alleen commentaar en geen `return`. Twee
  keer op de knop drukken laat twee ketens door elkaar lopen
- **Yoobi-taken kunnen geen meldingen krijgen, maar dat zit in het
  scherm.** `taken.html` toont het meldingsblok alleen bij `modus ===
  'eigen'` (regel 1218). De database houdt het niet tegen: `bevries_yoobi`
  noemt `piep`, `piep_op` en `mail_op` niet. Verandert dat scherm ooit, dan
  valt de afbakening voor punt 6 om zonder dat iemand aan de trigger denkt
- **`taken.melding_geleverd_op` staat als `timestamp without time zone`**,
  terwijl alle andere tijdkolommen in die tabel een zone hebben. Dat is de
  vorm van de tijdzonefout die in taken v0.15.0 gerepareerd is
- **Er staan vier triggers op `taken`.** Postgres vuurt triggers van
  dezelfde soort in alfabetische naamvolgorde af. Een vijfde voor punt 6
  komt dus op een plek die de naam bepaalt, ten opzichte van
  `bevries_yoobi` en `zet_bijgewerkt`

> **Bijgewerkt op 13 augustus 2026.** Het ketenslot is herbouwd en
> weigert nu echt, met een 409. Zie de sectie van 13 augustus.

### Wat punt 6 hiervan meeneemt

De voorwaarde op de trigger mag niet alleen `NEW.piep = true` zijn. De
mailfunctie zet zelf `mail_op` met een PATCH, en dat is ook een UPDATE op
`taken`. Zonder `NEW.mail_op is null` erbij trapt de functie zichzelf aan
na elke verstuurde mail. Dat loopt niet oneindig door, maar het verdubbelt
het werk zonder dat iemand het ziet. De voorwaarde moet de selectie van de
functie spiegelen, niet alleen de piep.


## Wat er op 1 augustus 2026 gedaan is

Een kleine dag. Een derde vulling van het financiele dashboard erbij, en
twee wachten in de vuller. Het begon als een vraag van tien seconden en
werd onderweg tweemaal kleiner gemaakt.

### Derde vulling per dag

De cronjob `yuki-vuller-avond` draait sinds vandaag om 17:00 UTC, dat is
19:00 bij ons in de zomer en 18:00 in de winter. Het is een letterlijke
kopie van `yuki-vuller-middag`: dezelfde aanroep van `smooth-function`,
dezelfde sleutel `maandbericht_key` uit de kluis. Bevestigd uit `cron.job`
na afloop, jobid 22, `0 17 * * *`, actief.

Reden: wat er 's middags in Yuki geboekt wordt stond tot nu toe pas de
volgende ochtend in het dashboard. Vooral op maandag telt dat, want dan
werkt Maud de administratie bij.

### Twee wachten in `smooth-function`

`soapCall` keek niet naar de statuscode van het antwoord van Yuki. Gaf
Yuki een 500 terug, dan ging die foutpagina gewoon door de molen: het
antwoordelement ontbrak, `parseAccounts` kreeg een lege string, elke som
kwam op 0 uit en die nullen werden weggeschreven. De goede stand van de
vorige run was dan weg.

Wacht 1 zit nu in `soapCall` en breekt de run af bij een foutcode. Wacht 2
zit vlak voor de upsert en weigert te schrijven bij een banksaldo van
precies 0,00. Daarnaast meldt de functie voortaan eerlijk `ok: false`
wanneer het wegschrijven in `fin_dashboard` zelf mislukt; tot nu toe kwam
daar `ok: true` uit met `opgeslagen: false` ergens in het antwoord.

### Wat er bewust niet gebouwd is

Het eerste ontwerp legde de eis ook op de twintig maandeinde-saldibalansen
die de vuller voor de grafieken ophaalt. Dat is geschrapt. Stond die eis te
streng, dan zou hij elke dag de hele run blokkeren op een maand die
terecht leeg is, en dan veroudert het dashboard stilletjes terwijl er niets
stuk is. Een wacht die zelf een faalscenario toevoegt is geen winst.

Daarmee blijft het halve geval onbeschermd: Yuki geeft netjes een 200 maar
met een leeg antwoordelement voor een deel van de aanroepen. Dan lezen
bijvoorbeeld de debiteuren op nul en leest het werkkapitaal te gunstig.
Dat is aannemelijk en daarom lastig te zien. Bewust geaccepteerd tot het
een keer waargenomen wordt.

Er komt ook geen alarmmail. De tijdstempel bovenin financieel.html doet dat
werk al: slaat de vuller een run over, dan staat daar een oud tijdstip.

### Bewijsstand

Het faalscenario waar deze wachten tegen beschermen is nooit waargenomen.
`fin_dashboard` houdt geen geschiedenis bij, dus achteraf is niet vast te
stellen of het ooit gebeurd is. Het staat hier als redenering, niet als
meting. De wachten zijn gebouwd omdat ze klein zijn en niets kunnen
blokkeren dat nu werkt, niet omdat er een incident aan ten grondslag ligt.


## Wat er op 2 augustus 2026 gedaan is

Opruimpunt 19 afgerond. De bak `accord-pdf` staat dicht en de klant krijgt
zijn document via een link die na een uur vervalt.

### Wat er mis was, en waarom de oude beschrijving niet klopte

De verloopcontrole van v4.12.0 werkt: een verlopen offerte kan niet meer
geopend worden via de accordeerpagina. Maar de PDF stond in een openbare
bak onder de naam `{token}.pdf`, en die token staat in de accordeerlink
die de klant per mail kreeg. Wie die mail had, kon het bestand dus
rechtstreeks bij de opslag opvragen, buiten de functie om. **De controle
zat op de deur, het document lag ernaast op straat.**

Gemeten en bevestigd door een token van een verlopen offerte in een
incognitovenster te plakken: de offerte kwam gewoon tevoorschijn. Na het
dichtzetten geeft datzelfde adres `NoSuchBucket`.

**Twee dingen in de oude tekst van punt 19 waren onjuist.**

- *"een getekende overeenkomst met naam, adres, bedrag en handtekening"*.
  De PDF wordt gebouwd bij het **aanmaken** van de link, dus vóór het
  tekenen. Er staat geen handtekening in. De changelog bij v3.79.0 zegt
  het met zoveel woorden: het akkoordstempel vervalt voor PDF-links omdat
  een PDF vastligt; het akkoord leeft in `offerte_accorderingen`
- *"28 pdf's in de bak"*. Dat was het aantal rijen met een `pdf_path`. In
  de bak stonden er 66

Het tweede getal was overgenomen zonder te meten aan de bak zelf. Het
eerste is drie sessies lang meegereisd als feit.

### De metingen

| | |
|---|---|
| Bestanden in de bak | 66 |
| Rijen met een `pdf_path` | 28 |
| Rijen zonder `pdf_path` (van vóór v3.79.0) | 3 |
| Wezen: bestanden zonder rij | 38, samen 120,7 MB |
| Rijen die naar een verdwenen bestand wijzen | 0 |

De wezen ontstaan doordat een nieuwe link voor dezelfde offerte de rij
overschrijft maar het oude bestand laat staan. Zichtbaar in de data:
zeven bestandsgroottes komen meerdere keren voor, steeds binnen enkele
minuten van elkaar. Op 4 juli staan er drie van precies 4707332 bytes
binnen 55 seconden.

Dat `rijen_zonder_bestand` op nul staat is het belangrijkste getal: elke
levende rij heeft zijn bestand nog, dus opruimen raakt niets.

De query staat als `sql/wezen_accord_pdf.sql`. Leest alleen, mag altijd
opnieuw.

### Wat er gebouwd is

**`offerte-accord` v4.40.0.** Twee nieuwe functies: `magDocumentZien()`
houdt de regel op één plek, `versePdfLink()` maakt een ondertekende link
van zestig minuten. `pdf_path` is aan de select toegevoegd, die stond er
niet in. Het antwoord bevat nu ook `document_beschikbaar`.

De regel:

| toestand | document |
|---|---|
| open, niet verlopen | ja |
| akkoord, binnen 30 dagen na de reactie | ja |
| akkoord, ouder dan 30 dagen | nee |
| afgekeurd | nee |
| open en verlopen | nee (bestond al) |

De dertig dagen zijn een besluit van Gian, geen techniek. Mail B noemt de
termijn nu en raadt de klant aan het bestand zelf te bewaren.

**Twee bewuste gedragsveranderingen.** Een afgekeurde link toonde de
offerte tot nu toe onbeperkt; die is dicht. En bij "dicht" gaat de hele
snapshot niet mee, ook de HTML-terugval niet, anders zou de oude weg de
offerte alsnog tonen en zat de afscherming alleen op de PDF geplakt.

### Wat er bewust NIET gebouwd is

**`index.html` is niet gewijzigd.** Regel 20773 slaat nog een publieke URL
op in `snapshot.pdf`. Die waarde is dood: `offerte-accord` overschrijft
het veld bij elke opening. Een release van `index.html` alleen hiervoor is
veel beweging voor nul verschil, dus dit lift mee op de eerstvolgende
release. **Zolang dat niet gebeurd is, staat er in de database een kolom
vol adressen die nergens meer heen gaan.** Dat is geen storing, maar wel
een valstrik voor wie er over een half jaar naar kijkt.

**De 38 wezen staan er nog.** Sinds de bak dicht is, zijn ze geen lek meer
maar 120 MB rommel.

> **Wezen verwijderen mag NIET met SQL.** `delete from storage.objects`
> haalt alleen de registratie weg; het echte bestand blijft bij Amazon
> staan. Dan is het onzichtbaar én aanwezig, en dat is erger dan nu. Het
> moet via de Storage-API: met de hand in Studio, of met een functie die
> eerst een droogloop doet.

### Wat er gemeten is na afloop

- openbare URL van een bestaand bestand, incognito: `NoSuchBucket`
- lopende offerte via de accordeerlink: PDF verschijnt, link is
  `/object/sign/` met `exp` een uur later
- knop "Getekend exemplaar (PDF)" in het beheervenster: werkt. Die gaat
  via `storage.download` met de eigen inlog en de bestaande policies voor
  `authenticated`, dus die raakte het dichtzetten niet

### Terugdraaien

Bak terug op openbaar en de vorige versie van `offerte-accord` plakken.
Aan de gegevens is niets veranderd.

---

## Ook op 2 augustus 2026: de auditquery, de policies en de mailfunctie

### Auditquery naar v3

De uitzondering voor `accord-pdf` is uit `bak_uitzonderingen` gehaald. Die
stond er om te voorkomen dat de vlag elk kwartaal onterecht afging op een
bak die met opzet openbaar was. Die bak is er niet meer.

**Waarom dat niet kon blijven staan.** Zolang die naam in de lijst stond,
zou de audit óók gezwegen hebben als iemand die bak per ongeluk weer
openbaar zette. Een uitzondering die blijft staan nadat de reden verdwenen
is, is geen uitzondering meer maar een blinde vlek.

De lijst is leeg gelaten in plaats van weggehaald, met in het commentaar
de eis dat een toekomstige uitzondering een reden én een
herbeoordelingsdatum krijgt. De regel in blok 2 staat er ook nog, zodat een
nieuwe uitzondering zichtbaar wordt in plaats van stilzwijgend uit blok 1
te verdwijnen.

Gedraaid na afloop: geen rode vlaggen, alle zes bakken besloten.

> **De kwartaalaudit draait niet vanzelf.** Hij staat niet bij de acht
> cronjobs van 3.1 en heeft nooit een planner gehad. De naam wekt de
> indruk van wel. Sinds 2 augustus 2026 staat hij als terugkerende taak in
> de takenapp bij Gian, met de uitleg erin waar hij voor dient.
>
> Bewust géén cronjob: een controle die vanzelf draait en die niemand
> leest, geeft schijnzekerheid. Dat is hetzelfde patroon als het groene
> vinkje in cron.
>
> Bij het lezen van de uitkomst is de belangrijkste vraag niet of er een
> rode vlag staat, maar of het aantal policies uit blok 4 nog klopt met
> 4.8. Wijkt dat af, dan is er iets veranderd dat niet is opgeschreven.

### Opruimpunt 16 en 17

Zie de opruimlijst. Vijftien policies hernoemd, één dubbele verwijderd,
totaal in `public` van 53 naar 52. Bijvangst: opruimpunt 20, de zes
policies op rol `public`.

### Opruimpunt 6, brok 1: `taken-mail-melding` v2

Punt 6 zelf staat nog open. Dit is de eerste van drie brokken en hij kan
los: de functie is er beter van, ook als de trigger er nooit komt.

**Wat er vooraf gemeten is.** De Yoobi-sync kan geen enkele rij door de
poort `piep = true` duwen. Langs drie kanten bevestigd: de
standaardwaarde van de kolom is `false`, `yoobi-taken-sync` schrijft het
veld niet (de `rows.push` zet negen velden en `piep` zit er niet bij), en
`taken.html` toont de meldingsschakelaar alleen bij `modus === 'eigen'`
(regel 1218). Van de 94 Yoobi-taken heeft er nul een piep.

> **Die derde bescherming zit in het scherm, niet in de database.**
> `bevries_yoobi` noemt `piep`, `piep_op` en `mail_op` niet in zijn lijst
> bevroren velden. Verandert dat scherm ooit, dan valt de afbakening voor
> punt 6 om zonder dat iemand aan de trigger denkt.

**Drie wijzigingen in v2.**

1. **Claimen vóór mailen.** Oud: lezen, mailen, dán pas `mail_op` zetten.
   In dat gat kon een tweede aanroeper dezelfde rij lezen en nog een keer
   mailen. Nieuw: eerst claimen met een PATCH die alleen aanslaat als
   `mail_op` nog leeg is, en alleen mailen als die claim echt een rij
   oplevert. Faalt het versturen daarna, dan wordt de claim teruggedraaid
   zodat de volgende ronde het opnieuw probeert.
2. **Harde stop als de Resend-sleutel ontbreekt.** Dit was het ergste van
   de oude versie. De voorwaarde om te mailen was `adres && RESEND`. Viel
   de sleutel weg, dan ging élke taak door de tak "geen adres", kreeg
   `mail_op` en was voorgoed weg. Geen mail, geen fout, geen herkansing,
   en de cron bleef groen melden. Nu stopt de functie meteen met een 500
   en raakt geen enkele rij aan.
3. **Onderscheid tussen bewust en onbedoeld geen adres.** Maud heeft geen
   mailadres, met opzet: zij werkt een halve dag per week en leest dan
   haar taken. Iemand die per ongeluk ontbreekt in `taken_rollen` zag er
   in de code precies hetzelfde uit. Nu twee lijsten: staat de persoon in
   `taken_rollen` zonder adres, dan gebeurt er niets; staat de persoon er
   niet in, dan komt er een logregel met de naam erbij.

**Het restrisico van 1, bewust geaccepteerd (Gian, 31 juli 2026).** Gaat
de functie zelf onderuit tussen de claim en het terugdraaien, dan is die
ene melding weg. Een tweede kolom voor de claim zou dat oplossen, maar dat
is meer machinerie dan het geval waard is bij deze aantallen.

**Waar je op moet letten, en niet op wat je zou verwachten.** Wat v2
voorkomt is een dubbele mail. Wat er in ruil voor terugkomt is het
omgekeerde: een mail die stil niet aankomt. Het signaal is dus niet "te
veel mail" maar "een taak in de app waar niemand bericht over kreeg".

**Eerste meting na uitrol,** 2 augustus 12:38 uit de Logs:
`{"gevonden":2,"verstuurd":1,"bewust_geen_adres":1,"onbekende_persoon":0,"overgeslagen":0,"mislukt":0}`.
Die ene zonder adres was een taak voor Maud. De rapportregel staat nu in
het logboek; de oude versie liet niets achter.

**De teller `overgeslagen` is het bewijsmiddel.** Komt die ooit boven nul,
dan heeft de claim iets tegengehouden dat vroeger een dubbele mail was
geweest.

**Nog te doen voor punt 6:** brok 2 is de trigger op `taken`, brok 3 is de
cron van `*/2` naar `*/30`. Pas beginnen als v2 een dag stabiel draait.
De voorwaarde op die trigger mag níet alleen `NEW.piep = true` zijn: de
mailfunctie zet zelf `mail_op` met een PATCH, en dat is ook een UPDATE op
`taken`. Zonder `NEW.mail_op is null` erbij trapt de functie zichzelf aan
na elke verstuurde mail.

### Opruimpunt 3 en 4

Zie de opruimlijst. `taken-agenda` is verwijderd uit Supabase, uit de repo
en zijn tabel is weg. De voorraad-app heeft een doorstuurpagina.

### Wat we onderweg over `ernes-edge-functions` geleerd hebben

Dit stond nergens en het is contra-intuïtief.

> **`supabase/functies-overzicht.json` spiegelt Supabase. De mappen in
> `supabase/functions/` doen dat niet.**
>
> De Action "Functies ophalen uit Supabase" haalt de actuele lijst op en
> overschrijft dat JSON-bestand, dus daar staat precies wat er draait.
> Maar mappen van functies die niet meer bestaan laat hij staan. Op 2
> augustus is dat gemeten door de Action met de hand te starten nadat
> `taken-agenda` uit Supabase was verwijderd: het overzicht telde daarna
> veertien functies zonder `taken-agenda`, terwijl de map er nog stond.
>
> **Wie in nood die repo openslaat en op de mappen afgaat, ziet dus
> functies die niet meer bestaan.** Kijk in het JSON-bestand.
>
> Gevolg voor het opruimen: een Edge Function verwijderen is twee
> handelingen, Supabase én de map in de repo. Dat stond al zo in
> opruimpunt 3 en is nu ook gemeten.

**Drie lagen in die repo, en ze lopen uit elkaar:**

| Laag | Wat het is | Loopt mee |
|---|---|---|
| `supabase/functies-overzicht.json` | de actuele lijst uit Supabase | ja, elke run |
| `supabase/functions/<naam>/` | de broncode | alleen toevoegen en bijwerken |
| `*.zip` in de hoofdmap | momentbeeld van 26 juli 2026 | nee, bevroren archief |

De zips bevatten nog `taken-meldingen.zip`, `yoobi-kijkglas.zip` en
`yoobi-project-probe.zip`, drie functies die op 27 juli verwijderd zijn.
Dat is met opzet: het is archief.

> **De Action draait op onderdelen die uitgefaseerd worden.** Bij elke run
> komt de waarschuwing dat `actions/checkout@v4` en `supabase/setup-cli@v1`
> voor Node.js 20 gebouwd zijn en nu gedwongen op Node.js 24 draaien. Het
> werkt, maar op een dag stopt GitHub met dat opvangen en dan faalt deze
> workflow.
>
> Dat is geen storing van vandaag, maar wel een die stil kan verlopen: de
> backup van de Edge Functions stopt dan met bijwerken zonder dat er iets
> misgaat aan de kant die je gebruikt. Merkbaar aan de commitdatum van
> `functies-overzicht.json`: staat die er meer dan een week op, dan draait
> hij niet meer.

### Opruimpunt 18 en de hermeting van punt 9

Zie de opruimlijst. Punt 18 is gebouwd en bewezen, punt 9 is herschreven
omdat de oude schatting er een factor acht naast zat.

### Twee correcties op eerdere metingen van vandaag

**Punt 11 stond al afgestreept.** Bij het opsommen van de openstaande
punten is die ten onrechte als open geteld. Oorzaak: er staan twee
genummerde lijsten in dit document met allebei een punt 11, de opruimlijst
en het herbouwdraaiboek in 4.8. Een zoekopdracht op regelbegin pakt ze
allebei.

**De Action in `ernes-edge-functions` ruimt niet op.** Eerder op de dag
was de conclusie dat hij dat wel deed, op grond van drie ontbrekende
mappen. Dat was te snel: die drie waren op 27 juli met de hand verwijderd.
Rechtgezet door de Action met de hand te starten; de map bleef staan.

### Een testvorm die vandaag twee keer nodig was

> **Een test die alleen bevestigend kan uitvallen, bewijst niets.**
>
> Bij punt 18 stonden na de statuswisseling alle drie de taken op dezelfde
> dag gepland. Dat is precies wat `DO UPDATE` óók zou opleveren, dus het
> scherm kon het verschil niet tonen. Beslist op de kolom `bijgewerkt`.
>
> Bij `offerte-herinnering` staat in de logs alleen `booted` en
> `shutdown`. Nul mails en tien mails zien er identiek uit. Die functie
> heeft geen rapportregel zoals `taken-mail-melding` er sinds vandaag een
> heeft, en daarom is "testen of hij werkt" met de huidige code niet te
> beantwoorden.
>
> Vraag bij elke controle: **welke uitkomst zou deze test laten mislukken?**
> Is daar geen antwoord op, dan meet de test niets.

### Wat `offerte-herinnering` wel doet

Gemeten op 2 augustus uit de Logs: gedraaid op 29, 30 en 31 juli, steeds
om 08:30 lokale tijd en drie minuten later klaar. De cron
`offerte-opvolging-werkdagen` komt dus aan. 1 en 2 augustus ontbreken en
dat klopt, die cron draait alleen op werkdagen.

Die looptijd van drie minuten is lang voor een functie die niets doet, wat
suggereert dat er wel degelijk gewerkt wordt. **Dat vermoeden is later op
de dag weerlegd, zie hieronder.**

> **En de aflezing zelf deugde ook niet. Gemeten op 3 augustus 2026:** de
> afstand tussen `booted` en `shutdown` is niet de looptijd maar de
> leegloop-afsluiting, en die is min of meer vast op ruim drie minuten. Het
> werk duurde 941 ms. Uit die drie minuten viel dus niets af te leiden, niet
> in de ene en niet in de andere richting. Zie 3 augustus 2026.

### De opvolgautomaat had nog nooit iets te doen gehad

**De uitkomst eerst.** Er was niets stuk. De automaat is gebouwd op 25 juli
en 25 juli was de eerste vakantiedag. Sindsdien is er geen enkele offerte
via de app verstuurd, dus `gemaild_op` was nergens gezet en de selectie van
`offerte-herinnering` leverde elke ochtend nul rijen op.

**Hoe het eruitzag onderweg.** Van de 31 accorderingen had er geen enkele
een `gemaild_op`, en alle vier de opvolgstempels stonden op nul. Dat leest
als een kapotte keten. De broncode van `offerte-verzenden` bleek in orde:
het stempelblok staat erin, met foutafhandeling en een `stempel`-veld in
het antwoord. Toen bleef alleen over dat de functie nooit was aangeroepen,
en dat klopte.

> **De verklaring stond niet in de database maar in de agenda.** Dit is de
> tegenhanger van "nooit bouwen op een ongestelde diagnose": er was hier
> bijna een reparatie gebouwd voor iets dat niet stuk was. Vraag bij een
> keten die overal nul toont eerst of er ooit iets ingegaan is, voordat je
> uitzoekt waar het blijft steken.

### `offerte-herinnering` v4.40.0: rapport in de logs

De functie gaf haar rapport alleen terug in het antwoord op de aanroep, en
de cron gooit dat antwoord weg. In de Logs stond niets anders dan `booted`
en `shutdown`. Een dag met nul mails en een dag met tien mails zagen er
identiek uit.

Nu gaat er aan het eind van elke ronde één regel naar de Logs, ook bij nul
en ook bij een droogloop, plus elke handeling apart zodat achteraf te zien
is wélke offerte het betrof. Het rapport telt ook per poort hoeveel er
afvielen.

**Het onderscheid dat ertoe doet:**

| uitkomst | betekenis |
|---|---|
| `bekeken: 0` | geen offerte via de app verstuurd. Niets te doen, geen storing |
| `bekeken: 9, gedaan: 0` | er staan er open, maar vandaag was niets aan de beurt |
| `mislukt > 0` | hier moet naar gekeken worden |

Zonder dat onderscheid lijkt een stilstaande automaat op een rustige dag.
`maakTaak` geeft sindsdien ook terug of de taak al bestond, anders lijkt
een ronde waarin niets nieuws ontstond op een geslaagde ronde.

### De kale nabeltaak uit `offerte_taken_sync` gehaald

Bij het testen bleek dat twee systemen allebei een nabeltaak maakten:

| bron | `bron_kenmerk` | inhoud |
|---|---|---|
| trigger `offerte_taken_sync`, blok C | `nabellen` | kaal |
| Edge Function `offerte-herinnering` | `opvolg-bel` | belscript, telefoonnummer, klantgegevens |

Dubbel werk in de lijst van Maud. De kale is weggehaald uit blok C, zie
`sql/offerte_taken_sync_v2.sql`.

**Waarom dat kan zonder een gat te schieten.** `offerte-herinnering` maakt
zijn taak alleen als `gemaild_op` gevuld is, en dat gebeurt uitsluitend bij
mailen via de knop in de app. Gian bevestigde dat offertes altijd zo de
deur uit gaan; met de hand op verzonden zetten gebeurt niet. **Verandert
dat ooit, dan krijgt zo'n offerte geen nabeltaak meer en moet dit terug.**

Gemeten dat de volgorde klopt: `index.html` regel 20471 wacht op
`_offerteVerzendCall` en zet daarna pas de status op verzonden. Op het
moment dat de trigger vuurt staat `gemaild_op` dus al in de database. Dat
maakte een variant mogelijk waarin de trigger in `offerte_accorderingen`
kijkt, maar die is niet gebouwd: bij "ik mail altijd via de app" is
weghalen eenvoudiger en beter te begrijpen.

De regels die een bestaande `nabellen`-taak laten vervallen bij een
statuswisseling blijven staan; er lagen er nog vijf van vóór deze
wijziging. Er komt een opruimbestand dat een kale nabeltaak aanpakt
alléén als er voor dezelfde calculatie een `opvolg-bel`-taak bestaat: beter
een taak zonder belscript dan helemaal geen nabellen.

> **Op 3 augustus 2026 is dat `sql/nabeltaken_dubbel_opruimen.sql`
> geworden, en het zet de rij op `vervallen` in plaats van hem te
> verwijderen.** Reden: `offerte_taken_sync` gebruikt nergens een DELETE,
> alles gaat via `status = 'vervallen'`. Weggooien zou hier de enige
> uitzondering zijn. Het eerder genoemde `sql/nabeltaken_opruimen.sql`
> bestaat niet en moet niet gezocht worden.

### De testofferte van 2 augustus

Er staat een testofferte open, gemaild naar `gian@ernes.nl`. Die is het
eerste echte geval voor de opvolgautomaat sinds hij bestaat.

**Wat er op 3 augustus na 08:30 moet gebeuren:**

1. `offerte-herinnering` maakt de `opvolg-bel`-taak met belscript
2. In de Logs staat `bekeken: 1, gedaan: 1, beltaken: 1`
3. Er komt een mail op `info@` met onderwerp "Offerte-opvolging 2026-08-03"
4. Daarna kan blok B van `sql/nabeltaken_opruimen.sql` de dubbele opruimen

Gebeurt dat niet, dan is er wél iets aan de hand en is dat voor het eerst
vast te stellen.

De vier overige kale nabeltaken horen bij offertes van vóór de vakantie die
inmiddels verlopen zijn. Die moeten met de hand beoordeeld worden; er komt
nooit een tegenhanger bij, want die offertes hebben geen `gemaild_op`.

## Wat er op 3 augustus 2026 gedaan is

Een dag van meten. Er is één ding gebouwd en één ding gesloten, en dat
laatste was de belangrijkste uitkomst.

### De opvolgautomaat werkt, voor het eerst bewezen

De testofferte van 2 augustus is om 06:30 UTC opgepakt. Alle vier de
verwachtingen van gisteren zijn uitgekomen.

| wat | uitkomst |
|---|---|
| Logs | `bekeken: 1, gedaan: 1, beltaken: 1, beltaak_bestond_al: 0, mislukt: 0, duur_ms: 941` |
| mail op `info@` | 08:30, onderwerp "Offerte-opvolging 2026-08-03" |
| `gemaild_op` | 2026-08-02 15:16:26 |
| `beltaak_op` | 2026-08-03 06:30:03.925 |
| de taak | `opvolg-bel` bij Maud, met belscript, telefoon 045321471, geldig tot 16 augustus |

`herinnering_op`, `verlopen_mail_op` en `afsluittaak_op` staan leeg en dat
klopt: die stappen komen op 9 en 26 augustus en 5 september. De keten loopt
dus van de knop in de app tot de stempel terug in de database.

`offerte-herinnering` v4.40.0 stond al gedeployed. De rapportregel is
precies waarvoor hij gebouwd is: zonder die regel was deze ochtend niet van
een lege ochtend te onderscheiden geweest.

### Vals signaal: `booted` tot `shutdown` is niet de looptijd

| moment | tijd |
|---|---|
| booted | 06:30:03.255 |
| rapportregel | 06:30:04.318 |
| shutdown | 06:33:23.265 |

Het werk duurde 941 ms. Daarna stond de functie 199 seconden niets te doen
tot Supabase hem afsloot. **Die afstand is min of meer vast.** Op 29 tot 31
juli deed de functie helemaal niets en zag dat er in de Logs identiek uit.

Dit hoort in het rijtje naast de groene cron-indicator en de `net.http_post`
die altijd na vijf seconden afbreekt: **een aflezing die er betekenisvol
uitziet en het niet is.** De passage bij 2 augustus is hierop gecorrigeerd.

### `offerte_taken_sync` v3: het gat dat v2 achterliet

v2 haalde op 2 augustus de kale nabeltaak uit blok C, omdat
`offerte-herinnering` diezelfde taak al maakt met bron_kenmerk
`opvolg-bel`. Wat daarbij is blijven liggen: de plekken die een nabeltaak
laten **vervallen** noemden alleen `nabellen`. De nieuwe taak heet anders en
bleef dus staan.

**Gevolg:** zet je een calculatie op geaccepteerd of verloren, dan bleef de
beltaak met belscript in de lijst van Maud staan. Zij zou een klant nabellen
over een offerte die al binnen was. In Gians woorden: dat mag nooit
gebeuren, dat is slecht voor het zelfvertrouwen van Maud en de klant vindt
het gegarandeerd slordig.

v3 voegt `opvolg-bel` toe op twee plekken: het terugweg-blok en blok D.
`sql/offerte_taken_sync_v3.sql`. De DELETE-tak hoefde niet: die gaat op
`bron` en `bron_ref` zonder kenmerk en pakte `opvolg-bel` al mee.

> **Dit raakt ook het geval waarin de klant zelf op akkoord klikt.**
> Aanvankelijk was onzeker of `offerte-accord` de status van de calculatie
> meezet of alleen die van de accordering. Beslist zonder de Edge Function
> te lezen: het dashboard groepeert op `c.status`, dus op het statusveld van
> de calculatie zelf (`index.html` regel 19370 en 19676). Ziet Gian hem
> onder Geaccepteerd staan, dan stáát `calculaties.status` op geaccepteerd
> en vuurt de trigger. Een waarneming uit het gebruik werd zo een meting.

### De dubbele nabeltaak opgeruimd

Uit de overgang stond één dubbele: de testofferte kreeg op 2 augustus nog
een kale `nabellen` van de oude trigger en op 3 augustus een `opvolg-bel`
van de Edge Function. Eerst een droogloop (één rij, zoals voorspeld), toen
de wijziging.

`sql/nabeltaken_dubbel_opruimen.sql` zet zo'n rij op `vervallen` en
verwijdert hem niet. Reden: `offerte_taken_sync` gebruikt nergens een
DELETE.

Stand na afloop: `nabellen` vier vervallen en één afgevinkt, nul open.
`opvolg-bel` één open. Maud heeft nog exact één nabeltaak en dat is die met
het belscript.

De controle op zwevende beltaken bij offertes die al binnen of verloren zijn
gaf nul rijen. v3 is dus zuiver preventief.

### `taken-mail-melding` v2 na een etmaal

`mislukt` en `overgeslagen` staan op nul. Iedereen met een mailadres heeft
alles ontvangen: bjorn 9, jens 4, max 9, geen enkele lege `mail_op`.

Twee dingen die de meting opleverde en die geen storing zijn:

**De acht piep-taken van Gian zonder `mail_op` zijn allemaal vóór hun
piep-tijd afgevinkt.** Acht van acht, allemaal van vóór de uitrol van v2.
Bijvoorbeeld "accord-pdf opnemen in de nachtelijke backup": piep stond op 31
juli 06:50, afgevinkt op 30 juli 22:01.

> **Leesregel die daaruit volgt: afvinken zet `voltooid_op` en laat
> `status` op `actueel` staan.** Wie op `status` afgaat om te zien of een
> taak nog openstaat, leest het verkeerd. Dat raakt elke toekomstige trigger
> op `taken`: die moet `NEW.voltooid_op is null` in zijn voorwaarde krijgen.

**De teller `gevonden` is bedorven.** Maud heeft met opzet geen mailadres.
v2 zet dan geen `mail_op`, dus haar taken worden elke twee minuten opnieuw
gevonden, voor altijd. De oude versie stempelde ze wel af, vandaar dat er
twaalf taken van Maud **met** `mail_op` staan en twee zonder. Die teller
loopt dus op met elke taak die Maud ooit krijgt en is geen maat meer voor
werk.

### Nog een vals signaal: de bulkactie van 15 juli

Bij het analyseren van de meldingsgeschiedenis leken vijftien taken een
enorme vertraging te hebben. Ze hebben alle vijftien exact dezelfde
`mail_op`: `2026-07-15 09:49:32.756111`. Dat is één keer een stapel oude
rijen afstempelen, geen vijftien verzendingen. **Wie de
meldingsgeschiedenis analyseert moet die groep apart zetten.**

### Vier tegenstrijdige accorderingen, verklaard

Er stonden vier gevallen waar de accordeer-status niet strookte met de
status van de calculatie: drie keer akkoord bij een verloren calculatie, één
keer afgekeurd bij een geaccepteerde. Dat zou betekenen dat er een pad is
waarlangs een echt akkoord op verloren eindigt, en dan zou v3 een beltaak
laten vervallen die je wilde houden.

Het waren testritten van Gian zelf uit juni, met klantnamen Gian, Gian Ernes
en Gian Nacken. Drie ervan op dezelfde calculatie binnen anderhalf uur op 13
juni, de dag dat de accordeerlink live ging. Geen probleem, en het bezwaar
tegen v3 verviel daarmee.

### Opruimpunt 6 gesloten, punt 21 gehalveerd

Zie de opruimlijst voor beide. Kort: punt 6 loste een probleem op dat niet
bestaat, en punt 21 verliest daarmee zijn beste moment en wordt tot één
hernoeming teruggebracht.

### Werkwijze, twee dingen om te onthouden

**Een voorspelling is geen meting.** De controleregel onder v3 zou "3" geven
en gaf "7". `pg_get_functiondef` telt ook commentaar mee, en er stond vijf
keer `opvolg-bel` in de toelichting naast twee keer in de code. Het getal 3
was opgeschreven zonder te tellen. De vervangende controle zoekt de exacte
codetekst van beide regels en geeft twee keer "ja".

**Punt 21 is naar een verse chat gegaan.** Deze chat had al gebouwd en
geleverd, en punt 21 is een nieuw bouwwerk in een ander deel van het
systeem. Er is een overdrachtsbriefing meegegeven.

### Punt 21 uitgevoerd: `taak-melding-mail` heet nu `taak-afvinkmelding`

Gedaan in een verse chat, dezelfde dag. De volgorde en de metingen staan
bij opruimpunt 21. Wat hier hoort is wat het opleverde buiten de naam om.

**Het archief dekt minder dan het lijkt.** De besloten repo
`ernes-edge-functions` heeft nooit een map voor `taak-melding-mail`
gehad: de wekelijkse ophaalactie van 2 augustus draaide voordat die
functie bestond. Hetzelfde geldt nu voor `taak-afvinkmelding`, tot de
eerstvolgende actie. In de hoofdmap van die repo staan bovendien nog
zips van vier functies die allang uit Supabase weg zijn: `taken-agenda`,
`taken-meldingen`, `yoobi-kijkglas` en `yoobi-project-probe`. Het archief
mist dus nieuwe functies en bewaart oude die niet meer bestaan. Wie erop
vertrouwt bij een herbouw krijgt een systeem van vorige week. Opgenomen
als opruimpunt 22.

**Dezelfde meetfout twee keer op een dag.** De controlequery van blok D
zocht op de kale tekst `taak-melding-mail` in `prosrc`, en vond daarmee
de commentaarregel die diezelfde SQL er zelf in had gezet. Uitkomst: twee
keer `true`, wat eruitzag als een halve omzetting terwijl er niets mis
was. Dat is precies de fout die die ochtend al was opgeschreven onder
"Een voorspelling is geen meting", toen met `pg_get_functiondef`. De les
is niet dat er beter opgelet moet worden maar dit: **een controle die
tekst zoekt moet zoeken op iets dat alleen in de code kan voorkomen en
niet in de toelichting.** Hier werd dat `functions/v1/taak-afvinkmelding`,
met het pad ervoor.

---

## Wat er op 9 augustus 2026 gedaan is

### Agendakoppeling: v4 schrijft naar de database

`opname-boekingen` is van v3 (alleen lezen) naar v4 gegaan en schrijft
nu op verzoek naar de tabel `opname_boekingen`. Gedrag en mengregels
staan in 3.2. Het bewijs is in drie stappen geleverd: een droogloop
meldde 30 nieuw bij een lege tabel, de schrijfrun schreef er 30, en een
tweede droogloop meldde 30 ongewijzigd en 0 te schrijven. Die laatste
stap bewijst ook de tijdvergelijking: Google levert tijden met
milliseconden en een Z, de database geeft ze terug als +00, en de
vergelijking kijkt daarom naar het tijdstip en niet naar de tekst.

Stand van de tabel na de eerste vulling: 30 rijen, 26 confirmed, 4
cancelled, 2 zelf geboekt, alle vier de appkolommen leeg en geen enkele
rij zonder `eerste_created`.

Twee mengregels zijn op 9 augustus bewust aangescherpt ten opzichte van
het plan van de dag ervoor: de oudste `eerste_created` wint (anders
schuift het aanvraagmoment mee met het venster van 180 dagen) en
gevulde klant- en adresvelden worden nooit leeggemaakt door een lege
nieuwe waarde (anders wist een PDOK-storing goede adressen).

Bestanden van vandaag: `opname-boekingen-v4.ts` (39.153 bytes),
`2026-08-09_test_v4_sync.sql` en `2026-08-09_cron_opname_boekingen.sql`.

### Cronjob erbij: `opname-boekingen-dagelijks`

Elke dag om 03:45 UTC, dus 05:45 zomertijd en 04:45 wintertijd, roept
hij de functie aan met `?schrijf=1`. Aangemaakt met
`2026-08-09_cron_opname_boekingen.sql`. De sleutel staat bewust leesbaar
in de opdracht, zie de toelichting in 2.4.

### Getallen die niet sporen

In 1.2 stond 19 Edge Functions, geteld op 2 augustus, terwijl 3.2 op 3
augustus op vijftien uitkwam. Dat verschil van vier is nooit verklaard
en staat nu in 1.2 als controleerpunt: de functielijst in Studio
natellen beslist het. Verder telde dit bestand vandaag vijftien
markeringen, zestien met het nieuwe punt erbij, terwijl de lijst
achterin negen zei; dat getal is bijgewerkt naar de telling van vandaag.

### Het boekingenblokje is dezelfde dag gebouwd: v4.40.0 tot en met v4.40.2

De rijbeveiliging op `opname_boekingen` is eerst gemeten: huispatroon,
identiek aan `calculaties`, dus geen policywerk nodig. Daarna is het
blokje op het dashboard gebouwd met de knoppen Calculatie aanmaken en
Wegtikken, zie de CHANGELOG. Twee praktijkrondes dezelfde avond:
v4.40.1 vult de deadline (opname plus veertien dagen, de bestaande
autovulregel) en v4.40.2 volgt de naamconventie met de werksoort uit
het boekingsformulier zelf, gemeten uit de notities van alle dertig
boekingen.

### Nog te doen op dit spoor

- de eenmalige opruimronde: de oude boekingen in het blokje wegtikken
- v4 archiveren in `ernes-edge-functions`; de wekelijkse ophaalactie
  neemt hem bij de eerstvolgende run ook vanzelf mee, zie opruimpunt 22
- morgenochtend na 05:45 blok 5 van
  `2026-08-09_cron_opname_boekingen.sql` draaien om de eerste
  nachtelijke run te controleren

## Wat er op 12 augustus 2026 gedaan is

### De eerste echte herinnering is verstuurd, en de zin erin was fout

Op maandag 10 augustus om 08:30 stuurde `offerte-herinnering` voor het
eerst uit zichzelf een herinneringsmail, op de testofferte die op 2
augustus was gemaild (beide tijdstippen gemeten in
`offerte_accorderingen`). De automaat werkt dus van kop tot staart:
cron, poorten, venster, mail, stempel. De reparatie hieronder is twee
dagen later, op 12 augustus, gebouwd.

De zin in die mail was alleen niet goed: "Enige tijd geleden stuurden
wij u onze offerte voor Testen taken als gevolg van uitbrengen
offerte ." De functie plakte `calculaties.naam` letterlijk in de
lopende zin. De spatie voor de punt kwam niet uit het sjabloon maar uit
een naspatie in de opgeslagen naam, gemeten in de broncode: daar staat
geen spatie. De testquery van 12 augustus toonde de naspatie daarna
tussen haken in de opgeslagen naam. Het echte probleem is groter dan de testnaam: de
projectnaam volgt de conventie Achternaam | werksoort, dus een echte
klant zou "onze offerte voor Duvekot | Buitenwerk" lezen, met de eigen
achternaam erin. De projectnaam stond bovendien ook in de
onderwerpregels van beide klantmails en in de gesproken openingszin van
het belscript.

### `offerte-herinnering` v4.41.0: werksoort in de klantmails

Nieuwe helper `werksoortKlanttaal` leest het deel achter de streep van
de projectnaam en vertaalt naar klanttaal: Buitenwerk wordt "het
buitenschilderwerk", Binnenwerk "het binnenschilderwerk", Binnen- en
buitenwerk "het binnen- en buitenschilderwerk". Herkenning op de
woorden binnen en buiten, hetzelfde principe als `_opnameWerksoort` in
de app. Geen streep of niets herkenbaars, dan valt de zin terug op kaal
"onze offerte" en klopt hij nog steeds. Er wordt bewust niet vóór de
streep gezocht: daar staat de achternaam, en een naam als Buitenhuis
zou anders vals als buitenwerk herkend worden.

De onderwerpregels gebruiken nu het offertenummer: "Herinnering offerte
26-012" en "Offerte 26-012 is verlopen", met een nette kale variant als
het nummer ontbreekt. De gesproken zin van het belscript zegt "voor het
buitenschilderwerk" met terugval "uw schilderwerk". Intern verandert er
niets: taakonderwerpen, de regel Project: in de notitie, logregels en
het interne seintje behouden de volledige projectnaam, want daar moet
je hem juist wél zien.

Getest buiten de echte omgeving: esbuild-transpilatie plus node-parse,
en logische tests op `werksoortKlanttaal`, beide mails en het belscript
(zestien gevallen, waaronder de testnaam zonder streep, een achternaam
met buiten erin en naspaties). De echte-omgevingstest is dezelfde avond gedaan met
`2026-08-12_test_herinnering_v4.41.0.sql`: na deploy van v4.41.0 de
stempel `herinnering_op` teruggezet en de ronde met de hand gedraaid
via de cronopdracht uit `cron.job`. De mail van 22:38 had de kale
terugvalzin zonder projectnaam en zonder spatie voor de punt, als
onderwerp "Herinnering offerte 1111-11" met het nummer uit de
snapshot, en het interne seintje behield de projectnaam. Precies het
ontworpen gedrag, op alle drie de paden.

Bestanden van vandaag: `offerte-herinnering-v4.41.0.ts` en
`2026-08-12_test_herinnering_v4.41.0.sql`.

### Nog te doen op dit spoor

- blok 3 van het testbestand draaien: `herinnering_op` moet weer
  gevuld zijn. De functie controleert die update zelf niet op fouten
  en de stempel is de rem tegen een herhaalmail de volgende ochtend
- `offerte-herinnering-v4.41.0.ts` archiveren in `ernes-edge-functions`


## Wat er op 13 augustus 2026 gedaan is

Twee sporen op een dag. In de ochtend is de vastgelopen takensync
herbouwd, in de middag hebben de Yoobi-taken in de app een tweede regel
gekregen met de naam van het project waar ze bij horen. Vier
functieversies passeerden: `2026-08-13` (de herbouw), `b` en `c` (twee
meetversies die samen een paar uur geleefd hebben) en `d` (de
blijvende). De takenapp ging van v0.16.1 naar v0.16.4.

### De takensync liep vast en is herbouwd

**De storing.** De knop deed niets meer en de stand bleef op `bezig`
hangen. Twee oorzaken, beide gemeten in het logboek. Yoobi gaf een 429
op de token-endpoint: de functie vroeg per brok een nieuw token, zes
binnen een minuut, in de nasleep van een DDoS-aanval die Yoobi zelf
gemeld heeft. En de functie kende geen weg terug uit fase `bezig`, dus
een fout liet de app eeuwig wachten op een `idle` die niet kwam. De
stilte sinds 22 juli had een simpeler verklaring: vakantie. De sync
heeft geen cronjob en draait alleen op de knop.

**Uitgerold.** `sync_state` kreeg de kolommen `fouten_ronde` en
`geschreven_ronde` en de controle `sync_state_fase_geldig` (idle,
bezig, mislukt). De functie werd versie `2026-08-13`, met acht
wijzigingen: een token per ronde in plaats van per brok; fouten per
klant worden geteld en gelogd met statuscode, de eerste vijf volledige
teksten en de snelheidskoppen van Yoobi; vier tellers voor wat er
afvalt (uitgevoerd, geannuleerd, ruis, zonder id); de opruimregel
kreeg vier sloten, waaronder een filter `bron=eq.yoobi` dat los staat
van de trigger `bescherm_eigen`; een fout zet de stand op `mislukt`;
het ketenslot weigert nu echt, met een 409, en interne aanroepen gaan
er met `?intern=1` langs; bij een 429 stopt hij zonder aan te dringen;
en `BATCH` ging van 5 naar 2 met `PAUZE_MS` op 300, beide AANNAME want
Yoobi heeft geen limieten opgegeven. `taken.html` v0.16.2 en v0.16.3
herkennen de fase `mislukt`, tonen een 409 als uitleg in plaats van
als storing, en volgen een ronde tot twintig minuten met een
stilstandsmelder na vier minuten zonder beweging.

**De eerste geslaagde ronde, gemeten.** 11:09:30 tot 11:15:46 lokale
tijd, een druk op de knop: 812 klanten in zes brokken, nul fouten, 91
taken weggeschreven, opruimen liep met alle vier de sloten open en
verwijderde er drie. Daarmee is ook het losse eindje van 31 juli
dicht: de offerte-taken en de todo-spiegel hebben een volledige ronde
met opruimbeurt overleefd. De reparatie van `bescherm_eigen` is in
productie bewezen, niet alleen teruggelezen.

**Wat niet bewezen is.** Of de nul fouten aan de rustiger instellingen
ligt of aan herstel bij Yoobi: beide veranderden tegelijk. Het strenge
pad van de opruimregel, een ronde met fouten, is alleen in de code
gelezen. En de vraag aan Vincent Egt over de snelheidslimieten is
bewust uitgesteld tot Yoobi op adem is.

### Taken tonen nu het werk: de projectnaam uit Yoobi

**De aanleiding.** Een Yoobi-taak toonde wel de klant maar niet het
werk. Bij een klant met meerdere werken zegt "Francot laten weten
wanneer we het werk hebben ingepland" te weinig.

**De metingen die de richting omgooiden.** Het oorspronkelijke plan
was een kolom verkoopnaam, op basis van een enkele gemeten taak waarin
`crmsalename` gevuld was en `projectid` leeg. De telling over alle 86
weggeschreven open taken (meetversie `b`) draaide dat om: 1 met
verkoopnaam, 1 met verkoopcode, 78 met `projectid`. Die ene taak bleek
een uitgevoerde offertemailtaak uit 2021 en daarmee de uitzondering.
De projectmeting (meetversie `c`) maakte de rest hard: de ongefilterde
projectenlijst werkt, 1703 projecten over negen pagina's van
tweehonderd waarvan maar 180 actief, gesloten projecten doen mee, elk
project draagt zowel de GUID `projectid` als `name`, en alle 64 unieke
taak-ids werden in `projectAllCodes` teruggevonden. De acht taken
zonder `projectid` zijn werk dat nog geen project is: offertes
uitbrengen, onderhoudsplannen opstellen. Daar zegt het onderwerp zelf
al waar het over gaat.

**De bouw, drie lagen.**

1. Kolom `projectnaam` (text, nullable) op `taken`, met kolomcommentaar
   (`laag1_projectnaam_taken.sql`).
2. De bevriezing `taken_bevries_yoobi` telt nu dertien velden:
   `projectnaam` erbij, zodat het veld in de app alleen-lezen is zoals
   alle andere Yoobi-velden (`laag1b_bevriezing_projectnaam.sql`).
3. Functieversie `2026-08-13d`: bij de start van elke ronde haalt de
   sync de negen pagina's van de ongefilterde projectenlijst op, met
   de gewone adempauze ertussen, en bouwt een kaart van projectid naar
   naam. Elke weggeschreven taak krijgt `projectnaam` mee. Mislukt de
   kaart, dan draait de ronde door en wordt de kolom die ronde niet
   meegestuurd, zodat eerder gevulde namen nooit door leegte
   overschreven worden. Alleen een 429 op de kaart stopt de ronde, net
   als bij de klanten. Het rapport kreeg de velden `projectkaart` en
   `metProjectnaamDitBrok`, en beide tijdelijke metingen zijn eruit.
   `taken.html` v0.16.4 toont de volledige projectnaam als grijze
   tweede regel onder de titel, alleen als hij gevuld is. Het
   detailscherm is bewust nog niet meegegaan.

**Bewezen.** De leesquery na de eerste ronde met `d`: 86 open
Yoobi-taken, 78 met projectnaam, exact de meting. De schermfoto toont
de regels live, en twee taken van dezelfde klant laten nu in een
oogopslag zien dat ze over hetzelfde balkon gaan.

**Bijvangst.**

- In de voorbeeldenlijst van de telling stonden drie vrijwel gelijke
  Schiffelers-taken "inplannen + laten weten". Dat oogt als dubbel
  aangemaakt in Yoobi en is met de hand op te ruimen.
- Studio toont bij meerdere statements in een run alleen de laatste
  uitkomst. SQL-bestanden krijgen voortaan een statement per blok.
- De aanname dat pagina 2 tot en met 9 van de projectenlijst dezelfde
  vorm hebben als de gemeten pagina 1 is uitgekomen, anders had de
  leesquery geen 78 laten zien.

### Nog open op dit spoor

- De snelheidsinstellingen staan mogelijk te voorzichtig: een ronde
  duurt ruim zes minuten waar hij eerder anderhalve deed. Pas
  bijstellen op de snelheidskoppen uit het rapport, niet op gevoel.
- Het detailscherm van een taak toont de projectnaam nog niet.
- `yoobi-taken-sync` versie `2026-08-13d` gaat dinsdag met de
  wekelijkse ronde mee naar `ernes-edge-functions`.

## Wat er op 25 augustus 2026 gedaan is

Schilders Calc ging van v4.42.0 naar **v4.43.0**. Eén wijziging aan de
databank, twee kolommen op een bestaande tabel. Geen nieuwe tabel, geen
opslagbak, geen Edge Function, geen cronjob, geen policywerk.

### Twee kolommen op `calculaties`

| Kolom | Type | Leeg toegestaan | Waarvoor |
|---|---|---|---|
| `arch_documenten_op` | `timestamptz` | ja | wanneer de documenten van deze calculatie als gearchiveerd zijn gemarkeerd |
| `arch_getekend_op` | `timestamptz` | ja | wanneer de getekende offerte als gearchiveerd is gemarkeerd |

Aangelegd met `2026-08-24_v4.43.0_archiveer_markeringen.sql`, idempotent
via `add column if not exists`, gevalideerd met pglast v8.4 (5
statements, geen destructieve operatie) en door Gian gedraaid en
bevestigd op 25 augustus.

**Rechten.** Er is geen policy- of grantwijziging gedaan. Dat het zonder
kan is bevestigd doordat een gezette markering een herlaadslag overleeft;
was dat niet zo geweest, dan waren het kolom-grants in plaats van
tabel-grants.

### Hoe ze gevuld worden

Uitsluitend met een gerichte update van alleen het betreffende veld,
nooit via `_mapCalcHeaderToDB`. Dat is dezelfde afspraak als bij
`craft_geexporteerd_op` en `offerte_config`, en om dezelfde reden: een
gewone header-save schrijft alle gemapte velden terug, dus een oud
clientobject in een tweede tabblad zou een verse markering wissen.

Twee wegen naar binnen. Automatisch aan het einde van een **voltooide**
archiveer-reeks, waarbij de inhoud van de wachtrij bepaalt welke van de
twee valt: alleen `geaccordeerd` geeft alleen `arch_getekend_op`, alleen
andere types geven alleen `arch_documenten_op`, allebei geeft beide.
Halverwege stoppen stempelt niet. En met de hand vanuit de kolom
`Archief` op het dashboard, in beide richtingen, altijd achter een
bevestiging.

### Wat deze kolommen niet zijn

**Ze bewijzen niet dat er een bestand in de projectmap staat.** De app
weet alleen dat de PDF is aangemaakt en aan de browser is aangeboden.
Zeven van de negen documenttypes lopen via `window.print()`, en
`afterprint` vuurt daar ook af wanneer het printvenster wordt
geannuleerd. Negen keer Annuleren levert dus evengoed een markering op.
Dat is gemeten in v4.42.0 op regel 12365, waar dat gedrag ook letterlijk
in het commentaar staat, en het is bewust geaccepteerd. Wie deze
kolommen ooit voor een controle of een rapportage wil gebruiken moet dat
weten: het is een geheugensteun, geen registratie.

Daar komt bij dat elke markering met de hand weg te halen is. Er is geen
logboek van wie hem gezet of gewist heeft.

### Nog open op dit spoor

- De markeringen zijn niet sorteerbaar en er is geen filter "toon alleen
  nog niet gearchiveerd". Bewust buiten deze bouw gehouden om de
  comparator niet met de `colspan`-wijziging te mengen.
- Een teller in de statuskop, in de trant van "3 van de 10 nog niet
  gearchiveerd", is nu bijna gratis en waarschijnlijk nuttiger dan de
  losse tekens scannen. Niet gebouwd.
- Of de kolom op de iPad in staande stand niet te veel ruimte van Totaal
  afsnoept is **[TE CONTROLEREN]** op het apparaat zelf.

## Wat er op 28 augustus 2026 aan het eind van de dag gedaan is (v4.47.0)

Drie correcties op de bijlage. **Geen SQL.**

### Het naamconflict op .stem

**GEMETEN in v4.46.0.** Twee CSS-regels binnen de `.ob`-scope gebruiken
dezelfde klassenaam:

| Regel | Selector | Waarvoor |
|---|---|---|
| 11464 | `.ob .tl-card .stem` | steeltje onder een tijdlijn-label |
| 11513 | `.ob .stem` | stemmingsblok op de VvE-besluitpagina (v4.7.7) |

Specificiteit beslist **per eigenschap**, niet per regel. De tl-regel wint op
`width` en `height`, maar `padding:14px 16px`, `border:1px` en
`border-radius:4px` staan alleen in de besluitpagina-regel en worden dus
toegepast. Uitkomst: 1,5 + 32 + 2 = **35,5 pixels breed** en 108 + 28 + 2 =
**138 pixels hoog**, met oranje vulling over de hele padding-box.

Het steeltje zag er daardoor uit als een staaf, en dan verwacht een lezer dat
de hoogte iets betekent. Dat doet ze niet: `hi` en `lo` wisselen elkaar af om
labels uit elkaar te houden. **Geen euroschaal aangelegd** maar het lijntje
teruggebracht, met een bolletje op het uiteinde. Steel hernoemd naar
`tl-stem`, bolletje `tl-pin` van 7 pixels, hoogtes 101 en 45 zodat de totale
lengte gelijk blijft aan de oude 108 en 52.

**Zat er sinds v4.7.7 in en raakte beide bijlagevarianten.** Verzonden stukken
blijven ongemoeid, conform het besluit van deze ochtend.

**Les:** een klassenaam als `.stem` binnen een gedeelde scope is een valstrik.
Bij nieuwe opmaak in `.ob` altijd prefixen naar het blok waar hij bij hoort.

### De tabel onder het voorfinancieringsbeeld

De kolom *uitgevoerd* is cumulatief. In een jaar zonder beurt stond daardoor
hetzelfde bedrag als het jaar ervoor, en dat leest voor een klant alsof er dat
jaar ook iets is gedaan. Per-jaar tonen is overwogen maar breekt het
narekenen, want dan sluit geen enkele rij meer op het verschil.

**Opgelost door de tabel de beurten te laten volgen in plaats van de jaren:**
alleen rijen waarin een beurt valt, plus de slotrij. Cumulatief blijft het,
maar de herhaling is weg omdat elk beurtjaar een ander bedrag heeft. Op een
plan met vier beurten over tien jaar gaat de tabel van tien rijen naar vijf.
Verschilkolom vervallen; dat lees je aan het beeld af.

Nieuw veld `beurt` per meetrij uit `_ohpVoorfinanciering`.

### Klusjes

Verboden woord in klantteksten. Stond twee keer in `leadHtml`, in beide
takken. Vervangen door *handelingen*, wat de garantietekst al gebruikte. De
vermelding in de versiegeschiedenis blijft staan als historische tekst.

## Wat er op 28 augustus 2026 laat in de middag gedaan is (v4.46.0)

Schilders Calc ging van v4.45.1 naar **v4.46.0**. **Geen SQL.** De kolom
`toon_voorfinanciering` bestond al sinds de migratie van eerder die dag.

### Het voorfinancieringsbeeld

`_ohpVoorfinanciering(plan)` zet cumulatief betaald door de klant tegenover
cumulatief geleverd door Ernes. Negatief saldo betekent dat Ernes voorstaat,
positief dat de klant voorstaat. Bij opzegging is dat saldo exact het bedrag
dat verrekend wordt, en dat is waar het beeld op de bijlage voor dient.

**De uitvoeringsmaand staat vast op juli**, constante `_OHP_UITVOERINGSMAAND`.
Dat is een besluit en geen tussenoplossing. Op 28 augustus is voorgesteld om
hem instelbaar per plan te maken; de gevoeligheidsmeting op Trilsbeek-God gaf
toen dit beeld:

| Maand | Diepste punt (variant B) |
|---|---|
| januari | euro 3.128,62 |
| juli | euro 1.916,71 |
| december | euro 906,79 |

Het verkoopargument verdrievoudigt dus door alleen de maandkeuze, op dezelfde
bijlage waar de 100%-garantie en de opzegbelofte staan. **Gian heeft daarop
besloten de maand vast te zetten en geen kolom aan te leggen.** Niet opnieuw
aankaarten als instelbaar veld.

**Peilmomenten** zijn juli van elk jaar, plus de laatste betaaltermijn en het
sluitmoment. Die laatste twee zijn geen franje: zonder het termijnpunt knikt
de betaallijn op de verkeerde plek en zonder het slotpunt sluit de reeks niet
op nul. Een uitgevinkte beurt telt bij betaald en bij geleverd mee op hetzelfde
moment, want die rekent de klant apart af na uitvoering.

De functie geeft `null` bij VvE, bij contant en bij een plan zonder beurten.

### De betaallijn moet recht zijn

**Fout in de eerste bouw van v4.46.0, gevonden door Gian bij het bekijken van
het beeld.** Een beurt buiten het gemiddelde telde bij *betaald* mee op het
moment van uitvoering. Inhoudelijk klopt dat, want de klant betaalt die beurt
dan werkelijk, maar het maakt van de betaallijn een mengsel van maandtermijnen
en een losse factuur. Bij een vast maandbedrag hoort die lijn een constante
helling te houden en dat deed hij niet: in variant A sprong hij in 2028 met
euro 8.178,24 omhoog.

**Opgelost door de eenmalige beurt uit BEIDE lijnen te laten.** Nagerekend op
elk peilmoment: het saldo blijft tot op de cent identiek, want de beurt komt op
hetzelfde tijdstip aan beide kanten binnen en heft zichzelf op. Bijkomend
voordeel: de schaal wordt kleiner en de lijnen vullen het beeld beter.

Op de bijlage staat er nu een zin bij als het plan zo'n beurt kent, zodat de
klant niet denkt dat er iets ontbreekt.

**Les over de testharnas:** er was wel getest of het saldo klopte en of de trap
horizontale segmenten had, maar niet of de betaallijn een constante helling
hield. Een proef die het saldo bewaakt zegt niets over de leesbaarheid van de
lijnen. De hellingsproef staat er nu in en meet het verschil tussen de steilste
en de vlakste sectie.

### Rekenfouten die op 28 augustus zijn rechtgezet

De overdracht van die ochtend bevatte drie getallen die niet klopten. Alle drie
kwamen uit hetzelfde: er werd `jaren sinds prijspeil maal twaalf` gerekend in
plaats van kalendermaanden sinds `abo_startdatum`.

| Bewering in de overdracht | Werkelijk (GEMETEN, peilmoment juli) |
|---|---|
| Variant C: Ernes euro 1.714,73 voor | euro 4.048,78, plus een tweede duik van euro 2.334,05 in 2034 |
| Variant A: diepste punt euro 10.348,08 | dat is het **hoogste** punt (december 2033); het diepste is euro 0,00 |
| Variant B bij jaareinde: euro 906,79 | klopt, maar bij juli is het euro 1.916,71 |

Les: een getal dat plausibel oogt is nog geen gemeten getal. Elke variant is nu
vastgelegd in een testharnas met de code uit `index.html` gesneden.

### De opzegtekst splitst nu op betaalmodel

`zekItemsHtml` was tot v4.46.0 **één vaste string voor beide takken**, VvE en
particulier. De opzegzin komt nu uit `_opzegTekst`, die op `_ohpIsAbo` splitst:

- **Abonnement:** bij opzegging wordt het uitgevoerde werk verrekend met de
  betaalde termijnen, in beide richtingen.
- **Contant:** er valt niets te verrekenen, want elke beurt wordt na uitvoering
  afgerekend.

**De opzegbaarheid zelf blijft voor elk plan staan, ook bij een VvE.** Op
28 augustus is voorgesteld om de zin bij contant helemaal weg te laten; Gian
heeft dat gecorrigeerd. Een VvE zegt niet een maandtermijn op maar de
meerjarenafspraak: de vastgelegde prijzen, de planning en de garantie. Dat is
wel degelijk iets.

**Aanname die getoetst moet worden:** dit is een beding in een
consumentenovereenkomst. De verrekening werkt bewust twee kanten op, wat hem
een stuk steviger maakt dan een eenzijdige verplichting, maar dat is geen
juridisch oordeel. Laat de tekst nakijken.

### Geld op de onderhoudsplanrekening

**Vastgelegd door Gian op 28 augustus:** de maandtermijnen van
onderhoudsplannen staan op een aparte onderhoudsplanrekening en gaan daar
alleen af voor rekeningen van lopende onderhoudsplannen. Een terugbetaling bij
opzegging is dus geen liquiditeitsprobleem. Redeneer daar niet omheen.

### Meelifter: het uitgrijzen werkte niet live

**GEMETEN in v4.45.1:** `_ohpFlushSave` roept `_ohpRenderParams` niet aan. Die
functie draait alleen in laad-flows. Daardoor bleven `ohpAboStart` en
`ohpAboMaanden` na een wissel naar contant gewoon bedienbaar tot het plan
opnieuw geladen werd. Verplaatst naar `_ohpToggleAboVelden`, met eigen
change-listeners op `ohpBetaalmodel` en `ohpOntvangerType`.

### Tekenwerk

`_ohpVoorfinSvg` tekent de betaallijn als rechte polyline en de geleverde lijn
als **trap**: het werk komt in klappen en juist die klap maakt het gat. De x-as
schaalt op **maandindex en niet op rij-index**, want het slotpunt ligt soms een
maand en soms een half jaar na het vorige; op rij-index zou dat als een vol
jaar getekend worden.

Vlakdekking is bewust ongelijk: oranje 0,17 waar Ernes voorstaat, blauw 0,05
waar de klant voorstaat. Bij gelijke dekking overstemt het blauw het oranje,
want de klant staat meestal het grootste deel van de looptijd voor en dan
verdrinkt juist het moment dat telt.

Vaste hex-kleuren, want `var()` werkt niet in SVG-presentatieattributen bij het
printen. Op de bijlage drie losse blokken met `data-split="table"` op de tabel,
zoals in v4.7.4 voor het VvE-blok is opgelost.

### Wat er niet is aangeraakt

De VvE-tak, op de opzegzin na. Het liquiditeitsblok, `perMaandPerApp`, de
jaartabellen, het interne print en het maandbedrag blijven op de cent gelijk.

## Wat er op 28 augustus 2026 gedaan is

Schilders Calc ging van v4.43.0 naar **v4.45.0**, in twee stappen. Eén
wijziging aan de databank, drie kolommen op een bestaande tabel. Geen
nieuwe tabel, geen opslagbak, geen Edge Function, geen cronjob, geen
policywerk.

### Drie kolommen op `onderhoudsplannen`

| Kolom | Type | Leeg toegestaan | Waarvoor |
|---|---|---|---|
| `abo_startdatum` | `date` | ja | eerste maand waarin de klant het maandbedrag betaalt |
| `abo_aantal_maanden` | `integer` | ja | hoeveel maanden dat maandbedrag loopt |
| `toon_voorfinanciering` | `boolean` | nee, `default false` | vinkje per plan of het voorfinancieringsbeeld op de bijlage komt |

Aangelegd met `2026-08-28_v4.45.0_abo_looptijd_en_grafiek.sql`, idempotent
via `add column if not exists`, gevalideerd met pglast (9 statements, geen
destructieve operatie) en door Gian gedraaid en bevestigd op 28 augustus.
Er zit een `check`-constraint op `abo_aantal_maanden` die nul en negatief
weigert, want dat zou in de app een deling door nul geven.

**Rechten.** Geen policy- of grantwijziging. De twee bestaande policies op
deze tabel werken op `user_id = auth.uid()` en die kolom is niet aangeraakt.

**`toon_voorfinanciering` staat nog niet in de mapping.** De kolom bestaat
wel maar `_mapOhpFromDB` en `_mapOhpToDB` kennen hem niet. Dat is bewust:
zonder invoerveld zou `_ohpReadParamsFromUI` er `undefined` in schrijven en
dan wist een gewone opslag een gezette waarde. Hij komt erin op het moment
dat het vinkje er ook komt, in v4.46.0.

### v4.44.0 - de eenmalige beurt op de Offerte OHP

Een beurt die uit het gemiddelde is gehaald wordt eenmalig afgerekend na
uitvoering. Het scherm en het interne print toonden dat al, de bijlage voor
particulieren zweeg erover. Die heeft nu een blok onder het maandbedrag, een
tag op de tijdlijn en een label in het jaarblok. Alles achter `toonEenmalig`,
dat `!isVve` eist. Knop en tooltip heten voortaan **Offerte OHP**.

### v4.45.0 - het maandbedrag over een instelbaar aantal maanden

`gemPerMaand` komt niet meer uit `gemPerJaar / 12` maar uit
`totaalGemiddelde / _ohpAboMaanden(plan)`, met terugval op `looptijd * 12`.
Op **twee** plekken aangepast, `_ohpBuildPrintHTML` en `_ohpBuildOfferteHTML`,
want anders zouden het interne print en de klantbijlage een ander bedrag
tonen. De hero-ondertitel noemt de echte periode in plaats van het aantal
jaren.

`_ohpAboStart` leest de datum met een reguliere expressie en bewust **niet**
met `new Date()`. Een `date`-kolom komt als `YYYY-MM-DD` terug en de
constructor leest dat als UTC-middernacht, wat in een westelijke tijdzone een
dag terugschuift en dus in de verkeerde maand kan vallen.

### Wat hier al die tijd fout stond: `betaalmodel`

`betaalmodel` bestaat sinds v3.29.0 met waarden `contant` en `abo`. Gemeten
op 28 augustus met een grep over het hele bestand: hij werd **uitsluitend**
in de Planning-tab gelezen, om de matrix in contante en abo-rijen te
splitsen. Niet in `_ohpBuildOfferteHTML`, niet in `_ohpBuildPrintHTML`, niet
in `_ohpRenderResultaat`.

Gevolg: een plan op `contant` kreeg een Offerte OHP met bovenaan een hero
van euro zoveel per maand, terwijl die klant per beurt afrekent. Gian
bevestigde op 28 augustus dat hij die bijlage ook voor contante klanten
gebruikt, dus dat is de deur uit geweest. De particulier-hero heeft nu een
derde tak die de totale investering toont, en `toonEenmalig` eist er `isAbo`
bij omdat op een contant plan alles eenmalig is.

Dit is een **afvang, geen contante variant**. De leadteksten, de
verkooppunten en de jaarblokken zijn nog steeds geschreven vanuit het
abonnementsmodel.

### Vaste regel: VvE is altijd per beurt

Vastgelegd door Gian op 28 augustus 2026, na het tellen van de plannen in
de databank (vier stuks: drie contant en alledrie VvE, een abo en die is
particulier).

**Een VvE rekent altijd per beurt af.** De vereniging reserveert in haar
eigen MJOP-pot en betaalt Ernes op het moment van uitvoering. Er bestaat
geen abonnementsmodel voor een VvE.

Daaruit volgt:

- Het veld `betaalmodel` stuurt bij een VvE uitsluitend de splitsing in de
  Planning-matrix (regel 9615). Het heeft met het klantdocument niets te
  maken en hoeft daar ook nooit iets te sturen.
- De VvE-tak van `_ohpBuildOfferteHTML` is al in de juiste taal geschreven:
  gemiddeld per jaar te reserveren, de eigen reservepot in het
  liquiditeitsblok, en een ALV-besluit dat de jaarlijkse reservering in de
  begroting opneemt. Dat is het contante model.
- **De VvE-tak wordt niet aangeraakt.** Niet voor de eenmalig-melding, niet
  voor het maandenveld, niet voor het voorfinancieringsbeeld. Alle
  toekomstige werk aan de bijlage is particulier tenzij Gian uitdrukkelijk
  anders zegt.

De contante afvang van v4.45.0 vuurt daarom alleen bij particulier plus
contant, een combinatie die per 28 augustus nul keer voorkomt. Dat is
bewust een vangnet en geen reparatie.

### Bewust niet aangeraakt

**De VvE-tak, volledig.** Geen markering in de jaartabel, niets aan het
liquiditeitsblok, `perMaandPerApp` ongewijzigd. Op verzoek van Gian, die bij
VvE geen beurten uit het gemiddelde haalt.

**Het liquiditeitsblok klopt niet bij een uitgevinkte beurt.** De
reserveringslijn gebruikt `R = gemPerJaar` en telt dus alleen de aangevinkte
beurten, de uitgavenlijn gebruikt `bedragMee + bedragBuiten` en telt ze
allemaal. Het eindsaldo komt daardoor uit op precies min `totaalEenmalig`,
terwijl de slotzin eronder volledige dekking belooft. Gemeld op 28 augustus,
op verzoek blijven staan. **Wie ooit bij een VvE een beurt uitvinkt, moet die
grafiek niet vertrouwen.**

### Nog open op dit spoor

- De contante variant zelf: eigen leadteksten en verkooppunten in plaats van
  het abonnementsverhaal. Alleen de hero is nu afgevangen.
- v4.46.0, het voorfinancieringsbeeld achter `toon_voorfinanciering`. Bij het
  doorrekenen van het plan van 2026 bleek dat de klant op het diepste punt
  euro 10.348,08 vooruitstaat en Ernes dus niets voorfinanciert. Standaard
  uit, want in de gangbare planvorm werkt dat beeld tegen Ernes.
- ~~Het plan loopt over `looptijd + 1` kalenderjaren terwijl het gemiddelde
  door `looptijd` deelt.~~ **Uitgezocht op 28 augustus, zie hieronder.**

### Het jaartalverschil, uitgezocht en gerepareerd (v4.45.1)

Het punt hierboven is nagemeten. Uitkomst in het kort: **het venster en de
deler zijn samen goed, maar de VvE-liquiditeitsgrafiek reserveerde een jaar
te veel.**

**Wat goed is en dus niet is aangeraakt.** `eindJaar = prijspeil +
looptijdJaren` en de deler `looptijdJaren` horen bij elkaar. Gian heeft de
telling op 28 augustus vastgelegd: van 2026 naar 2034 is acht jaar, want dat
is de afstand tussen de jaartallen en niet het aantal kalenderjaren. De
afsluitende herschilderbeurt valt in het eindjaar; dat is bij Ernes bijna
altijd zo. De klant betaalt looptijd jaren; met startdatum september 2026 en
96 maanden loopt de laatste betaling in augustus 2034 naast een beurt in
2034. Venster, deler en betaalperiode sluiten dus aan.

**Wat fout was.** In `_ohpBuildOfferteHTML` liep de reserveringslus over
`jaren`, dat zijn `looptijd + 1` elementen, met `_cr = R * (i + 1)` terwijl
`R = totaalGemiddelde / looptijdJaren`. De cumulatieve reservering kwam
daardoor uit op `R * (looptijd + 1)` en het eindsaldo stond structureel
precies `gemPerJaar` te hoog. Gemeten met een testharnas: vier proeven, in
alle vier was de afwijking exact een jaarreservering. Ook een plan zonder
uitgevinkte beurt sloot niet op nul maar op plus een heel jaar.

Gerepareerd in v4.45.1: `const _lpj = plan.looptijdJaren`, reservering is `R`
zolang `i < _lpj` en anders nul, `_cr` telt op. Zes proeven met de
uitgesneden code, alle zes groen.

**Twee bijlagen zijn met de oude grafiek verzonden**: Chateau Geerlingshof en
Nieuw Welten VIII, beide op 28 augustus op status `verzonden`.

### De looptijd wordt niet consequent ingevuld [TE CONTROLEREN]

Uit de meting van 28 augustus, per plan het eindjaar naast het laatste
beurtjaar:

| Plan | Looptijd | Eindjaar | Laatste beurt | Sluit aan |
|---|---|---|---|---|
| Trilsbeek-God Buitenwerk | 8 | 2034 | 2034 | ja |
| VvE Einderstraat Galerijen | 11 | 2037 | 2037 | ja |
| VvE Chateau Geerlingshof | 15 | 2041 | 2040 | **nee** |
| VvE Nieuw Welten VIII | 14 | 2040 | 2039 | **nee** |

Bij de onderste twee is de looptijd ingevuld als het aantal kalenderjaren
tot en met de laatste beurt (2026 tot en met 2040 is vijftien), bij de
bovenste twee als de afstand tussen de jaartallen. De app kan niet zien
welke van de twee bedoeld is.

**Dit heeft een prijsstaart.** Zou Chateau Geerlingshof looptijd 14 moeten
zijn, dan deelt de app door 14 in plaats van 15 en gaat de jaarreservering
omhoog, op een offerte die al verzonden is.

**Besluit Gian, 28 augustus 2026: verzonden stukken en bestaande
onderhoudsplannen blijven ongemoeid.** De looptijd van Chateau Geerlingshof
en Nieuw Welten VIII wordt niet gecorrigeerd, de twee bijlagen worden niet
opnieuw verstuurd. Dit is een genomen besluit en geen vergeten punt.
**Niemand corrigeert deze plannen zonder dat Gian er zelf over begint.**

Twee gevolgen om te kennen:

1. **De app toont nu iets anders dan wat de klant in handen heeft.** Chateau
   Geerlingshof en Nieuw Welten VIII zijn verstuurd met de oude grafiek,
   waarin het eindsaldo een jaarreservering te hoog stond. Print je zo'n plan
   vandaag opnieuw, dan komt er een ander beeld uit. Belt een bestuur over een
   getal uit hun stuk, kijk dan eerst welke versie zij hebben.
2. **De invulvraag blijft open voor nieuwe plannen.** Er is geen afspraak
   vastgelegd of `looptijd_jaren` het aantal kalenderjaren is of de afstand
   tussen prijspeil en de laatste beurt. Zolang die er niet is, blijft het per
   plan wisselen. Dat is geen fout in de code maar wel een bron van verschil.
   Vraag het Gian bij het eerstvolgende nieuwe onderhoudsplan.
3. **De planbrief omzeilt deze vraag bewust.** Het invulveld `{eindjaar}` van
   de planbrief (v4.52.0) is gedefinieerd als het jaar van de laatste
   geplande beurt binnen het venster, niet als prijspeil plus
   `looptijd_jaren` (besluit 29-08-2026). Dat is per definitie waar,
   ongeacht hoe de looptijd is ingevuld, en beslecht de invulvraag hierboven
   dus níet. Die blijft open.


---

## Accordeerlink voor onderhoudsplannen (29 augustus 2026, v4.51.0)

Sinds 29 augustus 2026 kan een onderhoudsplan zelfstandig ter goedkeuring
naar de klant, los van de offerte van de schilderbeurt. Aanleiding: v4.50.0
introduceerde betaalmodel *beide*, waarbij de klant zijn betaalweg doorgeeft
bij het akkoord, maar er bestond geen akkoordweg voor plannen. Per opgave
van Gian (29-08-2026) ging er geen plan met dat betaalmodel de deur uit
voordat dit er was. Het is in drie stappen gebouwd en alle drie draaien ze.

**Stap 1, de database (gedraaid door Gian in Supabase Studio, 29-08-2026).**
`offerte_accorderingen` heeft er twee kolommen bij: `onderhoudsplan_id`
(verwijst naar `onderhoudsplannen`; leeg bij een gewone offerte-link) en
`betaalkeuze` (de keuze van de klant, `contant` of `abo`, alleen gevuld bij
een akkoord op een plan met betaalmodel beide). Een planlink heeft
`calculatie_id` **en** `onderhoudsplan_id` allebei gevuld (besluit
29-08-2026): de calculatie blijft de kapstok voor klant en project.

> **Open punt (GEMETEN 29-08-2026):** het SQL-bestand van stap 1 staat niet
> in de map `sql/` van de repo. De migratie is wel gedraaid; alleen het
> archiefbestand ontbreekt. Uploaden zodra het langskomt.

**Stap 2, de Edge Functions (gedeployed 29-08-2026, alle drie gearchiveerd
in `ernes-edge-functions`, bevestigd door Gian).** `offerte-accord`,
`offerte-verzenden` en `offerte-herinnering` kregen een plan-tak. Wat je
moet weten:

- De GET van `offerte-accord` geeft bij een planlink `soort: 'plan'`, het
  **live** `betaalmodel` van het plan, `keuze_nodig` (waar bij betaalmodel
  beide, status open, niet verlopen) en een eventuele eerdere `betaalkeuze`.
- **Gedragsregel:** omdat `keuze_nodig` het live betaalmodel leest, wijzig
  je het betaalmodel van een plan niet zolang er een link open staat. Het
  bevroren document zou dan iets anders zeggen dan het formulier vraagt.
- De POST eist bij `keuze_nodig` een betaalkeuze en weigert anders met
  exact *"Kies eerst hoe u wilt betalen: per beurt of per maand."* De app
  toont dezelfde zin, zodat de klant nooit twee teksten ziet.
- `offerte-verzenden` kiest zelf de planwoorden op basis van de rij; de app
  levert alleen token en begeleidende tekst aan, net als bij offertes.
- `offerte-herinnering` volgt planlinks met eigen taakkenmerken
  `opvolg-bel-plan` en `opvolg-afsluiten-plan` en rapporteert in de logs
  een regel met `waarvan_plannen`. Eerste controle op maandag 31-08-2026:
  Supabase Studio, Edge Functions, offerte-herinnering, Logs; de
  rapportregel moet `waarvan_plannen: 0` en `mislukt: 0` tonen zolang er
  nog geen planlink verstuurd is.

**Stap 3, de app (v4.51.0, 29-08-2026).** Knop **Accordeerlink** in het
Beurten-blok van de Onderhoudsplan-tab. Aanmaken eist een eigen
Yoobi-plannummer (het verkoopnummer van het plan, niet dat van de
schilderbeurt; harde stop zonder), vult het e-mailadres voor uit het
Offerte-blok van de bron-calculatie en zet de geldigheid standaard op 21
dagen (particulier) of 180 (VvE, met een waarschuwing bij korter, want een
VvE beslist traag). Nummer, geldigTot en offertedatum gaan met een gerichte
lees-samenvoeg-schrijfronde naar `onderhoudsplannen.offerte_config`; die
kolom zit bewust niet in `_mapOhpToDB`, dus een gewone plan-opslag
overschrijft dit nooit (zelfde patroon als `offerte_config` op calculaties
sinds v3.58.0). De bevroren bijlage volgt exact de printroute, inclusief
wachten op de Libre Franklin-fonts omdat de paginering op gemeten hoogtes
verdeelt. Mailen zet de planstatus op verzonden, alleen vanaf concept of
gereed; geaccepteerd en verloren vallen nooit terug. De vier bestaande
lezers van `offerte_accorderingen` in de app filteren voortaan op
`onderhoudsplan_id` leeg; het dashboardblok heet **Reacties op offertes en
plannen** en labelt planreacties met een pil.

**Wat een planlink niet heeft.** Geen PDF (`pdf_path` leeg; de klantpagina
toont de HTML-momentopname) en geen bedrag (`bedrag` leeg, besluit
29-08-2026: geen bedrag in de akkoordzin). De stempel op het document wordt
bij een plan overgeslagen omdat de bijlage geen ondertekenvak heeft; de
banner op de klantpagina is daar het bewijs van het akkoord.

---

## De planbrief (29 augustus 2026, v4.52.0)

Brok 4 van de planbriefroadmap. Een particulier onderhoudsplan kan een
offertebrief meekrijgen die vóór de brochure-bijlage staat en meeprint en
meebevriest met Offerte OHP en de accordeerlink; beide lopen door
`_ohpBuildOfferteHTML`, dus er is één bron. De brochure begint na de brief
op een verse pagina via `data-break="after"` op het laatste briefblok, een
additieve uitbreiding van `_ohpPaginate`. **Alleen particulier**: de
VvE-tak van de documentbouwer is byte voor byte ongemoeid en de knop
Planbrief weigert een VvE-plan (besluit 29-08-2026).

**Waar de teksten vandaan komen.** Uit `offerte_teksten`, met het vierde
standaardvinkje `std_plan` (kolom uit brok 1, sinds v4.52.0 gemapt en als
vinkje **Plan** in het bibliotheekbeheer). Vier nieuwe secties bestaan
alleen op de brief (`alleenPlan: true` in `OFFERTE_SECTIES`): duurzaamheid,
veiligheid, planresultaten en klantquotes. `_offCfg` zet die op een gewone
offerte standaard uit, de offerte-UI verbergt ze en beide documentbouwers
slaan ze als borg over. Betaling en garantie zijn stapelbaar geworden.

**Variantkeuze.** `_ohpBriefVariantId` pakt per sectie de bovenste
`std_plan`-variant en valt bewust níet terug op de bovenste variant (zoals
`_offStandaardVariantId` op de offerte doet): zonder Plan-vinkjes is de
brief leeg en is het plandocument exact de brochure van voorheen. Dat is
het veilige uitrolpad: eerst uploaden kan, de brief verschijnt pas zodra
Gian teksten typt en vinkjes zet.

**Per plan.** De knop ✉️ Planbrief in het Beurten-blok opent
`ohpBriefConfig` (zelfde overlay als het accordeervenster): per tekstsectie
aan/uit en een variantkeuze, bij stapelbare secties meerdere blokken.
Opslag onder `onderhoudsplannen.offerte_config.brief` met dezelfde
lees-samenvoeg-schrijfronde als het plannummer (v4.51.0); de kolom zit nog
steeds niet in `_mapOhpToDB`. Sinds v4.52.0 mapt `_mapOhpFromDB` de kolom
wél alleen-lezen naar `plan.offerteConfig`, en zet `_ohpAccordNieuweLink`
na zijn schrijfronde het geheugen gelijk aan de server zodat `{geldig_tot}`
vers in het bevroren snapshot komt. Plannen zonder opgeslagen keuze volgen
dynamisch de Plan-vinkjes.

**Invulvelden.** Zeven nieuwe velden voor de brief: `{aantal_jaar}`,
`{startjaar}`, `{eindjaar}`, `{gemiddeld_per_maand}`, `{aantal_incassos}`,
`{incasso_periode}` en `{totale_investering}`, gevuld door
`_ohpPlanCijfers` met exact de rekenweg van de bijlage (basisbedrag maal
indexfactor maal btw, splitsing op mee-in-het-gemiddelde). Verandert de
bijlagerekensom, dan moet `_ohpPlanCijfers` mee; beide plekken dragen een
verwijsopmerking. Op een gewone offerte blijven deze velden ongevuld staan.

**Brok 5 afgerond (30 augustus 2026).** Drie stappen sloten de roadmap:
eigen tekst per blok in het Planbrief-venster (v4.53.0, opslag in
`brief.secties[code].blokken[i].tekst`; de leesvolgorde van `_offBlokTekst`
laat eigen tekst voor de bibliotheek gaan), de knop Voorbeeld die de brief
als leestekst van de actuele venster-stand toont (v4.54.0,
`_ohpBriefBlokken` met optionele derde parameter `cfgArg`, zonder argument
byte voor byte als voorheen) en de verlengingsmail (v4.55.0, hieronder).
De correcties op de brontekst (typefouten, de administratiekostenzin die
beide betaalwegen dekt, de indexeringszin in de inleiding, geen dubbele
groet) zitten níet in de code: Gian typt de teksten zelf in het beheer en
past ze daar toe (besluit 29-08-2026, checklist in de bouwchat van brok 4).

**Verlengingsherkenning (v4.55.0).** `_ohpPlanIsVerlenging(plan)` leest de
briefconfiguratie via `_ohpBriefCfg` en geeft true wanneer een gekozen
inleiding-variant het woord verlenging in de naam draagt,
hoofdletterongevoelig. Het mailvenster van de accordeerlink vult dan een
verlengingstekst voor (`_ohpPlanStandaardtekst` met tweede parameter
isVerlenging; zonder tweede argument byte voor byte de oude tekst). Twee
grenzen om te kennen: een inleiding die alleen uit eigen tekst bestaat
wordt niet herkend, en de verlengingsvariant in de bibliotheek hernoemen
zonder het woord verlenging breekt de herkenning stilletjes. De variant
staat in sectie inleiding op volgorde 95 met alle vier de vlaggen uit
(bewust geen Plan-vinkje, zodat de terugvaltak van `_ohpBriefCfg` hem
nooit vanzelf kiest).

**Reparatie v4.52.1 (30 augustus 2026).** De bouwer verwees naar `BEDRIJF.naam`,
een constante die lokaal aan `_bouwOfferteDocHtml` hangt en op paginaniveau niet
bestaat; de ReferenceError werd door de vangnet-try ingeslikt en hield elke brief
stilletjes leeg. Sinds v4.52.1 leest het ondertekenblok de bedrijfsnaam uit
`data.settings.bedrijf.naam` met terugval Ernes schilders (zelfde bron als de
gewone offerte) en logt de catch een `console.warn`. Vaste les: kale globale
namen in gewijzigde functies altijd op bestaan controleren en slice-tests zonder
stubs voor paginaconstanten draaien.

## Eigen plannaam op onderhoudsplannen (30 augustus 2026, v4.56.0)

Een onderhoudsplan draagt een eigen naam in de kolom `naam` (text null) op
`onderhoudsplannen`; de kolom is met een los idempotent SQL-bestand gezet
en zit in `_mapOhpFromDB`, `_mapOhpToDB` en de hele parameterketen. De
regel staat in `_ohpPlanNaam(plan, calc)`: de getrimde eigen naam gaat
voor en een leeg veld valt terug op de naam van de bron-calculatie, dus
plannen zonder eigen naam gedragen zich exact als voorheen. Toegepast op
het interne print, de Betreft-regel van de planbrief, de
masthead-projectnaam van de bijlage (de scope-splitsing op de pijp
blijft), de printbestandsnaam, de twee subregels van het accordeervenster,
het plannenarchief (toont en zoekt op beide namen plus de klant) en het
Reacties-blok (eigen plannamen via een losse `.in()`-query omdat een
foreign key van `offerte_accorderingen.onderhoudsplan_id` naar
`onderhoudsplannen` niet gegarandeerd aanwezig is; terugval op de
calc-naam blijft staan). De knop Vul jaartallen in bouwt de calc-naam plus
startjaar-eindjaar uit `_ohpPlanCijfers`; het eindjaar is daar het jaar
van de laatste geplande beurt. Bevroren accordeersnapshots veranderen
nooit mee. De Planning-tab en de bronkiezer blijven bewust op klant en
calculatie staan.

**De drie Edge Functions doen mee (gedeployd 30-08-2026).**
`offerte-verzenden` leest de plannaam met een losse query in try/catch,
bewust geen embed: mislukt het lezen, dan valt de mail terug op de
calc-naam en gaat hij gewoon uit. De naam staat in het onderwerp en in de
vaste intro. `offerte-herinnering` en `offerte-accord` lezen de kolom
`naam` mee in hun bestaande embed op `onderhoudsplannen`. Bij de
herinnering gaat de plannaam voor in de taakonderwerpen, de regel Project
in belscript en afsluitnotitie, de logregels en het interne seintje; bij
accord in de kopregel van de klantpagina (veld `project` in het
GET-antwoord), mail B en de seintjes C en D. Overal terugval op de
calc-naam; offerte-rijen en offerte-links veranderen niet. Vijftien
gedragsgevallen groen op regels die letterlijk uit de geleverde bestanden
geknipt zijn.

## Vergrendeling van onderhoudsplannen (3 september 2026, v4.60.0)

Een onderhoudsplan is vergrendeld zodra zijn eigen status niet `concept` is
(gereed, verzonden, geaccepteerd, verloren; een plan kent geen afspraak).
Dat is de spiegel van het calc-slot uit v3.7.0. Aanleiding: sinds v4.51.0
zette mailen de planstatus wel op verzonden, maar dat was een kaal label;
alle velden bleven bewerkbaar en op 3 september werd een zojuist gemaild
plan per ongeluk nog aangepast. De regel staat in `_isOhpLocked(plan)`.
`_applyOhpLockUI` zet de klasse `is-locked` op `#onderhoud` en vult
`#ohpLockBanner` met dezelfde gele banner als bij de calculatie, met een
knop Naar concept; hij draait op alle uitgangen van `_ohpRenderInhoud`.
De CSS is een kopie van de `#calculatie.is-locked`-regels. Op slot: alle
parametervelden, bron wijzigen, beurten toevoegen, bewerken en verwijderen,
externe posten, ligging vernieuwen of verwijderen, planbrief en het plan
verwijderen. Blijven werken (`lock-allowed`): de status-dropdown zelf,
Print onderhoudsplan, Offerte OHP, Accordeerlink en de Σ-verantwoording.
De beurt-modal, het planbriefvenster en het Σ-paneel staan buiten de
sectie, dus die hebben een eigen JS-borg met toast in hun openfunctie
(zelfde patroon als de meetstaat-borg bij de calc). De Planning-tab valt
bewust buiten het slot: uitgevoerde en ingeplande beurten afvinken moet in
de jaren na acceptatie gewoon kunnen.

### Eén kolom op `onderhoudsplannen`

| Kolom | Type | Leeg toegestaan | Waarvoor |
|---|---|---|---|
| `settings_snapshot` | `jsonb` | ja | diepe kopie van de instellingen (tarieven, opslagen, btw) op het moment van vergrendelen; leeg zolang het plan concept is |

Aangelegd met `2026-09-03_v4.60.0_onderhoudsplannen_settings_snapshot.sql`,
idempotent via `add column if not exists`, gevalideerd met pglast (3
statements: alter, comment, controle-select; geen destructieve operatie).
Geen policy- of grantwijziging: de policies op deze tabel werken op
`user_id = auth.uid()` en die kolom is niet aangeraakt. De kolom zit in
`_mapOhpFromDB` en `_mapOhpToDB`, dus een gewone plan-opslag draagt de
gezette waarde mee (zelfde patroon als `settings_snapshot` op
`calculaties`).

**Waarmee een plan rekent.** `_ohpEffectieveSettings(plan, calc)` is de
enige lezer: eigen snapshot van het plan gaat voor, dan de snapshot van de
bron-calculatie, dan de live instellingen. De vier plekken die dat eerst
elk apart deden (beurtbedrag, btw uit de bron, en de twee modal-weergaven
per regel en per stap) lopen er nu allemaal door. De Σ-verantwoording
noemt de bron: bevroren met het plan, bevroren met de calculatie, of live.

**De statusroute.** `_ohpSetStatus(status)` is de enige weg voor een
statuswissel van een geopend plan: bij vergrendelen wordt de snapshot een
diepe kopie van wat het plan op dat moment effectief gebruikt (dus de
calc-snapshot als de calc al vast staat), bij terug naar concept gaat hij
weg. Gerichte update van `status`, `settings_snapshot` en `gewijzigd`,
bewust niet via `_ohpFlushSave`, want die slaat bij een leeg prijspeil
niets op. Mislukt de update, dan gaan geheugen en dropdown terug en komt
er een melding (patroon v4.11.1). De dropdown `ohpStatus` heeft daarvoor
een eigen handler `_ohpStatusWissel` en zit niet meer in de generieke
bindlijst; de mailroute in het planvenster gebruikt voor het geopende plan
dezelfde `_ohpSetStatus`, zodat mailen status, snapshot en slot in één
keer zet.

**Wat dit slot niet dekt.** De regels van de bron-calculatie (uren,
hoeveelheden). Staat de calc nog op concept en wijzig je daar iets, dan
rekent een vergrendeld plan mee. De afspraak is daarom: calculatie
vergrendelen vóór of samen met het plan. Ook niet in deze brok: een
bevroren totaalbedrag per plan voor het dashboard (bij de calc bestaat
`totaal_offerte_origineel`; bij plannen is er geen tegenhanger). Plannen
die vóór v4.60.0 al vergrendeld waren hebben geen snapshot; de banner
meldt dat en even naar concept en terug maakt er een.

Getest met 31 gedragsgevallen op code die letterlijk uit het opgeleverde
`index.html` gesneden is (slotregel, voorrang van de drie bronnen, mapping
heen en terug, diepe kopie, erven van de calc-snapshot, snapshot blijft
bij verzonden naar geaccepteerd, terugdraaien bij een databankfout,
bannertekst voor oude plannen). Niet getest in de sandbox en dus aan Gian:
de vergrendeling op het scherm en op de iPad, de mailroute tegen de echte
Edge Function, en gelijke Σ-bedragen voor en na vergrendelen op een echt
plan.


## PDF bij de plan-accordeerlink, route 2 brok A (3 september 2026, v4.61.0)

Planlinks hadden sinds v4.51.0 `pdf_path` leeg: de klantpagina toonde de
HTML-momentopname, er was niets te downloaden en Gian kon het verzonden
document niet voor Yoobi opslaan. Gekozen route (ontwerpmemo 3 september,
`Ontwerpmemo_plan_pdf_route2.md`): een rasterweergave van de gepagineerde
brochure als PDF, via dezelfde keten als de offerte-PDF, in twee brokken.
Later kan route 3 (herbouw van de brochure in pdfmake) alleen de bron van
de PDF vervangen; de keten blijft.

**De scheidingslijn.** `_ohpPlanPdfBlob(plan, calc, voortgang)` is de enige
functie die weet hoe de PDF ontstaat. Hij bouwt het document via exact de
weg van `_ohpAccordSnapshotHtml` (dus dezelfde paginering als de
HTML-momentopname), zet `printArea` tijdelijk zichtbaar buiten beeld,
rastert elke pagina met html2canvas 1.4.1 (nieuw geladen van jsdelivr) op
schaal 2 naar JPEG en bundelt die met pdf-lib tot A4-pagina's; de twee
AV-vellen gaan als PNG scherp mee. Geeft een Blob of null en gooit nooit.

**De keten.** `_ohpAccordNieuweLink` uploadt de blob naar `accord-pdf`
onder `{token}.pdf` en zet `pdf_path`; de PDF van de vorige open planlink
van hetzelfde plan gaat eerst weg via de Storage-API (nooit via SQL, zie
de wezen-les van 27 juli). Mislukt het maken of uploaden, dan gaat de link
toch de deur uit met alleen HTML en krijgt Gian een toast (besluit
03-09-2026: de klant niet laten wachten op een PDF). `snapshot.pdf` wordt
niet door de app gezet: `offerte-accord` vult die bij elke opening met een
ondertekende link van zestig minuten, zoals bij offertes sinds v4.40.0.
De klantpagina kiest op `pdfUrl` al vanzelf de PDF-viewer; alleen de
woorden volgen nu het documenttype. In het linkbeheer staat de knop
Bevroren PDF downloaden (`storage.download` met eigen inlog).

**Open punt: `offerte-accord`.** Of de functie voor een planlink met
`pdf_path` de ondertekende link teruggeeft, hangt ervan af of de PDF-tak
op `soort` vertakt. De code is niet gezien. Wordt vastgesteld met een
proeflink; zo nodig is het een kleine, gerichte wijziging die Gian plakt.

**Brok B (nog niet gebouwd):** GEACCORDEERD-stempel op planpagina's
(besluit 03-09-2026: ja), akkoordbevestiging met de betaalkeuze in plaats
van het bedrag, knop Getekend exemplaar in het linkbeheer, regel
Geaccordeerd onderhoudsplan in Archiveren, mail B met knop. Voorwaarde:
de rasterkwaliteit van brok A is op een echt plan goedgekeurd.

Niet in de sandbox te testen: html2canvas zelf en de Edge Function.
Zestien slice-tests met echte pdf-lib en een mock-html2canvas groen.


**Correctie 3 september 2026 (v4.61.1) op het planslot van v4.60.0.** De
bronkiezer (zoekveld, statusvinkjes, knop Wijzig) valt bewust **buiten**
het slot: een ander plan kiezen is navigatie. Het slot wordt per geopend
plan opnieuw bepaald in `_ohpRenderInhoud`. In v4.60.0 zat de kiezer wel op
slot, waardoor de tab vastliep op een verzonden plan; gemeld na de eerste
dag gebruik. Les voor volgende slotbrokken: navigatie-elementen binnen de
sectie eerst apart benoemen voordat een sectiebrede CSS-regel eroverheen
gaat.


**Aanvulling 3 september 2026 (v4.62.0).** De rasteraar is gesplitst in
`_ohpPdfVanPrintArea` (rastert wat in `printArea` staat) en de bouwstap uit
het live plan. Daardoor kan `_ohpAccordPdfAlsnog` een PDF maken uit de
bevroren `snapshot.html` van een bestaande planlink en die aan dezelfde rij
hangen (`pdf_path` via update op `id`; token, teller en opvolging blijven).
Dat is de weg voor links van vóór v4.61.0 en voor het geval het maken bij
het aanmaken mislukte. De momentopname is al gepagineerd, dus daar draait
bewust geen `_ohpPaginate` overheen: wat de klant kreeg is wat er in de PDF
komt, ook als het live plan inmiddels anders is. Route 3 vervangt later
alleen `_ohpPdfVanPrintArea` en `_ohpPlanPdfBlob`.


## Getekend exemplaar voor planakkoorden, route 2 brok B (3 september 2026, v4.63.0)

De keten achter de plan-PDF is nu gelijk aan die van de offerte. Na een
akkoord bouwt de klantpagina met pdf-lib het getekende exemplaar: de
GEACCORDEERD-stempel van v4.2.0 op elke pagina (besluit 03-09-2026: ook op
planpagina's; het argument van v4.51.0 tegen de stempel gold de
HTML-weergave zonder ondertekenvak) en de akkoordbevestiging achteraan,
bij een plan met de regel Betaling (per beurt of per maand) in plaats van
Bedrag, want een planlink draagt geen bedrag. `_bouwGetekendePdfBytes`
leest daarvoor `info.isPlan` en `info.betaalkeuze`; `_accordCtx` op de
klantpagina draagt beide mee. Gian haalt hetzelfde exemplaar op met de
knop Getekend exemplaar (PDF) in het planlinkbeheer, en Archiveren heeft
de regel Geaccordeerd onderhoudsplan (getekend), gevuld uit een gerichte
select op `onderhoudsplan_id`. `_accordDownloadGetekend` kreeg een
`opts`-parameter; zonder opts is het offertepad byte voor byte hetzelfde.

**Open: mail B.** De bevestigingsmail na een akkoord met de knop naar het
getekende exemplaar wordt door `offerte-accord` verstuurd. Of die knop bij
een planakkoord meegaat is niet gezien; volgt zodra Gian de code van mail B
plakt. Zelfde voorbehoud als bij brok A: of de klantpagina voor planlinks
de PDF toont hangt af van de `pdf_path`-tak in dezelfde functie.

## Wat er op 6 september 2026 gedaan is

### Planning: een eigen bord in plaats van Yoobi's planningsmodule

Yoobi vernieuwde zijn planning en het overzicht ging verloren. Besluit
van Gian: zelf plannen in een eigen app, Yoobi alleen als kader. Yoobi's
planning mag vervangen worden; er wordt niets naar Yoobi teruggeschreven.

**Onderzocht en niet gevonden.** Of de Yoobi-API planningsuren per
medewerker teruggeeft is onbekend: de bevindingen van 13 juli noemen geen
planningsendpoint, de API-documentatie is niet openbaar en alleen via
Yoobi-support op te vragen. Daarom niet route A (Yoobi blijft bron) maar
route B (wij plannen zelf).

**Wat er wel bleek te zijn.** De stand in `fin_werkvoorraad` bevat per
project al alles wat het bord nodig heeft: code, naam, klant, klantcode,
startdatum, einddatum, aanneemsom, begrote en geboekte uren. Geen
uitbreiding van de sync nodig voor het bord.

**Gebouwd, in drie stukken.**

1. `planning_01_tabellen.sql`: vier tabellen volgens
   `sql/template_nieuwe_tabel.sql`. `plan_medewerkers` (voorgevuld met
   Gian, Max, Bjorn, Jens, norm 7,5 uur), `plan_projecten` (sleutel
   `yoobi_code`; `plan_start`, `plan_eind`, `klantnotitie`, `zichtbaar`),
   `plan_uren` (uniek op code + medewerker + datum), `plan_gesloten_dagen`
   (feestdag of bedrijfsvakantie). Uitgevoerd door Gian, twintig
   controleregels GOED, vier medewerkers geteld.
2. `fin-werkvoorraad-sync` v5, zie 3.2. Gedeployd door Gian; de cron-weg
   is nog niet gedraaid (dinsdag 8 september 06:00 UTC is de eerste).
3. `planning.html` v0.1.0 → v0.1.2, zie `CHANGELOG_planning.md`. Getest
   met 23 controles in jsdom en daarna door Gian in de browser.

**Drie dingen die de echte browser leerde.**

- Een balk zonder tekst zegt niets zodra je naar de huidige week scrolt:
  projectnaam in de balk gezet (v0.1.1).
- `table-layout: fixed` doet niets zonder tabelbreedte. Daardoor rekte de
  linkerkolom mee met de langste naam, stond de scroll verkeerd en liepen
  de getallen onderaan in elkaar. Eén oorzaak, drie symptomen (v0.1.2).
- **Yoobi's `startdate` is niet de geplande start.** Lopende projecten
  (Ficq, Jeuring, twee keer Engelshove) hebben in Yoobi een startdatum in
  2023–2025: de projectperiode vanaf opdracht, niet de uitvoering. De
  datum uit Yoobi's planningsmodule is precies wat we niet kunnen
  uitlezen. Gevolg: overloopwerk begint op het bord op 1 januari. Dat is
  geen fout in het bord maar in de betekenis van de bron. Oplossing is
  `plan_start` (brok 3): Gian zet eenmalig de echte start.

**Besluiten voor brok 3** (nog niet gebouwd): start en eind van een balk
slepen en aan beide uiteinden trekken, plus datumvelden in het paneel met
"Terug naar Yoobi-datum". Uren verschuiven mee, na bevestiging met het
aantal, en springen over weekend en gesloten dagen. Overloopwerk zonder
eigen datum begint voorlopig op vandaag met een oranje rand als teken van
aanname. Daarna: project verbergen, knop Yoobi verversen, beheer van
gesloten dagen (met voorstel Nederlandse feestdagen per jaar) en van
medewerkers, verlof per medewerker.

**Bewaard in de projectkennis:** `planning.html`, `CHANGELOG_planning.md`,
`planning_01_tabellen.sql`, `fin-werkvoorraad-sync_v5_index.ts`.

## Wat er op 7 september 2026 gedaan is

### Planning brok 3a: datums aanpassen (planning.html v0.2.0)

Slepen op de balk (midden = hele balk, grepen = alleen start of eind),
datumvelden in het paneel met "Terug naar Yoobi-datum", en uren die bij
een hele verschuiving meegaan na bevestiging, werkdag voor werkdag over
weekend en gesloten dagen heen. Overloopwerk zonder eigen datum begint als
aanname op vandaag. Onderweg twee fouten in v0.1.x gevonden en hersteld:
de totaaltelling kreeg bij het tekenen geen kleur, en de markering van
overschrijdingen was 50 keer te traag. Details in `CHANGELOG_planning.md`.

### Planning brok 3b: vrije dagen, medewerkers, verversen, verbergen (v0.3.0 en v0.4.0)

Zelfde dag, omdat de ploeg 's middags ging plannen en zonder vrije dagen
mensen op hun vakantie gezet zouden worden. v0.3.0: knop "Vrije dagen"
met voorstel van de negen Nederlandse feestdagen (Paasdatum berekend),
periodes als bedrijfsvakantie, en verlof per medewerker (nieuwe tabel
`plan_verlof`; via het beheer of door onderaan het bord op een dag te
klikken). Meeverschuiven springt per medewerker over zijn eigen verlof.
v0.4.0: medewerkers beheren (norm, actief, volgorde, toevoegen), knop
"Yoobi verversen" via de gebruikersweg van `fin-werkvoorraad-sync` v5,
project verbergen met kaart om terug te halen. Details in
`CHANGELOG_planning.md`.

**Slepen werkte eerst niet in de browser** (v0.2.0): de browser begon
zelf tekst te selecteren en stuurde `pointercancel`. Hersteld in v0.2.1
met `user-select: none` en `preventDefault` op de balk. Les: wat jsdom
niet nabootst, moet Gian in de browser vangen.

**Besloten voor brok 4: hulpmiddelen.** Steigers en hoogwerker als derde
laag naast projecten en mensen: tabel `plan_middelen` (project, soort,
van, tot, notitie), dunne regel onder de projectbalk per soort,
waarschuwing als de hoogwerker op twee projecten tegelijk staat, en later
een kostenlijn (huurdagen × dagtarief). Bij een hele verschuiving apart
vragen of de hulpmiddelen mee moeten; bij een bestelde steiger vaak niet.

**v0.5.0, reservering.** Uit het eerste echte gebruik: bureau-uren en
ziekenhuisbezoeken stonden nergens. `plan_verlof` kreeg een kolom `uren`
(`planning_03_verlof_uren.sql`): leeg is een hele dag vrij, een getal is
een reservering die van de dag afgaat in de totaaltelling zonder de dag
te blokkeren. Met wekelijkse herhaling. Bewust niet gekozen: interne
"projecten" op het bord, omdat die uren toch in Yoobi op Indirecte uren
geboekt worden en het bord er drukker van wordt.

**v0.6.0, lijn en blokken.** Uit het plannen: de dikke balk over de hele
Yoobi-periode maskeerde de geplande dagen. Nu een dunne periode-lijn met
volle blokken alleen op dagen met uren, projectnaam uit de balk (de vaste
linkerkolom toont hem al), klantnotitie als label achter het einde van de
lijn. Direct daarna v0.7.0 op verzoek: naam en afspraak wél in de
tijdlijn, vóór de start van de lijn zoals Yoobi deed; linkerkolom
inklapbaar; zoekveld op klant, naam en code. v0.6.0 is niet live geweest.
Zie `CHANGELOG_planning.md`.

**Werkwijze-misser:** v0.6.0 is gebouwd zonder op bevestiging te wachten.
De afspraak blijft: filosoferen, samenvatten, bevestiging, dan bouwen,
ook bij kleine wijzigingen.

### Planning brok 4a: fasen (v0.8.0)

Een project kan in fasen geknipt worden; elke fase is een eigen rij met
eigen periode, eigen klantafspraak en eigen plek in de volgorde. Uren
blijven aan het project hangen; elke dag hoort bij precies één fase (de
fase waarin hij valt, anders de dichtstbijzijnde). Nieuwe tabel
`plan_fasen`. Zie `CHANGELOG_planning.md`. Hierna brok 4b: steigers en
hoogwerker als hulpmiddelenlaag, die op de fasen voortbouwt.

Gian meldt dat de planning voor 2026 zo goed als volledig in het eigen
bord staat en Yoobi's planning daarmee geschiedenis is.

### Planning brok 4b: hulpmiddelen (v0.9.0)

Hoogwerker, rolsteiger, vaste steiger, mobiel toilet en "overig" als
smalle gekleurde strook onderin de projectrij, met periode en notitie,
beheerd in het paneel. Kleuren zijn Gians keuze (hoogwerker oranje,
rolsteiger blauw, vaste steiger rood, toilet geel); het woord staat er
altijd bij. Geen dubbel-gebruikcontrole: alles is huur. Bij een hele
verschuiving een aparte vraag of de middelen mee moeten, standaard nee.
Nieuwe tabel `plan_middelen`. Tegelijk: de oranje projectlijn geldt alleen
nog voor de aanname; een bewuste afwijking van Yoobi blijft blauw en staat
alleen in het paneel. Daarmee is alles gebouwd wat sinds 6 september is
bedacht; wat volgt komt uit het gebruik.

## Wat er op 8 september 2026 gedaan is

**Planning zit aantoonbaar in de backup.** Gian downloadde
`backup-2026-09-08.json` (14,5 MB, gemaakt 04:00) en liet hem nakijken:
46 tabellen, waaronder alle zeven `plan_`-tabellen, ook `plan_fasen` en
`plan_middelen` die pas op 7 september zijn aangemaakt. Stand in het
bestand: `plan_uren` 290 rijen, `plan_projecten` 47, `plan_verlof` 20,
`plan_gesloten_dagen` 16, `plan_medewerkers` 4, `plan_fasen` 4,
`plan_middelen` 1. Conclusie: `backup-dump` kiest zijn tabellen
dynamisch uit `public`; nieuwe tabellen gaan vanzelf mee en er hoeft
niets aan de functie te veranderen. De structuurdump in `schema/` is
niet nagekeken; dat die dezelfde tabellen bevat is een aanname op grond
van `schema_dump()`, die eveneens de database leest.

**Kapstokprojecten** (onderhoudsplannen met 0 uur en € 0) worden bewust
niet automatisch gefilterd; Gian verbergt ze per project met de knop
"Verbergen", en dat geldt voor alle jaren. Reden: een automatische regel
op 0 uur zou echt werk zoals "herstel onder garantie" ook wegfilteren.

**Werkwijze, opnieuw aangescherpt.** Op 7 september is drie keer gebouwd
zonder op bevestiging te wachten (v0.6.0, v0.9.1, v0.9.2). Afspraak
blijft: eerst in een of twee zinnen zeggen wat er zou veranderen en wat
het gevolg is, dan wachten op ja. Ook bij kleine wijzigingen. v0.9.2
(urencel selecteert het hele getal) staat klaar maar is alleen live als
Gian daarvoor kiest.

**Les: verkeerd Supabase-project.** `planning_03_verlof_uren.sql` gaf
`relation "public.plan_verlof" does not exist` terwijl de tabel een dag
eerder met vijf keer GOED was aangelegd. Oorzaak: de SQL Editor stond op
een ander project. Afspraak vanaf nu: elk SQL-bestand voor schilders-calc
begint met een controle die stopt als `fin_werkvoorraad` ontbreekt:

```sql
do $$ begin
  if not exists (select 1 from pg_tables where schemaname = 'public' and tablename = 'fin_werkvoorraad') then
    raise exception 'Verkeerd Supabase-project: dit is niet schilders-calc';
  end if;
end $$;
```

De cron-weg van v5 draait voor het eerst op dinsdag 8 september 06:00
UTC; verwacht `gestart_door` = `cron` en `zonder_code` = 0 in de nieuwste
rij van `fin_werkvoorraad`. De gebruikersweg is via de verversknop te
testen.

## Wat er op 9 september 2026 gedaan is

**Rekenfout in het paneel (v0.9.3).** "Resterend = budget − geboekt −
ingepland" trok bij een lopend project de al gewerkte én geplande dagen
twee keer af; Terworm toonde −26,75 terwijl er 43,75 uur budget over was.
Gian legde uit hoe het hoort, met Yoobi als voorbeeld: budget, ingepland
en geboekt staan naast elkaar. Nu twee getallen: nog te plannen (budget −
ingepland dit jaar) en nog te werken (budget − geboekt). Bewust niet
gekozen: ingepland alleen vanaf vandaag tellen; dat maskeert een te
ruime planning. De verversknop is in gebruik (Yoobi-stand 9 september),
dus de gebruikersweg van `fin-werkvoorraad-sync` v5 werkt. Het bord
wordt ook op iPad gebruikt.

**Twee takken van planning.html.** Vanuit de personeelschat (zieke
medewerker moet op het bord niet beschikbaar zijn) is planning.html daar
doorontwikkeld: v0.10.0 leest ziekdagen uit de view `pers_verzuim_dagen`,
v0.10.1 tekent overlappende hulpmiddelen in lagen. Tegelijk ontstond in de
planningschat v0.9.3 (paneel), beide vanaf v0.9.2, en v0.9.3 is even live
geweest. De planningschat heeft 's ochtends de sessiestart-check niet
herhaald en pas laat gemerkt dat er een tweede tak was. Samengevoegd tot
v0.10.2 = v0.10.1 + paneelwijziging; 132 controles goed. Een parallel
gebouwde v0.9.4 (baantjes voor hulpmiddelen) is weggegooid omdat v0.10.1
hetzelfde beter oplost.

Voorstel, nog niet bevestigd: één bestand, één chat. Wijzigingen aan
`planning.html` alleen in de planningschat; heeft een andere module iets
in het bord nodig, dan wordt dat daar gevraagd en hier gebouwd. En: de
sessiestart-check elke ochtend opnieuw, niet alleen bij de eerste sessie.

Uit Gians eerste blik op v0.10.1: de namen bij de hulpmiddelstroken waren
slecht leesbaar over de blokken heen en de rij werd hoog. v0.10.3 zet de
naam in de strook zelf (11 px hoog, wit op kleur) en de lagen 12 px uit
elkaar.

## Wat er op 14 september 2026 gedaan is

Drie vragen van Gian, deels aangedragen door Maud, in drie brokken op
`index.html`: v4.66.0, v4.67.0 en v4.68.0. Alle drie na uploaden in de
echte omgeving door Gian bevestigd. Geen SQL, geen Edge Functions.

### v4.66.0: app en offerte tonen hetzelfde totaal

Maud zag centen verschil tussen het totaal in de app en het totaal op de
offerte. Oorzaak, gelezen in de code: de prijstabel rondt elke
eenheidsprijs naar boven af op de cent en vermenigvuldigt daarna met de
hoeveelheid (`_berekenOfferteCijfers`, stap 7); de app toonde het
rekenkundige totaal zonder die afronding. Structureel, geen rekenfout, en
bij grote hoeveelheden kan het euro's zijn. Afronden op hele euro's (Gians
eerste idee) had het niet opgelost: twee verschillende bedragen blijven na
afronden verschillend.

Gekozen: de app toont overal het offertetotaal. Nieuwe helper
`_calcTotaalGetoond(c)` geeft de offertecijfers voor de actieve calculatie
en valt anders terug op `_calcTotalForArchive`. Gebruikt in `renderTotals`
(met daaronder klein "rekenkundig €… · +€… afronding eenheidsprijzen"),
in het dashboardbedrag `totaal_incl_btw` en in het invulveld
`{totaal_incl}`. Het bedrag op de accordeerlink gebruikte het
offertetotaal al.

Bekende beperking: vergrendelen vanuit het dashboard zonder de calculatie
open te hebben cachet op dat moment het rekenkundige totaal; bij de eerste
keer openen wordt het stil vervangen (zelfherstel uit v3.56.1). Niet
opgelost omdat de offerte-rekenkern op `data.calc` leest en ombouwen dat
niet waard is.

**Bijvangst.** `{totaal_incl}` was al langer kapot: de oude code gaf een
object aan de geldopmaak, met "€ [object Object]" als uitkomst
(nagebootst in node). Hersteld. Als dit veld ooit in een tekstsectie is
gebruikt, kan die tekst in een verzonden offerte hebben gestaan; niet
gecontroleerd.

Gemeten: rekentest in node met de uitgeknipte rekenkern op een nagebouwde
calculatie: getoond totaal exact gelijk aan `totaalIncl`, verschil exact
het overschot incl. BTW, terugval voor niet-actieve en lege calculatie.

### v4.67.0: het slot zit alleen nog op de prijs

Een verzonden calculatie zette alles in de Calculatie-tab op slot, ook
velden die de prijs niet raken. Nu blijven open: klantnaam, aanspreekvorm,
contactpersoon, e-mail, telefoon, werk- en briefadres met zoekknoppen,
notitiepaneel (notities, taken, foto's, documenten), projectnaam,
opnamedatum, deadline. Dicht blijven: regels, staart, schilders, uren per
dag, reisafstand met Afstand ophalen, klanttype (stuurt geldigheid en
voorwaarden) en het volledige Offerte-blok.

Bouw: de bestaande slotregels in CSS krijgen `:not(.lock-open *)`; blokken
met `lock-open` vallen erbuiten, `lock-keep` sluit daarbinnen alsnog een
veld. Complexe selectors in `:not()` werken sinds Safari 9, Chrome 88 en
Firefox 84 (caniuse.com, 14 september). Er waren geen JS-borgen op deze
velden. Bewuste keuze: het notitiepaneel gaat als geheel open, dus ook
foto's toevoegen op een verzonden offerte kan; gebrek-stippen veranderen
de prijs niet dankzij de bestaande borg in `_syncGebrekToeslagen`. Wat de
klant ontving verandert niet (momentopname en bevroren PDF in de link);
een herprint vanuit de app toont wel de gewijzigde klantgegevens.

### v4.68.0: nabelverslag van Maud bij de offerte

Mauds afvinkmelding op de beltaak kwam alleen per mail bij Gian
(`taak-afvinkmelding`). Nu ook in het Accordeerlink-venster van de
calculatie, blok "Nabellen door Maud" (gebeld door wie en wanneer, nog
open, of vervallen, plus de melding), en een 💬-knopje naast de
calculatienaam zodra er een melding of een klantvraag ligt. De klantvragen
uit de offertelink stonden al in dat venster; alleen de vindbaarheid is
nieuw. Cache per calculatie van vijf minuten, zodat het vaak aangeroepen
`renderCalcStructuur` de database niet telkens raakt. Zie 2.3 voor de
rechten.

### Aantekeningen

- Kolomnamen van `taken` die de Calculatie-app nu leest: `afvink_melding`,
  `voltooid_op`, `voltooid_door`, `gepland_op`, `status`, `bron`,
  `bron_ref`, `bron_kenmerk`. Bron: `taken.html` v0.18.2 en
  `sql/offerte_taken_sync_yoobi.sql`. `select('*')` met voorzichtig lezen,
  zodat een afwijkende naam een leeg veld geeft en geen fout.
- De GitHub API (`api.github.com`) gaf vandaag 403 door het uurlimiet van
  60 anonieme aanroepen. Bestanden via `raw.githubusercontent.com` blijven
  wel werken; alleen mappen doorbladeren lukt dan niet.
- Jsdom op het volledige `index.html` (1,6 MB) loopt vast. Werkbare
  testvorm: alleen de benodigde functies uitknippen (acorn) en met een
  nagebouwde `data` en een nep-Supabase draaien.

### Later op 14 september: v4.69.0 en v4.70.0

Bron: het overdrachtsbericht van die avond; de code zelf is in de sessie
van 15 september niet opnieuw gelezen.

- **v4.69.0:** nieuwe accordeerlinks slaan geen HTML meer op in
  `offerte_accorderingen.snapshot`, alleen de PDF; geen PDF betekent geen
  link. Aanleiding: de tabel was 13 MB bij 47 rijen en dat brak de
  maandagbijlage, zie 4.7.
- **v4.70.0:** het planvenster toont het opvolgschema. Het plan God
  2026-2036 stond van 3 tot 14 september niet op Verzonden, waardoor de
  automaat terecht zweeg. Controle op 15 september 06:30: verwacht
  `waarvan_plannen: 2, beltaken: 1` in het rapport.

## Wat er op 15 september 2026 gedaan is

Eén klus, geen wijziging aan `index.html`: de dagelijkse kopie van de
backup naar Google Drive. Aanleiding staat in 4.7.

### `backup-dump` naar v6

Gebouwd op v5, alle bestaande gedrag ongewijzigd. Nieuw: na de schemadump
gaan de JSON en het schemabestand naar Google Drive, met een resumable
upload namens `administratie@ernes.nl`. Aanmeldcode overgenomen uit
`opname-boekingen` v4 met het bereik `drive.file` in plaats van
`calendar.readonly`. Keuzes van Gian: 60 dagen bewaren (gelijk aan de bak)
en oude bestanden naar de prullenbak, niet definitief wissen. De
maandagmail heeft de JSON-bijlage niet meer en meldt in plaats daarvan of
de Drive-kopie gelukt is, met link; het schemabestand blijft als bijlage.
Testmodus `?drive=test`. Details in 3.2 en 4.7.

Gemeten vóór uitrol: `deno check` zonder strengheidsregels geeft alleen de
`attachments`-melding die v5 ook al had; een harnas met nagebootste
Google-token (echte RSA-handtekening geverifieerd), Drive, Supabase en
Resend, 30 controles over vijf scenario's (normale nacht met weekmail,
geweigerd token, ontbrekende secret, testmodus met en zonder secret,
verkeerde aftap-sleutel), alle geslaagd.

### Wat er aan de Google-kant is gedaan

1. Google Drive API ingeschakeld in cloudproject `ernes-agenda`
   (stond uit; alleen de Calendar API stond aan).
2. Bereik `https://www.googleapis.com/auth/drive.file` toegevoegd aan de
   domeinbrede machtiging van het serviceaccount (client-id begint met
   118275) in de Workspace-beheerconsole, onder Beveiliging →
   Toegangs- en gegevensbeheer → API-functies → Domeinbrede machtiging.
3. Functie gedeployd, `?drive=test` aangeroepen zonder secret: status 200,
   `"stap":"map aangemaakt"`. Map-id in de secret `GOOGLE_DRIVE_BACKUP_MAP`
   gezet. Tweede aanroep: status 200, `"stap":"klaar"`, testbestand
   zichtbaar in Drive. Daarmee is de hele keten in het echt bewezen, op de
   nachtelijke run met 15 MB na.

### Wat er onderweg geleerd is

- **`drive.file` ziet alleen eigen bestanden.** Het oorspronkelijke plan
  (map met de hand maken, id in de secret) had niet gewerkt. Opgezocht
  vóór de bouw, plan aangepast: de functie maakt de map zelf. Zie 4.7
  punt 1.
- **De Drive API is een aparte schakelaar** in het cloudproject, los van
  de Calendar API. Stond in geen enkel eerder plan.
- **De nieuwe secret werd direct gelezen** zonder opnieuw deployen. Eén
  waarneming, geen garantie.
- **Testvorm voor Edge Functions met de aftap-sleutel:** `extensions.http`
  in de SQL Editor met de sleutel uit `vault.decrypted_secrets`, zie de
  query in 4.7 punt 3. Wacht op het antwoord en toont de inhoud, anders
  dan `net.http_post` dat de cron gebruikt. Nooit de sleutel zelf in de
  query zetten (zie de les van 27 juli in 2.4).
- Voor de Drive op de Mac van Gian synchroniseert de map mee; na 60 dagen
  is dat ongeveer 1 GB aan schijfruimte. Kan in de Drive-app op "alleen
  online" gezet worden; voor de backup maakt het niet uit.

### Nog te controleren

- 16 september ochtend: `backup-2026-09-16.json` en `schema-2026-09-16.sql`
  in de Drive-map, geen mail "Drive-upload MISLUKT". Dit is de eerste run
  met het echte bestand van 15+ MB; de tijdslimiet van de Edge Function is
  daarmee nog niet in het echt beproefd.
- 21 september: weekstatusmail met de regel "Kopie naar Google Drive" en
  zonder JSON-bijlage.
- Open, apart besluit: de 8,5 MB oude HTML in `offerte_accorderingen`
  opruimen, zie 4.7.
- 4.4 zegt nog dat de nachtelijke kopie maar twee bakken spiegelt en
  `accord-pdf` geen backup heeft. Dat is sinds v5 (30 juli) niet meer zo
  en is vandaag niet herschreven; hoort bij een volgende opruimronde van
  dit document.
- `backup-dump_v6_index.ts` hoort als `index.ts` in de map `backup-dump`
  van `ernes-edge-functions`; de ophaalknop doet dat zondag ook zelf.

## Wat er op 16 september 2026 gedaan is: meldingen op de iPhone (web push)

Doel: taken.html geeft op de iPhone echte meldingen via web push, naast
of in plaats van de mail die `taken-mail-melding` nu stuurt. Gebouwd in
brokken; brok 1 en 2 staan, brok 3 en 4 volgen.

### Hoe het werkt, in gewone taal

Een toestel dat de Taken-app vanaf het beginscherm opent kan zich
abonneren. Apple geeft dat toestel een uniek adres (`endpoint`) plus twee
codes. Dat bewaren wij in `push_subscriptions`. Wie een melding wil
sturen, versleutelt de tekst met die codes, ondertekent het verzoek met
onze VAPID-sleutel en stuurt het naar Apple. Apple bezorgt het; `sw.js`
op het toestel toont het als melding en opent taken.html bij een tik.

Drie dingen die iOS eist, alle drie gemeten in de bewijsronde van 16
september: de app moet vanaf het beginscherm geopend zijn (in Safari zelf
bestaat `window.PushManager` niet), er moet een manifest met `display:
standalone` gelinkt zijn, en toestemming mag pas na een tik gevraagd
worden. De beginscherm-app heeft eigen opslag, los van Safari: inloggen
en abonneren gebeuren dus ín de beginscherm-app.

### Het bewijs vooraf (stap A en B)

Voordat er iets aan taken.html veranderde is het hele pad los bewezen met
`pushtest.html`, `manifest_pushtest.json`, `sw.js` en een tijdelijke Edge
Function `push-test`. Uitkomst: lokale melding zichtbaar (A1), abonnement
bij `web.push.apple.com` aangemaakt (A2), en een bericht via de Edge
Function door Apple aangenomen met status 201 en om 20:40 als banner op
Gians slot-scherm getoond (B). `pushtest.html`, `manifest_pushtest.json`
en `push-test` zijn tijdelijk en kunnen weg zodra brok 4 werkt.

### Sleutels

- VAPID-sleutelpaar aangemaakt op 16 september 2026 met een losse
  pagina (`vapid_sleutels.html`, staat niet in de repo, werkt lokaal met
  WebCrypto).
- Publieke sleutel staat in taken.html als `VAPID_PUBLIC_KEY` en in de
  verzendfunctie. Mag openbaar zijn.
- Private sleutel staat alleen als Edge Function secret
  `VAPID_PRIVATE_KEY`. Nooit in de chat, nooit in de repo. Hoort bij de
  kluislijst in 2.x: bij een herbouw opnieuw zetten, en dan moeten alle
  toestellen opnieuw abonneren (de publieke sleutel verandert mee).

### Brok 1: database (`push_01_tabellen.sql`)

Tabel `push_subscriptions`: `user_id` (auth.users), `endpoint` (uniek),
`p256dh`, `auth`, `user_agent`, `ingetrokken_op`, `laatste_fout`,
`laatst_gebruikt_op`, `created_at`, `updated_at`. Kolom `taken.push_op`
als zusje van `mail_op`.

**Bewuste afwijking van het suitemodel:** de policy
`push_subscriptions_authenticated_eigen` laat iedereen alleen eigen rijen
zien, maken en wissen (`user_id = auth.uid()`), niet "ingelogd mag
alles". De Edge Function leest alles met de service-rol.

Gevolg om te kennen: zou op één iPhone iemand anders inloggen en
abonneren, dan botst de upsert op het bestaande endpoint van de vorige
gebruiker en weigert RLS de overschrijving. Het toestel meldt dan
"Meldingen aanzetten mislukte". Oplossing: de oude rij wissen in Studio.
Komt in de praktijk niet voor, want ieder heeft zijn eigen telefoon.

Getest op lokale Postgres 16: projectguard stopt in een verkeerd project,
twee keer draaien is schoon, RLS-scenario's (eigen rij ja, rij van ander
nee, anon nee) en het herinschakel-pad. Alle zes controleregels GOED in
het echte project (Gian, 16 september).

### Brok 2: taken.html v0.20.0 en manifest.json

Zie `CHANGELOG_taken.md`. Kern: knop `meldingen` in de voet voor
`PUSH_PERSONEN` (gian, max, bjorn, jens), `sw.js`-registratie in
`start()`, toast met knop Aanzetten als `ingetrokken_op` gevuld is.
`sw.js` doet geen caching; de pagina's komen altijd live.

**Icoon opnieuw zetten was niet nodig.** Het vermoeden dat een zonder
manifest geplaatst beginscherm-icoon eraf en opnieuw erop moest, bleek
onjuist: Gian opende het bestaande Taken-icoon, de knop toonde meteen
"meldingen aanzetten" en het abonnement kwam in `push_subscriptions`
(gemeten 16 september, 20:55). iOS leest het manifest kennelijk bij het
openen. Bjorn, Jens en Max hoeven dus alleen op de knop te tikken.

### Brok 3: Edge Function `taak-push`

De verzendfunctie. Beslist niets; wie een melding wil, roept hem aan met
`x-aftap-key` en `{persoon, titel, tekst, url}`. Route: `taken_rollen`
(persoon, `ilike`) → `user_id` → `push_subscriptions` waar
`ingetrokken_op` leeg is. Per toestel: RFC 8291-versleuteling en
VAPID-handtekening op de ingebouwde WebCrypto, geen bibliotheek.
Antwoord altijd `{persoon, toestellen, geslaagd, ingetrokken, mislukt}`;
nul toestellen is geen fout maar `geslaagd: 0`.

Wat de functie met Apple's antwoord doet: 201 → `laatst_gebruikt_op`;
404/410 → `ingetrokken_op` gevuld en `laatste_fout`, rij blijft staan
(voedt de toast in de app); andere fout → alleen `laatste_fout`, rij
blijft actief. Gemeten 16 september: `toestellen 1, geslaagd 1`, melding
op iPhone én Apple Watch (iOS spiegelt meldingen van beginscherm-apps
naar de Watch als de iPhone vergrendeld is).

Huisstijl zoals de andere functies: gewone JavaScript in `index.ts`, geen
backticks, `x-aftap-key`, Verify JWT uit. Bovenaan `// @ts-nocheck`
zodat een typecontrole niet over ontbrekende types valt.

### Brok 4: push eerst, anders mail

`taken-mail-melding` **v3**: na de claim eerst `taak-push`; `geslaagd ≥ 1`
→ `push_op` zetten, geen mail, nieuwe teller `verstuurd_push` in het
rapport; anders het mailpad van v2, ongewijzigd. Een storing in de push
(geen toestel, pushdienst onbereikbaar, `taak-push` zelf stuk) kost nooit
een melding: dan gaat de mail. De harde stop op een ontbrekende
`RESEND_API_KEY` blijft, ook nu de meeste meldingen via push gaan: zonder
terugval is niets doen veiliger.

`taak-afvinkmelding` **v2**: zelfde regel voor de afvinkmelding aan Gian;
antwoord vermeldt `kanaal: "push"` of `"mail"`.

Beide geven `./taken.html?taak=<crmtaskid>` mee; taken.html v0.21.0
opent bij een tik op de melding de taak zelf.

> **Leesregel `mail_op` (v3).** `mail_op` blijft de claimkolom, ook als
> de melding via push ging. `mail_op` gevuld = afgehandeld; `push_op`
> erbij = het kanaal was push; `mail_op` gevuld en `push_op` leeg = mail
> (of bewust geen adres). Wie de meldingsgeschiedenis analyseert, leest
> `mail_op` dus niet meer als "gemaild". Bewust geen nieuwe claimkolom.
> taken.html wist bij het verzetten van een piep-tijd beide kolommen.

> **Voorbehoud dat bij "push eerst" hoort.** Een 201 van Apple is
> "aangenomen", niet "getoond". Een toestel dat dagen uit staat krijgt de
> push pas bij aanzetten, na de TTL van 24 uur niet meer, en er volgt
> geen mail. Geaccepteerd door Gian op 16 september 2026.

Bewust niet gebouwd: aparte meldingen bij toewijzen of bij te laat
(afgewezen door Gian). Nog op te ruimen zodra brok 4 in het echt bewezen
is: `pushtest.html`, `manifest_pushtest.json` en de functie `push-test`.

### Praktijktest voor brok 4 (nog te doen door Gian)

1. Eigen taak met piep-tijd drie minuten vooruit → push, geen mail;
   in de database `mail_op` én `push_op` gevuld.
2. Taak afvinken met afvinkmeldingstekst → push in plaats van mail; tik
   opent de afgevinkte taak.
3. Bjorn, Jens en Max: Taken vanaf het beginscherm openen, onderaan
   "meldingen aanzetten" tikken.

## Wat er op 19 september 2026 gedaan is: meetstaat op de iPad (v4.71.0 en v4.72.0)

Aanleiding: bij de opname wisselt Gian op een staande iPad tussen de
tabs Calculatie en Meetstaat. Elke keer terug op de Meetstaat stond hij
bovenaan en moest hij door alle meetregels naar beneden vegen; bovendien
was elke meetregel in de kaartweergave zes stroken hoog. Twee brokken,
allebei alleen `index.html`, geen SQL, geen Edge Function. Beide door Gian
op de iPad bevestigd ("past en alles werkt").

**v4.71.0 — Meetstaat opent onderaan.** `_meetstaatScrollNaarEind()`,
direct na `renderMeetstaat()` in de code, scrolt na 60 ms naar de laatste
`#meetstaatLijst tbody tr`; aangeroepen in de nav-handler voor de tab
`meetstaat` en aan het eind van `goToMeetstaat()`. Zonder regels gebeurt
niets. "+ Regel" staat nu ook in de kop van de Meetstaat
(`.panel-actions`), dezelfde `addMeetstaat()` als onderaan. Bewust niet
gedaan: nieuwste regel bovenaan (nummering en Enter-doorloop gaan uit van
nieuw = onderaan) en springen naar de meetregels van de aangeklikte
calc-regel vanuit Calculatie (`goToMeetstaat` krijgt de regel wel mee,
doet er niets mee — was al zo).

**v4.72.0 — Compacte kaart.** In `@media (max-width: 1024px)` is het
CSS-blok voor `table.meetstaat-tbl` herschreven naar twee stroken per
regel, geregeld met `order` per cel:

- strook 1: nummer, `td[data-label="Calc-regel"]`, `td[data-label=
  "Omschrijving"]` (placeholder in plaats van label erboven), `td.ms-acties`
  met 💬-knop, ×-knop en tekenknop;
- `td.ms-break` (100% breed, hoogte 0) dwingt de regelovergang;
- strook 2: de vier `td.ms-getal` met het label via `::before` *naast* het
  veld (tekst ongewijzigd: b (cm), h (cm), aantal, factor), en
  `td.ms-totaal` rechts;
- strook 3: `td[data-label="Opmerking"]` is `display:none` en verschijnt
  alleen bij `tr.ms-opm-open`. Die klasse zet `renderMeetstaat()` als de
  opmerking gevuld is en `msToggleOpm(idx)` bij een tik op 💬;
  `_msOpmSync(inp)` kleurt de knop (`.ms-opmbtn.actief`) mee met de
  inhoud. Puur DOM, geen datawijziging.

Buiten de media query staan `.ms-opmbtn` en `td.ms-break` op
`display:none`, dus de desktoptabel ziet er niet anders uit; de kopregel
heeft 11 `th`, elke rij 11 `td`. De zoom van 1,3 op aanraakschermen
(v4.33.0) is bewust gebleven.

**Enter-doorloop.** Met toetsenbord ging Enter op factor naar Opmerking en
Enter op Opmerking naar een nieuwe regel. Nu Opmerking verborgen kan zijn,
controleert `msKey()` bij veld 5 op `next.offsetParent === null` en roept
dan direct `addMeetstaat()` aan. De numpad-knop "Volgende" (`next()` in
de numpad-code) maakte al een nieuwe regel zonder langs Opmerking te gaan
en is niet gewijzigd.

**Les uit de sessie.** Bij het vervangen van het CSS-blok knipte de
Python-patch te vroeg af (de zoekstring `'  }\n'` matchte al binnen een
dieper ingesprongen `'    }\n'`), waardoor de oude regels erachter bleven
staan en buiten de media query gingen gelden. De accolade-telling van het
hele `<style>`-blok (voor/na moeten gelijk zijn) ving dat op vóór
uitlevering. Die telling hoort vanaf nu standaard bij elke CSS-patch,
naast de div/td-balans en de node-parse-test.

## Wat er op 20 september 2026 gedaan is: roeden naar een eigen regel (v4.73.0)

Aanleiding: het Tijdnormenboek (blz. 34–37, scan van Gian) geeft glasroeden een
eigen kolom minuten per meter, afwijkend van raamhout. Roeden telden tot nu toe
mee in het kozijntotaal tegen het tarief van de kozijn-regel. Keuze van Gian:
geen factor op de meters, maar roeden als eigen post naar een eigen m¹-regel
(zelfde patroon als de deur-m² sinds v3.42.0/v3.67.0). Geen SQL: de
constraint-query op `meetstaat` (door Gian gedraaid) toonde alleen PK en twee
FK's, geen check op `bron`. Door Gian in de browser bevestigd en direct in de
offerte Troost gebruikt.

**Verfsystemen.** Gian heeft "Glasroeden buiten" en "Glasroeden binnen" (m¹)
aangemaakt met de minuten van blz. 37. Alleen verfsystemen zijn koppelbaar aan
een calc-regel; bewerkingen zijn de losse stappen erin. De tekenaar kent het
systeem niet, alleen de m¹-regel van de calculatie.

**Werking.** In de tekenaar staat "Roeden naar regel" (keuzelijst van alle
m¹-regels) bij een vak met roeden en bij het ronde raam met kruis of spaken.
Kruis en spaken tellen vanaf nu als roeden (`_kozijnRoedenCm()`), niet meer als
tussenwerk (`_kozijnMembersCm()` geeft voor rond 0); het totaal is gelijk, de
voet noemt ze anders. Gekoppeld → `_kozijnTotaalCm()` laat roeden weg, de
tekening krijgt `roedenRegelId` en `roedenM1` (zonder aantal), en
`_vullingDoelenPerTekening()` levert een doel `bron:'roeden_auto'` met hCm 0
en bCm = roedenM1 × 100 × aantal × factor. `_syncVullingMeetstaat()` en
`_herordenVullingMeetstaat()` zijn generiek via `_isAutoMs()` (vulling_auto of
roeden_auto); alle plekken die op `bron === 'vulling_auto'` toetsten gebruiken
die helper. Ongeldige regel (verwijderd of m²) → niet gekoppeld. Niet gekoppeld
→ roeden in het kozijntotaal zoals voorheen, met grijze melding in de voet.
`kopieerKozijnNaarActief()` hermapt `roedenRegelId` op regelnaam. Voet,
galerij, kozijnen-PDF (html en pdfmake) tonen kozijn-m¹ en roeden als twee
posten met regelnaam. `m1Delen.roeden` blijft de fysieke lengte.

**Open, nog te bouwen (brok 2 en 3).** Diktekanten en deurkanten. Bevindingen
uit het normenboek en de code, bron: scan blz. 34–35 en `index.html` v4.73.0:
- Normenboek telt diktekanten niet als extra meters maar als andere kolom
  (vast / 3 diktekanten / 1 diktekant) met andere minuten per meter. Regel:
  draait het raam naar de schilder toe → 3 kanten (boven, onder, één zijkant);
  van de schilder af → 1 kant.
- De tekenaar telt nu in meters: vast en draai binnen = 1× omtrek, draai
  buiten = 2× omtrek (`_kozijnRamenCm`, `_kozijnRondRamenCm`). Dus draai
  binnen krijgt niets extra en draai buiten de volle omtrek in plaats van
  driekwart.
- Keuze van Gian: meters erbij op dezelfde regel (niet aparte systemen). Omdat
  hij ook binnenwerk tekent, komt er per tekening een schakelaar "Geschilderd
  van: buiten / binnen" (standaard buiten, oude tekeningen = buiten). De knoppen
  "Draai binnen/buiten" blijven de fysieke draairichting.
- Let op: dit verandert bestaande totalen van draai-buiten-ramen bij opnieuw
  Klaar (2× omtrek → omtrek + drie kanten). Eerst uittekenen en afstemmen.
- Deuren (vulling m²): kanten tellen nu nergens. Normenboek-bladzijde voor
  deuren nog niet gezien; ontwerp volgt daarna.

## Wat er op 20 september 2026 verder gedaan is: diktekanten (v4.74.0) en kozijnen-bijlage (v4.74.1)

**v4.74.0 — Diktekanten van draairamen.** Keuze van Gian na het normenboek
(blz. 34): meters erbij op dezelfde regel, geen aparte systemen per kolom.
Nieuw in de tekenaar:
- Raamhout is voor elk raamtype 1× de omtrek (`_kozijnRamenCm`,
  `_kozijnRondRamenCm`); draai buiten telde eerst 2×.
- `_kozijnDiktekantenCm()`: naar de schilder toe = omtrek min één zijkant;
  van de schilder af = één zijkant. "Één zijkant" = `_kozijnZijkantCm(pts)`,
  de langste (nagenoeg) verticale rand van het vak, terugval bbox-hoogte;
  vak-punten zijn `[x, y]`-lijsten. Vast, glas, vulling: geen kanten.
- Rond draairaam is een kantelraam: halve omtrek, ongeacht de kant (keuze
  Gian; geen schakelaar per tekening).
- Buiten/binnen: `_kozijnGeschilderdVan()` leest de hoofdgroepnaam van de
  calc-regel waar het kozijn aan hangt (via `_allCalcRegels()` en
  `data.calc.meetstaat[_kozijnEditIdx]`); bevat de naam "binnen" → binnenwerk,
  anders buitenwerk. Geen schakelaar per tekening (Gians keuze). Aanname die
  Gian bevestigde: zijn hoofdgroepen heten Buiten/Binnen of iets met die
  woorden erin; de standaardnamen bij een nieuwe calculatie zijn dat ook.
- Tekening: `m1Delen.diktekanten` en `geschilderdVan`. Voet toont
  "diktekanten x,xx · buitenwerk (uit hoofdgroep)"; PDF toont het deel.
- Gevolg: bestaande draai-buiten-ramen worden bij openen en Klaar lager
  (100×150: 10,00 → 8,50), draai-binnen hoger (5,00 → 6,50). Door Gian in
  de browser bevestigd.

**v4.74.1 — Kozijn-tekeningen volgen de aan/uit-knoppen.** Gemerkt bij de
offerte Troost: twee gevels uitgezet met de rode knoppen, het klantdocument
liet ze weg (de cijfers komen uit de calculatieloop die inactief overslaat),
maar de kozijnen-bijlage toonde alle tekeningen. Nieuw `_msTeltMee(c, ms)`
naast `_isActief()`: regel, onderdeel en hoofdgroep van de meetregel moeten
aan staan; `_kozijnenVoorDocument(c)` combineert dat met "heeft tekening".
Toegepast op de zes verzamelplekken (Offerte-blok-vinkje, `_craftBouwKozijnen`,
`openArchiveerModal`, `printKozijnen`, `_bouwOfferteCompleetDocDef`,
`printOfferteCompleet`). Meetstaat-overzicht bewust ongewijzigd. Ongekoppeld of
verwijderde regel → zichtbaar (niet stil verbergen). Let op: een bestaande
accordeerlink houdt zijn oude snapshot; nieuwe link maken. Door Gian
bevestigd bij Troost.

**Open: deurkanten (brok 3).** Het normenboek zegt niets over onder-, boven-
en zijkanten van deuren (Gian heeft gezocht). Een vulling (m²) telt nu alleen
het vlak; de kanten tellen nergens. Er moet een eigen regel bedacht worden
voordat er gebouwd wordt. Gedachten voor dat gesprek: welke kanten
(onderkant vrijwel altijd; bovenkant en scharnierzijde afhankelijk van
draairichting), in m¹ naar welke regel (het raamhout van het kozijn zelf, of
een eigen "deurkanten"-systeem met eigen minuten), en of het normenboek
elders (deurenhoofdstuk, m²-normen) de kanten al impliciet meerekent.

## Wat er op 22 september 2026 gedaan is: BTW-tarief per calculatie en per staartpost (v4.76.0)

**Aanleiding.** Het restaurant van de Bokkerijder: geen woning, dus 21% BTW,
terwijl de instelling op 9% staat (woningen ouder dan twee jaar, of gebouwen
die voor meer dan de helft permanent bewoond worden; Gians regel). Er was
één globaal percentage (`data.settings.btw`); een tijdelijke omzetting zou
alle niet-vergrendelde calculaties raken.

**Wat er is gebouwd (index.html v4.76.0).**
- Bij Klant en adres een dropdown BTW-tarief: volg instelling / 9% / 21%.
  Kolom `calculaties.btw_pct_override` (numeric, null = volg instelling),
  op slot bij vergrendeling (`lock-keep`).
- Een staartpost kan een eigen tarief krijgen: kolommen `staart.btw_pct` en
  `staart_lib.btw_pct`. Zo'n post heet in de code een **derden-post**
  (`_isDerdenPost(p)`). Gians regel: werk van derden gaat één-op-één in de
  offerte, zonder risico-opslag, met eigen BTW; de opslag rekent over de rest.
  Een derden-post kan niet "in prijs" verstopt worden (UI, `saveStaart`,
  beide to-mappers en de rekenroutes dwingen dat af).
- Rekenkern in één blok vóór `calcStaart`: `_calcBtwPct`, `_isDerdenPost`,
  `_derdenTotaal`, `_btwVerdeling`. Vijf routes gebruiken die kern:
  `renderTotals`, `printCalc`, `_berekenOfferteCijfers` (en daarmee prijstabel
  HTML/PDF en lijstbedrag via `_calcTotaalGetoond`), `printOfferteYoobi`,
  `_calcTotalForArchive`. Bij twee tarieven verschijnt per tarief een
  BTW-regel met grondslag; bij één tarief is de weergave ongewijzigd.
- SQL: `calculaties_btw_01_kolommen.sql` (project-guard op het bestaan van
  calculaties/staart/staart_lib, add column if not exists, drie
  controleregels). Geen RLS-wijziging.

**Bekend gat.** Het onderhoudsplan rekent met één BTW-factor per beurt
(`_ohpBtwFactor`). `_ohpBronCalcBtw()` neemt de calculatie-override nu wel
over, maar een derden-post op een afwijkend tarief wordt in een beurt nog
niet apart belast. Aparte chat.

**Bewijs.** Node-parsecheck en brace/tag-balans op het gepatchte bestand;
rekenkern in isolatie getest met vijf gevallen en invarianten (zie
CHANGELOG). Test in de echte omgeving door Gian met de Bokkerijder-calculatie
stond op het moment van schrijven nog open.

**Ook gemerkt.** SYSTEEM.md had op dit moment geen sectie voor v4.75.0
(deuronderkant, 20 september); die staat wel in CHANGELOG.md en in de
in-app welkomsttekst. Nog na te dragen in de chat van dat bestand.

## Wat er op 26 september 2026 gedaan is: steigeraanvraag vanuit de calculatie (v4.78.0)

**Aanleiding.** Na een opname moet de steigerofferte vrijwel meteen worden
aangevraagd bij de vaste steigerbouwer. Werkadres en foto's staan al in de
calculatie; het overtypen in een losse mail is dubbel werk en wordt vergeten.

**Wat er is gebouwd.**
- `index.html` v4.78.0: knop **Steiger aanvragen** in de calc-kop naast Naar
  Craft (`steigerKnop`, `steigerAanvragen()`), venster `steigerModal` met
  werkadres ter controle (`_steigerWerkadres`, zelfde vier velden als de
  controle in `controleerCalc`), aanpasbare standaardtekst
  (`_steigerStandaardtekst`) en de foto's uit het klusdossier als aanvinkbare
  thumbnails, standaard uit. Foto's gaan als base64 mee via dezelfde route als
  Naar Craft (`_craftFotoDataUrl`, dus met gebrekstippen). Na versturen wordt
  de knop groen met datum (`_steigerKnopBijwerken`, stempel
  `calculaties.steiger_aangevraagd_op`, gelezen in `_mapCalcHeaderFromDB`,
  bewust niet in de to-mapper). Werkt in elke status (`lock-allowed`).
- Instellingen -> sectie **Steigerbouwer**: veld `data.settings.steigerEmail`
  (`updSettingText`). Dit is de enige plek waar het adres staat.
- Edge Function **`steiger-aanvraag`** (nieuw, Verify JWT aan): leest het
  adres server-side uit `app_settings.data.steigerEmail` en de calculatie uit
  `calculaties` (naam, huisnummer, postcode, offerte_config; werkadres volgens
  dezelfde regels als `_offWerkadresEffectief`). Mailt via Resend met
  `bcc: administratie@ernes.nl`, `reply_to info@ernes.nl`, foto's als
  `attachments` (max 15, max 2 MB per stuk). Daarna stempel op de calculatie en
  een taak in `taken`: `bron='steiger'`, `bron_ref` = calculatie-id,
  `bron_kenmerk='steiger-opvolging'`, `toegewezen_aan='gian'`, `gepland_op`
  = vandaag + 7 kalenderdagen 09:00 (besluit Gian). Mislukken stempel of taak,
  dan is de mail toch verstuurd; de app meldt dat apart.
- SQL `steiger_01_kolom_en_bron.sql`: kolom `steiger_aangevraagd_op`
  (timestamptz), `taken_bron_check` uitgebreid met `steiger` door de bestaande
  lijst uit `pg_constraint` te lezen en aan te vullen (dus ook als er
  inmiddels meer bronnen in staan). Project-guard, idempotent.

**Bewust open gelaten.**
- ~~RLS-policies~~ Gedaan in dezelfde sessie: `steiger_02_policies.sql`
  herschrijft `taken_lezen`, `taken_bijwerken` en `taken_verwijderen` met
  `steiger` in de bronlijst, letterlijk naar de `pg_policies`-uitvoer van
  Gian (26 september). `taken_aanmaken` bewust niet: steigertaken komen, net
  als offertetaken, alleen uit een Edge Function. Lokaal getest met RLS aan
  en nagebootste `taken_rol()`/`taken_persoon()`: rol `eigen` ziet, bewerkt
  en verwijdert alleen zijn eigen steigertaak, en mag er geen aanmaken.
- `taken.html` toont nog geen pill "Steiger" (aparte chat, één bestand één
  chat). De taak verschijnt wel, alleen zonder label.
- Het adres komt uit `app_settings`; iedereen met toegang tot Instellingen in
  de Calculatie-app (alleen administratie) kan het wijzigen.

**Bewijs.** `index.html`: CSS-braces, node-parse en div-balans (delta gelijk
aan live), runtime-test van `_steigerWerkadres` (zakelijk, particulier,
onvolledig), `_steigerStandaardtekst` en `_steigerRender` (twee foto's
standaard uit, lege-fotomelding, banner bij eerdere verzending). Edge
Function: `deno check` en een mocktest met zeven gevallen (ontbrekend adres,
ontbrekende calc-id, lege tekst, onbekende calc, onvolledig werkadres,
geslaagde verzending met twee bijlagen en taak op +7 dagen 09:00, Resend-fout
-> 502). SQL: gedraaid in een lokale Postgres 16 tegen een nagebootste
`taken_bron_check`; `steiger` toegelaten, onbekende bron geweigerd, tweede
run doet niets. **Nog niet getest in de echte omgeving**: Resend-bijlagen (uit
de documentatie, niet uit eigen ervaring) en de kolomtypes van `taken` bij
het invoegen door de functie.

## Wat er op 26 september 2026 verder gedaan is: kopblokken inklapbaar en bcc (v4.79.0)

**Kopblokken.** De drie blokken bovenaan de Calculatie-tab klappen in zoals
Notities, maar met een wezenlijk verschil in de bouw: Notities laat de inhoud
bij dicht weg uit de DOM, de kopblokken verbergen hem met CSS. Reden: het
projectblok is vaste HTML met velden op id (`calcProject`, `calcOpname`, …)
die `renderCalcStructuur` en de globale change-listener rechtstreeks
aanspreken. Zou dat blok verdwijnen, dan breekt dat. Stand: `_kblokDicht`
per sessie, reset in `_kblokResetVoorCalc` zodra een andere calculatie-id
opent (dicht, of open als naam én klant leeg zijn). Samenvattingen komen uit
`data.calc` en `offerteConfig`, niet uit de velden. Besluit Gian: altijd
dicht bij openen, niet per apparaat onthouden.

**bcc.** `offerte-verzenden` stuurt elke mail nu met `bcc: [MAIL_BCC]`
(administratie@ernes.nl). De rest van de functie is letterlijk de versie die
Gian op 26 september plakte. `offerte-herinnering` doet hetzelfde op de twee klantmails
(herinnering en verlopen-mail, offerte én plan) via een vierde parameter
`bcc` op `sendMail`; het interne seintje naar info@ blijft zonder bcc.
Beide functies: `deno check`, verder letterlijk de code van 26 september.

**Bewijs.** Zie CHANGELOG v4.79.0: parse/braces/div-balans, runtime-test met
stub-DOM (vijf scenario's), `deno check` op de Edge Function. Niet in de echte
omgeving getest: de bcc-aankomst en het gedrag van de inklapkoppen op de iPad
(de flex-kop met `max-width: 65%` op de samenvatting is een aanname over de
beschikbare breedte; loopt de tekst af, dan wordt hij afgekapt met …).

## Wat er op 26 september 2026 als laatste gedaan is: calculatie-taken in de Takenapp (v4.80.0)

**Keuze.** Route A (spiegelen, `todos` blijft bestaan), maar in de database in
plaats van in de app. Reden: `taken.html` kent `todos` niet en mag in deze
chat niet mee, en een spiegel in de app zou bij elke wijziging van beide
apps opnieuw uit de pas kunnen lopen. Twee triggers houden het bij elkaar:
`trg_todo_spiegel` (todos → taken) en `trg_taak_spiegel` (taken → todos,
alleen `voltooid_op`). Sleutel: `bron='calculatie'`, `bron_kenmerk` =
todo-id, `bron_ref` = calculatie-id. Standaard Gian, vandaag 09:00;
verplaatsen gebeurt in de Takenapp en de calculatie raakt datum en persoon
niet meer aan.

**Regels.** Lege taak = geen spiegel. Tekst leegmaken = spiegel weg. Todo
verwijderen of calculatie verwijderen (cascade) = spiegel weg. Afvinken en
heropenen in beide richtingen, zonder lus (schrijven alleen bij verschil).
Bestaande todos van vóór de SQL zijn niet gespiegeld.

**Bekend.** De Takenapp toont deze taken nog zonder pill (aparte chat voor
`taken.html`). De kolomset van `taken` in de trigger is afgeleid, niet
gequeryd; de eerste getypte taak in de app is de echte test.

**Bewijs.** Elf scenario's in een lokale Postgres 16, zie CHANGELOG v4.80.0.

**Correctie 26 september, later die dag.** Live bleek `taken.bron_ref` een
uuid (fout 42804); de functie gaf text. Gefixt in `calctaken_02_fix_bron_ref.sql`
en in het hoofdscript. Vastgelegd: `taken.bron_ref` uuid, `taken.bron_kenmerk`
text, `taken.crmtaskid` is de sleutel die `taken.html` gebruikt. Daarnaast
v4.80.1: `_updateTodoDB` toont nu een toast bij een databasefout; tot dan
kwam die alleen in de console, waardoor de triggerfout onzichtbaar was.

## Wat er op 26 september 2026 gedaan is: Takenapp één rubriek Taken en breed scherm (taken.html v0.22.0)

**Waarom.** Gian vroeg of Op de rol en Losse taken nog apart moesten. De
splitsing was een datumsplitsing (vandaag of eerder = Op de rol, later of
zonder datum = Losse taken); de oorsprong ligt vóór v0.13.2 en is niet
vastgelegd. Besluit: samen met Klantopvolging één rubriek **Taken**,
oudste datum bovenaan. Herhalend blijft apart.

**Regels.** Pijl naar Actueel bij alle open niet-Yoobi-taken. Yoobi krijgt
nergens een pijl; 'gehaald' telt niet voor Yoobi; een Yoobi-taak van
vandaag op jouw naam gaat alleen weg door de datum in Yoobi te verzetten.
Jaarfilter van v0.19.0 geldt nu alleen voor Yoobi-taken binnen Taken.

**Schermen.** Telefoon ongewijzigd; vanaf 700 px twee kolommen; vanaf
1100 px taakvel als paneel rechts met ✕.

**Mee.** `push_op` wordt nu overal gewist waar `mail_op` gewist wordt
(was open punt v0.21.3).

**Gevolg voor start.html (niet aangepast, eigen chat).** De teller "taken
actueel" in `telTaken()` telt 'gehaald' ook bij Yoobi mee en noemt de
achterstand nog "op de rol". Na v0.22.0 kan de teller daardoor een of
meer hoger uitvallen dan Actueel in de Takenapp, zolang er oude
'gehaald'-rijen voor Yoobi-taken bestaan.

**Nog open.** Calculatie-taken hebben in de Takenapp nog geen eigen pil.
Een titelwijziging van zo'n taak in de Takenapp gaat niet terug naar de
calculatie (`trg_taak_spiegel` spiegelt alleen `voltooid_op`). Review-
knoppen (WhatsApp/mail) schuiven naar taken.html v0.23.0.

## Wat er op 27 september 2026 gedaan is: werkvoorraad-cron wacht 60 s, bewijsregel in Start (start_02)

**Aanleiding.** Op het dashboard stond een oranje bolletje bij
"Werkvoorraad uit Yoobi (wekelijks)": laatste gelukte run 15-09. De run
van dinsdag 22-09 stond in `cron.job_run_details` als `failed` met
"Operation timed out after 5002 milliseconds with 0 bytes received".
Tegelijk stond er in `fin_werkvoorraad` gewoon een stand van 22-09
06:00:17, `gestart_door=cron`, 126 projecten. Het werk was dus gedaan;
alleen cron had het wachten na 5 seconden opgegeven.

**Waarom eerdere runs wél slaagden.** De functie antwoordt sinds v5
direct met 202 (`EdgeRuntime.waitUntil`, regels 282–294 van
`fin-werkvoorraad-sync_v5_index.ts`) en haalt daarna pas Yoobi op. De
runs van 01-09 en 15-09 deden 10 seconden werk maar antwoordden binnen
een fractie van een seconde. Op 22-09 kwam er 5 seconden lang niets: de
functie kwam niet op tijd op gang (de stand kwam ook 7 seconden later
dan anders). Aanname: een trage opstart van de Edge Function. Het was
niet Yoobi, want de time-out zat vóór de Yoobi-aanroep en de stand was
compleet. De cron-opdracht had geen `http_set_curlopt`, dus gold de
standaard van 5 seconden. Sinds v5 klopte de uitzondering in 3.4
("bij deze job zegt een mislukte run wél iets") niet meer; gecorrigeerd.

**Gedaan, bestand `start_02_werkvoorraad_status.sql`** (drie delen,
allemaal herhaalbaar, met projectcheck bovenin):

1. **DEEL A.** `cron.alter_job` op `werkvoorraad-sync-wekelijks`: de
   opdracht begint nu met `select extensions.http_set_curlopt(
   'CURLOPT_TIMEOUT_MS', '60000');` gevolgd door de bestaande aanroep,
   letterlijk gelijk, sleutel uit de kluis. pg_cron voert de twee
   opdrachten in dezelfde sessie uit; dat was een aanname en is met
   DEEL T bewezen.
2. **DEEL T.** Tijdelijke job `werkvoorraad-sync-test`, twee minuten
   later, met exact de opdracht uit `cron.job`. Uitslag 27-09 09:17
   UTC: `succeeded`, "1 row", en 9 seconden later een stand met
   `gestart_door=cron`, 125 projecten. Daarna verwijderd met
   `cron.unschedule`.
3. **DEEL B.** `systeem_status()` vervangen (tekst uit
   `pg_get_functiondef`, twee wijzigingen): nieuw blok 3b, bewijsregel
   "Werkvoorraad uit Yoobi" op de laatste `bijgewerkt_op` uit
   `fin_werkvoorraad`, met erbij `cron` of `knop in Planning` en het
   aantal projecten; groen tot 8 dagen, oranje tot 15, daarna rood. In
   blok 4 heet de cronregel van deze job nu "Verzoek aangenomen" in
   plaats van "Gelukt". `start.html` is niet gewijzigd; die toont wat de
   functie teruggeeft. De bewijsregel telt ook handmatige verversingen
   via de knop in planning.html mee, en dat is de bedoeling: de vraag
   is of de werkvoorraad vers is, niet wie hem ververst heeft.

Eerst getest in een lokale Postgres 16 met nagebouwde tabellen (hele
bestand foutloos, controleregels GOED, functie geeft de nieuwe regel
terug), daarna in de echte database (A GOED, B GOED, testjob geslaagd).
De eerste echte weekrun met 60 seconden is dinsdag 29 september 08:00.

**Opgevallen, niet gerepareerd.** `zonder_code` staat in elke stand op 2
(Simons 2029 en Wilpshaar 2032, zie 3.2). De verwachting bij v5 dat dit
op 0 zou komen is dus niet uitgekomen. En `weggelaten_verlopen` staat op
46: dat is het driemaandsfilter dat Gian uit wil zetten om oude, nooit
afgesloten projecten met de hand op te ruimen. Beide zijn werk aan de
Edge Function, aparte chat.

**Handmatig testen van de cron-weg**, zonder op dinsdag te wachten: de
vorm uit 4.7 (backup-dump) met `POST`, adres
`.../functions/v1/fin-werkvoorraad-sync`, `'application/json'`, `'{}'`.
Verwacht 202 met `"gestart": true`; een minuut later een stand van
vandaag met `gestart_door=cron`. Op 27 september zo gedraaid.

## Wat er op 27 september 2026 verder gedaan is: Herhalend opgegaan in Taken (taken.html v0.23.0)

Besluit Gian: alle open taken behalve Actueel op één hoop, ook de
terugkerende. De rubriek Herhalend bestaat niet meer. Herhalers die pas
over meer dan een week aan de beurt zijn, staan standaard verborgen met
een "tonen"-regel onderaan Taken (dezelfde weekgrens als de oude rubriek),
zodat jaarlijkse herhalers de lijst niet vol zetten. Op een breed scherm
staan Actueel, Voltooid en Vervallen links en Taken rechts. Getest in Node
(parse, balans, runtimetest van de rubriekkeuze); nog niet in de browser.
Ontwerpregel blijft: een taak zit in Actueel, of in Taken, of is klaar.

## Wat er op 1 oktober 2026 gedaan is: betaalwijze altijd op de akkoordbevestiging van een plan (v4.83.0)

**Aanleiding.** Plan Geurden 2026-2036, betaalmodel Maandelijks, digitaal
geaccordeerd 01-10-2026 12:52. Op de akkoordbevestiging ontbrak de rij
Betaling. Oorzaak was geen bug maar een ontwerpgat uit v4.51.0/v4.63.0: de rij
stond alleen op het vel als `offerte_accorderingen.betaalkeuze` gevuld was, en
die kolom wordt uitsluitend gevuld als de klant móést kiezen (betaalmodel
`beide`). Bij Contant of Maandelijks viel er niets te kiezen en bleef het vel
stil.

**Bevinding bij het lezen van de Edge Function `offerte-accord`** (code door
Gian geplakt, 01-10-2026): de GET geeft sinds v4.51.0 al `betaalmodel` van het
plan terug, naast `keuze_nodig` en `betaalkeuze`. De app las dat veld nooit. De
overdracht uit de vorige sessie ("alleen `keuze_nodig`") was dus onjuist; er is
geen deploy nodig geweest. Ook gezien: de snapshot gaat heel door, maar alleen
zolang `magDocumentZien` waar is (bij akkoord tot 30 dagen na de reactie);
daarna is `snapshot` `null` terwijl de banner "is geaccordeerd" blijft staan.

**Besluit Gian (01-10-2026).** Route B met de bestaande route A als vangnet:
1. Bij het aanmaken van een planlink gaat `betaalmodel` mee in de snapshot
   (`_ohpAccordMaak`, insert in `offerte_accorderingen`). Wat de klant zag toen
   hij tekende, is leidend; een latere wijziging van het plan raakt de
   bevestiging niet.
2. Voor het vel, de banner, de bedankzin en het Accordeerlink-venster geldt
   één regel, `_accordEffectieveKeuze(betaalkeuze, snapshot, planBetaalmodel)`:
   klantkeuze → `snapshot.betaalmodel` → betaalmodel van het plan (klantpagina:
   `res.betaalmodel` uit de Edge Function; app: `_ohpState.plan` / `plan`) →
   niets. Alleen `contant` en `abo` tellen; `beide` zonder keuze geeft niets,
   zoals voorheen.
3. Geen SQL voor bestaande links (bewust: de terugval op het plan dekt ze, en
   de klant krijgt het exemplaar via Gians download). Op het vel is niet te
   zien of de klant koos of het plan voorschreef; gewoon "per maand" / "per
   beurt" (besluit Gian).

**Gewijzigd in `index.html`.** Nieuwe functie `_accordEffectieveKeuze` naast
`_accordBetaalLabel`/`_accordBetaalWoord`; klantpagina bepaalt `_keuzeEff` één
keer en gebruikt die voor banner, `_accordCtx` en (via `opts.betaalweg` in
`_accordWireActies`/`_accordVerstuur`) voor de bedankzin direct na akkoord; de
archiefquery in het documentenvenster leest nu ook `snapshot`; de twee
downloadpaden en de statuszin in het Accordeerlink-venster lopen door dezelfde
functie. `_bouwGetekendePdfBytes` is ongewijzigd: die krijgt de effectieve
keuze aangereikt als `info.betaalkeuze`.

**Geurden.** Open het plan → Accordeerlink → "getekend exemplaar" opnieuw
downloaden; het vel wordt elke keer opnieuw opgebouwd. Status na deze sessie:
door Gian te testen in de echte omgeving.

**Niet in deze brok.** Akkoorden buiten de link om (mondeling/mail): daar
bestaat geen rij in `offerte_accorderingen`, dus ook geen bevestiging. Blijft
open.

## Wat er op 2 oktober 2026 gedaan is: materiaalaandeel-check in de calculatie (v4.84.0)

**Vakregel.** Van de som arbeid plus materiaal is in de schilderspraktijk
hooguit 20% materiaal; in circa negen van de tien klussen klopt die
verhouding (bron: Gian, mondeling 02-10-2026). Zit materiaal erboven, dan
is dat meestal een signaal van een calculatiefout (eenheid, rendement,
hoeveelheid) en soms een bijzondere klus. Dit is de eerste prijsgevoel-
controle uit `controle_calculatie_offerte_spec.md` (laag 3), maar bewust
los van de Controleer-knop: een live signaal in de calculatie zelf.

**Rekenbasis (besluiten Gian 02-10-2026).**
- Breuk: materiaal verkoop / (arbeid + materiaal verkoop). Waarschuwing
  zodra het aandeel groter is dan 0,20 (`MAT_AANDEEL_MAX` in `index.html`,
  vaste constante, geen instelling).
- Per regel: `t.arbeid` en `t.matVerkoop` uit `calcRegelTotalen`. Arbeid is
  daar al inclusief uurloon en de staat-toeslag van de regel (factor
  `1 + toeslag/100` op uren en arbeid, niet op materiaal); materiaal is
  toeslagvrij. Beide in euro, dus de breuk kan er direct op rekenen.
- Totaalpaneel: `arbeid` zoals het paneel toont (inclusief afrondingstoeslag
  bij volle dagen) en `matVerkoop` uit `calcProjectTotalen`. Inactieve
  regels, onderdelen en hoofdgroepen vallen er via `_isActief` vanzelf uit.
- Buiten de breuk: opslagen klein materiaal, afval en ARBO, reis, staart.
- Geen ondergrens in bedrag. Een regel met vooral kit en weinig uren krijgt
  gewoon zijn signaal; de beoordeling blijft bij de calculator.

**Weergave.** In de regelkop naast `mat. € …` een oranje `⚠ 27%`
(klasse `mat-aandeel-tag`, zelfde kleuren als de v4.81.0-waarschuwing),
met bij aanraken de rekenbasis in woorden. Op het totaalpaneel onder
"Totaal materiaal incl. toeslagen" een ingesprongen regel "Materiaalaandeel
(vakregel ≤ 20%)" met het percentage: grijs eronder, oranje vet met ⚠
erboven. Niets wordt opgeslagen; het is afgeleide informatie. Geen melding
in offerte, Controleer-lijst, mail of taak.

**Gewijzigd in `index.html`.** Helpers `_matAandeel` en `_matAandeelTitel`
plus constante `MAT_AANDEEL_MAX` naast `calcRegelTotalen`; één regel in
`renderRegel` (regel-stats) en één blok in `renderTotals`; drie CSS-regels.
Rekenkern ongewijzigd. Geen SQL, geen deploy.

**Getest.** Node-parse van het scriptblok, CSS-accoladebalans 814/814,
div-balans gelijk aan live, runtime-test van de breuk met zes gevallen
(onder, precies 20%, boven, leeg, alleen materiaal, met 30% toeslag).
Status: door Gian te testen op iPad/iPhone met een echte calculatie
waarvan hij weet dat hij scheef zit.

**Niet in deze brok.** Grens als instelling in `app_settings`; opname in de
Controleer-lijst; per-onderdeel of per-hoofdgroep signaal (per regel en
totaal bleken genoeg om te zien waar het scheefgaat).

### Aanvulling v4.85.0 (zelfde dag): stoplicht

Op verzoek van Gian (signaal kreeg te weinig aandacht) toont de regelkop het
materiaalaandeel nu altijd, en kleuren regelkop en totaalpaneel in drie
standen: groen tot en met 20% (`MAT_AANDEEL_MAX`), oranje tot en met 30%
(`MAT_AANDEEL_KRITIEK`), rood vet daarboven. Helper `_matAandeelKlasse`
geeft de CSS-klasse (`is-ok`, `is-hoog`, `is-kritiek`). Het ⚠ staat alleen
bij oranje en rood. Rekenbasis ongewijzigd.

## Wat er op 2 oktober 2026 verder gedaan is: Naar Craft maakt het beeldresultaat zichtbaar (v4.85.1)

**Aanleiding.** Melding van Gian: foto's komen niet in Craft aan, de app zegt
alleen "Werkvoorbereiding naar Craft gestuurd". Onderzoek in de live code:
`_toast` vervangt de vorige melding direct, dus de melding over de
afbeeldingen was nooit zichtbaar. De fotostap kan dus al langer stil falen
zonder dat iemand het ziet. Dit is een instantie van het principe uit de
projectkennis: de app moet fouten zelf zichtbaar maken, niet via een consult.

**Wat vaststaat.** De PDF "Offerte compleet" toont de foto's wél (bron: Gian,
02-10-2026). Die route laadt foto's op dezelfde manier als Naar Craft
(`_fotoNaarDataUrl` vs `_craftFotoDataUrl`, beide `crossOrigin='anonymous'`
op dezelfde signed url). Het omzetten in de browser is dus in orde.

**Hoofdverdachte (aanname, nog niet bewezen).** De Edge Function
`craft-werkvoorbereiding` of de Craft-API zelf weigert de uploads. Naar
Craft stuurt het veld `base64` mét `data:image/jpeg;base64,`-prefix; de
steigerroute (`steiger-aanvraag`) stuurt zonder prefix. In v4.9.0 werkte dit,
dus de functie strip(te) de prefix; of dat nog zo is, is alleen in de
functiecode te zien (niet in de projectkennis, Gian moet die plakken).

**Gebouwd (`index.html` v4.85.1).** Slotmelding bevat het beeldresultaat;
venster met reden per foto en Craft-status per afbeelding bij problemen;
`_craftBouwFotos(c, diag)` vernieuwt alle fotolinks vooraf. Verzending
ongewijzigd, geen SQL, geen deploy.

**Volgende stap.** Gian drukt één keer op Naar Craft bij een calc met foto's
en leest de melding of het venster. Statussen ≠ 200 → Edge Function/Craft
(functiecode nodig). "Niet kunnen omzetten" → client-kant, dan afwijking
t.o.v. de PDF-route onderzoeken.

## Wat er op 3 oktober 2026 gedaan is: agenda-abonnement vanuit de planning (planning.html v0.13.0)

**Aanleiding.** Gian wilde de planning in de agenda van de telefoon. Besluit
na afweging: abonnements-feed (iCalendar), eenrichting, één hele-dag-item
per project per werkdag, per medewerker gefilterd. Geen tweewegs koppeling
met de Google-API en geen losse ICS-downloads (die verouderen stil).

**Wat er nu is.**
- SQL `planning_02_ics_token.sql`: kolom `plan_medewerkers.ics_token` plus
  unieke index `plan_medewerkers_ics_token_uniek`. Project-guard op het
  bestaan van de drie planningstabellen, idempotent. Geen RLS-wijziging.
- Edge Function **`planning-ics`** (nieuw; broncode hoort in de besloten
  repo `ernes-edge-functions`). **Verify JWT UIT**, zoals `taak-push`: een
  agenda-app stuurt geen kopregels mee. Toegang zit uitsluitend in
  `?t=<ics_token>`. Leest `plan_medewerkers`, `plan_uren`, `plan_verlof`
  en de laatste `fin_werkvoorraad`-stand met de service-rol; schrijft
  nooit. Antwoordt `text/calendar`, hele-dag-afspraken, UID
  `<yoobi_code>-<medewerker_id>-<datum>@ernes`, bereik −30/+365 dagen,
  `X-PUBLISHED-TTL:PT1H`. Geen geheimen buiten `SUPABASE_URL` en
  `SUPABASE_SERVICE_ROLE_KEY` (zet Supabase zelf klaar).
- planning.html v0.13.0: knop **Agenda** per medewerker in Beheer, paneel
  met webcal-link, kopiëren, openen, vernieuwen, intrekken, QR. Zie
  `CHANGELOG_planning.md`.

**Teller Edge Functions.** Sectie 3.2 noemt "zestien" (stand 9 augustus).
Sindsdien zijn er in elk geval `steiger-aanvraag` (26 september) en nu
`planning-ics` bijgekomen. Het getal in 3.2 is daarmee **[TE CONTROLEREN]**
tegen de lijst in Studio; niet in deze sessie gecorrigeerd omdat ik de
tussenliggende stand niet zelf heb geteld.

**Beheer en nood.**
- Medewerker lekt zijn link → in planning.html *Link vernieuwen*; de oude
  URL geeft daarna 404. Of in Studio: `update plan_medewerkers set
  ics_token = null where naam = '…'`.
- Agenda van een medewerker blijft leeg → eerst `GET` op de link in een
  browser: 404 = token klopt niet, 503 = databasefout (log van de
  functie), 200 zonder `VEVENT` = geen uren/verlof in het bereik.
- Functie weg of niet uitgerold → alle abonnementen tonen niets of een
  fout in de agenda-app; de planning zelf werkt gewoon door.

**Bewijs.** SQL op lokale Postgres 16 (guard, idempotentie, uniciteit);
`deno check` plus 20 mocktests op de functie en parsing van de uitvoer
door ical.js; QR-generator door jsQR teruggelezen op 120 teksten;
planning.html parse/balans en runtime-harnas. **Niet getest:** de echte
keten tot in Apple en Google Agenda; de Google-menutekst in de uitleg is
een aanname.

## Ook op 3 oktober 2026: agenda-feed als tijdblokken, volgorde per dag (planning.html v0.14.0, planning-ics v2)

**Aanleiding.** De feed van die ochtend werkte op de iPhone (bevestigd met
schermafbeeldingen), maar als hele-dag-items. Gian wilde blokken in de
dagweergave. Kader: werkdag altijd 08:00–16:15, pauze 10:00–10:15 en
12:30–13:00, nooit bewust meer dan 7,5 uur per dag.

**Wat er is.**
- `planning-ics` **v2**: tijdblokken met `TZID=Europe/Amsterdam` en een
  eigen `VTIMEZONE`. Dagindeling staat vast in de constante `WERKBLOKKEN`
  in de functie; aanpassen = functie wijzigen en opnieuw uitrollen. Meer
  dan 7,5 uur loopt zichtbaar voorbij 16:15. Link en token ongewijzigd,
  dus bestaande abonnementen schakelen vanzelf om.
- SQL `planning_03_volgorde.sql`: `plan_uren.volgorde` (1 = eerst, leeg
  = regel grootste blok eerst, dan klant). Guard eist `planning_02`.
- planning.html v0.14.0: knop **eerst** in het dagvenster onderaan het
  bord bij twee of meer projecten op een dag. Dezelfde sorteerregel staat
  op twee plekken: `dagProjecten()` in de app en `maakAfspraken()` in de
  functie. **Wijzig je de ene, wijzig dan de andere.**

**Nood.** Blokken staan op verkeerde tijden na de wintertijdwissel →
eerst controleren of de agenda-app de `VTIMEZONE` overneemt (de regels
staan in de functie); als noodgreep de feed tijdelijk terug naar v1
(hele dag) uit de repo `ernes-edge-functions`. Volgorde klopt niet in de
agenda maar wel in het dagvenster → de agenda-app heeft nog niet ververst
(Google tot een dag).

**Bewijs.** Zie `CHANGELOG_planning.md` v0.14.0: Postgres-test van de SQL,
`deno check` plus 31 mocktests en ical.js-parse (08:00 Amsterdam = 06:00
UTC in oktober), parse/balans/runtime-harnas op planning.html. Niet in de
echte agenda-app getest na deze wijziging.

## Wat er op 3 oktober 2026 gedaan is: kennisgevingen aan de klant en taken daarvoor (planning.html v0.15.0–v0.16.1)

> Deze sectie is op 4 oktober achteraf geschreven uit het chat
> "Automatische planningsnotificaties via Resend" en `CHANGELOG_planning.md`;
> de SQL-bestanden en de Edge Function-bron staan niet in de repo.
> Open punt: `planning_04/05/06_*.sql` en de `index.ts`-bestanden alsnog in
> de repo en in `ernes-edge-functions` archiveren.

**Wat het is.** Vanuit het planningsbord gaan drie korte mails naar de
klant: de geplande maand (signaal vanaf de maandag na de eerste ingeplande
uren), de week (vanaf twee weken vóór de startweek) en de startdag (de week
ervoor). Versturen blijft handmatig, met de tekst in beeld. Afzender
`info@ernes.nl` (tot 20 oktober 2026 `planning@ernes.nl`), reply-to `info@ernes.nl`, bcc `administratie@ernes.nl`.
Verschuift de start na een mail naar een andere periode, dan toont het bord
dat oranje en maakt "opnieuw" een correctietekst (v0.16.1).

**Onderdelen.**

| Onderdeel | Wat | Bijzonderheden |
|---|---|---|
| `planning_04_kennisgevingen.sql` | kolommen `plan_projecten.contact_naam/contact_email`; tabel `plan_kennisgevingen` (yoobi_code, soort maand/week/dag, verzonden_op, overgeslagen, aan, aan_naam, door, periode_tekst, start_bij_verzending, onderwerp, tekst, resend_id) | RLS: authenticated alles, anon niets. Laatste rij per soort geldt |
| `planning_05_aanhef.sql` | `plan_projecten.contact_aanspreekvorm` en `contact_achternaam` | heer/mevrouw/echtpaar/familie/zakelijk (v0.16.0) |
| Edge Function `planning-kennisgeving` v2 | controleert body en login, mailt via Resend, schrijft de rij, werkt de contactpersoon bij | **Verify JWT AAN**. Ook v2 met de volledige mailhandtekening (v0.15.2) |
| Edge Function `planning-kennisgeving-taken` v1.1 | rekent dezelfde signalen uit als het bord en zet per open signaal één taak in `taken` bij `maud`; sluit taken waarvan het signaal weg is; `?droog=1` schrijft niets | **Verify JWT UIT**, toegang via `x-aftap-key` (= `AFTAP_SECRET`). Taakvorm: `bron 'planning'`, `bron_ref` leeg (die kolom is uuid), `bron_kenmerk` `kennis-maand\|week\|dag:<Yoobi-code>` of `correctie-…:<code>`, `gepland_op` vandaag 08:00 |
| `planning_06_taken_bron.sql` | `planning` in `taken_bron_check`; unieke index `taken_planning_open_uidx` op `bron_kenmerk` (open, niet vervallen); cronjob `planning-kennisgeving-taken-werkdagen` `35 6 * * 1-5` | vervangen op 4 oktober door brok 7, zie hieronder |

**Signaalregels staan twee keer**: in planning.html brok 7 én in de
functie `planning-kennisgeving-taken`. Wijzig je ze, wijzig dan beide.

**Les van die dag.** Bij het deployen van een *nieuwe* functie in de
Supabase-editor is de bestaande `planning-kennisgeving` per ongeluk
overschreven met de code van de takenfunctie. Hersteld door v2 opnieuw te
plakken. Voortaan vermeldt elke uitrolinstructie "New function" én de
eerste coderegel waaraan je het juiste bestand herkent.

## Wat er op 4 oktober 2026 gedaan is: kennisgevingstaak sluit meteen, ronde dagelijks (planning.html v0.18.0)

**Aanleiding.** Zondag 4 oktober: de in de planning verstuurde
aankondigingen bleven als taak bij Maud staan. De ronde die ze sluit
draaide alleen ma–vr. Besluit Gian: meteen sluiten vanuit de planning én
de ronde dagelijks.

**Wat er veranderd is.**
- `planning.html` v0.18.0: na versturen of overslaan zet
  `kennisSluitTaak(code, soort)` direct `voltooid_op` op de open
  planning-taak (`bron 'planning'`, `bron_kenmerk` in
  `kennis-<soort>:<code>` / `correctie-<soort>:<code>`). Statusbalk meldt
  " · taak in de taken-app gesloten" of "NIET gesloten (zie console)".
  Faalt het, dan is de verzending toch gelukt en sluit de dagelijkse ronde
  de taak alsnog.
- `planning_07_taken_cron_dagelijks.sql`: job `…-werkdagen` weg,
  `planning-kennisgeving-taken-dagelijks` met `35 6 * * *` erin, zelfde
  aanroep. Drie controleregels.

**Nog te bevestigen in het echt** (stond al open sinds 3 oktober): dat de
afvinktrigger `trg_taak_melding_signaal` geen mail stuurt bij een
`voltooid_op` zonder `afvink_melding`. De eerste keer versturen of overslaan
na v0.18.0 is die test; de dagelijkse ronde van 5 oktober de tweede.

## Wat er op 4 oktober 2026 gedaan is: verf per verfsysteem op de werkbon, aan/uit-vinkjes ook daar (index.html v4.86.0)

Gian wilde op de werkbon per hoofdgroep de totaal benodigde verf per
verfsysteem, als bestelhulp bij de groothandel. Dat blok staat er nu
onderaan, onder "Materiaal totaal voor project": per hoofdgroep elk
verfsysteem met de hoeveelheid en de verf per materiaal. Nieuwe helper
`_aggregeerVerfPerSysteem` in index.html, gevoed vanuit `printWerkbon`.

Onderweg gemeten dat de werkbon de aan/uit-vinkjes negeerde: uitgezette
regels, onderdelen en hoofdgroepen stonden op de bon en telden mee in
materiaal en uren (de offerte filterde al sinds v3.84.2). Gerepareerd in
dezelfde release. Wie dus vóór v4.86.0 verf bestelde op basis van een
werkbon van een calculatie met uitgezette delen, bestelde te veel.

Alleen index.html en CHANGELOG.md geraakt. Geen SQL, geen Edge Function,
geen cronjob. Getest met Node-tests op de code uit het bestand (13
geslaagd); nog niet op papier.

## Wat er op 5 oktober 2026 gedaan is: vervallen delen op de werkbon (index.html v4.87.0)

Vervolg op v4.86.0. De aan/uit-vinkjes werken met opzet ook op een
vergrendelde calculatie (v3.11.0), dus een uitgezet deel verdween sinds
v4.86.0 ook spoorloos van de werkbon van een geaccordeerd werk. Nu blijft
het staan, grijs en doorgestreept, met label "vervallen na akkoord"
(geaccepteerd) of "uitgezet, niet in offerte" (gereed/verzonden/verloren);
in concept/afspraak blijft het weg. Telt nergens mee. Alleen `printWerkbon`
en wat print-CSS in index.html; geen SQL, geen Edge Function. 20 Node-tests
plus een headless-Chromium-render van de bon.

## Ook op 5 oktober 2026: werkbon als PDF mee naar Craft (index.html v4.88.0, Edge Function craft-werkvoorbereiding v4)

Naar Craft stuurt nu in drie stappen: tekst, afbeeldingen, en als derde de
werkbon als PDF onder het kopje Documenten van het Craft-document. De PDF
ontstaat in de browser (`_werkbonPdfBlob`: eigen iframe met de print-CSS,
A4-verdeling, html2canvas + pdf-lib, dezelfde bouwstenen als de
planbijlage) en gaat als base64 naar de Edge Function, die hem via
`/upload` plaatst en terugvalt op de 3-staps `/upload-link`-route.

Bestand: `craft-werkvoorbereiding_v4_index.ts`, te plakken in Supabase
Dashboard → Edge Functions → craft-werkvoorbereiding. Secrets ongewijzigd
(`CRAFT_API_BASE`, `CRAFT_API_TOKEN`). Geen SQL.

Bewijsstand: de app-kant is in headless Chromium gedraaid en de Edge
Function tegen een nagemaakte Craft-API; tegen de echte Craft-API is nog
niets gemeten. De functie meldt per stap de Craft-status terug, zodat de
eerste echte poging meteen vertelt welke route werkt. Oude app met nieuwe
functie, of nieuwe app met oude functie: beide blijven werken; alleen de
werkbon komt dan niet of zonder bevestiging aan.

## Wat er op 9 oktober 2026 gedaan is: status van kennisgevingen en nabel-signaal (planning.html v0.19.0)

**Aanleiding.** Na een verstuurde aankondiging was niet te zien of de
klant hem gekregen had. Besluit Gian: afgeleverd/gebounced (hard, uit de
Resend-webhook), geopend (indicatie), bevestigd (knop in de mail); na
3 werkdagen zonder bevestiging een signaal op het bord én een taak
"nabellen" bij Maud. Bij een bounce meteen een taak "NIET afgeleverd".

**Wat er nu is.**

| Onderdeel | Doet | Bijzonderheden |
|---|---|---|
| `planning_08_kennisgeving_status.sql` | acht kolommen op `plan_kennisgevingen` (`afgeleverd_op`, `geopend_op`, `bounce_op`, `bounce_reden`, `bevestigd_op`, `bevestig_token`, `webhook_laatste`, `webhook_laatste_op`), index op `resend_id`, unieke index op `bevestig_token` | project-guard, idempotent, geen RLS-wijziging; gedraaid 9 oktober, vijf controles GOED |
| Edge Function `planning-kennisgeving-status` v1 (nieuw) | ontvangt de Resend-webhook, controleert de Svix-handtekening, zoekt de rij op `resend_id`, zet de tijdstempels | **Verify JWT UIT**; geheim `RESEND_WEBHOOK_SECRET`. Account-breed: events van offertes en taakmails komen ook binnen en worden met 200 "niet van ons" genegeerd. Een 500 laat Resend het later opnieuw proberen |
| `bevestig.html` v1.1 (nieuw, GitHub Pages) | de pagina na de knop in de mail; bevestigt vanzelf bij openen (POST door het script) en toont "Bedankt" | geen Supabase-sleutel in de pagina. Risico aanvaard (besluit Gian): een mailscanner die de pagina écht draait geeft een valse bevestiging; de functie logt per bevestiging de user-agent |
| Edge Function `planning-kennisgeving-bevestig` v2 (nieuw) | JSON-API achter bevestig.html: GET geeft status, POST zet `bevestigd_op` en sluit de nabel-taak | **Verify JWT UIT**; toegang via het token. **Geen HTML uit Edge Functions**: Supabase herschrijft `text/html` bij GET naar `text/plain` (docs) — daarom staat de pagina op GitHub Pages; v1 deed het fout |
| Edge Function `planning-kennisgeving` v3.1 | als v2, plus token aanmaken, knop in de mail (naar `gianernes.github.io/schilders-calc/bevestig.html?t=…`), token in de rij | **Verify JWT AAN** (ongewijzigd) |
| Edge Function `planning-kennisgeving-taken` v1.3 | als v1.1, plus signalen `nabellen-<soort>` (3 werkdagen zonder bevestiging, alleen voor mails mét knop = `bevestig_token` gevuld) en `bounce-<soort>` | nabel-/bouncetaken mogen wél handmatig worden afgevinkt en komen dan niet terug tot er opnieuw is verstuurd; `bron_kenmerk` `nabellen-…:<code>` / `bounce-…:<code>` |
| planning.html v0.19.2 | labels "✉ niet afgeleverd" (rood) en "✉ nabellen" (oranje) op het bord, status achter "verstuurd …" in het paneel; `kennisSluitTaak` sluit ook nabel-/bouncetaken | signaalregels staan dubbel: in planning.html (brok 7) en in de taken-functie; wijzig beide |

**Resend-instelling (door Gian te doen, zie ook CHANGELOG_planning.md
v0.19.0).** Webhook naar `…/functions/v1/planning-kennisgeving-status`
met events delivered, bounced, delivery_delayed, opened; Signing secret
in de Edge Function secrets als `RESEND_WEBHOOK_SECRET`. Open-tracking
(voor "geopend") vraagt een tracking-subdomein `links.ernes.nl` met een
CNAME bij Ed Mordant — op 9 oktober nog niet besloten. Click-tracking
uit laten: het zou de bevestigingsknop via Resend omleiden.

**Wat niet draait zonder die instelling.** Alles behalve de
webhook-kolommen: de knop in de mail, de bevestiging en de nabel-taak
werken ook zonder webhook. Zonder webhook blijven afgeleverd/geopend/
bounce leeg en komt er geen bouncetaak.

**Aantal Edge Functions.** Er zijn er twee bijgekomen; het aantal in de
kop van 3.2 is sinds de planning-functies van 3 oktober niet bijgewerkt
— **[TE CONTROLEREN: tel ze in het dashboard en zet de kop recht]**.

**Open punt (blijft).** De `index.ts`-bestanden van de planning-functies
en de planning-SQL staan niet in de openbare repo; de broncode van 9
oktober is in deze sessie geleverd en hoort in de besloten repo.

## Wat er op 11 oktober 2026 gedaan is: adres in het locatieveld van de Google-afspraak (Edge Function opname-boekingen v5)

**Aanleiding.** De klantboekingen zetten postcode en huisnummer in de
omschrijving van de afspraak, niet in het veld Locatie. Daardoor was het
adres in de agenda-app op de telefoon niet aanklikbaar voor de
routeplanner. Gian: "geen gezoek meer tijdens de opnamen".

**Uitgezocht en getest.** Google-documentatie: `events.patch` wijzigt één
veld; `calendar.events.owned` is het smalste schrijfbereik (alleen
agenda's die de gebruiker zelf bezit). Of de organisator de locatie van
een boeking uit een afsprakenplanning mag wijzigen stond nergens; Gian
heeft het met de hand getest op één boeking: wijzigen lukt en Google
maakt er direct een klikbaar adres met speld van.

**Gedaan.**

| Stap | Wat | Door wie |
|---|---|---|
| Workspace-beheerconsole | `calendar.events.owned` toegevoegd aan de domeinbrede machtiging van client 118275053978788387332; `calendar.readonly` en `drive.file` ongewijzigd | Gian |
| Edge Function `opname-boekingen` v5 | bereik uitgebreid; `locatie_voorstel` per boeking; na de tabelsync patcht de schrijfrun het locatieveld (regels in 3.2); nieuw blok `locatie` in de uitvoer; `?locatie=0` | geleverd als `opname-boekingen_v5_index.ts`, `deno check` en `deno lint` schoon |
| Bewijs | droogloop: `ok: true`, 17 kandidaten; schrijfrun: `gezet: 17`, `mislukt: 0`; op de telefoon speld aanwezig bij Pascal Laven (14 okt) | Gian |

**Besluit vervangen.** Het readonly-besluit van 9 augustus 2026 (geen
schrijfrechten op de agenda) is hiermee bewust losgelaten, met het
smalste bereik dat volstaat.

**Open punten.** `opname-boekingen_v5_index.ts` hoort in de besloten
repo `ernes-edge-functions` (door Gian). De marge "vandaag of later" is
ruim 24 uur, waardoor de eerste run ook twee boekingen van de dag ervoor
een adres gaf; onschadelijk, niet aangepast.

---

## Wat er op 15 oktober 2026 gedaan is: klantenkaart (kaart.html v0.1.0, tabel yoobi_klant_geo, start.html v0.3.0)

**Aanleiding.** Gian wil zien waar de klanten in Zuid-Limburg zitten om
het campagnegebied te bepalen (Google Ads, folders, wintercampagne).
Intern, alleen na inloggen; nooit openbaar.

**Gemeten vooraf** (leesquery's `kaart_00_meting.sql`, gedraaid door
Gian in Studio): 889 klanten in `yoobi_klanten`, 878 met adres en
plaats, 828 met postcode; nergens in het schema coördinaten; huisnummer
zit in het adresveld; categorieën Particuliere klant (640), Klant (106),
Particuliere prospect (80), Prospect (48), leeg (11), Leverancier (3),
zakelijk partner (1); 577 klanten met minstens één project, waarvan 211
in de laatste 2 jaar, 379 in 5, 564 in 10; RLS op alle yoobi_-tabellen
via `yoobi_mag_lezen()`; `yoobi_toegang` bevat `maud@ernes.nl` en
`administratie@ernes.nl`.

**Besluiten** (ask_user_input): standaard alleen klanten, prospects
via schakelaar; klanttype-filter particulier/zakelijk op basis van de
categorie; buitenlandse adressen overslaan (PDOK kent alleen NL);
tegels van PDOK met terugval naar OpenStreetMap (keuze bouwchef).

**Gedaan.**

| Stap | Wat | Door wie |
|---|---|---|
| `kaart_01_klant_geo.sql` | nieuwe tabel `public.yoobi_klant_geo` (klant_code, lat, lon, bron, zoekvraag, pdok_weergave, adres_hash, geocodeerd_op, fout); RLS ALL voor authenticated via `yoobi_mag_lezen()`, zelfde patroon als `yoobi_storingsnotities`; bewust geen foreign key naar `yoobi_klanten`, de sync blijft onaangeraakt | geleverd; gedraaid en bevestigd door Gian (controleblok: tabel 1, RLS aan, 1 policy, 1 trigger, 0 rijen) |
| `kaart.html` v0.1.0 | login via `yoobi_toegang`; Leaflet 1.9.4 + markercluster 1.5.3 (jsdelivr, versies geverifieerd bij npm); PDOK BRT-tegels met OSM-terugval; filters periode/klanttype/plaats/prospects; telling per plaats; geocoderen alleen op knopdruk via PDOK Locatieserver, resultaat in `yoobi_klant_geo`, adreswijziging herkend via `adres_hash` | geleverd; `node --check` schoon, div-balans 29/29, adresfuncties getest op de 25 steekproefadressen uit de meting |
| `start.html` v0.3.0 | tegel Klantenkaart | geleverd |
| `CHANGELOG_kaart.md`, `CHANGELOG_start.md` | nieuw / bijgewerkt | geleverd |

**Nog niet getest** (pas na uitrol op GitHub Pages): de PDOK-tegel-url
(`service.pdok.nl/brt/achtergrondkaart/wmts/v2_0/standaard/EPSG:3857/{z}/{x}/{y}.png`,
uit voorbeeldcode), het geocoderen in de echte browser, en de upsert
in `yoobi_klant_geo` onder RLS. De terugval naar OpenStreetMap en de
foutmeldingen vangen een mislukking zichtbaar op.

**Zelfde dag, v0.1.1.** Eerste test op GitHub Pages: login, laden,
telling en pins werkten; één pin "Simpelveld" stond naast Eindhoven.
Query op `yoobi_klant_geo` (door Gian): 31 pins met een PDOK-weergavenaam
die niet bij de Yoobi-plaats paste, 18 echt fout. Oorzaak: bij een
niet-bestaande postcode geeft de PDOK-zoekfunctie het eerstbeste adres
elders in het land terug en v0.1.0 nam dat blind over. v0.1.1 toetst elk
resultaat aan huisnummer en postcode (of straat), probeert daarna op
straat + plaats, en zet anders de reden in de lijst; postbussen en
adressen zonder huisnummer worden niet opgezocht; eerder opgeslagen
pins worden bij het laden nagekeken. Getest op de 31 gemeten regels, 31
juist. Dezelfde zwakte zit nog in `_pdokGeocode` in `index.html` (daar
ziet de gebruiker het resultaat wel direct op het scherm); niet
aangepast.

**Kanttekening.** "Laatste project" is de jongste `einddatum` (anders
`startdatum`) uit `yoobi_projecten`: contractdata, geen uitvoerdata.
Alleen de twee accounts in `yoobi_toegang` zien de kaart.

## Wat er op 19 oktober 2026 gedaan is: prullenbak voor verwijderde calculatie-onderdelen (index.html v4.96.0, drie SQL-bestanden)

**Aanleiding.** Op 10 oktober 2026 verdwenen bij de opname van Amkreutz
de binnen-onderdelen uit de database, tussen 08:38 en 09:29 UTC, zonder
spoor. Uit de code (v4.94.0): alle toevoegpaden wachten op bevestiging
van Supabase, dus wat op het scherm stond, stond in de database;
verwijderen (`delOd`, `delHg`, `delCalc`) was definitief via FK CASCADE,
zonder vangnet. De API-logboeken waren verlopen (Pro, 7 dagen), dus de
oorzaak is niet meer te meten. Alle vier de verwijderpaden in de app
beginnen met een bevestigingsvenster; de code kent geen `rpc`-aanroepen
en geen ander pad waarlangs meerdere onderdelen ineens verdwijnen.
Onherstelbaar, opnieuw ingevoerd. Gian denkt zelf nog na over wat er
misging.

**Keuze.** Een vangnet in de database (optie B) en niet een kolom
`verwijderd_op` met filters in de app (optie A): de app merkt er zo niets
van, de dashboardtotalen en de Yoobi-koppeling blijven kloppen, en het
vangt ook wat buiten de app om verwijderd wordt (Studio, een toekomstige
fout). Bewaartermijn 90 dagen.

**Database (drie bestanden, alle door Gian gedraaid, alle controles GOED).**
`prullenbak_01_tabellen.sql`: tabel `prullenbak` (batch = transactienummer,
tabel, rij_id, ouder, calculatie_id, omschrijving, de rij als JSON,
verwijderd_op, verwijderd_door, hersteld_op), RLS en rechten naar het
sjabloon, dertien `before delete`-triggers, functies `prullenbak_vang`,
`prullenbak_calc_id`, `prullenbak_herstel`, `prullenbak_opruimen`,
`prullenbak_ouder_bestaat`, `prullenbak_cron_stand`, view
`prullenbak_overzicht`, cronjob `prullenbak-opruimen`.
`prullenbak_02_externe_posten.sql`: veertiende trigger op
`onderhoudsplan_externe_posten` (uit de FK-query van Gian bleek die te
cascaden; de FKS-lijst in de projectkennis was ouder dan de database).
`prullenbak_03_calculatie_tijd.sql`: vijftiende trigger op
`calculatie_tijd` (bijgekomen in v4.95.0).

Gemeten met de FK-query van 19 oktober (door Gian): alles onder
`calculaties` cascadet; `offerte_controle_log.calc_id` en
`opname_boekingen.calculatie_id` staan op SET NULL en worden bij
verwijderen losgekoppeld, niet gewist. Na een terugzetactie blijven die
koppelingen leeg; bewust geaccepteerd.

**App (v4.96.0).** Onderaan de calculatielijst een inklapbare groep
Prullenbak, standaard dicht, met per bovenste verwijderde rij
(calculatie, hoofdgroep, onderdeel of regel): wat, bij welke calculatie,
wanneer, hoeveel rijen eronder meegingen, knop Terugzetten (grijs als de
calculatie zelf ook weg is). Terugzetten gaat via `rpc('prullenbak_herstel')`,
daarna wordt de calculatie-body herladen of de calculatie-header
opnieuw opgehaald. Zoeken in de lijst zoekt ook in de prullenbak. Een
hoofdgroep met inhoud verwijderen vraagt nu om de naam in te typen;
de bevestigingsteksten verwijzen naar de prullenbak. Zonder de SQL blijft
de groep gewoon weg.

**Getest.** SQL lokaal in Postgres 16 op een nagebouwd schema met cascade:
idempotentie, hoofdgroep weg en terug (9 rijen, kozijn-JSON intact), hele
calculatie weg en terug (20 rijen), dubbel terugzetten geweigerd,
onderdeel zonder ouder geweigerd, kolom erbij/weg na verwijderen,
opruimen op leeftijd, verwijderen gaat door als de prullenbak zelf kapot
is. App: node-parse, div-balans 1356/1359 (ongewijzigd), 18 proeven op
de prullenbak-functies en de naamdrempel met een nep-Supabase, 6
proeven op de lijstweergave (dicht, open, leeg, zoeken).

**Niet getest.** In de browser en op de iPad. Foto's: de prullenbak
bewaart de foto-rij, niet het bestand in de bak `calculatie-fotos`; of de
app bij verwijderen ook het bestand weghaalt is niet nagekeken.
Teruggezette meetstaat-auto-regels naast een intussen opnieuw opgebouwde
meetstaat: niet beproefd.

## Wat er op 22 oktober 2026 gedaan is: kennisgevingen per fase, fasen houden hun id (planning.html v0.22.0)

**Aanleiding.** Een project dat in fasen is geknipt kreeg maar één
cyclus kennisgevingen, op de start van fase 1; fase 2 (bv. Pastorie
H. Cornelius, april 2027) kreeg nooit een signaal. Daarnaast bleek
(gemeten: `plan_middelen.fase_id` is `on delete set null`) dat elke knip
of samenvoeging alle fasen verwijderde en opnieuw aanmaakte, waardoor
hulpmiddelen hun fase kwijtraakten. Besluiten Gian: hele cyclus per
fase, ook de maand; elke fase los; stabiele fase-id's; nabellen vervalt
als een latere kennisgeving wél bevestigd is.

**Wat er nu is.**

| Onderdeel | Doet | Bijzonderheden |
|---|---|---|
| `planning_09_kennisgeving_fase.sql` | kolom `fase_id` op `plan_kennisgevingen` → `plan_fasen`, `on delete set null`, index | project-guard, idempotent; gedraaid 22 oktober, drie controles GOED. Rijen zonder `fase_id` horen bij de eerste fase |
| planning.html v0.22.0 | fasen worden bijgewerkt in plaats van verwijderd+aangemaakt; bij samenvoegen gaan hulpmiddelen en kennisgevingen van de opgeslokte fase eerst over naar de blijvende; kennisgevingen, labels, teller, paneel en mailteksten per fase; nabelregel | signaalregels blijven dubbel (brok 7 en de taken-functie). Hernummeren in twee stappen (+1000, dan definitief) vanwege de unieke beperking `plan_fasen_yoobi_code_volgnr_key` op `(yoobi_code, volgnr)` (gemeten 22 oktober) |
| Edge Function `planning-kennisgeving` v3.2 | als v3.1, plus `fase_id` in body en rij | **Verify JWT AAN** (ongewijzigd). **Is nooit live gekomen:** op 27 oktober stond v3.1 in dashboard en repo; zie de sectie van 27 oktober (v3.3) |
| Edge Function `planning-kennisgeving-taken` v1.4 | signalen per fase; `bron_kenmerk` krijgt `#<fase-id>` erachter bij een fase; nabelregel; fase in onderwerp/notitie van de taak | **Verify JWT UIT** (ongewijzigd). **Is op 22 oktober nooit uitgerold en nergens bewaard** — v1.3 bleef live tot 9 november 2026; zie de sectie van 9 november (opnieuw geschreven en uitgerold). Eenmalig: open taken van fase-projecten zonder achtervoegsel worden gesloten en met achtervoegsel opnieuw aangemaakt. `index_test.ts` moet mee (handtekening `gewensteTaken` veranderd) |

**Bekend.** `planning-kennisgeving-bevestig` v2 sluit de nabeltaak direct
op het kenmerk zonder achtervoegsel; voor fase 2 en hoger doet de cron
dat de volgende ochtend.

**Open punt (blijft).** De `index.ts`-bestanden van de planning-functies
en de planning-SQL staan niet in de openbare repo; de broncode van
22 oktober is in deze sessie geleverd en hoort in de besloten repo.

## Wat er op 27 oktober 2026 gedaan is: bevestigingsknop gemeten, fase_id alsnog in de mailfunctie, afgehandelde nabeltaak zichtbaar (planning.html v0.25.0)

**Aanleiding.** Gian: "er wordt weinig op de bevestigingsknop geklikt."
Eerst gemeten in plaats van gebouwd (query Gian op `plan_kennisgevingen`,
mails met knop sinds 9 oktober): maand 9/12, dag 16/26, week 3/9
bevestigd, totaal 28/47 = 60%, alles afgeleverd. De knop was niet kapot;
alleen de weekmail scoort laag op een kleine basis. Besluit: geen pijl,
geen open-tracking; wel een tekst die zegt waarom de klik telt en wat er
zonder klik gebeurt — en die waar is.

Twee dingen kwamen onderweg boven:

1. **"Ik zie de nabeltaken niet bij Maud."** Query Gian op `taken`: sinds
   14 oktober zeven nabeltaken, alle bij maud, cron dagelijks `succeeded`,
   en alle zeven al voltooid — zes door gian (na mailcontact met de klant,
   afgevinkt in blokken van seconden op 19 en 23 oktober), één vanzelf.
   De taak ontstaat woensdag/donderdag en is maandagmiddag, als Maud werkt,
   al dicht. Gian wilde erbij kunnen zetten waarom. Dat kon al (vak *Iets
   te melden?* bij het afvinken, taken.html v0.16.0), maar het stond
   nergens terug in de planning en de trigger mailde Gian zijn eigen
   melding.
2. **Massop fase 2** (schermafbeelding): de startdagmail van 26 oktober
   stond in de historie zonder fase, bevestigd; het paneel van fase 2 zei
   "kan verstuurd worden" en Gian sloeg hem over. Oorzaak: zie de
   verscherping in 5.1 — v3.1 gooide `fase_id` weg.

**Wat er nu is.**

| Onderdeel | Doet | Bijzonderheden |
|---|---|---|
| Edge Function `planning-kennisgeving` v3.3 | `fase_id` (uuid of leeg; ongeldig = 400) in body en rij — wat v3.2 had moeten doen; bevestigingsblok heet "Bevestigt u deze planning?" met per soort "de maand / de week / de startdag" en de zin "Horen wij niets, dan nemen wij binnen enkele werkdagen contact met u op" (niet "bellen": de opvolging gaat in de praktijk ook per mail) | **Verify JWT AAN** (ongewijzigd). Gedeployed 27 oktober uit het dashboard; `index.ts` + `index_test.ts` (7 Deno-tests) horen in `ernes-edge-functions`. Knop, token, link naar bevestig.html, volgorde token → mail → rij: ongewijzigd |
| `planning_10_kennisgeving_fase_herstel.sql` | toont verstuurde rijen zonder fase sinds 22 oktober bij projecten mét fasen; herstel is handwerk per rij | Gedraaid 27 oktober: twee kandidaten. Beekman week 46 was fase 1 (blijft leeg = eerste fase). Massop startdag 26-10 → fase 2 gezet; de per-ongeluk-overslaanrij van 27-10 (id `dae7d1e9…`) verwijderd. Daarna klopte het paneel. Naweeën: de ochtendronde van 27 oktober had op de fase-loze rij een correctietaak "vrijdag 30 oktober → donderdag 3 september" (= start fase 1) bij Maud gezet; die hoort vanzelf te sluiten in de ronde van 28 oktober. Niet versturen, niet afvinken; staat hij op 28 oktober na 07:35 nog, dan melden |
| `planning_09_afvinkmelding_gian.sql` | `public.taak_melding_signaal`: één voorwaarde erbij, `lower(voltooid_door) = 'gian'` → geen `net.http_post`; verder letterlijk de functie van 3 augustus | project-guard, idempotent; gedraaid 27 oktober, vier controles GOED. Lokaal getest op Postgres 16 met nagebootste `vault` en `net` (gian → geen mail, maud/max → wel, idempotent). **Let op de naam:** brok 9 van 22 oktober heet `planning_09_kennisgeving_fase.sql`; dit is een tweede brok 9. Niet hernummerd omdat beide al gedraaid zijn |
| planning.html v0.25.0 | leest handmatig afgevinkte planningstaken uit `taken` (bron planning, `voltooid_op` en `voltooid_door` gevuld); achter de kennisgeving staat "nabeltaak afgehandeld 19 okt 2026 door gian: *melding*", ook in de historie; een afgevinkte taak heft het oranje ✉ nabellen-label en de teller op (de ochtendronde zette die taak al niet terug; het bord liep achter) | 17 jsdom-tests; in de browser bevestigd bij Durlinger en Bex. RLS: ingelogd kan `taken` lezen (gemeten: de regels verschenen) |
| planning.html v0.24.0 (26 oktober, zat niet in SYSTEEM.md noch CHANGELOG) | planbaar budget: vanaf 30 uur gaat 10% van het Yoobi-budget af voor indirecte uren in *Nog te plannen*; *Nog te werken* op het volle budget | CHANGELOG-entry op 27 oktober gereconstrueerd uit de diff; Gian controleert de tekst |

**Nog te doen in het echt.** (1) Eén kennisgeving voor een project mét
fasen naar een eigen adres: de historiekaart moet "· fase 2" tonen. (2) Een
nieuwe nabeltaak afvinken mét melding → geen mail, tekst in het paneel.
(3) Maud één gewone taak laten afvinken mét melding → die mail moet wél
komen; zonder die test is niet bewezen dat alleen gian is uitgezet. (4) Over
ongeveer vier weken de meetquery opnieuw en vergelijken met 9/12 · 16/26
· 3/9. (5) De drie CHANGELOG_planning-entries (v3.3, v0.24.0, v0.25.0) in
de repo.

**Bewust gelaten.** De placeholder in taken.html ("Wat je hier typt gaat
naar Gian") klopt voor Gian zelf nu niet meer; klein, later. Open-tracking
bij Resend (`links.ernes.nl`, CNAME bij Ed) blijft een open beslissing van
9 oktober: niet nodig gebleken, 60% bevestigt uit zichzelf.

**Meting die het gevoel ontkrachtte.** "Weinig geklikt" bleek 60%. De les
staat niet voor niets in 5.6: eerst het getal, dan het besluit. Zonder die
query was er een pijl in de mail gebouwd op een probleem dat er niet was,
en was de echte fout (fase_id) niet gevonden.

## Wat er op 29 oktober 2026 gedaan is: aanvraag onderaannemer vanuit de calculatie (index.html v4.102.0, SQL onderaannemers_01, Edge Function onderaannemer-aanvraag)

**Aanleiding.** De steigeraanvraag van 26 september (v4.78.0) werkte, maar
alleen voor de steigerbouwer. Gian wilde dezelfde mail ook naar timmerman,
glaszetter en installateur/elektricien. Besluit: één knop met keuze van het
vakgebied, één vaste partij per vakgebied, dezelfde inhoud (werkadres,
tekst, foto's). Ontworpen 28 september, gebouwd 29 oktober op v4.101.2.

**Wat er nu is.**

| Onderdeel | Doet | Bijzonderheden |
|---|---|---|
| Tabel `calculatie_aanvragen` | één rij per verstuurde aanvraag: `calculatie_id` (FK cascade), `vakgebied`, `naar`, `naar_naam`, `tekst`, `aantal_fotos`, `verstuurd_op`, `verstuurd_door`, `taak_gemaakt` | RLS authenticated alles (zoals `calculaties`), index op `(calculatie_id, verstuurd_op desc)`, `set_updated_at`-trigger. **Geen** prullenbak-trigger (logboek). De drie steigerstempels van vóór 29-10 zijn overgenomen als rijen `steiger`; de kolom `calculaties.steiger_aangevraagd_op` blijft bestaan en wordt door de nieuwe functie bij `steiger` nog meegezet |
| `taken` | `taken_bron_check` heeft `onderaannemer` erbij (lijst gelezen uit `pg_constraint`, dus toekomstige bronnen blijven staan); `taken_lezen`, `taken_bijwerken`, `taken_verwijderen` herschreven met `onderaannemer`; `taken_aanmaken` niet (de functie schrijft met de service-rol) | SQL `onderaannemers_01_aanvragen.sql`, project-guard op `calculaties`/`taken`/`app_settings` én kolom `steiger_aangevraagd_op`; idempotent; gedraaid door Gian in Studio 29-10, 7× GOED. Eerste poging via de Supabase-koppeling van Claude bleef hangen op een bevestigingsvraag en heeft niets uitgevoerd (gemeten) |
| Edge Function `onderaannemer-aanvraag` | `POST { calculatie_id, vakgebied, tekst, fotos }`; ontvanger uit `app_settings.data.<vak>Email` (`steigerEmail`, `timmerEmail`, `glasEmail`, `installatieEmail`), naam uit `<vak>Naam`; mail via Resend met bcc administratie; logrij; bij steiger ook de oude kolom; taak bron `onderaannemer`, `bron_kenmerk` `<vak>-opvolging`, gian, +7 dagen 09:00 | **Verify JWT AAN**. `VAKGEBIEDEN` in de functie en in index.html moeten dezelfde sleutels hebben (steiger, timmer, glas, installatie); een onbekende sleutel geeft 400. `verstuurd_door` via `auth.getUser` op de Bearer; mislukt dat, dan leeg. Broncode hoort in `ernes-edge-functions`, met `test.ts` (8 Deno-mocktests; draaien met `OA_TEST=1`, dan start `Deno.serve` niet). De oude `steiger-aanvraag` wordt nergens meer aangeroepen en kan worden verwijderd; nog niet gedaan |
| index.html v4.102.0 | knop `oaKnop` → `onderaannemerAanvragen()`, venster `oaModal`/`oaBody`, blok "AANVRAAG ONDERAANNEMER" (`VAKGEBIEDEN`, `_oaRender`, `_oaKiesVak`, `_oaVerstuur`, `_oaCall`, `_herlaadAanvragen`, `_mapAanvraagFromDB`); `c.aanvragen` geladen in `_loadCalcBody` en ververst in `openCalc`; Instellingen-sectie **Onderaannemers** met acht velden | Vakgebied zonder adres is in het venster uitgeschakeld; zonder enig adres komt een toast. Knop groen met per vakgebied de datum. Zie `CHANGELOG.md` v4.102.0 voor de tests |

**Nog te doen in het echt.** (1) Adressen invullen onder Instellingen →
Onderaannemers. (2) Eén aanvraag sturen met een eigen adres als ontvanger
en controleren: mail met bijlage, groene knop, rij in
`calculatie_aanvragen`, taak in de Takenapp met projectnaam. (3) Daarna
`steiger-aanvraag` verwijderen in Studio en hier doorhalen; sectie 3.2
telt dan 26 functies (GEMETEN 29-10 via de functielijst: 26 inclusief
`push-test` en de oude `steiger-aanvraag`; het kopje "zestien" is de stand
van 9 augustus en staat nog steeds **[TE CONTROLEREN]**).

**Als het stukgaat.** Mail komt niet aan → log van `onderaannemer-aanvraag`
in Studio; `error` in de toast noemt Resend of het ontbrekende adres. Knop
niet groen na versturen → `log=false` in het antwoord, dan de insert in
`calculatie_aanvragen` nakijken (RLS geldt niet voor de service-rol; dan is
het een kolomnaam). Taak ontbreekt → `taak=false`, meestal de
bron-constraint: `select pg_get_constraintdef(oid) from pg_constraint where
conname = 'taken_bron_check'` moet `onderaannemer` bevatten.

## Wat er op 6 november 2026 gedaan is: uitgesteld verzenden van offertes (index.html v4.110.0, SQL uitgesteld_01_wachtrij, Edge Function offerte-wachtrij, cronjob offerte-wachtrij-5min)

**Waarom.** Gian werkt vaak 's avonds en in het weekend; een offerte die
dan gemaild wordt, draagt dat tijdstip. Hij wilde kunnen inplannen.
Keuzes van Gian: eigen wachtrij in Supabase (geen Resend-`scheduled_at`),
vrije datum en tijd met standaard volgende werkdag 08:00, geen nieuwe
calc-status maar een badge uit de wachtrij, cron elke 5 minuten.

| Onderdeel | Wat | Hoe en waar op letten |
|---|---|---|
| Tabel `offerte_verzendwachtrij` | één rij per ingeplande verzending: `accord_id` → `offerte_accorderingen` (cascade), `token`, `calculatie_id` → `calculaties` (cascade), `tekst` (begeleidende tekst), `gepland_op` (timestamptz), `status` gepland/verstuurd/ingetrokken/mislukt, `verstuurd_op`, `fout`, `aangemaakt_door` | unieke index op `token` zolang status gepland: hooguit één geplande verzending per link. RLS: `offerte_verzendwachtrij_authenticated_alles`. SQL `uitgesteld_01_wachtrij.sql`, project-guard, idempotent; gedraaid 6 november via de Supabase-koppeling van Claude (migratie `uitgesteld_01_wachtrij_tabel` plus de cronregel apart als gewone query), vijf controles GOED |
| Cronjob `offerte-wachtrij-5min` | `*/5 * * * *`, dag en nacht; `net.http_post` naar `offerte-wachtrij` met `x-aftap-key` uit `vault.aftap_secret` | zelfde patroon als `taken-mail-melding`. Sectie 3.1 telt nu tien cronjobs. De functie doet niets zolang er geen rij klaarstaat; het rapport in de logs toont elke ronde `bekeken: 0` |
| Edge Function `offerte-wachtrij` | leest rijen gepland met `gepland_op <= now()` (max 20 per ronde); per rij: link nog open? → `offerte-verzenden` aanroepen met de service-rol als Bearer → rij op verstuurd, `calculaties.status` gereed→verzonden (alleen vanuit gereed), bij een planlink `onderhoudsplannen.status` gereed→verzonden. Fout of dichte link: rij op mislukt met reden, taak voor gian (bron offerte, kenmerk `wachtrij-mislukt-<id>`, vandaag 09:00) | **Verify JWT UIT**, deur via `AFTAP_SECRET`. Droogloop: `{"droog": true}`. `offerte-verzenden` ongewijzigd (v31); die zet het stempel `gemaild_op` dus op het echte verzendmoment en `offerte-herinnering` rekent daarmee. Broncode in `offerte-wachtrij/index.ts` met `test.ts` + `sbstub.ts` (16 Deno-mocktests; draaien met een import map die esm.sh naar `./sbstub.ts` wijst). Hoort in `ernes-edge-functions`. **Deploy via de koppeling kreeg geen goedkeuring; plakken in Studio** |
| index.html v4.110.0 | venster Offerte mailen: veld Verstuur op + knop Inplannen naast Nu versturen; accordeervenster: blok Ingepland/Intrekken of laatste mislukte; dashboardblok `wachtrijBlok`; Nieuwe link maken en Nu versturen trekken een geplande verzending in. Functies `_wachtrij*`, `wachtrijDashIntrekken` | Inplannen zet een calc op afspraak/concept eerst via `setCalcStatus` op gereed, zodat tarieven en bedrag bevroren zijn vóór de rij bestaat. Zie `CHANGELOG.md` v4.110.0 voor de tests |

**Nog te doen in het echt.** (1) `offerte-wachtrij` deployen in Studio,
Verify JWT uit. (2) Eén proefofferte naar een eigen adres inplannen op
5 minuten vooruit: mail komt, rij op verstuurd, calc op Verzonden,
"Gemaild op" in het venster, rapport in de logs met `verstuurd: 1`. Dit
is ook de test van de open aanname dat `offerte-verzenden` de
service-rol-JWT als Bearer accepteert; weigert hij met 401, dan komt de
rij op mislukt met die tekst en een taak voor Gian, en moet in
`offerte-verzenden` Verify JWT uit met een eigen sleutelcheck, of de
aanroep in `offerte-wachtrij` met een gebruikerstoken. (3) Intrekken
testen vanuit venster en dashboard. (4) Sectie 3.2 bijwerken: 27 functies
**[TE CONTROLEREN]**.

**Als het stukgaat.** Offerte niet verstuurd op het geplande moment →
logs van `offerte-wachtrij`: geen rapportregels betekent dat de cron hem
niet bereikt (`select * from cron.job_run_details where jobid = (select
jobid from cron.job where jobname = 'offerte-wachtrij-5min') order by
start_time desc limit 5`, en kijk naar 401 = sleutel ongelijk, 404 =
functie niet gedeployd); wel rapport maar `mislukt: 1` → de rij in
`offerte_verzendwachtrij` heeft de reden in `fout` en er staat een taak
bij Gian. Twee mails naar de klant → een geplande rij is niet ingetrokken
bij direct versturen; controleer `status` van de rij. Rij blijft op
gepland na het tijdstip → `gepland_op` is UTC; vergelijk met `now()` in
SQL en niet met de klok aan de muur.

## Wat er op 7 november 2026 gedaan is: sectiebalk op de Calculatie-tab (index.html v4.111.0) en nieuwe klant vanuit een boeking in Yoobi zetten (index.html v4.112.0, Edge Function yoobi-klant v35, SQL)

**Waarom.** (1) Op een lange buitencalculatie op de iPad lijkt alle tekst
op elkaar; Gian veegt zonder te zien waar hij is. (2) Nieuwe klanten komen
via de Google-boekingspagina binnen (`opname_boekingen`) en Maud typte ze
handmatig over in Yoobi. Keuzes van Gian: alleen aanmaken, nooit bijwerken
of verwijderen; altijd via een bevestigingsvenster; aparte Yoobi-koppeling
met alleen POST op `customers` en `getCustomerByEmail`, de leeskoppeling
`yoobiernes2` blijft alleen-lezen.

| Onderdeel | Wat | Hoe en waar op letten |
|---|---|---|
| index.html v4.111.0 | sticky sectiebalk `#calcSectieBalk` onder de tabbalk met zeven knoppen (Klant, Notities, Regels, Staart, Per bewerking, Totalen, Offerte), scroll-spy kleurt de knop van de sectie die bovenin staat; gekleurde sectiekoppen `.calc-sectiekop` | staat buiten `#calculatie` vanwege de iPad-zoom (v4.30.0). Zie `CHANGELOG.md` v4.111.0 |
| SQL (migratie `yoobi_relatienummer_boekingen_calculaties`, door Claude live gedraaid 07-11) | `opname_boekingen.yoobi_relatienummer text`, `opname_boekingen.yoobi_aangemaakt_op timestamptz`, `calculaties.yoobi_relatienummer text` | alleen toevoegen; niets verwijderd |
| Edge Function `yoobi-klant` v35 | nieuwe routes `?email=` (dubbelcontrole), `POST {actie:"aanmaken"}`, `POST {actie:"koppelen"}`; schrijfroutes eisen een ingelogde gebruiker (token tegen `/auth/v1/user`, anon-sleutel geweigerd); `createOnly=true`; categorie uit een vaste lijst (Particuliere prospect, Prospects) | secrets `YOOBI_SCHRIJF_CLIENT_ID` / `YOOBI_SCHRIJF_CLIENT_SECRET` (Gian); poort `YOOBI_SCHRIJF_AAN=1`, anders droogloop die het verzoek als JSON toont. Yoobi controleert zelf niet op dubbelen (Vincent, 07-11); een onbekende categorie wordt door Yoobi stilzwijgend aangemaakt, daarom de vaste lijst |
| index.html v4.112.0 | knop **Naar Yoobi** per open boeking (groen `✓ Yoobi <nr>` als hij er staat), regel "Nog niet in Yoobi (n)" voor boekingen met calculatie maar zonder relatienummer vanaf `YOOBI_NAAR_START` (07-11-2026), venster `yoobiNaarModal` met dubbelcontrole op e-mail en naam en koppelknoppen | echte aanmaak getest 07-11: relatie 2610908 (Gians eigen gegevens), nummer direct op de boeking |

**Als het stukgaat.** Knop doet niets of rood → logboek van `yoobi-klant`
in Studio; 401 is een verlopen of ontbrekende login, 409 bij `createOnly`
betekent dat Yoobi de code al kent. Relatie wel in Yoobi, geen nummer op de
boeking → zie de sectie van 8 november (koppelknop).

## Wat er op 8 november 2026 gedaan is: controleronde verwerkt — relatienaam en slot bij Naar Yoobi (v4.112.1, v4.113.0, yoobi-klant v37/v38, kolom yoobi_bezig_op), wachtrij-meldingen (v4.112.2), stappen vervangen in één transactie (v4.114.0, SQL calc_regel_stappen_vervangen)

**Waarom.** De eerste geplande run van de kwaliteitscontroleur
(`rolinstructie_controleur.md`, rapport `claude_controlerapport_2026-11-08.md`,
13 bevindingen). Vier vervielen na controle in database en functiebron
(2, 6, 11, 12); de rest is op 08-11 verwerkt. Daarnaast wilde Gian de
relatienaam in Yoobi volgens zijn eigen naamregel (aanhef + initialen +
achternaam).

| Onderdeel | Wat | Hoe en waar op letten |
|---|---|---|
| index.html v4.112.1 + `yoobi-klant` v37 | keuzelijst Aanhef (Dhr., Mevr., Fam.) en veld Relatienaam in het venster Naar Yoobi; `_yoobiNaarOntleed()` maakt initialen uit de voornaam, tussenvoegsels blijven bij de achternaam; zonder aanhef geen aanmaak | getest 08-11 00:30: relatie 2610909 "Dhr. B. van Testduren", daarna door Gian verwijderd |
| index.html v4.112.2 | wachtrij (bevindingen 4, 5, 9, 10): Nu versturen trekt eerst de geplande verzending in en mailt dan pas; Intrekken meldt eerlijk als er niets meer in te trekken was; leesfout van de wachtrij zichtbaar; tekst > 5000 tekens tegengehouden | geen SQL. Drie testen in de echte omgeving geslaagd (08-11) |
| SQL (migratie `yoobi_bezig_op_opname_boekingen`, door Claude live gedraaid 08-11) | kolom `opname_boekingen.yoobi_bezig_op timestamptz`: slot zolang een aanmaakverzoek loopt | leeg betekent geen verzoek bezig; een slot ouder dan 2 minuten geldt als verlopen |
| Edge Function `yoobi-klant` v38 | vóór de POST naar Yoobi één atomaire PATCH die het slot zet, alleen als er nog geen relatienummer én geen vers slot staat; 0 rijen → 409 `al_gekoppeld` of `bezig`; nieuw antwoord `aangemaakt_niet_teruggeschreven` (502, mét relatienummer) als Yoobi wel aanmaakte maar het terugschrijven mislukte; slot wordt gewist bij succes, Yoobi-fout en koppelen | bevindingen 7, 8, 13. Bron ligt als bestand bij Gian voor `ernes-edge-functions/supabase/functions/`, omdat de workflow "Functies ophalen uit Supabase" op 08-11 mislukte (504 in `supabase/setup-cli@v1`, run #17) |
| index.html v4.113.0 | `_yoobiPost` met 60 s timeout; lopend verzoek in `_yoobiNaarLopend[boeking_id]`, los van het venster ("⏳ loopt nog" bij heropenen); knop **Koppel relatie <nr>** bij `aangemaakt_niet_teruggeschreven`; naamontleding met tussenvoegsels, dubbele voornamen (J.W. de Vries) en echtparen (aanhef "Dhr. en mevr.", geen initialen, contactpersoon zonder voornaam, zoals Maud het doet) | getest 08-11 11:44: relatie **2610910** "Dhr. en mevr. van Testdijk"; slot gezet en losgelaten. **Nog te doen (Gian):** testrelatie 2610910 in Yoobi verwijderen, daarna de testrij `4a8d7e03-17b7-463c-9bf7-81321f43b6b2` in `opname_boekingen` weg. Dubbelproef in de browser (Slow 3G, sluiten, heropenen) nog niet gedaan; in Node wel |
| SQL `calc_regel_stappen_vervangen.sql` (migratie `calc_regel_stappen_vervangen`, door Claude live gedraaid 08-11) | functie `calc_regel_stappen_vervangen(p_regel_id uuid, p_stappen jsonb) returns setof calc_regel_stappen`, security invoker: wist alle stappen van een regel en voegt de nieuwe in binnen één transactie, geeft de nieuwe rijen terug; `authenticated` mag, `anon` niet | bevinding 3: `wisselRegelSysteem` (🔄) en `stappenToepassen` (⧉) deden dit tot v4.113.0 in drie losse calls, met tussen de eerste twee een regel met beide sets. Nooit gebeurd (0 regels met dubbele `volgorde`, gemeten 08-11), preventief. De prullenbak-trigger op `calc_regel_stappen` vuurt gewoon binnen de functie; losse stappen zijn in `prullenbak_overzicht` niet zichtbaar (gemeten: 305 stappen in de prullenbak, 89 bij een nog bestaande regel, bestaand gedrag) |
| index.html v4.114.0 | `_stappenVervangenDB()` roept de RPC aan en classificeert het antwoord (`ok` / `ontbreekt` / `timeout` / `fout`); beide functies gebruiken die. Bij timeout herlaadt de app de calculatie in plaats van aan te nemen dat er niets gebeurd is; ontbreekt de SQL, dan een melding met de bestandsnaam. Toast na Yoobi-aanmaak en -koppeling groen (was rood sinds v4.112.0) | **getest in de echte omgeving (Gian, 08-11):** ⧉ en 🔄 op een testcalculatie, na hard herladen één set stappen; controlequery daarna 0 dubbele `volgorde`, 0 weesstappen, 15 oude stappen van de test in de prullenbak |
| Schema-exports | Kolommen.csv (834 kolommen, 73 tabellen) en FKS.csv (44 sleutels binnen public) door Claude uit de live database gegenereerd (bevinding 1) | **Nog niet geplaatst:** de live `Kolommen.csv` in de root is op 08-11 nog de export van 01-11 (810 regels, zonder `yoobi_relatienummer` en `yoobi_bezig_op`) en de projectkennis heeft nog de oude van 100 regels. Gian vervangt beide |

**Backup v7: Voorraad en oplever-fotos erbij (Edge Function backup-dump functieversie 24, SQL voorraad_backup_01_functies.sql).**
Het project schilder-voorraad (14 tabellen, ~1,4 MB JSON, geen bakken, pg_cron uit) had geen backup. Sinds 08-11 haalt `backup-dump` elke nacht via PostgREST (`/rest/v1/rpc/backup_tabellen`, `backup_dump_tabel`, `schema_dump`; secrets `VOORRAAD_URL`, `VOORRAAD_SERVICE_KEY` = een `sb_secret_`-sleutel van Voorraad) de inhoud op en zet `backup-voorraad-JJJJ-MM-DD.json` in de hoofdmap van de bak `backups` en op Drive, `schema-voorraad-JJJJ-MM-DD.sql` in `schema/` en op Drive. Bewaren 60 dagen (schema 30 in de bak). Mislukt de voorraadstap: hoofdbackup loopt door, directe mail "Voorraadbackup MISLUKT". De drie hulpfuncties in Voorraad zijn alleen voor service_role. Spiegellijst nu zeven bakken: + `oplever-fotos`, `personeel`. Testaanroep `?voorraad=test` doet alleen de voorraadstap. Echte test 08-11 14:05: 14 tabellen, 5.452 rijen, in bak en Drive. De spiegel zelf gaat nog NIET naar Drive (taak; bronbakken ~754 MB). Let op: de maandagmail en `prullenbak_overzicht` tonen de voorraaddump gewoon als bestand in de bak. Kwartaalaudit blok 5 hoort nu 7 bakken in `SPIEGEL_BRONNEN` te vinden.

**Sleutels (weetje 08-11).** Supabase trekt de legacy API-sleutels (anon, service_role als JWT) begin 2027 in. Alle Edge Functions gebruiken nu `SUPABASE_SERVICE_ROLE_KEY` (legacy, door het platform geleverd) en de apps de legacy anon-sleutel. Overstap naar publishable/secret keys is een taak vóór 2027. `VOORRAAD_SERVICE_KEY` is al een nieuwe sleutel. **Bijgewerkt 2 januari 2027: dit klopt niet meer.** De apps gebruiken de nieuwe openbare sleutel (`sb_publishable_`). De Edge Functions lezen nog de náám `SUPABASE_SERVICE_ROLE_KEY`, maar het platform levert daaronder een nieuwe geheime sleutel; omzetten naar `SUPABASE_SECRET_KEYS` is de nette eindstand en staat nog open. De herstelpagina heeft sinds 2 januari 2027 geen oude sleutel meer nodig (zie 4.9). De stand van de overstap staat in de projectkennis van het Claude-project.

**Opruiming.** Edge Function `bright-endpoint` (aangemaakt 29-10 19:06 UTC,
naam door Supabase gegenereerd, bron regel voor regel gelijk aan
`onderaannemer-aanvraag`, 0 verwijzingen in index.html, 0 aanroepen in de
logs van 08-11) door Gian in Studio verwijderd; functielijst daarna 28.

**Besluiten van 08-11 die vastliggen.** Echtpaar → aanhef "Dhr. en mevr."
zonder initialen, ook in de offerte; contactpersoon zonder voornaam.
Dubbele voornaam → twee initialen (aanname, veld overtypbaar). Nu versturen
trekt eerst de geplande verzending in en mailt pas daarna; lukt het
intrekken niet, dan gaat er niets uit.

**Als het stukgaat.** Dubbele uren op een regel na 🔄 of ⧉ → `select
calc_regel_id, volgorde, count(*) from calc_regel_stappen group by 1,2
having count(*) > 1`; de melding "Databasefunctie calc_regel_stappen_vervangen
ontbreekt" betekent dat de SQL niet in de database staat (controle: `select
proname from pg_proc where proname = 'calc_regel_stappen_vervangen'`).
Naar Yoobi blijft op "loopt nog" → `yoobi_bezig_op` van de boeking bekijken;
ouder dan 2 minuten wordt bij het volgende verzoek overgenomen. Workflow
"Functies ophalen" faalt opnieuw met 504 → Supabase-CLI-versie vastpinnen
in `functies-ophalen.yml` in plaats van latest; waarschuwingen uit run #17
voor later: Node.js 20 deprecated (actions een versie omhoog) en
ubuntu-latest naar Ubuntu 26 (in de gaten houden).

## Ook op 8 november 2026: reservering in de dagvolgorde en als tijdblok in de agenda (planning.html v0.26.0, planning-ics v3, SQL planning_10)

**Waarom.** Gian wilde zijn gereserveerde uren (bijv. "4,25 u Opmeten")
in dezelfde volgorde kunnen zetten als de projecten van die dag, en ze
zo in zijn agenda-abonnement zien. Besluit: zonder keuze staat een
reservering laatst op de dag; de klant-dagmail schuift de starttijd mee.

**Wat er is.**
- SQL `planning_10_verlof_volgorde.sql` (migratie
  `planning_10_verlof_volgorde`, door Claude live gedraaid via de
  koppeling): `plan_verlof.volgorde smallint`, leeg = laatst. Alleen
  betekenis bij een reservering (uren gevuld); hele dag vrij gebruikt
  hem niet.
- planning.html v0.26.0: de reservering staat als regel "Gereserveerd –
  omschrijving" in het dagvenster, met dezelfde 1/2/3- en ▲▼-knoppen.
  De sorteerregel staat nu op **twee plekken met drie onderdelen**:
  `dagProjecten()` + `dagReservering()` in de app en `maakAfspraken()`
  + `rang()` in de functie: handmatig nummer, anders project 999,
  reservering 1000, dan grootste eerst, klant, code. **Wijzig je de
  ene, wijzig dan de andere.** `startTijden()` (dagmail) leunt op
  dezelfde lijst.
- Edge Function `planning-ics` **v3** (functieversie 10, Verify JWT
  uit, link en token ongewijzigd): reservering = tijdblok
  "Gereserveerd – …", UID `verlof-<mw>-<datum>@ernes` zoals voorheen,
  dus bestaande agenda-items worden bijgewerkt. Hele dag vrij blijft
  een hele-dag-item. Bron van v2 is uit Supabase opgehaald (functie-
  versie 9); v3 is door Claude via de koppeling uitgerold.

**Nood.** Reservering staat in de agenda op een rare tijd → kijk in het
dagvenster of er een nummer op staat (`plan_verlof.volgorde`); leeg =
laatst. Agenda toont de reservering nog als hele dag → de agenda-app
heeft v3 nog niet opgehaald (Google tot een dag). Terugvallen op v2:
`planning-ics` functieversie 9 in Supabase (Edge Functions → versies).

**Bewijs.** `CHANGELOG_planning.md` v0.26.0: Postgres-test SQL, 12
Node-tests app, `deno check` + 7 mocktests functie, en een live
aanroep vanuit de database (status 200, vr 13 nov 2026: project
08:00–11:30, "Gereserveerd – Opmeten" 11:30–16:15).

## Wat er op 9 november 2026 gedaan is: inkoop en staartposten per regel in het rekenpaneel (index.html v4.115.0)

**Waarom.** Gian zocht in het rekenpaneel van de Calculatie-tab de
inkoopprijs van het materiaal (voor Maud, die het in Yoobi zet) en de
steiger als aparte post, en vroeg of dat met een verkeerde upload
verloren was gegaan. Gemeten: nooit in dit paneel geweest; de inkoop
zat sinds v4.107.0 alleen in het Σ-paneel van een planbeurt en in het
blok Totaal per bewerking.

**Wat er is.**
- index.html v4.115.0, alleen `renderTotals`: inkoopbedrag grijs achter
  "Materiaal verkoop"; regel "voor Yoobi: inkoop + klein mat." onder
  het materiaaltotaal (zelfde grondslag als het Σ-paneel); elke
  staartpost apart onder "Staartkosten", 🏗️ bij vinkje Materieel,
  label "derden" bij eigen btw-tarief. Geen database, geen Edge
  Function, geen offerte-wijziging.

**Nood.** Wijken inkoop in het rekenpaneel en in het Σ-paneel van een
100%-beurt af → beide lezen `matInkoop` uit dezelfde regelsnapshots;
verschil wijst op een beurt met een ander percentage of een gewijzigde
calculatie na het plan. Terugvallen: vorige versie v4.114.0 uit de
GitHub-geschiedenis, er is niets anders om terug te draaien.

**Bewijs.** `CHANGELOG.md` v4.115.0: parse-test, div-balans, Node-harnas
10/10 groen, Chromium-weergave bekeken. Live niet getest op 09-11.

## Wat er op 9 november 2026 gedaan is: taken en planbord weer gelijk (Edge Function planning-kennisgeving-taken v1.4, planning.html v0.26.1)

**Waarom.** Gian: "de taak van plannen (doorgeven maand/dag etc.) loopt
niet altijd helemaal synchroon met de planning." Gemeten via de
Supabase-koppeling: de live functie was nog v1.3 van 9 oktober (versie 9).
De v1.4 uit de uitrollijst van v0.22.0 (22 oktober, stap 3) is nooit
uitgerold en stond ook niet in `ernes-edge-functions` — die map is de
automatische spiegel van wat in Supabase staat, dus daar stond v1.3.
Het bord rekende sinds 22 oktober per fase, de ochtendronde per project
met de start van de eerste fase. In `taken` (laatste 14 dagen) zichtbaar
als: spooktaken "Correctie maandaankondiging … (april 2027 → oktober
2026)" bij Satijn, Göttgens, Beekman en Adriolo (3 en 7 nov aangemaakt,
handmatig afgevinkt, elke ochtend terug); geen taken voor fase 2 zodra
fase 1 voorbij was; taken zonder `#fase-id` die planning.html bij
versturen niet terugvond.

**Wat er is.**
- Edge Function `planning-kennisgeving-taken` **v1.4** (versie 10 in
  Supabase, dezelfde dag opgevolgd door v1.5 = versie 11, Verify JWT UIT, cron en `x-aftap-key` ongewijzigd): opnieuw
  geschreven uit de live v1.3 plus brok 7 van planning.html. Per fase,
  `#<fase-id>` in `bron_kenmerk` (oude vorm telt bij de eerste fase nog als
  open), nabelregel "gedekt door latere bevestiging", handmatig afgevinkte
  nabel-/bouncetaak (`voltooid_door` gevuld) telt als afgehandeld,
  paraplu-regel zoals het bord, correctiesignaal stopt bij een voorbije
  start, fase in onderwerp/notitie. Verslag noemt nu `versie` en
  `gesloten_kenmerken`.
- planning.html **v0.26.1**: `kennisStatus` geeft geen correctiesignaal
  meer als de start voorbij is (besluit Gian 09-11); handleiding 11.
- Bron en tests: `index.ts`, `index_test.mjs` (Node, 10 gevallen) en
  `droogloop.mjs` (rekent v1.4 door op een JSON-uittreksel van de echte
  tabellen) horen in `ernes-edge-functions/supabase/functions/
  planning-kennisgeving-taken/`. De spiegel-actie haalt `index.ts` zelf op;
  de twee `.mjs`-bestanden zet Gian er handmatig bij.

**Gemeten.** Droogloop en echte ronde via `select net.http_post(...)` met
de kluissleutel `aftap_secret`, antwoord in `net._http_response`
(86257/86258): droog `gewenst 4, nieuw 2, gesloten 0`, identiek aan de
lokale droogloop; echt `aangemaakt 2, gesloten 0, fouten []`. Eerste
automatische run: 10-11 06:35 UTC.

**Vervolg dezelfde dag: onderhoudsplan-beurten (planning.html v0.27.0, planning_11, planning-kennisgeving v3.4, planning-kennisgeving-taken v1.5, bevestig.html v1.4).**
Maud verstuurde op 9 november maandaankondigingen voor Trilsbeek-God 2028, 2030 en 2033: de maandregel kende geen horizon. Besluiten Gian: vinkje `plan_projecten.onderhoudsplan` als bron van waarheid (geen naamregel; iedereen die ingelogd is mag het zetten); bij een aangevinkte beurt maandsignaal op z'n vroegst 1 december van het jaar vóór de start; nieuwe kennisgeving `opdracht` (dank voor de opdracht, uitvoeringsjaren van alle aangevinkte beurten van die klantcode, tekst aanpasbaar), één per klant op de beurt met de vroegste start, alleen zolang de klant nog geen kennisgeving over een beurt van dit plan kreeg; de drie te vroege mails "vervallen" (`plan_kennisgevingen.vervallen_op`, tellen niet mee, historie toont ze doorgestreept). Alles gemeten uitgerold door Claude via de koppeling: SQL (vier controles GOED), vinkje gezet bij 20261699–20261702, functies versie 17 en 11, droogloop en echte ronde (86283/86285: 1 opdrachttaak Trilsbeek erbij, de 2036-maandtaak dicht). Details en tests: CHANGELOG_planning.md v0.27.0. Nog open: Gian zet het vinkje bij de overige bestaande beurten (lijst in de chat van 09-11; bij een lopend plan komt er door de regel hierboven geen opdrachtmail meer, alleen de decembergrens gaat gelden).

**Bijvangst.** Zie het vervolg hierboven; de bijvangst van de ochtend (Trilsbeek-mails jaren vooruit) is dezelfde dag opgelost.

**Nood.** Spooktaken of ontbrekende taken na 10-11 → eerst
`select content from net._http_response order by id desc limit 3` en de
functielogs; verslag zonder `"versie":"1.4"` betekent dat een oudere
versie draait. Terugvallen: v1.3 staat als commit c6fd484 in
`ernes-edge-functions` (spiegel van 11-10-2026), maar die brengt de
spooktaken terug — liever de fout in v1.4 herstellen.

## Ook op 9 november 2026: meetrij aan/uit en slot op de Meetstaat-tab (index.html v4.117.0, SQL meetstaat_02_actief)

**Waarom.** Gian wilde per meetrij hetzelfde vinkje als op hoofdgroep,
onderdeel en regel. Bij het lezen bleek bovendien dat de Meetstaat-tab
geen slot had: in een verzonden offerte kon je maten wijzigen en liep
het bedrag mee.

**Wat er is.**
- Kolom `meetstaat.actief` (boolean, default true, NULL toegestaan).
  NULL en true tellen als aan. NULL is toegestaan omdat
  `prullenbak_herstel()` rijen terugzet met `jsonb_populate_record`; een
  rij van vóór 09-11-2026 heeft de sleutel niet. **Maak deze kolom nooit
  NOT NULL zolang er oude meetstaat-rijen in de prullenbak staan** (90
  dagen, dus tot na 7 februari 2027), anders mislukt terugzetten.
- index.html v4.117.0: `_msIsAan` is de ene plek die bepaalt of een
  meetrij meetelt. Een automatische rij (deur, paneel, roeden) volgt de
  kozijnrij in `bron_meetstaat_id`; dat wordt afgeleid, niet opgeslagen.
- Twee sompaden lezen die stand: `_meetstaatSomVoorRegel` (Calculatie-tab)
  en de inline som in `_calcTotalForArchive` (dashboard, cache, bevroren
  bedrag). Wijzigt de een, wijzig de ander.
- `_msTeltMee` gebruikt `_msIsAan`, dus kozijntekeningen in
  klantdocumenten en de telling van gebrekstippen volgen vanzelf.
- Slot: `_msOpSlot()` bewaakt toevoegen, wijzigen, verwijderen en het
  opslaan van een tekening bij elke status behalve concept en afspraak.
  Alleen `toggleMsActief` schrijft dan nog, en alleen de kolom `actief`.
- De v4.116.0 (offerte-sectie Onderdelen stapelbaar) had geen eigen
  sectie in dit dossier; die wijziging was alleen een vlag in
  `OFFERTE_SECTIES` en staat in `CHANGELOG.md`.

**Nood.** Bedrag op het dashboard wijkt af van de Calculatie-tab → de
twee sompaden lopen uiteen; open de calculatie één keer, en kijk of
beide `_msIsAan` gebruiken. Vinkje springt terug met een melding → de
database weigerde of raakte nul rijen: sessie verlopen of RLS; opnieuw
inloggen. Terugvallen: v4.116.0 uit de GitHub-geschiedenis werkt met de
nieuwe kolom, want die versie stuurt en leest hem niet; uitgezette rijen
tellen dan wel weer mee. De kolom kan blijven staan.

**Bewijs.** `CHANGELOG.md` v4.117.0: parse-test, balansen, Node-harnas
41/41 en rooktest 11/11 groen. Migratie gedraaid via de
Supabase-koppeling en nagemeten (1720 rijen, alle aan). Niet getest in
de browser of op de iPad op 09-11.

## Wat er op 10 november 2026 gedaan is: regie-offerte, kosten als tekst (index.html v4.118.0)

**Waarom.** Gian wilde een offerte kunnen uitbrengen met alleen een
afspraak in tekst over regiewerk, zonder maten of verfsystemen. De app
weigerde elke offerte zonder regel met bedrag en de prijstabel kon niet
uit.

**Wat er is.**
- Een nieuwe tekstsectie `prijstekst` ("Kosten als tekst (regie)") in
  `OFFERTE_SECTIES`, standaard uit. Staat ze aan, dan vervalt de
  automatische prijsopgave en mag de calculatie leeg zijn.
- `_offKostenAlsTekst(cfg)` is de ene plek die bepaalt of een offerte een
  regie-offerte is. Documentbouwers, Controleer, het offerte-blok en de
  accordeerlink lezen allemaal die functie.
- `_offCijfersVoorDocument` is de poort voor de documentbouwers. Wie een
  nieuwe documentbouwer toevoegt, roept die aan en niet rechtstreeks
  `_berekenOfferteCijfers`.
- De accordeerlink van een regie-offerte heeft `bedrag` leeg in
  `offerte_accorderingen`, net als een planlink. Een lege `bedrag` bij een
  offerte-link is dus geen fout meer.
- Twee bibliotheekteksten in `offerte_teksten`: sectie `prijstekst`
  "Regie particulier" en sectie `betaling` "Regie | betaling achteraf".
- Geen SQL-migratie en geen wijziging in Edge Functions. `offerte-accord`
  en `offerte-verzenden` gebruiken het bedrag niet in hun logica.

**Nood.** Regie-offerte geeft "geen regels met inhoud" → de sectie
"Kosten als tekst (regie)" staat uit of de sleutel `prijstekst` ontbreekt
in `offerte_config.secties`; zet het vinkje onder Offerteteksten aan.
Melding "nog geen tekst" → kies een variant of tik eigen tekst. Sectie
ontbreekt in de keuzelijst → de rij "Regie particulier" is uit
`offerte_teksten` verdwenen; maak onder de tab Offerteteksten een nieuwe
variant aan. Terugvallen: v4.117.0 uit de GitHub-geschiedenis negeert de
sleutel `prijstekst` en de bibliotheekrij; een regie-offerte kan dan niet
meer gebouwd worden, bestaande getekende PDF's blijven staan.

**Bewijs.** `CHANGELOG.md` v4.118.0: parse-test, balansen en een
runtime-test in Chromium, 45/45 groen, waaronder de vergelijking van een
gewone offerte met v4.117.0 (letterlijk gelijk) en een echt gemaakte
PDF. Niet getest in de echte app met inlog op 10-11: accordeerlink,
mail en akkoord.

## Wat er op 13 november 2026 gedaan is: naamcontrole in Naar Yoobi zoekt op achternaam (index.html v4.118.1)

**Wat.** Het venster Naar Yoobi (boekingenblok) doet twee controles voordat
er een relatie wordt aangemaakt: op e-mailadres en op naam. De naamcontrole
vond bijna nooit iets, omdat de Edge Function `yoobi-klant` zoekt op de hele
boekingsnaam met aanhef en voorletter ("Mevr. M. Rongen" tegenover "Mevrouw
M. Rongen" in Yoobi).

**Stand.**
- De app doet na de controle-aanroep een eigen zoekslag op de achternaam via
  de bestaande route `yoobi-klant?q=` (`_yoobiNaarNaamcontrole`) en toont die
  treffers. De uitkomst van de functie zelf (`dubbel.opNaam`) wordt alleen
  nog gebruikt als er geen achternaam van minstens twee tekens is.
- `yoobi-klant` is niet gewijzigd (versie 40). De functie blokkeert het
  aanmaken alleen op het e-mailadres; de naamlijst is alleen ter controle
  voor de mens.
- "Dit is dezelfde, koppelen" schrijft niets naar Yoobi. Het zet het
  relatienummer op `opname_boekingen` en, als de boeking een calculatie
  heeft, op `calculaties`.

**Nood.** Regel "Naamcontrole niet gelukt (Yoobi …)" in het venster → de
zoekroute `?q=` van `yoobi-klant` faalt; "Klant uit Yoobi" in de calculatie
gebruikt dezelfde route en zal dan ook niet werken. Zoek de klant zelf in
Yoobi voordat je aanmaakt. Terugvallen: v4.118.0 uit de GitHub-geschiedenis
werkt zonder verdere stappen, met de oude zwakke naamcontrole.

**Bewijs.** `CHANGELOG.md` v4.118.1: parse-test, balansen en een
runtime-test in Node, 24/24 groen. Gemeten in `yoobi_klanten`: relatie
10306 "Mevrouw M. Rongen", actief. Niet getest in de echte app met inlog
op 13-11.

## Ook op 13 november 2026: verfsysteem uit de prijstabel van de offerte (index.html v4.118.2)

**Wat.** Bij Prijsweergave "Regels" met het vinkje "Hoeveelheden en
eenheidsprijzen tonen" kreeg de klant een kolom Verfsysteem te zien. Het
verfsysteem is alleen voor intern gebruik.

**Stand.**
- De prijstabel per regel (`bouwPrijsPerRegel` voor het scherm,
  `prijsPerRegelContent` voor de pdf) toont met het vinkje aan vier
  kolommen: Omschrijving, Hoeveelheid, Eenheidsprijs, Totaal. Met het
  vinkje uit twee: Omschrijving en Totaal.
- Het verfsysteem staat nog wel op de calculatieprint (`printCalc`), de
  werkbon en de Yoobi-export (`printOfferteYoobi`).
- Geen SQL, geen Edge Function.

**Nood.** Terugvallen: v4.118.1 uit de GitHub-geschiedenis werkt zonder
verdere stappen; de kolom Verfsysteem is dan terug.

**Bewijs.** `CHANGELOG.md` v4.118.2: parse-test, balansen, runtime-test in
Node 120/120 groen, tegenproef op v4.118.1 64 fouten, pdf-proef met
pdfmake. Niet getest in de echte app met inlog op 13-11.

## Ook op 13 november 2026: de offerte is na te rekenen tot op de cent (index.html v4.119.0)

**Wat.** Op een offerte met hoeveelheden klopte hoeveelheid maal eenheidsprijs
niet altijd met het regelbedrag, en regels telden soms een cent anders op dan
subtotaal of totaal. De app rekende met meer decimalen dan hij toonde.

**Stand.**
- Regel: wat op de offerte staat is waarmee gerekend wordt. De hoeveelheid uit
  de meetstaat gaat op twee decimalen de calculatie in. Regelbedragen,
  reiskosten, zichtbare staartposten en BTW per tarief staan op de cent. Het
  totaal is de som van wat er staat.
- Of dit voor een calculatie geldt bepaalt `_afrondCent(c)`: ja als ze niet op
  slot staat (status afspraak of concept), of als `offerte_config.afrondCent`
  waar is. Die vlag wordt gezet door `_afrondCentVastleggen(c)` op het moment
  dat de calculatie op slot gaat (`setCalcStatus`) en bij het maken van een
  accordeerlink (`_accordNieuweLink`).
- Een calculatie die vóór v4.119.0 op slot ging heeft de vlag niet en rekent
  met de oude formules, zodat scherm en verstuurde pdf gelijk blijven.
- De plekken waar het gebeurt: `_meetstaatSomVoorRegel`, de inline som in
  `_calcTotalForArchive`, `_berekenOfferteCijfers` en de eigen rekenroute van
  `printOfferteYoobi`. Wie een van die vier wijzigt, loopt de andere drie na.
- Geen SQL, geen Edge Function, geen nieuwe kolom.

**Nood.** Wijkt het bedrag op het scherm van een verstuurde offerte centen af
van de pdf, kijk dan in `calculaties.offerte_config` of `afrondCent` op `true`
staat. Staat het er niet terwijl de offerte na 13-11-2026 is gemaakt, dan is
het vastleggen mislukt: zet de vlag met de hand op `true`. Terugvallen:
v4.118.2 uit de GitHub-geschiedenis werkt zonder verdere stappen en negeert
de vlag; calculaties rekenen dan weer onafgerond.

**Bewijs.** `CHANGELOG.md` v4.119.0: parse-test, balansen, `test2.js`
247.890 controles groen (waaronder: op slot zonder vlag bit-voor-bit gelijk
aan v4.118.2), `test3.js` 13 controles groen, meting van het verschil in
`meet.js`. Niet getest in de echte app met inlog op 13-11.

## Ook op 13 november 2026: herziene offerte vergelijken met de vorige versie, versie automatisch (index.html v4.120.0, SQL accord_05_cijfers)

**Wat.** Bij offerte 260148 (M. Joosten) schoof een toegevoegd kozijn het werk
van 5 naar 6 gefactureerde dagen; de afrondingstoeslag werd over alle regels
verdeeld en de klant zag elk onderdeel stijgen. Bij het versturen was dat niet
te zien. Daarnaast bleef het offertenummer drie versies lang zonder
V-aanduiding, omdat de versievraag alleen kwam na een reactie via de link.

**Stand.**
- Maak je een nieuwe accordeerlink terwijl een eerdere versie bij de klant is
  geweest (gemaild vanuit de app, door de klant geopend, of beantwoord:
  `_accordBijKlantGeweest`), dan toont `_accordNieuweLink` eerst het venster
  Herziene offerte (`_accordVergelijkVenster`). Rood als de gefactureerde dagen
  verspringen of als een regel stijgt terwijl de hoeveelheid gelijk bleef
  (eenheidsprijs meer dan 1 cent hoger). Het venster waarschuwt en houdt niets
  tegen. Annuleren schrijft niets.
- Versie: in hetzelfde venster, vinkje standaard aan. Nieuwe versie =
  hoogste van (versie van de laatste verstuurde offerte + 1), (aantal versies
  bij de klant + 1) en het versieveld (`_accordNieuweVersieNr`). Bij ophogen
  gaat de offertedatum naar vandaag en geldig-tot mee. De oude
  bevestigingsvraag uit v3.91.0/v4.14.3 bestaat niet meer.
- Elke nieuwe offertelink bewaart zijn cijfers in
  `offerte_accorderingen.cijfers` (jsonb): regels, zichtbare staartposten,
  reiskosten, dagen werkelijk en gefactureerd, afrondingstoeslag, totalen
  (`_accordCijfersVoorLink`). Rijen van vóór v4.120.0 hebben `null`; daar
  vergelijkt het venster alleen het totaal incl. BTW.
- **Regel: interne cijfers horen niet in `snapshot`.** De Edge Function
  `offerte-accord` geeft bij GET de hele `snapshot` door aan de browser van de
  klant (gelezen in v43, 13-11-2026). Wat de klant niet mag zien (dagen,
  afronding, toeslagen) gaat in een eigen kolom. De select van `offerte-accord`
  noemt haar kolommen bij naam; wie die select ooit verbreedt, laat `cijfers`
  erbuiten.
- Planlinks en houtrot-opgaven zijn niet gewijzigd. Geen Edge Function
  gewijzigd.

**Nood.** Ontbreekt de kolom `cijfers`, dan maakt de app de link toch en meldt
dat; draai `sql/accord_05_cijfers.sql` (idempotent, met projectguard). Staat
een versienummer verkeerd, pas het versieveld bij Offerte-instellingen aan
vóór je de link maakt: een hoger veld wordt overgenomen. Terugvallen:
v4.119.0 werkt zonder verdere stappen en negeert de kolom.

**Bewijs.** `CHANGELOG.md` v4.120.0: parse-test, balansen, `test1.js` 62
controles groen (vergelijking met de bedragen uit de twee Joosten-pdf's),
`test2.js` 35 controles groen (`_accordNieuweLink` als geheel met nagebootste
database), SQL op lokale Postgres 16 inclusief tweede keer draaien. Niet
getest in de echte app met inlog op 13-11.

## Wat er op 15 november 2026 gedaan is: offerte-instellingen gericht schrijven, tabbladwaarschuwing, "Verstuurd op" en dubbele-mailrem (index.html v4.121.0, Edge Function offerte-verzenden versie 38)

**Aanleiding.** Controlerapport van 15-11-2026. Proef door Gian op calculatie De
Vreede: e-mailadres gewijzigd in tabblad B, daarna in tabblad A (dat al
openstond) de status op Verzonden gezet; het oude adres stond terug. Drie
plekken schreven het hele blok `calculaties.offerte_config` uit het
browsergeheugen terug. Daarnaast: na "Mailen mislukt" door een weggevallen
verbinding kon een tweede klik dezelfde offerte nog een keer mailen.

**Wat geldt nu.**
- **Regel: `offerte_config` wordt buiten het Offerte-blok nooit als geheel
  teruggeschreven.** Op slot zetten (`_afrondCentVastleggen`), versie ophogen
  en offertedatum naar vandaag gaan via `_offCfgGerichtZetten`: vers lezen,
  alleen de eigen velden zetten, schrijven, geheugen gelijkzetten. Zelfde
  patroon als bij onderhoudsplannen (v4.52.0). Mislukt het lezen of schrijven,
  dan wordt er niets overschreven en komt er een melding.
- `_accordNieuweLink` haalt eerst de nieuwste offerte-instellingen op. Lukt dat
  niet, dan wordt er geen link gemaakt.
- Uitzondering, bewust: `_offCfgSave` (wijziging in het Offerte-blok zelf)
  schrijft nog het hele blok. Een oud tabblad waarin iemand het Offerte-blok
  bewerkt, kan dus nog steeds een wijziging van elders overschrijven.
- Tabbladwaarschuwing: gele balk als dezelfde calculatie in twee tabbladen van
  dezelfde browser openstaat (BroadcastChannel `ernes-schilders-calc-tabs`).
  Werkt niet tussen apparaten en niet voor een tabblad op het dashboard.
- `offerte-verzenden` versie 38: is `gemaild_op` van de link jonger dan twee
  minuten, dan gaat er geen mail uit en antwoordt de functie
  `{ ok: true, alVerstuurd: true, gemaildOp }`. App en `offerte-wachtrij`
  behandelen dat als gelukt. Na twee minuten mailt dezelfde link gewoon
  opnieuw (opvolgreeks begint dan opnieuw, v4.35.0). Geldt niet voor
  houtrot-opgaven (geen stempel). Logregel bij een tegengehouden mail:
  "offerte-verzenden: offerte NIET opnieuw gemaild naar ...".
- Het accordeerlink-venster toont "Verstuurd op <dag> om <tijd>" in de
  opvolgtegel en onder de mailknop; de knop heet daarna "opnieuw mailen".

**Nood.** Klaagt iemand dat een tweede mail niet aankomt: kijk in het
accordeerlink-venster naar "Verstuurd op"; binnen twee minuten na die tijd
wordt er bewust niet opnieuw gemaild. Wacht twee minuten of maak een nieuwe
link. Meldt de app "De offerte-instellingen konden niet worden opgehaald", dan
is er geen link gemaakt en niets gewijzigd; controleer de verbinding.
Terugvallen: v4.120.0 werkt met offerte-verzenden versie 38 (toont dan gewoon
"gemaild"); offerte-verzenden versie 37 werkt met v4.121.0.

**Bewijs.** `CHANGELOG.md` v4.121.0: parse-test, balansen, 34 controles groen
op functies uit het gepatchte bestand met een nagebootste database;
offerte-verzenden versie 38: syntaxcontrole en 10 controles op de rem. Gemeten
in het functielogboek op 15-11-2026 10:53 UTC: eerste klik gemaild, tweede klik
8 seconden later tegengehouden. v4.121.0 is op 15-11 niet in de echte app
getest.

## Ook op 15 november 2026: automatisch slot voor rijbeveiliging, schema_dump v3, oefenproject verwijderd (geen app-versie)

**Aanleiding.** Besluit van 10 november na de Supabase-mail over de open
tabel `herstel_oude_rollen` in het oefenproject, zie 5.7.

**Wat er nu staat.**

| Onderdeel | Wat |
|---|---|
| `sql/rls_auto_slot.sql` | functie `public.rls_auto_enable` en event trigger `ensure_rls`: elke nieuwe tabel in `public` krijgt vanzelf rijbeveiliging. Projectwacht, idempotent, proef met een tabel die wordt teruggedraaid, vijf controles |
| `public.schema_dump()` v3 | nieuwe sectie EVENT TRIGGERS, direct voor de opslagbakken. Zonder die sectie kwam de functie wel mee naar een herbouwd project maar het haakje niet, en deed het slot daar niets |
| `sql/schema_dump.sql` | bijgewerkt naar v3. Het bestand in de repo was nog v1; live draaide sinds 1 november v2 |
| oefenproject | verwijderd door Gian, zie 4.8 |

Afwijkingen van het voorbeeld in de Supabase-documentatie, met opzet: de
functie draait zonder verhoogde rechten (de maker is eigenaar van de
tabel, meer is niet nodig) en slikt geen fouten in. Faalt het slot, dan
wordt de tabel niet aangemaakt in plaats van stil open te blijven.

**Geen codewijziging in de apps.** Geen versienummer, geen
CHANGELOG-entry.

**Bediening.** Een nieuwe tabel maak je nog steeds met
`sql/template_nieuwe_tabel.sql`. Supabase Studio waarschuwt bij het
draaien van `rls_auto_slot.sql` voor een tabel zonder rijbeveiliging; dat
is de proeftabel, kies daar "Run without RLS". Noodschakelaar: zie 5.7.

**Bewijs.** Lokaal op Postgres 16: 29 controles goed (gewone tabel,
`create table as`, `select into`, `like`, partitie, gewone rol, tijdelijke
tabel en ander schema ongemoeid, sjabloon twee keer vijf keer GOED,
noodschakelaar, kapotte slotfunctie blokkeert het aanmaken, herbouw in een
lege database met v3). Op live, 15 november: Gian draaide het bestand in
Studio, vijf controles GOED, waaronder de proeftabel die rijbeveiliging
kreeg. Daarna gemeten via de Supabase-koppeling: `ensure_rls` aanwezig en
ingeschakeld, eigenaar `postgres`; `schema_dump()` heeft de vingerafdruk
van de lokaal geteste v3 (`1a35c1bec97906e6d30373152c485287`); het
herbouwbestand bevat de regel `create event trigger ensure_rls`; 71
tabellen in `public`, geen zonder rijbeveiliging.

**Niet getest.** Het aanmaken van een tabel met de tabel-knop van Studio.
Een herbouw met v3 in een echt leeg Supabase-project.

**Nog open.** De drie gaten in `schema_dump()` uit 4.9 (uitvoerrechten,
view-optie, standaardrechten). Of de wekelijkse Supabase-mail het
oefenproject niet meer noemt: te zien in de eerstvolgende mail.

## Ook op 15 november 2026: afdekvilt als automatische staartpost (index.html v4.122.0, kolom calculaties.afdekvilt_uit)

**Wat het doet.** In een calculatie met binnenregels waar "plafon" in de
naam staat, zet de Calculatie-app zelf de staartpost Afdekvilt erbij:
m² plafond × 1,3, naar boven afgerond op hele rollen van 25 meter, maal
de m²-prijs van de post "Afdekvilt" in de staartkosten-bibliotheek. Op de
werkbon staat hoeveel meter en hoeveel rollen er mee moeten. Vuistregel
en rolmaat komen van Gian (15-11); de factor en de rollengte staan onder
Instellingen (`app_settings.data`: `afdekviltFactor`,
`afdekviltRolLengte`).

**Wat er in de database bij is gekomen.** Eén kolom:
`calculaties.afdekvilt_uit` (boolean, niet leeg, standaard false).
Betekenis: de afdekviltpost is in deze calculatie met de hand weggehaald
en moet wegblijven. Aangemaakt op 15-11-2026 21:55 UTC met de migratie
`calculaties_afdekvilt_uit` via de Supabase-koppeling; er is geen
SQL-bestand van in de repo. Geen nieuwe tabel, geen trigger, geen
cronjob, geen Edge Function.

**Twee nieuwe waarden in een bestaande kolom.** `staart.gebrek_type`
kende de gebrektypes en `deur_onderkant`. Erbij: `afdekvilt` (de app
houdt de hoeveelheid bij) en `afdekvilt_hand` (eigen hoeveelheid, de app
blijft eraf). Wie in Studio zo'n post ziet: het is geen gebrek.

**Als het raar doet.** Komt de post er niet bij: kijk of de bibliotheek
een post "Afdekvilt" van het type eenheid heeft met een prijs boven 0,
of de calculatie op concept of afspraak staat, en of
`calculaties.afdekvilt_uit` voor die calculatie op true staat (op false
zetten of in de app Afdekvilt zelf toevoegen). Staat er een verkeerde
hoeveelheid: onder de post staat de som; een eigen hoeveelheid invullen
mag, de app laat die staan.

**Bewijs.** `CHANGELOG.md` v4.122.0: parse-test, balansen, vijf ankers,
41 controles groen op functies uit het gepatchte bestand. Gemeten op
live, 15-11: kolom aanwezig, 133 calculaties op false; bibliotheekpost
"Afdekvilt", eenheid, 1,02 per m²; geen open calculatie met een
plafondregel, dus bij uitrol verandert geen bestaande calculatie.

**Niet getest.** De echte app in de browser, de werkbon op papier en in
Craft. Proef staat in de CHANGELOG.

**Nog open.** Of "afronden op hele rollen" ook voor de prijs geldt, of
alleen voor het aantal op de werkbon (gebouwd: ook de prijs). Een klus
zonder geschilderd plafond krijgt geen post.

## Wat er op 16 november 2026 gedaan is: afvinkmelding wordt een taak voor Gian, uitkomst verplicht bij nabellen (taken.html v0.27.0, taken_28)

**Waarom.** Wat iemand bij het afvinken in "Iets te melden?" schrijft,
kwam bij Gian alleen als pushmelding binnen. Gemeten 16-11-2026 11:27 in
`net._http_response`: `taak-afvinkmelding` antwoordde `kanaal: push,
toestellen: 2` voor de nabeltaak Sluijsmans (offerte 260158). Gian had de
tekst niet gezien. Een push is weg zodra hij gemist is; een taak blijft
staan. Dezelfde ochtend bleek ook dat een nabeltaak zonder uitkomst
afgevinkt kon worden en dat "verzetten" bij afvinken uitkwam.

**Database: trigger `trg_taak_meldtaak_gian` op `taken`** (bestand
`sql/taken_28_meldtaak_gian.sql`, na insert of update). Vinkt iemand
anders dan Gian een taak af met een melding, dan maakt de functie
`taak_meldtaak_upsert` een taak:

| veld | waarde |
|---|---|
| `toegewezen_aan` | `gian` |
| `bron` | `eigen` |
| `bron_kenmerk` | `melding:` + de `crmtaskid` van de afgevinkte taak |
| `bron_ref` | overgenomen (bij een offertetaak de calculatie) |
| `onderwerp` | `Melding · ` + de titel zonder "Nabellen offerte" |
| `notitie` | de melding, wie, wanneer, de oorspronkelijke titel, klant, telefoon |
| `gepland_op` | het moment van afvinken (Nederlandse tijd), dus in Actueel |
| `piep` | `false` |
| `categorie` | `Offerte` bij een offertetaak, anders leeg |

Eén meldtaak per afgevinkte taak, afgedwongen door de unieke index
`taken_meldtaak_uidx` (op `bron_kenmerk`, alleen rijen die met `melding:`
beginnen). Wordt de meldingstekst later aangepast, dan wordt de open
meldtaak bijgewerkt; heeft Gian hem al afgevinkt, dan blijft hij zoals hij
was. Wordt de oorspronkelijke taak teruggezet naar open, dan verdwijnt de
nog open meldtaak. Een meldtaak maakt zelf nooit een meldtaak.

**De push blijft.** `trg_taak_melding_signaal` en `taak-afvinkmelding`
zijn niet aangeraakt. De meldtaak heeft `piep = false` en
`taken-mail-melding` selecteert alleen `piep = true` (gelezen in de bron
van v24, 16-11-2026), dus er komt geen tweede push. Geen Edge Function
gewijzigd, geen cronjob, geen nieuwe tabel.

**Terugvalgedrag.** Loopt het maken van de meldtaak op een fout, dan
schrijft de trigger een WARNING (`taak_meldtaak_gian: meldtaak niet
gemaakt voor taak …`) in het Postgres-logboek en gaat het afvinken zelf
door. De melding staat dan nog wel in `taken.afvink_melding` en de push
gaat ook nog.

**taken.html v0.27.0.**
- Een open nabeltaak kan niet afgevinkt worden zolang het meldingvak leeg
  is. Het vak heet daar "Uitkomst van het gesprek (verplicht)". Geldt voor
  iedereen, ook voor Gian (zijn besluit, 16-11-2026). Nabeltaak = bron
  `offerte` met kenmerk `opvolg-bel` of `nabellen`, of een titel die met
  "Nabellen offerte" begint (er bestaan handmatige kopieën met bron
  `eigen`).
- Knop "Later terugbellen · ma …" onder Afvinken, alleen bij een open
  nabeltaak: de taak blijft open en schuift naar de eerstvolgende maandag
  13:30 (nooit vandaag). Wat in het uitkomstvak stond komt met de datum
  onderaan de notitie. Er gaat dan niets naar Gian.
- **Het slot zit alleen in de app.** De database dwingt het niet af: een
  toestel met een oude versie van taken.html, of een update buiten de app
  om, kan een nabeltaak nog zonder uitkomst afvinken.

**Eenmalig in hetzelfde SQL-bestand.** (1) Inhaalslag voor meldingen
vanaf 16-11-2026, bij het draaien twee: Sluijsmans, en Bjorn ("Nee" op
de vraagtaak over de foto's in Craft, 09:39). (2) Vier nabeltaken die
Gian op 16-11-2026 om 07:56 afvinkte terwijl hij ze wilde verzetten, gaan
terug naar open op maandag 23-11-2026 13:30: Reijnaerts (260151), Troost
(260157), M. Joosten (260148), Parochie H. Cornelius (260162). De
voorwaarde in het bestand raakt ze alleen als ze nog precies zo staan.

**Als het raar doet.** Geen meldtaak na een afvinkmelding: kijk in
`taken` of er een rij is met `bron_kenmerk = 'melding:<id>'`; zo niet,
zoek de WARNING in het Postgres-logboek, of draai
`select taak_meldtaak_upsert('<id>')` in Studio. Krijgt Gian een meldtaak
van zichzelf: `voltooid_door` is dan niet `gian` (het administratie-account
schrijft `administratie`).

**Bewijs.** `CHANGELOG_taken.md` v0.27.0: SQL op lokale Postgres 16 (live
is 17.6), 18 scenario's, twee keer draaien; taken.html parse-test,
balansen, 34 controles op functies uit het gepatchte bestand.

**Gedraaid.** Op 16-11-2026 rond 14:00 via de Supabase-koppeling
(`execute_sql`, dus niet in `supabase_migrations`). Daarna gemeten: beide
triggers aan, twee open meldtaken bij gian, vier nabeltaken open op
23-11-2026 13:30.

**Niet getest.** Een echte afvinkactie vanuit de app na het plaatsen van
de trigger; de app in de browser.

## Ook op 16 november 2026: subtotaal bijkomende kosten op de offerte en leesbare bestandsnaam op de klantpagina (index.html v4.123.0)

**Wat het doet.** Onder de onderdelen van een offerte krijgen reiskosten
en zichtbare staartposten, zodra het er twee of meer zijn, het kopje
"Bijkomende kosten" en een regel "Subtotaal bijkomende kosten". Posten
met een negatief bedrag (kortingen, zoals de winterschilderpremie) staan
onder dat subtotaal en tellen er niet in mee. Het offertetotaal en de
rekenkern zijn niet veranderd. Op de klantpagina van de accordeerlink
geeft de groene knop het bestand een leesbare naam: soort, nummer en
projectnaam.

**Waar het zit.** `_offBijkomendSplits` (één plek voor de verdeling),
gebruikt door `bouwBijkomendEnTotaal` (scherm) en
`bijkomendEnTotaalContent` (pdf). `_accordPdfNaam` en
`_accordDownloadUrl` bij de klantpagina; de link uit de Edge Function
`offerte-accord` (versie 43, ongewijzigd) krijgt in de browser
`download=<naam>` erachter.

**Wat er in de database bij is gekomen.** Niets. Geen SQL, geen Edge
Function, geen kolom, geen instelling.

**Afhankelijkheid.** De bestandsnaam leunt op gedrag van de opslag van
Supabase: `download=<naam>` op een objectlink, ook op een ondertekende
link. Opgezocht op 16-11-2026 in de Supabase-documentatie en de broncode
van storage-js. Verandert Supabase dat, dan opent de pdf weer onder de
codenaam uit de opslag (`{token}.pdf`); er gaat dan niets stuk.

**Bewijs.** `CHANGELOG.md` v4.123.0: parse-test, balansen, 26.488
controles op functies uit het gepatchte bestand (waarvan de vergelijking
met v4.122.0 bij minder dan twee kostenposten letterlijk gelijk is), en
een pdf-proef met pdfmake 0.2.20.

**Niet getest.** De download met de nieuwe naam bij een echte link; de
echte app in de browser, iPhone en iPad.

**Bekende grens.** Opslaan vanuit het pdf-venster van de browser houdt de
codenaam; alleen de knop geeft de leesbare naam.

## Wat er op 18 november 2026 gedaan is: deuronderkant per beurt geteld in het onderhoudsplan (index.html v4.124.0)

**Wat het doet.** In een beurt van een onderhoudsplan rekent de
staartpost "Deuronderkant behandelen" niet meer met het gemiddelde
percentage van alle regels, maar met het aandeel van de deuren dat in
die beurt meedoet. Een deur telt mee naar rato van het percentage van
de calculatieregel waar zijn tekening aan hangt. In het bewerkvenster
van een beurt noemt het veld "Eigen aantal" de eenheid, toont het de
uitkomst in euro en waarschuwt het als het aantal hoger is dan de
calculatie telt.

**Waar het zit.** `_ohpDeurOnderkantTelling` (de telling), aangeroepen
in de staartlus van `_ohpBeurtBasisBedrag` voor de post met
`gebrekType` 'deur_onderkant'. `_ohpStEigenUitkomst` en de aanpassing
in `_ohpMbRenderStaart` voor het veld. De uitleg in de
rekenverantwoording staat bij de staartposten in dezelfde functie als
voorheen.

**Wat er in de database bij is gekomen.** Niets. Geen SQL, geen Edge
Function, geen kolom, geen instelling.

**Afhankelijkheid.** De telling leunt op de koppeling tussen meetrij en
calculatieregel (`meetstaat.calc_regel_id`) en op de tekening
(`deurOnderkanten`). Ontbreekt de meetstaat of de koppeling, dan rekent
de post zoals in v4.123.0 (gemiddeld percentage); er gaat niets stuk.
Andere posten per stuk, zoals herstel van gebreken, schalen nog steeds
met het gemiddelde percentage. Dat is een bewuste keuze van Gian
(18-11-2026), geen vergeten plek.

**Gevolg.** Bestaande plannen met deze post en een beurt per regel of
per stap tonen na deze versie een ander bedrag voor die post, tenzij er
een eigen aantal op staat.

**Bewijs.** `CHANGELOG.md` v4.124.0: parse-test, balansen, 14.032
controles op functies uit het gepatchte bestand naast die uit v4.123.0,
en 9 schermcontroles in jsdom.

**Niet getest.** Het echte plan van VvE Villa Banning; de echte app in
de browser, iPhone en iPad; print en pdf van het onderhoudsplan.

## Wat er op 19 november 2026 gedaan is: voorbereidingstaken per planningsproject (taken.html v0.28.0, planning.html v0.28.0, SQL taken_29)

**Wat het is.** Een taak in de Takenapp kan aan een project op de planning hangen (materiaal bestellen, steiger of toilet regelen). Hij is dan in beide apps zichtbaar en afvinkbaar. Het is en blijft een gewone taak met bron `eigen`; er is geen aparte takentabel bijgekomen.

**Waar het staat.**

| Onderdeel | Plek |
|---|---|
| Koppeling | `taken.plan_code` (Yoobi-projectcode), `taken.plan_fase_id` (naar `plan_fasen.id`, `on delete set null`), `taken.plan_dagen_voor` (0 t/m 365, leeg = vaste datum) |
| Startdatum van een taak | functie `plan_taak_start(code, fase)`: gekozen fase, anders vroegste fase, anders `plan_projecten.plan_start`, anders Yoobi-start uit de laatste `fin_werkvoorraad` (niet als die in een eerder jaar ligt) |
| Datum zetten | trigger `taken_plan_zet` op `taken` (before insert/update) |
| Meeschuiven | functie `plan_taken_herreken(code)`, aangeroepen door `trg_plan_fasen_taken_schuif`, `trg_plan_projecten_taken_schuif` en `trg_fin_werkvoorraad_taken_schuif` |
| Standaardlijstje | tabel `plan_taak_sjablonen` (rijbeveiliging: lezen met een rol, beheren rol `alles`) |
| Projectlijst voor de Takenapp | functie `plan_taak_projecten()`, zonder bedragen |
| SQL-bestand | `claude_taken_29_projecttaken.sql`, live gedraaid op 19-11-2026 via de Supabase-koppeling (`execute_sql`, dus niet in `supabase_migrations`) |

**Regels die de database afdwingt.**
- Staat er een aantal dagen, dan is de datum van de taak altijd start min dat aantal kalenderdagen. De tijd van de taak blijft; zonder tijd wordt het 17:00.
- Verschuift de start (balk slepen, fase wijzigen, nieuwe Yoobi-stand), dan schuiven alleen open taken met dagen mee. Afgevinkt en vaste datum blijven staan.
- Is de start onbekend, dan blijft de datum zoals hij was (of leeg).
- De melding (`piep_op`) gaat mee en `mail_op`/`push_op` worden gewist als het nieuwe moment in de toekomst ligt.
- Een fout in het meeschuiven wordt als waarschuwing gelogd en blokkeert het opslaan in de planning of de werkvoorraad-sync niet. Gevolg: blijft een taak onverwacht staan, kijk dan in de Postgres-log naar `plan_taken_schuif_trg`.

**Wat er niet is.**
- Geen terugschrijven naar Yoobi. Afgevinkte taken blijven in `taken` staan. Het Yoobi-archief is uitgesteld (besluit Gian 18-11-2026: eerst gebruiken, later beslissen); of de Yoobi-API een uitgevoerde taak op een project kan zetten is niet onderzocht.
- De bestaande taken met bron `steiger` en `onderaannemer` zijn niet aan projecten gekoppeld.

**Bij nood.** Het onderdeel uitzetten zonder gegevens te verliezen: in Supabase Studio de vier triggers uitschakelen (`alter table … disable trigger …` voor `taken_plan_zet` op `taken` en de drie `…_taken_schuif`-triggers). Taken houden dan hun laatste datum en gedragen zich als gewone taken; de apps blijven werken.

## Wat er op 20 november 2026 gedaan is: opties voor de klant in de offerte (index.html v4.125.0, SQL opties_01)

**Wat het is.** Een offerte kan naast de basis maximaal vier opties bevatten. De basis is de goedkoopste uitvoering. Elke optie heeft één meerprijs: het verschil tussen twee volledig doorgerekende totalen. Ontwerp: memo van 19-11-2026 (automodel). Dit is stap 1; online kiezen door de klant (stap 2) bestaat nog niet.

| Onderdeel | Plek |
|---|---|
| Koppeling regel ↔ optie | `calc_regels.optie_id` (text, id uit `offerte_config.opties`) en `calc_regels.alternatief_voor` (uuid van de basisregel, zonder verwijssleutel) |
| Controle in de database | `calc_regels_alternatief_bij_optie`: een alternatief hoort bij een optie en verwijst niet naar zichzelf |
| Titel, klanttekst, soort, volgorde | `calculaties.offerte_config.opties` (lijst van `{id, soort: 'vervang' of 'erbij', titel, klanttekst}`) |
| Vastgelegde keuze | `calculaties.offerte_config.optiesKeuze` (`op`, `door`, `gekozen`, `totaalIncl`, `basisIncl`); leeg = nog geen keuze |
| Zin onder de opties | `calculaties.offerte_config.optiesSlot` (ontbreekt = standaardzin, lege tekst = geen zin) |
| Tabel bij een accordeerlink | `offerte_accorderingen.cijfers.opties` (intern, gaat niet naar de klantpagina) |
| Code | blok "OPTIES IN DE OFFERTE" in `index.html`, alle functies beginnen met `_opt` of `opt` |
| SQL-bestand | `sql/opties_01_calc_regels.sql`, live gedraaid op 20-11-2026 via de Supabase-koppeling (`apply_migration`) |

**De regel waar alles op rust.** De kolom `calc_regels.actief` is de enige waarheid voor wat meetelt. Een optieregel staat uit tot de optie gekozen is; bij "in plaats van" gaat de basisregel dan uit. Alles wat al op `actief` lette (rekenkern, werkbon, Yoobi-export, planning) rekent daardoor vanzelf met de gekozen uitvoering. De rekenkern `_berekenOfferteCijfers` is niet gewijzigd.

**Uit door een optie is niet vervallen.** `_optRegelUit(regel, calculatie)` zegt of een regel uit staat door het optiemechanisme: een niet-gekozen optieregel, of een basisregel met een gekozen alternatief. Die regels tellen niet in het oorspronkelijke offertebedrag, staan niet doorgestreept op de werkbon en doen niet mee in het onderhoudsplan. Een regel die met de hand is uitgezet gedraagt zich zoals voorheen.

**Als het misgaat.**
- Een calculatie toont een verkeerd totaal na een keuze: open het blok Opties voor de klant. Staat er "staat half aan", leg de keuze dan opnieuw vast of kies Keuze wissen; dat zet de vinkjes van basisregel en optieregel weer in de pas.
- Een regel is onzichtbaar in alle totalen: zoek in de calculatie naar het label "optie onbekend". De regel heeft een `optie_id` dat niet meer in `offerte_config.opties` staat. De knop "gewone regel" op die regel maakt de kolommen leeg en zet hem aan.
- Het onderdeel uitzetten zonder gegevens te verliezen: `update calc_regels set actief = false where optie_id is not null` en `update calc_regels set actief = true where id in (select alternatief_voor from calc_regels where alternatief_voor is not null)` zet elke calculatie terug op de basis. De kolommen laten staan: v4.124.0 en ouder noemt ze niet.
- Terug naar v4.124.0 kan zonder de database aan te raken. Calculaties met opties tonen dan de optieregels als gewone uitgezette regels.

**Wat er niet is.** Online kiezen op de klantpagina; automatisch wisselen als een optie goedkoper is dan de basis; een waarschuwing als de basisregel wijzigt nadat er een kopie met extra bewerking van is gemaakt. Zie CHANGELOG v4.125.0 onder Bekende beperkingen.

## Ook op 20 november 2026: kleinschaligheidstoeslag automatisch en glijdend (index.html v4.126.0, SQL kleinschalig_01)

**Wat het is.** De staartpost Kleinschaligheidstoeslag komt vanzelf in een nieuwe calculatie en het percentage volgt de uren schilderwerk. Het percentage springt niet meer in trapjes maar loopt in een rechte lijn tussen de treden van het normenboek: 5 uur 30%, 17,5 uur 25%, 37,5 uur 20%, 75 uur 15%, 125 uur 10%, 175 uur 0%. Dit is een eigen keuze van Gian en wijkt af van het normenboek.

| Onderdeel | Plek |
|---|---|
| Tabel van het normenboek | `NORM_KLEIN_OBJ` in `index.html` (ongewijzigd); de lijn wordt eruit afgeleid door `_ksAnkers` |
| Percentage bij een aantal uren | `_ksPct(uren)`, twee decimalen |
| Label op de post | `staart.gebrek_type`: `kleinschalig` (app houdt bij) of `kleinschalig_hand` (eigen percentage); leeg = post van vóór v4.126.0 |
| Weggehaald in deze calculatie | `calculaties.kleinschalig_uit` (boolean, leeg toegestaan) |
| Vanaf welke calculaties vanzelf | constante `KS_AUTO_VANAF` = 2026-11-20, vergeleken met `calculaties.aangemaakt` |
| Template | rij "Kleinschaligheidstoeslag" in `staart_lib` (type percent). Zonder die rij komt de post niet vanzelf |
| Bijwerken | `_syncKleinschalig`, gestart door `_ksPlan` in `renderTotals` |
| SQL-bestand | `sql/kleinschalig_01_uit.sql`, live gedraaid op 20-11-2026 via de Supabase-koppeling (`apply_migration`) |

**Regels.**
- De app verandert alleen een post met het label `kleinschalig`, en alleen in een calculatie die niet vergrendeld is.
- Een post zonder label of met `kleinschalig_hand` blijft staan. De knop "laat meelopen" in de staartlijst zet het label op `kleinschalig`.
- De post wordt nooit vanzelf verwijderd; boven 175 uur staat hij op 0%.
- Bij opties (v4.125.0) rekent elke samenstelling met het percentage van zijn eigen uren.

**Als het misgaat.**
- De post komt niet vanzelf: kijk of de template "Kleinschaligheidstoeslag" (type percent) nog in de staartbibliotheek staat, of de calculatie van vóór 20-11-2026 is, en of `calculaties.kleinschalig_uit` op true staat.
- Het onderdeel uitzetten zonder gegevens te verliezen: `update staart set gebrek_type = 'kleinschalig_hand' where gebrek_type = 'kleinschalig'` bevriest elk percentage op de waarde van dat moment. Voor nieuwe calculaties de template in de staartbibliotheek hernoemen, dan komt de post niet meer vanzelf.
- Terug naar de trapjes: in `_ksPct` de regel `return _normPctKleineObj(u)` als eerste regel zetten. De rest blijft werken.

**Bijvangst.** Een calculatie die vóór 15-11-2026 is verwijderd heeft in de prullenbak geen `afdekvilt_uit` in haar bewaarde rij, en die kolom is verplicht. Afgeleid, niet uitgeprobeerd: `prullenbak_herstel` mislukt voor zo'n calculatie. Gemeten 20-11-2026: 10 van de 11 calculaties in de prullenbak. Herstel door `afdekvilt_uit` leeg toe te staan of door `prullenbak_herstel` de standaardwaarde te laten invullen.

## Ook op 20 november 2026: uitgezette meetrijen zichtbaar in de calculatie (index.html v4.127.0, geen SQL)

**Wat het is.** Een meetrij die in de Meetstaat uit staat (kolom `meetstaat.actief`, v4.117.0) is nu ook te zien buiten de Meetstaat-tab: op de calc-regel, in het vervallen-blok onder het totaal, op de calculatie-PDF en op de werkbon. De prijs is niet veranderd.

| Onderdeel | Plek |
|---|---|
| Stand van de meetstaat per regel | `_msRegelStand(c, r)` in `index.html`: aantal rijen, aantal uit, som aan, som met alles aan, verschil |
| Is er iets vervallen | `_heeftVervallen(c)` = met de hand uitgezet (`_optHeeftVervallen`) of via een meetrij (`_msHeeftVervallen`) |
| Bedrag "oorspronkelijk volledig" | `_calcTotalForArchive(c, 'volledig')`: alle hoofdgroepen, onderdelen, regels en meetrijen aan |
| Bevroren bedrag bij vergrendelen | `_calcTotalForArchive(c, true)` naar `calculaties.totaal_offerte_origineel`: ongewijzigd, zonder uitgezette meetrijen |
| Regel grijs in de Calculatie-tab | CSS-klasse `is-ms-uit` (alle metingen van de regel uit) |
| Werkbon | `_werkbonHtml`: regel met alle metingen uit is weg in concept/afspraak en grijs met label bij een vergrendelde calculatie |

**Regels.**
- `'volledig'` schrijft niets weg en verandert `r.hoeveelheid` niet; die blijft de som van de meetrijen die aan staan.
- Een uitgezette rij zonder maat en een optieregel die niet gekozen is tellen niet als vervallen.
- Het blok rekent de staartposten met de waarden van nu; het verschil is een benadering.

**Als het misgaat.**
- Het blok verschijnt onterecht of met een vreemd bedrag: in de twee aanroepen (totalenkaart en calculatie-PDF) `_heeftVervallen` terugzetten naar `_optHeeftVervallen` en `'volledig'` naar `true`. Dan gedraagt het blok zich weer als in v4.126.0; de rest blijft werken.
- De werkbon mist een regel in concept: kijk in de Meetstaat of alle rijen van die regel uit staan.

## Wat er op 20 november 2026 gedaan is: afsluitmail na de laatste geplande dag (planning.html v0.29.0, SQL claude_planning_12, planning-kennisgeving v3.5, planning-kennisgeving-taken v1.6)

**Wat het is.** Een vijfde kennisgeving aan de klant, na afloop van het werk: een bedankje met de vraag ons te beoordelen. Onder de tekst staan twee knoppen, Google en Klantenvertellen. Zoals elke kennisgeving gaat hij pas weg na een klik in de planning, met de tekst in beeld. Besluiten Gian 20-11-2026: taak na de laatste geplande dag, de klant kiest zelf het platform, onderhoudsplan-beurten krijgen hem na elke beurt.

**Waar het staat.**

| Onderdeel | Plek |
|---|---|
| Soort | `plan_kennisgevingen.soort = 'afsluiting'` (check verruimd in `claude_planning_12_afsluiting.sql`, live gedraaid op 20-11-2026 via de Supabase-koppeling met `execute_sql`, dus niet in `supabase_migrations`) |
| Vorm van de rij | altijd zonder `fase_id` en zonder `bevestig_token`; `start_bij_verzending` = de laatste geplande dag; `periode_tekst` = "laatste dag <datum>" |
| Signaalregel op het bord | `planning.html`, `kennisStatus` (rij `afsluiting`), met `laatsteUrenDag`, `werkdagNa`, `AFSLUIT_VANAF` |
| Dezelfde regel voor de taken | Edge Function `planning-kennisgeving-taken` v1.6 (versie 12, Verify JWT uit), blok "v1.6: afsluitmail" in `gewensteTaken` |
| De mail en de knoppen | Edge Function `planning-kennisgeving` v3.5 (versie 18, Verify JWT aan), `beoordeelBlokHtml` en `beoordeelBlokTekst` |
| De twee links | constanten `REVIEW_GOOGLE` en `REVIEW_KLANTENVERTELLEN` bovenin `planning-kennisgeving` |
| Tests | `bord_test.mjs` (repo), `taken_test.mjs` en `mail_test.mjs` (bij de functies in `ernes-edge-functions`) |

**Regels.**
- Laatste geplande dag = de laatste dag met ingeplande uren in `plan_uren` (uren > 0). Het einde van de balk telt niet. Zonder uren komt er geen signaal.
- Signaal en taak op de eerste werkdag (ma–vr) na die dag, alleen als die dag op of na 23-11-2026 ligt (`AFSLUIT_VANAF`, in planning.html én in de functie) en er nog geen afsluitrij is (verstuurd of overgeslagen).
- Eén per project. Bij fasen staat de regel op de laatste fase.
- Komen er uren bij, dan verdwijnen signaal en taak en komen ze terug na de nieuwe laatste dag.
- Geen bevestigingsknop, dus geen nabellen en geen correctie. Een bounce geeft wel een taak (`bounce-afsluiting:<code>`, bij Maud).
- De taak *Afsluitmail sturen* (`kennis-afsluiting:<code>`) staat bij Gian (`TOEGEWEZEN_AFSLUITING` in de functie). De andere planningstaken blijven bij Maud.

**Wat er niet is.**
- Geen automatische verzending en geen meting van wie er werkelijk een beoordeling schreef.
- Een project dat in Yoobi gesloten is, verdwijnt bij de werkvoorraad-sync van dinsdag 06:00 UTC uit de stand. De open afsluittaak sluit dan vanzelf en de mail kan niet meer vanuit de planning. Volgorde dus: eerst de afsluitmail, dan sluiten in Yoobi.
- Het ontwerp van 20-09-2026 (taak met bron `review`, WhatsApp-knop in de Takenapp) is nooit gebouwd en is hiermee vervangen.

**Ook gewijzigd.** `planning-kennisgeving-taken` haalt `plan_uren` nu op in stukken van 1000 rijen (`restAlles`). Eén verzoek gaf boven die grens (aanname: standaard van de Supabase-API) de nieuwste rijen niet meer terug. Gemeten 20-11-2026: 699 rijen. Het verslag van de ronde noemt `uren_rijen`; wijkt dat af van `select count(*) from plan_uren where uren > 0`, dan klopt het ophalen niet.

**Als het misgaat.**
- Een link wijzigen (nieuw Google-profiel, ander platform): de constante bovenin `planning-kennisgeving` aanpassen en de functie opnieuw uitrollen met Verify JWT aan. De app hoeft niet mee.
- De afsluittaken stoppen zonder de rest te raken: `AFSLUIT_VANAF` in `planning-kennisgeving-taken` op een datum ver in de toekomst zetten en uitrollen met Verify JWT uit. Open afsluittaken sluiten dan bij de volgende ronde. Het bord toont het signaal nog tot dezelfde constante in planning.html is aangepast.
- De taak komt niet: draai de ronde droog (`?droog=1`, zelfde aanroep als de cronjob) en kijk in `nieuw`. Controleer of het project in de laatste `fin_werkvoorraad` staat, niet verborgen is, en of de laatste dag met uren op of na 23-11-2026 ligt.
- Mail verstuurd maar de knoppen ontbreken: dan draait er een versie van `planning-kennisgeving` van vóór v3.5. Een verzoek met een onbestaande soort geeft bij v3.5 de fout "soort moet opdracht, maand, week, dag of afsluiting zijn".

## Wat er op 21 november 2026 gedaan is: wagenpark stap 1, alleen de database (SQL wagenpark_01_tabellen, nog geen pagina)

**Wat het is.** Beheer van de vier eigen bussen als onderdeel van de suite (besluit Gian 21-11-2026: geen losse app). Op deze dag is alleen de database aangelegd. De pagina `wagenpark.html` bestaat nog niet; tot die er is kan niemand iets invoeren en zijn alle vijf tabellen leeg (GEMETEN 21-11-2026 na de aanleg: 0 rijen in elke tabel, 0 taken met een `wagenpark-`kenmerk).

**Omvang stap 1 (akkoord Gian 21-11-2026).** Voertuigkaart per bus, logboek met onderhoudsfacturen, incident melden door de mannen (wordt een taak voor Gian), aandachtspunten per bus voor de eerstvolgende onderhoudsbeurt, termijnen als taak. Stap 2, niet gebouwd: banden, vloeistoffen, documenten, sleutels en tankpas. Bewust niet: rittenregistratie.

**Waar het staat.**

| Onderdeel | Plek |
|---|---|
| Bussen | tabel `wp_voertuigen` (kenteken uniek ongeacht streepjes, spaties en hoofdletters: index `wp_voertuigen_kenteken_uidx`) |
| Onderhoud, reparatie, incident | tabel `wp_logboek` (`soort`: onderhoud, reparatie, incident, overig; `status`: open of afgehandeld; `taak_id` bij een incident) |
| Facturen en foto's | tabel `wp_bijlagen` plus opslagbak `wagenpark` (besloten) |
| Aandachtspunten | tabel `wp_aandachtspunten` (`afgehandeld_op` leeg = open) |
| Termijnen | tabel `wp_termijnen` (`soort`: apk, onderhoud, verzekering, belasting, banden, vloeistoffen, overig; `dagen_vooraf` standaard 14; `taak_id`) |
| Incident wordt taak | trigger `wp_logboek_voor_insert` |
| Termijn wordt taak | triggers `wp_termijn_taak_zet` en `wp_termijn_taak_weg` |
| Aandachtspunten in de onderhoudstaak | trigger `wp_aandachtspunten_naar_taak`, hulpfuncties `wp_aandachtspunten_blok` en `wp_notitie_met_blok` |
| Stand van termijn en taak voor de pagina | functie `wp_termijnen_stand()` (uitvoerbaar voor `authenticated`, geeft niets terug zonder rol in `taken_rollen`) |
| SQL-bestand | `wagenpark_01_tabellen.sql`, live gedraaid op 21-11-2026 via de Supabase-koppeling (`execute_sql`, dus niet in `supabase_migrations`), zonder de commentaarregels. Het bestand hoort in de repo in de map `sql/`; op het moment van schrijven nog niet geupload |

**Rechten.** Het huismodel (besluit Gian 21-11-2026, keuze A): wie is ingelogd mag alles in de vijf tabellen en in de bak, wie niet is ingelogd mag niets. De mannen zien dus ook bedragen, facturen en aanschafprijs. Policies heten `<tabel>_authenticated_alles`, op de bak `wagenpark_authenticated_alles`.

**De tabel `taken` is op 21-11 niet gewijzigd** (sinds 22-11-2026 staan er twee wagenpark-triggers op, zie de sectie over `wagenpark_02_incident_taak_km.sql`). Op 21-11: geen kolom, geen regel, geen trigger, geen policy. Wagenparktaken zijn gewone taken met bron `eigen`, zoals de projecttaken van 19 november. Herkenbaar aan `bron_kenmerk` `wagenpark-incident:<id van de logboekregel>` of `wagenpark-termijn:<id van de termijn>`; `bron_ref` is de bus. De triggers draaien als `security definer`, omdat iemand met rol `eigen` zelf geen taak voor een ander mag aanmaken (policy `taken_aanmaken`, GEMETEN 21-11-2026).

**Regels die de database afdwingt.**
- Een incident krijgt een eenmalige taak op naam van Gian, gepland op het moment van melden, `piep` uit. Een gewone logboekregel krijgt geen taak en staat meteen op afgehandeld.
- Een termijn krijgt een taak op vervaldatum min `dagen_vooraf`, om 08:00, voor de gekozen persoon. Met `herhaling_n` en `herhaling_eenheid` wordt het een herhaler (dezelfde eenheden als `taken`: dag, werkdag, week, maand, jaar). Een persoon die geen taken kan krijgen (onbekend of `administratie`) wordt Gian.
- De datum van een bestaande taak wordt alleen aangeraakt als de vervaldatum of het aantal dagen vooraf wijzigt. Een tekstwijziging laat de datum met rust, anders zou een herhaler die de Takenapp al had doorgeschoven worden teruggezet.
- Termijn uitgezet of verwijderd: de open taak verdwijnt, een afgevinkte blijft als logregel staan.
- Open aandachtspunten staan onderaan de notitie van de open onderhoudstaak van die bus, onder de regel "— Aandachtspunten voor de garage —". Tekst boven die regel blijft behouden. Afgehandeld of verwijderd: uit de taak.
- Een bus met logboek, bijlagen, termijnen of aandachtspunten is niet te verwijderen (`on delete restrict`); zet hem op `actief = false`.

**Bekende grenzen.**
- Vinkt iemand een herhalende termijntaak af, dan schuift de Takenapp die taak zelf door. `wp_termijnen.vervaldatum` schuift niet mee. De pagina moet de actuele taakdatum lezen via `wp_termijnen_stand()`. Hoe dit bij de APK moet werken (nieuwe datum invullen na de keuring) is nog niet ontworpen. **Besloten 22-11-2026:** de herhaler blijft, de pagina toont de berekende datum als "geschat" en krijgt een knop "nieuwe vervaldatum invullen". Nog niet gebouwd; hoort bij de pagina.
- `wp_logboek.status` en de taak zijn twee plekken voor dezelfde vraag (is het incident afgehandeld). Er is geen koppeling tussen die twee in de database. De pagina moet dat oplossen; iemand met rol `eigen` kan de taak van Gian niet lezen, dus daarvoor is waarschijnlijk een tweede functie nodig (VERMOEDEN; beslist bij het ontwerp van de pagina). **Opgelost 22-11-2026 in de database** met `wagenpark_02_incident_taak_km.sql`; een tweede leesfunctie is niet nodig.
- Onderhoud op kilometerstand kan niet automatisch: de Takenapp kent alleen datums.

~~**OPEN, vóór de eerste factuur of foto: de bak `wagenpark` heeft geen backup.**~~ **Opgelost op 22 november 2026: `backup-dump` v8 heeft `wagenpark` in `SPIEGEL_BRONNEN`, zie de sectie van die dag.** Wat hier op 21-11 stond: GEMETEN 21-11-2026 in de broncode van Edge Function `backup-dump` v7 (versie 25): de constante `SPIEGEL_BRONNEN` is een vaste lijst van zeven bakken en `wagenpark` staat er niet in. De vijf tabellen gaan wél vanzelf mee in de nachtelijke dump, want `backup_tabellen()` leest alle tabellen in `public` (GEMETEN, functiedefinitie). Te doen: `backup-dump` naar v8 met `'wagenpark'` in `SPIEGEL_BRONNEN`, uitrollen met Verify JWT uit, en de eerstvolgende maandagmail naleggen. De bak is nu leeg, dus er is nog niets verloren.

**Getest.**
- Lokaal op een nagebouwde database (Postgres 16; live draait 17.6): het bestand drie keer achter elkaar gedraaid, gedrag getest als Gian, als Max (rol `eigen`), als niet-ingelogde en als ingelogde zonder rol, en de twee terugvalpaden. Syntaxis gevalideerd met pglast (84 statements, 8 PL/pgSQL-blokken).
- Live: de zelftest in het bestand maakt een proefbus (kenteken ZZ-TEST-99), controleert negen punten tegen de echte tabel `taken` met al haar triggers en draait alles terug. Uitkomst 21-11-2026: elf controleregels GOED, niets achtergebleven.
- Niet getest: gebruik door een mens via een pagina. Die is er nog niet.

**Terugvalgedrag.**
- Lukt de taak bij een incident niet, dan wordt het incident wel opgeslagen (`taak_id` leeg) en staat er een WARNING in het Postgres-logboek (`wp_logboek_voor_insert`).
- Lukt de taak bij een termijn niet, dan wordt de termijn niet opgeslagen en ziet de gebruiker de fout. Een termijn zonder herinnering is erger dan een foutmelding.

**Bij nood.**
- De koppeling met de Takenapp uitzetten zonder gegevens te verliezen: `alter table public.wp_logboek disable trigger wp_logboek_voor_insert;`, `alter table public.wp_termijnen disable trigger wp_termijn_taak_zet;`, `alter table public.wp_termijnen disable trigger wp_termijn_taak_weg;` en `alter table public.wp_aandachtspunten disable trigger wp_aandachtspunten_naar_taak;`. Bestaande taken blijven gewone taken. Sinds 22-11-2026 horen daar vier triggers bij, zie "Bij nood" in de sectie over `wagenpark_02_incident_taak_km.sql`. Let op: zonder `wp_logboek_voor_insert` wordt `status` niet meer gevuld en weigert de tabel nieuwe logboekregels tenzij de pagina zelf een status meestuurt.
- Een termijn heeft geen taak (meer): sla de termijn opnieuw op met een gewijzigde vervaldatum, dan maakt de trigger een nieuwe taak.
- Het bestand `wagenpark_01_tabellen.sql` mag opnieuw gedraaid worden; het is idempotent en de zelftest draait zichzelf terug.

## Wat er op 21 en 22 november 2026 gedaan is: een gevel, ruimte of onderdeel als keuze voor de klant, en acht opties (index.html v4.128.0, SQL opties_02)

**Wat het is.** Naast een regel kan nu ook een hele hoofdgroep of een heel onderdeel een optie "erbij" zijn. Het deel staat in de basis uit en komt met één meerprijs op de offerte. Een offerte kan maximaal acht opties bevatten (was vier), regels en delen samen. Ontwerp: memo "Keuzes voor de klant, online samenstellen" van 20-11-2026, release 1 (stap A en C). Vaste posten bij een keuze (stap B) en online kiezen door de klant (stap D) bestaan nog niet. Dit hoofdstuk vult het hoofdstuk van 20 november 2026 over v4.125.0 aan; waar dat "maximaal vier" zegt, geldt nu acht.

| Onderdeel | Plek |
|---|---|
| Koppeling deel ↔ optie | `hoofdgroepen.optie_id` en `onderdelen.optie_id` (text, id uit `offerte_config.opties`, zonder verwijssleutel) |
| Staat het deel aan | `hoofdgroepen.actief` en `onderdelen.actief`, zoals altijd. Een deel met `optie_id` staat uit tot de optie gekozen is |
| Titel, klanttekst, soort | `calculaties.offerte_config.opties`; een deel is altijd soort `erbij` |
| Maximum | constante `OPT_MAX` = 8 in `index.html` |
| Direct alles doorrekenen tot | constante `OPT_VOL_AUTO` = 4; daarboven rekent het blok licht |
| Code | blok "OPTIES IN DE OFFERTE" in `index.html`; voor delen: `_optDeelUit`, `_optDeelAangeboden`, `_optDeelZoek`, `_optDeelBlokkade`, `_optDeelKop`, `optDeelMaak`, `optDeelLos`, `_optNaDeelWijziging`, `_optTekLabels` |
| Tekeningen op de klantofferte | `_kozijnenVoorOfferte` (ook van een aangeboden deel); intern blijft `_kozijnenVoorDocument` |
| SQL-bestand | `sql/opties_02_delen.sql`, live gedraaid op 21-11-2026 via de Supabase-koppeling (`apply_migration`). GEMETEN daarna: beide kolommen bestaan, 146 hoofdgroepen en 341 onderdelen, geen met een waarde |
| Tests | `test_keuzes_v4.128.0.js`, `test_keuzes_laad.js`, `test_keuzes_fixture.js`: `node test_keuzes_v4.128.0.js <index.html v4.127.0> <index.html v4.128.0>`, vraagt `npm install acorn`. 183 controles |

**De regel waar alles op rust, ongewijzigd.** De kolom `actief` is de enige waarheid voor wat meetelt, nu op drie niveaus: hoofdgroep, onderdeel en regel. De rekenkern `_berekenOfferteCijfers` is niet aangeraakt. `_optMetStand` zet voor een samenstelling de vinkjes van regels en delen tijdelijk in het geheugen om, rekent, en zet ze terug. Vastleggen van een keuze (`_optPasStandToe`) schrijft elk vinkje naar zijn eigen tabel.

**Uit door een keuze is niet vervallen.** `_optDeelUit(deel)` zegt of een deel uit staat doordat het een niet-gekozen optie is. Zo'n deel telt niet in het oorspronkelijke bedrag en het vervallen-blok, staat niet op de werkbon, doet niet mee in een onderhoudsplan en staat op de calculatie-PDF grijs met "(keuze voor de klant, niet gekozen)". De regels in het deel houden hun eigen vinkje.

**Niet nesten.** Een optie binnen een deel dat zelf een keuze is kan niet: de app weigert het bij het maken, en `_optAanbod` laat een genest item niet meedoen als het toch ontstaat.

**Licht rekenen.** `_optBereken(c, wens)` rekent tot en met vier opties alle samenstellingen direct door. Daarboven alleen de basis, elke optie los en de samenstelling die aan staat of is aangevinkt. Alle samenstellingen (tot 256) worden doorgerekend bij Controleer, bij het maken van de accordeerlink en op de knop in het blok. Gemeten in Node op 21-11-2026: 0,3 seconde op 15 regels, 2,9 seconden op 141 regels. Niet gemeten op de iPad.

**Als het misgaat.**
- Een gevel of onderdeel is grijs en het vinkje reageert niet: het is een keuze voor de klant (blauwe rand, label "OPTIE n"). Met ↩ in de kop wordt het weer een gewoon deel. Staat er een keuze vastgelegd, wis die dan eerst in het blok Opties voor de klant.
- Een deel is onzichtbaar in alle totalen en heeft het label "optie onbekend": het `optie_id` staat niet meer in `offerte_config.opties`. ↩ maakt de kolom leeg en zet het deel aan.
- Alle delen in één keer terug naar gewoon, zonder gegevens te verliezen: `update hoofdgroepen set optie_id = null, actief = true where optie_id is not null;` en hetzelfde voor `onderdelen`. De opties die daardoor leeg zijn meldt het blok; hef ze daar op. Doe dit niet bij een calculatie met een vastgelegde keuze zonder eerst de keuze te wissen: het totaal verandert.
- Terug naar v4.127.0 kan zonder de database aan te raken. Een deel dat een keuze is toont dan als een gewoon uitgezet deel en telt als "vervallen". Zet in v4.127.0 het vinkje van zo'n deel niet om en hernoem het niet: die versie schrijft `actief` en laat `optie_id` staan, waardoor het deel na terugkeer naar v4.128.0 "gekozen" lijkt zonder dat er een keuze is vastgelegd. Het blok Opties voor de klant toont dan "optie staat aan"; de knop Keuze wissen zet de calculatie terug op de basis.
- Het blok rekent traag: het aantal opties is hoger dan vier en iemand heeft "Alle samenstellingen doorrekenen" gebruikt, of Controleer of het maken van een link loopt. Dat is één keer rekenen; de tijd staat daarna in het blok.

**Wat er niet is.** Vaste posten bij een keuze; online kiezen op de klantpagina; een keuze die uit meerdere delen bestaat via de knop ◇. Zie CHANGELOG v4.128.0 onder Bekende beperkingen en Bijvangst (dubbele gebrekposten als twee bijwerkrondes door elkaar lopen, niet gerepareerd).

## Ook op 22 november 2026: andere namen voor de soorten opties op het scherm (index.html v4.128.1, geen SQL)

**Wat het is.** Het woord "erbij" staat niet meer op het scherm; het werd gelezen als "een bewerking erbij" (Gian 22-11-2026, eerste test van v4.128.0). In de database en in de code is niets van naam veranderd.

| Op het scherm | In `offerte_config.opties[].soort` | Rondje in het venster (`optMkSoort`) | Wat het doet |
|---|---|---|---|
| Ander verfsysteem (label: in plaats van) | `vervang` | `systeem` | optieregel met een ander systeem, vervangt de basisregel |
| Extra bewerking (label: in plaats van) | `vervang` | `kopie` | kopie van de basisregel waarin een bewerking wordt toegevoegd, vervangt de basisregel |
| Hele regel als optie (label: hele regel) | `erbij` | `erbij` | de regel zelf staat uit in de basis |
| Heel onderdeel, hele hoofdgroep (knop ◇ in de kop) | `erbij` | geen venster | het deel staat uit in de basis |

De naam op het scherm komt uit `_optSoortLabel(optie)`.

**Als het misgaat.** Staat een hele regel als optie waar een extra bewerking bedoeld was (de basis is dan te laag en de meerprijs is het hele werk van die regel): hef de optie op met × in het blok Opties voor de klant, de regel staat dan weer aan in de basis. Maak daarna vanaf de regel met ◇ de soort Extra bewerking en voeg de bewerking toe in de kopie die eronder verschijnt.

## Ook op 22 november 2026: vaste posten bij een optie (index.html v4.129.0, SQL opties_03)

**Wat het is.** Bij een optie kunnen vaste posten horen, zoals een steiger, hoogwerker of container. De post telt alleen mee als de klant die optie kiest en zit in de meerprijs. Ontwerp: memo "Keuzes voor de klant, online samenstellen" van 20-11-2026, release 2 (stap B). Online kiezen (stap D) bestaat nog niet.

| Onderdeel | Plek |
|---|---|
| Post zolang de optie niet gekozen is | `calculaties.offerte_config.opties[].posten`: lijst van `{id, naam, type, bedrag, hoeveelheid, eenheid, btwPct, kostensoort}`; `type` is `vast` of `eenheid` |
| Post nadat de keuze is vastgelegd | een gewone rij in `staart`, met `staart.optie_id` (de optie) en `staart.optie_post` (de post binnen die optie) gevuld |
| Controle in de database | `staart_optie_post_bij_optie`: een `optie_post` zonder `optie_id` kan niet |
| Maximum per optie | constante `OPT_POST_MAX` = 6 in `index.html` |
| Code | blok "OPTIES IN DE OFFERTE": `_optPosten`, `_optPostAlsStaart`, `_optPostControle`, `optPostZet`, `optPostWeg`, `optPostOpen`, `_optPostenHtml`, `_optZwerfPosten`, `_optPostOptie`; het meerekenen zit in `_optMetStand` |
| SQL-bestand | `sql/opties_03_staart.sql`, live gedraaid op 22-11-2026 via de Supabase-koppeling (`apply_migration`). GEMETEN daarna: beide kolommen en de controle bestaan, 336 staartrijen, geen met een waarde |
| Tests | `test_posten_v4.129.0.js` (69 controles), naast `test_keuzes_v4.128.0.js` (189); beide vragen `test_keuzes_laad.js`, `test_keuzes_fixture.js` en `npm install acorn` |

**De regel waar het op rust.** Een post staat op precies één plek tegelijk mee te tellen. Niet gekozen: alleen bij de optie, en `_optMetStand` telt hem mee in de samenstellingen waarin de optie aan staat. Gekozen en vastgelegd: als echte staartpost, en `_optMetStand` haalt bij het doorrekenen van andere samenstellingen eerst alle staartposten met een `optie_id` weg en zet dan de posten van de aangezette opties erbij. De rekenkern weet van niets.

**Als het misgaat.**
- Het totaal van de basis is te hoog en het blok meldt "In de staartkosten staat een post die hoort bij een optie die niet gekozen is": kies Keuze wissen in het blok Opties voor de klant. Dat haalt die rijen uit de staart. Met SQL, voor één calculatie: `delete from staart where calculatie_id = '<id>' and optie_id is not null;` De posten bij de opties blijven staan in `offerte_config`.
- Een staartpost heeft het label "optie onbekend": de optie staat niet meer in `offerte_config.opties`. De post telt gewoon mee. In de staartlijst is hij te wijzigen of weg te halen.
- Een post in de staartlijst is niet te bewerken ("bij de optie"): hij hoort bij een gekozen optie. Wis eerst de keuze, pas de post aan bij de optie, en leg de keuze opnieuw vast.
- Terug naar v4.128.1 kan zonder de database aan te raken. Een post bij een niet-gekozen optie bestaat daar niet (de meerprijs is dan zonder de post). Een echte post van een vastgelegde keuze is daar een gewone staartpost; let op dat Keuze wissen hem in v4.128.1 niet weghaalt. Wis daarom eerst de keuze in v4.129.0, of haal de post na het wissen met de hand weg.

**Wat er niet is.** Een post per dag, per week of als percentage bij een optie (besluit Gian 22-11-2026); de post apart zichtbaar op de offerte; online kiezen op de klantpagina.

## Ook op 22 november 2026: de optieregel oogt niet meer als vervallen (index.html v4.129.1, geen SQL)

**Wat het is.** Alleen weergave. Een niet-gekozen optieregel stond sinds v4.125.0 grijs en doorgestreept en leek daardoor niet te bewerken; dat was hij wel. Nu: een dunne rode lijn om elke optie (regel, onderdeel of hoofdgroep), niet grijs, niet doorgestreept, een uitlegzin boven de bewerkingen, en bij de soort Extra bewerking de labels "extra" en "anders dan basis" achter de bewerkingen die afwijken van de basisregel.

| Onderdeel | Plek |
|---|---|
| Rode lijn en niet grijs | opmaak `.calc-regel-wrap.is-optie`, `.hoofdgroep.is-keuze`, `.onderdeel.is-keuze` in `index.html` |
| Vergelijking met de basisregel | `_optStapVerschillen(calculatie, regel)`: alleen als de optieregel hetzelfde verfsysteem heeft als zijn basisregel (`alternatief_voor`); leest alleen |
| Labels en uitleg | `_optStapTagHtml`, `_optRegelHintHtml`, aangeroepen in `renderRegel` |
| Ruitje | klasse `opt-ruit` op de knoppen ◇ |
| Tekst bij de posten | `_optPostenHtml` |
| Tests | `test_optieregel_v4.129.1.js` (23 controles): `node test_optieregel_v4.129.1.js <index.html v4.129.0> <index.html v4.129.1>` |

**Als het misgaat.** De labels "extra" en "anders dan basis" zijn alleen een hulp bij het lezen; ze rekenen nergens mee. Klopt een label niet, dan is de meerprijs in het blok Opties voor de klant leidend: die komt uit de rekenkern voor de samenstelling met en zonder de optie.

## Wat er op 22 november 2026 gedaan is: de bak wagenpark in de spiegelbackup (Edge Function backup-dump v8, functieversie 26)

**Waarom.** Het open punt van 21 november: de bak `wagenpark` stond niet in `SPIEGEL_BRONNEN`, dus facturen en foto's van het wagenpark zouden op precies één plek hebben gestaan. Besluit Gian 22-11-2026: eerst de backup, daarna pas de pagina `wagenpark.html`. De bak was en is leeg (GEMETEN 22-11-2026, `storage.objects`: 0 bestanden), er is dus niets verloren gegaan.

**Wat er gewijzigd is.** Eén regel in de lijst, de kop van het bestand en één commentaarregel. Geen andere code.

| Onderdeel | Was (v7) | Is (v8) |
|---|---|---|
| `SPIEGEL_BRONNEN` | zeven bakken | acht bakken, in deze volgorde: `accord-pdf`, `taken-documenten`, `calculatie-documenten`, `taken-fotos`, `calculatie-fotos`, `oplever-fotos`, `personeel`, `wagenpark` |
| Waar de kopie komt | n.v.t. | `bestanden/wagenpark/<zelfde pad als in de bak>` in de bak `backups`, zoals bij de andere bakken |
| Naar Google Drive | de spiegel gaat niet naar Drive | ongewijzigd: de spiegel gaat niet naar Drive (zie de sectie van 8 november 2026) |

GEMETEN 22-11-2026 in `storage.buckets`: er zijn negen bakken, te weten `backups` zelf en precies deze acht. De lijst is daarmee volledig. Blok 5 van de kwartaalaudit hoort vanaf nu 8 bakken in `SPIEGEL_BRONNEN` te vinden.

**Waarom achteraan.** De limiet van honderd bestanden per nacht geldt over alle bakken samen en de volgorde bepaalt wie voorgaat. `accord-pdf` blijft vooraan. Komen er op één dag meer dan honderd nieuwe bestanden bij, dan gaat het wagenpark een nacht later mee; de weekmail toont dat als achterstand.

**Uitgerold.** Op 22-11-2026 door Claude via de Supabase-koppeling (`deploy_edge_function`), op verzoek van Gian, Verify JWT uit. GEMETEN direct daarna: functieversie 26 (was 25, dus niemand heeft tussendoor uitgerold), `verify_jwt` false, de teruggelezen code begint met `Edge Function "backup-dump" v8` en heeft `'wagenpark'` als achtste in de lijst. De bron hoort ook in de besloten repo `ernes-edge-functions`; dat is op het moment van schrijven nog niet gedaan.

**Hoe de bron is verkregen (let op).** De broncode van v7 is opgehaald via de Supabase-koppeling (`get_edge_function`, functieversie 25) en door Claude overgenomen in het bestand `backup-dump_v8_index.ts`. De koppeling levert en ontvangt de bron als tekst in het gesprek en niet als bestand. Gevolg: v8 is niet byte voor byte naast v7 gelegd, en de uitgerolde code is niet mechanisch naast het bestand gelegd, alleen door teruglezen. Wat daarvoor in de plaats is gedaan staat onder Getest. Wie zekerheid wil: leg de v8 naast de v7 uit `ernes-edge-functions`; het verschil hoort te bestaan uit de kop, de regel `'wagenpark',       // v8` en de commentaarregel `// 6. Spiegelbackup van de bakken (v3, lijst v8)`.

**Getest op het bestand (22-11-2026, lokaal).**
- `node --check` op het hele bestand: goed. 958 regels, 36.984 bytes.
- Nagespeelde nachtrun: het bestand is ingelezen, alleen de importregel van de Supabase-client is vervangen door een nagebouwde opslag, en daarna is de echte code van de functie aangeroepen. 15 controles, alle goed: 401 zonder en met een verkeerde sleutel; volledige run geeft ok; een factuur en een foto in submappen van `wagenpark` staan daarna byte-gelijk onder `bestanden/wagenpark/`; `accord-pdf` wordt nog gespiegeld; een tweede run kopieert niets dubbel; een bestand dat uit `wagenpark` verdwijnt blijft in `backups` staan; bij 152 nieuwe bestanden op één dag 100 gekopieerd en achterstand 52, de nacht erna ingehaald; de lijst is gelijk aan de acht live gemeten bakken; `?drive=test` en `?voorraad=test` werken nog.

**Getest in de echte omgeving (22-11-2026, na de uitrol, via `extensions.http` zoals in 4.7 punt 3).**
1. Aanroep zonder sleutel: status 401 met `{"fout":"Geen toegang"}`. Dat antwoord komt uit de functie zelf, dus hij start op en Verify JWT staat uit.
2. Eerste echte run, 11:17 UTC: **status 500**, fout `Lijst backups/bestanden/calculatie-fotos/<map>: Too many connections issued to the database`. De dump (11:17:38), het schema (11:17:40) en de voorraad (11:17:42) stonden toen al in de bak (GEMETEN in `storage.objects`). De run struikelde in de spiegelstap bij de vijfde bak, dus vóór `wagenpark` en in code die sinds v7 niet gewijzigd is. Er is één mail "Backup MISLUKT" naar info@ gegaan.
3. Tweede echte run, 11:34 UTC: **status 200**, `ok: true`, 77 tabellen, dump 36.437.882 bytes, schema goed, voorraad goed (14 tabellen, 5.960 rijen), Drive goed (vier bestanden), `gespiegeld: 0`, `spiegel_achterstand: 0`, geen mail. De spiegelstap heeft dus alle acht bakken doorlopen, ook de lege bak `wagenpark`.
4. De spiegel was vóór en na volledig: 0 bestanden in de bronbakken zonder kopie onder `bestanden/` (GEMETEN). De nachtrun van 02:00 UTC had die nacht 18 bestanden gespiegeld.

**Bevinding uit de echte test: één tijdelijke opslagfout laat de hele run mislukt heten.** De fout van 11:17 kwam van de opslag van Supabase en was bij de tweede run weg. VERMOEDEN: tijdelijke drukte op de verbindingen van de opslagdienst; op het moment van de meting kort daarna waren 24 van de 60 databaseverbindingen in gebruik. Beslissende meting: komt de fout terug in een nachtrun, dan staat hij in de mail "Backup MISLUKT" van die nacht. Het gedrag zelf is GEMETEN en zat ook in v7: `lijstRecursief` gooit bij de eerste fout, de spiegelstap stopt, en de run meldt "Backup MISLUKT" terwijl de dump, het schema, de voorraad en (in die volgorde) de Drive-kopie al gemaakt zijn. Of de Drive-kopie bij de run van 11:17 gelukt is, is niet gemeten: het foutantwoord zegt daar niets over. Een bestand dat door zo'n fout niet gespiegeld wordt, gaat de volgende geslaagde nacht alsnog mee. Mogelijke verbetering, niet gebouwd en niet besloten: een mislukte lijstopvraag één keer herhalen, en een mislukte spiegelstap als eigen melding mailen in plaats van als mislukte backup.

**Lees je de mail "Backup MISLUKT" met `Lijst ...` in de fouttekst:** de gegevens zijn dan wel veiliggesteld. Controleer het met de query hieronder en start zo nodig een run volgens 4.7 punt 3.

```sql
select name, updated_at, (metadata->>'size')::bigint as bytes
from storage.objects
where bucket_id = 'backups' and name like 'backup-%' order by updated_at desc limit 3;
```

**Nog te meten.**
1. De nachtrun van 23-11-2026 02:00 UTC: de drie bestanden van die dag in de bak, geen mail "Backup MISLUKT".
2. De nacht na het eerste echte bestand in de bak `wagenpark` geeft deze query meer dan 0 (op 22-11-2026 is het 0, want de bak is leeg):

```sql
select count(*) from storage.objects
where bucket_id = 'backups' and name like 'bestanden/wagenpark/%';
```

Zolang punt 2 niet gemeten is, is het kopiëren van een echt wagenparkbestand alleen in de nagespeelde run bewezen en niet in Supabase.

**Bekende grens.** Haal een bak nooit weg zonder hem ook uit `SPIEGEL_BRONNEN` te halen. Of Supabase bij een niet-bestaande bak een fout geeft of een lege lijst is een AANNAME; geeft het een fout, dan gaat het zoals hierboven beschreven: elke nacht een mail "Backup MISLUKT" en geen spiegel meer.

**Bij nood.** Terug naar v7: de regel `'wagenpark',       // v8` uit `SPIEGEL_BRONNEN` halen en opnieuw uitrollen, of de v7 uit `ernes-edge-functions` terugzetten. Wat al naar `bestanden/wagenpark/` gekopieerd is blijft staan; de opruimstappen raken de map `bestanden/` nooit.

**Ook op deze dag vastgesteld.** Het bestand `sql/wagenpark_01_tabellen.sql` staat niet in de repo (GEMETEN 22-11-2026: de map `sql/` telde 32 bestanden, dit bestand was er niet bij); Gian uploadt het. In de tabel van 1.3 ontbrak de bak `personeel`; die rij is toegevoegd. De aantallen bestanden in de andere rijen van die tabel zijn oud en zijn niet bijgewerkt. Tijdens deze klus heeft een andere chat vier secties aan dit document toegevoegd (index.html v4.128.0 tot en met v4.129.1). Dit document is daarom drie keer opnieuw opgebouwd, de laatste keer op de live versie van 22-11-2026 14:46 UTC (427.095 bytes).

## Ook op 22 november 2026: incident en taak gelijk in de database, kilometerstand naar de bus (SQL wagenpark_02_incident_taak_km, nog geen pagina)

**Waarom.** Twee bekende grenzen uit de sectie van 21 november. Besluiten Gian 22-11-2026: de database houdt incident en taak gelijk, in beide richtingen, en niet de pagina; een logboekregel met een hogere kilometerstand werkt de bus bij. De reden voor de database: iemand met rol `eigen` kan de taak van Gian niet lezen en niet bijwerken (policies `taken_lezen` en `taken_bijwerken`, GEMETEN 22-11-2026), dus een pagina kan dit voor de mannen niet oplossen.

**Wat er bij is gekomen.** Vijf functies en vijf triggers. Geen tabel, geen kolom, geen policy.

| Trigger | Op | Wanneer | Wat |
|---|---|---|---|
| `wp_incident_taak_gewijzigd` | `taken` | after update of `voltooid_op`, alleen als `bron_kenmerk like 'wagenpark-incident:%'` en de taak van open naar afgevinkt gaat of andersom | zet `wp_logboek.status` op afgehandeld of open |
| `wp_incident_taak_verwijderd` | `taken` | after delete, alleen bij `bron_kenmerk like 'wagenpark-incident:%'` | maakt `wp_logboek.taak_id` leeg; het incident en zijn status blijven |
| `wp_logboek_status_naar_taak` | `wp_logboek` | after update of `status`, alleen bij een incident met een `taak_id` en een gewijzigde status | vinkt de taak af (`voltooid_op` nu, `voltooid_door` de ingelogde persoon) of zet hem terug |
| `wp_logboek_taak_weg` | `wp_logboek` | after delete van een incident | haalt de open taak weg; een afgevinkte taak blijft als logregel staan |
| `wp_logboek_km_naar_voertuig` | `wp_logboek` | after insert, en after update of `km_stand`, `datum`, `voertuig_id` | zet `km_stand` en `km_stand_op` van de bus, alleen als de stand hoger is |

De functies heten zoals de triggers. Vier draaien als `security definer`; `wp_logboek_km_naar_voertuig` niet, want elke ingelogde mag de bus bijwerken.

**De tabel `taken` heeft nu twaalf triggers (was tien).** GEMETEN 22-11-2026 na de aanleg. De twee nieuwe worden door de WHEN-voorwaarde voor geen enkele andere taak aangeroepen. Op 22-11-2026 bestond er geen enkele taak met een `wagenpark-`kenmerk, dus bij aanleg raakte dit niets. GEMETEN in de definities van de tien bestaande triggers: geen daarvan reageert op een taak met bron `eigen` en een wagenparkkenmerk op een manier die iets buiten de taak zelf wijzigt (`taken_akkoord_keten` en `taken_todo_terug` hebben een WHEN op bron `offerte`; `taak_spiegel_naar_todo` keert terug bij een andere bron dan `calculatie`; `taak_melding_signaal` en `taak_meldtaak_gian` doen alleen iets bij een ingevulde afvinkmelding).

**Regels die de database nu afdwingt.**
- Gian vinkt de incidenttaak af in de Takenapp: het incident staat op afgehandeld. Zet hij de taak terug: het incident staat weer open.
- Iemand zet in de pagina het incident op afgehandeld: de taak van Gian is afgevinkt, met de naam van wie het deed in `voltooid_door`. Er gaat geen afvinkmelding mee, dus Gian krijgt daar geen aparte taak of mail van.
- Een fout in de richting taak naar incident houdt het afvinken of verwijderen van de taak nooit tegen; er komt een WARNING in het Postgres-logboek (`wp_incident_taak_gewijzigd` of `wp_incident_taak_verwijderd`).
- Een fout in de richting incident naar taak laat het opslaan van de status mislukken, met de werkelijke fout. Bewust: anders lopen incident en taak stil uit elkaar.
- De kilometerstand van de bus gaat alleen omhoog. Een lagere stand blijft op de logboekregel staan.

**Bekende grenzen.**
- Een incident zonder taak (taak verwijderd, of de taak kon bij het melden niet gemaakt worden) dat weer op open wordt gezet krijgt geen nieuwe taak. De pagina moet een open incident met een leeg `taak_id` zichtbaar markeren.
- Een te hoog ingetikte kilometerstand zet de bus te hoog; latere, juiste standen zijn dan lager en veranderen niets. Herstellen op de voertuigkaart zelf.
- Verandert iemand in de Takenapp een incidenttaak in een herhaler, dan schuift die taak bij afvinken door en wordt hij niet "afgevinkt"; het incident blijft dan open. Niet getest, volgt uit de code van `taken.html` v0.28.0.
- Voor de APK en andere termijnen met een echte vervaldatum is besloten (Gian 22-11-2026): de herhaler blijft, de pagina toont de berekende datum als "geschat" en krijgt een knop "nieuwe vervaldatum invullen". Dat is werk voor de pagina, niet voor de database.

**SQL-bestand.** `wagenpark_02_incident_taak_km.sql` (456 regels), hoort in de repo in de map `sql/`. Live aangelegd op 22-11-2026 door Claude via de Supabase-koppeling (`apply_migration`, staat in `supabase_migrations.schema_migrations` als `20261122115522`, naam `wagenpark_02_incident_taak_km`), zonder de kopregels en zonder de controleregels onderaan. Idempotent; de zelftest draait zichzelf terug.

**Getest.**
- pglast: 17 statements, 6 PL/pgSQL-blokken, geen fouten.
- Lokaal op een nagebouwde database (Postgres 16; tabellen, policies en `wp_logboek_voor_insert` overgenomen uit de live definities van 22-11-2026): het bestand drie keer achter elkaar gedraaid, elke keer 14 punten van de zelftest en negen controleregels goed.
- Lokaal met rollen, 13 controles goed: Max (rol `eigen`) meldt een incident, ziet de taak van Gian niet, kan die taak niet rechtstreeks afvinken, en kan het incident wel op afgehandeld zetten waarna de taak is afgevinkt met `voltooid_door` max; Gian zet terug en vinkt af in de Takenapp en het incident volgt; niet ingelogd kan niets; een taak met een kapot kenmerk is toch af te vinken en te verwijderen; bij een nagebootste storing in `taken` mislukt het opslaan van de status met de werkelijke fout en blijven incident en taak open; Max verwijdert een open incident en de taak is weg; een lagere stand en een regel zonder stand laten de bus met rust.
- Live: de zelftest in het bestand (proefbus ZZ-TEST-98, 14 punten tegen de echte tabel `taken` met al haar triggers) is geslaagd en teruggedraaid. GEMETEN daarna: 0 bussen, 0 logboekregels, 0 taken met een `wagenpark-`kenmerk.
- Live naast het geteste bestand gelegd: de md5 van de code van alle vijf functies is live gelijk aan die op de lokale testdatabase, en de vijf triggerdefinities zijn woordelijk gelijk.
- Niet getest: gebruik door een mens via een pagina. Die is er nog niet.

**Tellingen, GEMETEN 22-11-2026 na de aanleg.** 77 tabellen in `public`, 9 opslagbakken, 81 triggers op tabellen in `public` (was 76), waarvan 12 op `taken` en 5 op `wp_logboek`.

**Bij nood.**
- De koppeling tussen incident en taak uitzetten zonder gegevens te verliezen: `alter table public.taken disable trigger wp_incident_taak_gewijzigd;`, `alter table public.taken disable trigger wp_incident_taak_verwijderd;`, `alter table public.wp_logboek disable trigger wp_logboek_status_naar_taak;` en `alter table public.wp_logboek disable trigger wp_logboek_taak_weg;`. Incident en taak staan daarna weer los van elkaar, zoals op 21 november.
- De kilometerkoppeling uitzetten: `alter table public.wp_logboek disable trigger wp_logboek_km_naar_voertuig;`.
- Controleren of incident en taak ergens uit elkaar lopen (hoort niets terug te geven):

```sql
select l.id, l.status, l.taak_id, t.voltooid_op
from public.wp_logboek l
join public.taken t on t.crmtaskid = l.taak_id
where l.soort = 'incident'
  and (l.status = 'afgehandeld') is distinct from (t.voltooid_op is not null);
```

## Ook op 22 november 2026: de pagina wagenpark.html v0.1.0 (start.html v0.4.0)

**Wat het is.** De pagina bij de database van 21 en 22 november. Eén bestand, `wagenpark.html`, in de repo `GianErnes/schilders-calc`, adres https://gianernes.github.io/schilders-calc/wagenpark.html. Geen nieuwe tabel, geen SQL, geen Edge Function, geen cronjob. De pagina leest en schrijft de vijf `wp_`-tabellen, leest `taken_rollen`, roept `wp_termijnen_stand()` aan en gebruikt de bak `wagenpark`. De tabel `taken` raakt de pagina niet aan; dat doen de triggers.

**Bestanden van deze release.** `wagenpark.html` (v0.1.0), `CHANGELOG_wagenpark.md`, `apple-touch-icon-wagenpark.png` (180 bij 180, gemaakt uit `apple-touch-icon-oplevering.png` met een andere tekst in de balk; de balk is op verzoek van Gian dezelfde avond zilvergrijs gemaakt, `#868d96`, omdat het oranje op het beginscherm niet van Oplevering te onderscheiden was), `start.html` v0.4.0 met `CHANGELOG_start.md` (tegel Wagenpark na Personeel), en dit document.

**Besluiten van Gian, 22-11-2026.**
- De mannen komen op de pagina via een eigen icoon op het beginscherm van de telefoon, zoals bij Oplevering. `taken.html` is niet gewijzigd.
- Een incident op afgehandeld zetten of weer openzetten kan in de pagina alleen Gian (persoon `gian`). Dat is een regel van de pagina: de database staat het iedereen toe (keuze A van 21-11-2026). Een bericht bij afhandelen door een ander is daarmee niet nodig en niet gebouwd.
- Nog niet door Gian bevestigd, wel zo gebouwd: geen automatische termijnen bij een nieuwe bus (de pagina vraagt direct om de APK-vervaldatum, met "Later invullen"); verwijderen van een logboekregel of bijlage alleen door Gian; bevestiging vragen bij een kilometerstand die meer dan 20.000 km boven de bus ligt (constante `KM_SPRONG`).

**Hoe de pagina werkt, voor wie hem moet herstellen.**
- Inloggen: `sb.auth.signInWithPassword`, eigen sessie onder `sb-wagenpark-auth`. De rol komt uit `taken_rollen` (de rij met de eigen `user_id`). Geen rij: melding, en de `wp_`-tabellen worden niet gelezen.
- Laden: alle bussen, het hele logboek, alle bijlagen, alle aandachtspunten en `wp_termijnen_stand()` in één keer, per 1000 rijen. Bij vier bussen is dat klein. Verversen gebeurt bij openen, na elke handeling, als de pagina weer in beeld komt en met de knop.
- Schrijven bij een incident: de pagina stuurt `voertuig_id`, `soort`, `datum`, `omschrijving`, `incident_soort`, `km_stand`. Niet `status`, `gemeld_door` of `taak_id`; die vult `wp_logboek_voor_insert`.
- Afhandelen: de pagina stuurt alleen `status`. `wp_logboek_status_naar_taak` vinkt de taak af.
- "Geschat" bij een termijn: is `vervaldatum` voorbij en is de open taak later gepland dan de oude vervaldatum min `dagen_vooraf`, dan toont de pagina `taak_gepland_op` plus `dagen_vooraf` (functie `termijnBeeld`). "Nieuwe vervaldatum invullen" stuurt alleen `vervaldatum`; `wp_termijn_taak_zet` zet de taak goed.
- Bijlagen: eerst naar de bak (`<voertuig_id>/<logboek_id>/<Date.now()>_<veilige naam>`), dan de rij in `wp_bijlagen`. Mislukt de upload, dan blijft de logboekregel staan en toont de pagina de fout. Mislukt alleen de rij, dan staat er een bestand in de bak zonder rij; de melding zegt dat.
- Verwijderen van een logboekregel: eerst de bestanden uit de bak, dan de regel. `wp_bijlagen` gaat mee door de database.

**Getest, 22-11-2026.**
- Kwaliteitspoorten op het geleverde bestand: `node --check` op het inline scriptblok, div-balans, scripttagbalans, `APP_VERSION` gelijk aan de bovenste entry van `CHANGELOG_wagenpark.md`; hetzelfde voor `start.html` en `CHANGELOG_start.md`.
- `test_puur.js`: 16 groepen op de functies tussen `PUUR-BEGIN` en `PUUR-EIND`, gesneden uit het bestand (datums, kenteken, bedragen, kilometerstand, uploadpad, `termijnBeeld`).
- `test_pagina.js` met `nepdb.js`: de hele pagina in jsdom tegen een nagebootste database, 9 scenario's volgens het testplan plus de foutpaden. De nabootsing kent de kolomnamen, de keuzelijsten en de triggers zoals die op 22-11-2026 live gemeten zijn (`information_schema.columns`, `pg_constraint`, `pg_get_functiondef`) en weigert een onbekende kolom. Drie opzettelijke fouten (verkeerde kolomnaam, knop Afgehandeld voor iedereen, de geschat-regel) werden gevangen.
- Chromium 157 op 390 px breed: geen scriptfouten, geen zijwaarts schuiven; een foto van 4000 bij 3000 ging als JPEG van 1600 bij 1200 de bak in.
- GEMETEN in de live database, alleen structuur: de vijf `wp_`-tabellen met hun kolommen en regels, de bak `wagenpark` met policy `wagenpark_authenticated_alles`, `wp_termijnen_stand()`, de policy `rollen_lezen` op `taken_rollen` (elke ingelogde leest alle rijen), en alle triggers van bestand 01 en 02. `backup-dump` staat op functieversie 26.
- **Niet getest:** de pagina tegen de echte database, op een echte iPhone, door Gian en een van de mannen. Vanuit de bouwomgeving is Supabase niet bereikbaar. Tot het testplan hieronder is gelopen heet de pagina niet werkend.

**Testplan in echt gebruik (nog te doen).**
1. Gian voert de vier bussen in, met vaste rijder en kilometerstand.
2. Gian vult bij één bus de APK-termijn in en ziet de taak in de Takenapp.
3. Een van de mannen zet het icoon op zijn telefoon, meldt een proefincident met foto; Gian ziet de taak, vinkt hem af, en de man ziet het incident als afgehandeld.
4. Gian voert een onderhoudsbeurt in met een factuur en een kilometerstand; de bus toont de nieuwe stand.
5. De volgende ochtend moet deze query meer dan 0 geven. Dat is het bewijs dat de bak `wagenpark` in de spiegelbackup zit; tot dan is dat niet bewezen met een echt bestand. Zet de uitkomst hier neer.

```sql
select count(*) from storage.objects
where bucket_id = 'backups' and name like 'bestanden/wagenpark/%';
```

**Open na deze release.**
- `sql/wagenpark_01_tabellen.sql` en `sql/wagenpark_02_incident_taak_km.sql` staan sinds de avond van 22-11-2026 in de repo, door Gian geupload (GEMETEN 20:55 UTC: 36.415 en 19.859 bytes; om 15:08 UTC gaven beide nog 404). De namen van de 5 tabellen, 14 functies en 14 triggers in de bestanden komen overeen met wat live gemeten is. De inhoud van de functies is niet regel voor regel naast de database gelegd.
- Stap 2: banden, vloeistoffen, documenten, sleutels, tankpas. Later: vervangingssignaal, kenteken aanvullen via open data van de RDW (AANNAME dat dit kan, eerst opzoeken en testen), kosten per bus naar `financieel.html`.

**Bij nood.**
- De pagina uitzetten: `wagenpark.html` uit de repo halen of terugzetten naar een vorige versie via de geschiedenis op GitHub. De gegevens blijven in de database staan en de taken blijven werken; die hangen niet aan de pagina.
- De tegel weghalen: in `start.html` de regel met `id:'wagenpark'` uit de lijst `APPS` halen.

## Ook op 22 november 2026: de taak Offerte uitbrengen op de maandag na de opname (SQL offerte_taken_sync_v4, geen app-versie)

> **Vervangen op 8 december 2026.** De maandagregel hieronder geldt niet meer: de taak staat nu op de dag na de opname om 08:00. Zie de sectie "Wat er op 8 december 2026 gedaan is". Al het andere in deze sectie (herplannen, vervallen, de twee reparaties, de open punten van blok C en D) geldt nog.

**Wat het is.** De taak "Offerte uitbrengen · projectnaam" voor Gian stond op de deadline min 3 dagen om 09:00. De app vult de deadline met opname plus 14 dagen (GEMETEN, `index.html` v4.129.1, de `change`-afhandeling van `calcOpname`), dus de taak viel 11 dagen na de opname. Besluit Gian 22-11-2026: de taak staat op de eerstvolgende maandag na de opnamedag om 13:30, bij een opname op maandag op de dinsdag erna, en blijft op naam van Gian. Alleen de database is gewijzigd; `index.html` en `taken.html` niet.

**Over deze sectie.** Geschreven op 22-11-2026, maar tussen 22 en 29 november stond ze niet in de SYSTEEM.md op GitHub: het bestand van die dag is niet geupload en andere chats bouwden verder op een versie zonder deze tekst. Op 29-11-2026 is ze ingevoegd in de SYSTEEM.md van die dag (492.368 bytes) en bijgewerkt met wat toen gemeten is. De database zelf is sinds 22-11 niet veranderd: GEMETEN 29-11-2026, de md5 van beide functies is gelijk aan die van 22-11.

**De regel.**

| Situatie | Taak staat op |
|---|---|
| Opnamedatum ingevuld, dinsdag tot en met zondag | de maandag erna, 13:30 |
| Opnamedatum ingevuld, maandag | de dinsdag erna, 13:30 |
| Geen opnamedatum, wel een deadline | deadline min 3 dagen, 09:00 (de oude regel) |
| Geen van beide | geen taak |
| Het berekende moment ligt in het verleden | vandaag, op hetzelfde uur |

**Wat er verder anders is dan voorheen** (voorstel van 22-11-2026, door Gian niet weersproken):
- De deadline stuurt de taak niet meer zodra er een opnamedatum is. Hij blijft op het dashboard staan.
- Een bestaande taak wordt alleen opnieuw gepland als het berekende moment verandert (andere opnamedatum, of zonder opnamedatum een andere deadline) of als de calculatie terugkomt uit verzonden, geaccepteerd, verloren of planbasis. Een wissel tussen afspraak, concept en gereed laat de geplande tijd met rust en werkt alleen onderwerp en klantnaam bij. Voorheen zette elke statuswissel de taak terug op de berekende dag, ook als hij in de Takenapp was verzet, en ging `mail_op` op leeg.
- De taak vervalt pas als opnamedatum en deadline allebei leeg zijn. Voorheen: als de deadline leeg werd.
- Een taak die met de hand op vervallen is gezet, komt bij een statuswissel tussen afspraak, concept en gereed niet meer terug. Bij een andere opnamedatum wel.
- Een echte herplanning zet naast `mail_op` ook `push_op` op leeg, zoals `taken_plan_zet` dat doet.

**Twee reparaties in hetzelfde blok (blok A, alleen de uitbreng-taak).**
- `piep_op`. De oude functie zette een tijd zonder tijdzone in een kolom met tijdzone, in een sessie die op UTC staat. GEMETEN 22-11-2026 in `taken`: `gepland_op` 09:00, `piep_op` 10:00 Nederlandse tijd, en bij taken uit oktober 11:00. De melding kwam dus een uur (winter) of twee uur (zomer) te laat. Blok A gebruikt nu `AT TIME ZONE 'Europe/Amsterdam'`.
- `klantnaam`. `taken.klantnaam` mag niet NULL zijn; de oude functie schreef NULL bij een calculatie zonder klant. GEMETEN op de nagebouwde tabel: opslaan van zo'n calculatie met een deadline gaf de fout `null value in column "klantnaam"`. Live is dat niet geprobeerd; er is 1 calculatie zonder klant en die heeft geen deadline (GEMETEN 22-11-2026). Blok A schrijft nu een lege tekst.

**OPEN: blok C en D hebben dezelfde twee afwijkingen en zijn niet aangepast.** De maandagtaken van Maud (`yoobi-verkoop`, `yoobi-akkoord`) krijgen `gepland_op` 13:30 met `piep_op` 13:30 UTC. GEMETEN live 22-11-2026 over de taken van de laatste 60 dagen (60 en 36 stuks): bij `gepland_op` 13:30 staat `piep_op` op 14:30 Nederlandse tijd, of op 13:30 (waardoor die laatste goed staan is niet uitgezocht). In de zomertijd wordt het volgens dezelfde rekensom 15:30 (VERMOEDEN; een taak uit de zomer nalezen beslist het). En een calculatie zonder klant die op verzonden of geaccepteerd gaat, geeft dezelfde fout op `klantnaam` (GEMETEN lokaal op de nagebouwde tabel, live niet geprobeerd). Niet gerepareerd omdat er niet om gevraagd is. Wacht op een besluit van Gian.

**Waar het staat.**

| Onderdeel | Plek |
|---|---|
| Het moment uitrekenen | functie `offerte_uitbreng_moment(opname, deadline)`, nieuw; uitvoerbaar voor `authenticated` en `service_role`, niet voor `anon` |
| De taak maken en bijhouden | functie `offerte_taken_sync()`, v4; de trigger `trg_offerte_taken` zelf is ongewijzigd (after insert, delete of update op `calculaties`, zonder kolomlijst) |
| SQL-bestand | `sql/offerte_taken_sync_v4.sql`, live gedraaid op 22-11-2026 via de Supabase-koppeling (`apply_migration`, versie `20261122145420`, naam `offerte_taken_sync_v4`). GEMETEN 29-11-2026: nog niet op GitHub, niet in `sql/` en niet in de root |
| De vorige functie | `sql/offerte_taken_sync_voor_v4.sql`, teruggelezen met `pg_get_functiondef` vlak voor v4. GEMETEN 29-11-2026: ook nog niet op GitHub |

**De repo liep achter.** `sql/offerte_taken_sync_v3.sql` is van 3 augustus 2026. De functie in de database was nieuwer: `maud_maandag()` en de opdrachtketen van 2 november 2026 (taak "Yoobi: project aanmaken en getekende offerte erbij"). Die versie stond in geen enkel bestand in de openbare repo (GEMETEN 22-11-2026: de tekst `maud_maandag` komt in de repo alleen voor in een opmerking in `taken.html`). Hij is nu vastgelegd als `offerte_taken_sync_voor_v4.sql`. De functies `maud_maandag`, `planbasis_taken_sync` en `taken_akkoord_keten` zelf staan nog steeds in geen bestand in de openbare repo.

**Bestaande taken.** Niets bijgewerkt. GEMETEN direct na het draaien: 8 open uitbreng-taken, alle 8 nog op 09:00 volgens de oude regel; 1518 taken en 138 calculaties, gelijk aan de stand ervoor. Zo'n taak verhuist pas naar de nieuwe regel als de opnamedatum van zijn calculatie wijzigt. Stand 29-11-2026 (GEMETEN): 8 open uitbreng-taken, waarvan 6 nog op de oude regel (09:00) en 2 op de nieuwe (13:30).

**Getest.**
- Lokaal op een nagebouwde database (Postgres 16; live draait 17.6), tijdzone UTC zoals live. Het bestand drie keer achter elkaar gedraaid. 60 controles goed, 0 fout: alle weekdagen, jaarwissel, zomer- en wintertijd, met de hand verzetten gevolgd door statuswissels, andere deadline, andere opnamedatum, leegmaken en weer vullen, verzonden en terug, geaccepteerd, planbasis en terug, verwijderen, lege klant.
- Regressie: dezelfde reeks handelingen op de oude en op de nieuwe functie gaf voor alle taken behalve de geplande tijd van de uitbreng-taak een identieke uitkomst (blok C, D, terugweg, verwijderen).
- Projectguard: op een lege database stopt het bestand en maakt het niets aan.
- Terugvalpad: `offerte_taken_sync_voor_v4.sql` gedraaid over v4 heen geeft exact de oude functie terug (md5 `c0e76bbfa0b72bb3adcaf82e7ac72b92`), daarna v4 weer exact de nieuwe.
- Syntaxis gevalideerd met pglast.
- Live, voor het uitrollen: het bestand plus een proef met 13 controles in één opdracht die zichzelf met een fout afbreekt, tegen de echte tabellen `calculaties` en `taken` met al hun triggers. 13 van 13 goed. GEMETEN daarna: de oude functie stond er nog, geen hulpfunctie, geen proefrijen, zelfde tellingen.
- Live, na het uitrollen: de md5 van beide functies is gelijk aan die op de lokale testdatabase (`offerte_taken_sync` `0eac4b817fbe3cbfdec8d45bae55219b`, `offerte_uitbreng_moment` `b1a4ded4972d258713565799b158eab3`).
- In gebruik, GEMETEN 29-11-2026: sinds het uitrollen zijn 5 uitbreng-taken ontstaan. Vier zijn na te rekenen en kloppen met de regel: opname zaterdag 5-12 gaf maandag 7-12 13:30, opname woensdag 16-12 gaf maandag 21-12 13:30, opname zondag 29-11 gaf maandag 30-11 13:30, en een opnamedatum in het verleden gaf de dag van aanmaken om 13:30 (24-11). De vijfde hoorde bij een calculatie die daarna is verwijderd; die taak is vervallen, zoals hoort. Bij alle vijf is `piep_op` gelijk aan `gepland_op` in Nederlandse tijd. Bij de taak van 24-11 staan `mail_op` en `push_op` allebei op 24-11 13:30: de melding ging op het geplande uur de deur uit, niet een uur later.
- Niet getest in gebruik: een opname op maandag (lokaal en in de live proef wel) en een melding in de zomertijd (lokaal en in de live proef alleen het berekende tijdstip).

**Bekende grenzen.**
- Valt de maandag op een feestdag (tweede paasdag, pinkstermaandag), dan staat de taak gewoon op die maandag. Er is geen feestdagenkalender in de database.
- Wordt de opname verzet nadat de taak met de hand is verplaatst, dan wint de nieuwe opnamedatum: de taak gaat naar de maandag na de nieuwe opname.
- Een calculatie van voor de trigger die nog geen taak heeft, krijgt er een bij de eerste wissel van status, opnamedatum of deadline.

**Bij nood.**
- Terug naar de oude regel: draai `sql/offerte_taken_sync_voor_v4.sql` in Supabase Studio. Lees eerst de kop van dat bestand; de twee reparaties gaan dan ook terug.
- Nakijken waar de taak voor een opnamedatum hoort te staan: `select offerte_uitbreng_moment(date '2026-11-28', null);` geeft `2026-11-30 13:30:00`.
- Open uitbreng-taken naast hun opnamedatum leggen:

```sql
select t.onderwerp, t.gepland_op, c.opname_datum, c.deadline_datum, c.status,
       offerte_uitbreng_moment(c.opname_datum, c.deadline_datum) as volgens_de_regel
from public.taken t
join public.calculaties c on c.id = t.bron_ref
where t.bron = 'offerte' and t.bron_kenmerk = 'uitbrengen'
  and t.voltooid_op is null and t.status is distinct from 'vervallen'
order by t.gepland_op;
```

## Wat er op 24 november 2026 gedaan is: geldigheid van een verstuurde offerte verlengen (index.html v4.130.0, geen SQL, geen Edge Function)

**Wat het is.** In het venster Accordeerlink staat bij een open offerte-link de regel Geldig tot en de knop **Geldigheid verlengen**. Een nieuwe datum zet dezelfde link weer open, ook als hij al verlopen was. De calculatie blijft op slot, de tarieven blijven bevroren, de status verandert niet. Optioneel gaat er een mail naar de klant. Na een verlenging maakt de automaat geen beltaak meer voor Maud (besluit Gian 24-11-2026).

**Waar de datum van een offerte-link leeft. Drie plekken, elk met een eigen lezer.** GEMETEN 24-11-2026, gelezen in de bron van de functies via de Supabase-koppeling.

| Plek | Wie leest het | Waarvoor |
|---|---|---|
| `calculaties.offerte_config.geldigTot` | Edge Function `offerte-accord` (versie 43), `geldigTotVoor` | Of de link open of verlopen is; akkoord na deze datum wordt geweigerd (HTTP 410) |
| `offerte_accorderingen.snapshot.geldigTot` | `offerte-herinnering` (versie 29), met de calculatie als tweede bron | Herinnering (7 dagen ervoor), verlopen-mail (10 dagen erna), afsluittaak (20 dagen erna) |
| `offerte_accorderingen.snapshot.geldigTot` | `offerte-verzenden` (versie 38) | De zin "De offerte is geldig tot" in de mail |

Wie alleen de eerste plek aanpast, zet de link open maar laat de automaat op de oude datum lopen: de klant krijgt dan een verlopen-mail over een offerte die nog open staat. De knop schrijft daarom alle plekken. Voor plan- en houtrot-links geldt een andere bron (zie de secties van 29 augustus en 12 oktober 2026); de knop weigert die.

**Wat de knop schrijft**, functie `_verlengUitvoeren` in `index.html`:

| Stap | Wat | Mislukt het |
|---|---|---|
| 1 | Link vers lezen; moet status `open` hebben en geen `onderhoudsplan_id` of `oplevering_id` | Stopt, niets gewijzigd |
| 2 | `calculaties.offerte_config.geldigTot` via `_offCfgGerichtZetten` (alleen dit veld) | Stopt, niets gewijzigd |
| 3 | Op de link: `snapshot.geldigTot`, een regel in `snapshot.verlengingen` (`op`, `van`, `tot`), `herinnering_op`, `verlopen_mail_op` en `afsluittaak_op` leeg, `beltaak_op` gevuld (bestaande waarde, anders nu; dan ook `snapshot.belVervalt = true`) | Link is verlengd, automaat rekent nog met de oude datum; rode melding, geen mail |
| 4 | Mail via `offerte-verzenden` met de tekst uit het venster | Verlenging staat; rode melding dat de mail niet weg is |
| 5 | `beltaak_op` terugzetten (`offerte-verzenden` wist dat stempel bij elke verzending) | Rode melding dat Maud toch een beltaak kan krijgen |

**Geen beltaken meer na een verlenging.** `offerte-herinnering` maakt een beltaak zolang `beltaak_op` leeg is. De knop houdt dat stempel gevuld. `snapshot.belVervalt` zegt dat het stempel geen echte beltaak was; het venster toont dan "vervalt na de verlenging". Een beltaak die al in de Takenapp staat blijft staan. Let op: de gewone knop Offerte opnieuw mailen wist het stempel opnieuw; stond er voor die calculatie nog nooit een beltaak in `taken`, dan komt er daarna alsnog een (index `taken_offerte_uniek`: één taak `opvolg-bel` per calculatie, GEMETEN 24-11-2026).

**Wat niet verandert.** De PDF die de klant ziet (bevroren bij het aanmaken van de link; een datum daarin blijft de oude), de offertedatum, de status, het onderwerp van de mail ("Offerte" met nummer en projectnaam; een eigen onderwerp vraagt een wijziging van `offerte-verzenden`).

**Ook hersteld.** `_opvolgBlokHtml` las `c.offerte_config`, maar de calculatie in het geheugen heet `offerteConfig`. Het klanttype werd in het venster dus nooit gelezen en een VvE kreeg daar datums voor mails die de automaat bij een VvE niet stuurt. Alleen weergave; de automaat zelf las het klanttype al goed uit de database.

**Tests.** `test_verlengen_v4.130.0.js` (128 controles): `node test_verlengen_v4.130.0.js <index.html v4.129.1> <index.html v4.130.0>`; vraagt `npm install acorn jsdom`. De test bootst de database en `offerte-verzenden` na; de regels van de Edge Functions zijn overgenomen uit de bron van 24-11-2026. Wijzigt een van die drie functies de bron van de datum of het wissen van stempels, dan moet deze knop mee.

**Rechten.** GEMETEN 24-11-2026: policy `ingelogd alles offerte_accorderingen` (ALL, authenticated, using true, check true). De app mag `snapshot` en de stempels schrijven.

**Testplan in echt gebruik (nog te doen; tot dan heet dit niet werkend).**
1. Maak een proefcalculatie met je eigen e-mailadres, maak een link en mail hem.
2. Zet in het venster de geldigheid op een latere datum, met mail. Controleer: de mail komt binnen en noemt de nieuwe datum; de link opent; het venster toont "Geldig tot" met de nieuwe datum en "Verlengd op".
3. Kijk in het schema Automatische opvolging: Nabellen door Maud zegt "vervalt na de verlenging" (of "gedaan op" als de beltaak er al was), de herinnering en de verlopen-mail hebben datums bij de nieuwe datum.
4. Deze query moet voor de proeflink een gevulde `beltaak_op`, drie lege stempels en de nieuwe datum geven:

```sql
select snapshot->>'geldigTot' as geldig_tot, snapshot->'verlengingen' as verlengingen,
       snapshot->>'belVervalt' as bel_vervalt, gemaild_op, beltaak_op,
       herinnering_op, verlopen_mail_op, afsluittaak_op
from offerte_accorderingen
where status = 'open' and snapshot ? 'verlengingen'
order by aangemaakt_op desc;
```

5. De maandag erna: er is geen nieuwe taak "Nabellen offerte" voor de proefcalculatie bijgekomen.

**Als het misgaat.**
- Een klant krijgt een verlopen-mail over een verlengde offerte: `snapshot.geldigTot` op de link is niet meegegaan. Verleng opnieuw, of zet de opvolging voor die offerte uit in het venster.
- Maud krijgt toch een beltaak: `beltaak_op` stond leeg. Kijk met de query hierboven; de taak afvinken met een korte uitkomst is genoeg.
- Terug naar v4.129.1 kan zonder de database aan te raken. De extra sleutels `verlengingen` en `belVervalt` in het snapshot leest die versie niet; een verlengde datum blijft gewoon gelden.

## Wat er op 25 november 2026 gedaan is: de klant kiest zijn opties online (index.html v4.131.0, SQL opties_04_online, Edge Function offerte-accord versie 44)

**Wat het is.** Release 3 van de opties. Een offerte met opties krijgt op de accordeerpagina het blok Stel uw offerte samen. De klant vinkt aan, ziet het totaal van zijn samenstelling en geeft daar akkoord op. De Edge Function legt keuze en bedrag vast; de app zet de calculatie bij het openen in de gekozen samenstelling en rekent na op de cent. Ontwerp: memo "Keuzes voor de klant, online samenstellen" van 20-11-2026 (stap D, hoofdstuk 7) en de overdrachtsbriefing van 22-11-2026. Besluiten Gian 25-11-2026: 1a, 2a, 3a (zie CHANGELOG v4.131.0).

**De drie delen en hun volgorde.** De volgorde is hard: elk deel leunt op het vorige.

| Stap | Wat | Stand op 25-11-2026 |
|---|---|---|
| 1 | `sql/opties_04_online.sql`: kolommen `optiekeuze` en `optie_verwerkt_op` op `offerte_accorderingen` | Gedraaid via de koppeling; 2 kolommen, 129 links, 0 met een waarde |
| 2 | Edge Function `offerte-accord`, bestand `offerte-accord_index.ts` | Versie 44, uitgerold op 25-11-2026 rond 11:45 uur via de koppeling; een bestaande link geopend door Gian, drie openingen geregistreerd |
| 3 | `index.html` v4.131.0 | Mag nu geüpload worden |

Waarom deze volgorde: de nieuwe functie leest `optiekeuze` bij elke opening van elke link, dus de kolom moet er zijn. En v4.131.0 zet de zin "Bij uw digitale akkoord kiest u zelf..." op het document; staat de oude functie nog live, dan ziet de klant geen vinkjes terwijl het document ze belooft. Andersom is veilig: de nieuwe functie met de oude app (v4.130.0) gedraagt zich als versie 43, want v4.130.0 zet het merkteken niet.

**Waar het leeft.**

| Gegeven | Plek | Wie schrijft | Wie leest |
|---|---|---|---|
| Wat er te kiezen valt | `offerte_accorderingen.cijfers.opties`: `online`, `klanttype`, `basis`, `opties[]` (`id`, `soort`, `titel`, `nr`, `klanttekst`, `meerExcl`, `meerIncl`), `combi[]` (`ids`, `excl`, `incl`) | De app bij het maken van de link (`_optTabelVoorLink`) | `offerte-accord` (ophalen en akkoord); de app (`_optVerstuurdeTabel`, venster Accordeerlink) |
| Wat de klant koos | `offerte_accorderingen.optiekeuze`: `v`, `ids`, `nrs`, `titels`, `excl`, `incl`, `basisExcl`, `basisIncl`, `klanttype`, `op` | `offerte-accord` bij akkoord | De klantpagina, het getekende exemplaar, Reacties op offertes, `_optOnlineVerwerk` |
| Waarvoor getekend is | `offerte_accorderingen.bedrag` | Bij het maken: de app (totaal van dat moment). Bij akkoord met online keuze: `offerte-accord` (gekozen totaal incl. btw) | Akkoordzin, akkoordbevestiging, Eerdere versies, versievergelijking |
| Of de keuze verwerkt is | `offerte_accorderingen.optie_verwerkt_op` | De app (`_optOnlineEis`, `_optOnlineGeefVrij`) | De app |
| Hoe de keuze is afgehandeld (sinds v4.132.0, 29-11-2026) | `offerte_accorderingen.optie_afhandeling`: `bezig`, `verwerkt`, `afgetekend`, `hand`; leeg bij een gezet stempel = afgehandeld door v4.131.x | De app (`_optOnlineEis`, `_optOnlineNeemOver`, `_optOnlineRondAf`, `_optOnlineGeefVrij`) | De app (`_optOnlineVerwerk`, venster Accordeerlink) |
| De stand van de calculatie | `actief` op `hoofdgroepen`, `onderdelen`, `calc_regels`; rijen in `staart`; `calculaties.offerte_config.optiesKeuze` met `bron: 'klant'`, `accordId`, `akkoordOp`, `akkoordIncl` | De app (`_optPasStandToe`, `_optZetCfg`) | Alles wat rekent |

**Het merkteken `online`.** Alleen een link waarvan `cijfers.opties.online` precies 1 is krijgt vinkjes. De app zet 1 als de offerte op de basis staat (geen vastgelegde keuze, geen optie aan), er geen fouten in de opties zijn en alle 2^n samenstellingen zijn doorgerekend. Alle links van vóór v4.131.0 hebben het merkteken niet. GEMETEN 25-11-2026: daar zit één echte open offerte bij (20-11, twee opties, basis € 4.741,16); die klant geeft akkoord op de basis, zoals zijn document zegt. Wil je hem alsnog online laten kiezen, maak dan een nieuwe link (nieuwe versie).

**Wat de Edge Function doet bij akkoord** (functie `kiesSamenstelling`, zonder netwerk te testen):

1. Leest de tabel van de link. Geen merkteken of een onleesbare tabel: geen online keuze, alles als voorheen; een meegestuurd veld `opties` wordt genegeerd.
2. Neemt uit de browser alleen het veld `opties` (lijst van ids). Ontbreekt het, dan geldt de basis.
3. Weigert met HTTP 400 en schrijft niets bij: geen lijst, een id die geen tekst is, een onbekende of dubbele id, meer ids dan opties, een samenstelling die niet precies één keer in de tabel staat, een bedrag dat nul, onleesbaar of lager dan het bedrag exclusief is.
4. Schrijft `status`, naam, tijdstip, `optiekeuze` en `bedrag` in één opdracht met de voorwaarde `status = open`. Nul rijen geraakt: HTTP 409 "reeds afgehandeld", geen gevolgen, geen mail.
5. Zet de calculatie op geaccepteerd en verstuurt mail B (met de gekozen opties en het totaal) en mail C (regels Keuze klant en Totaal samenstelling).

**Wat de app doet bij het openen** (`_optOnlineVerwerk`, aangeroepen door `_optOnlineTrigger` in `openCalc` en, hooguit eens per vijf minuten, in `renderCalcStructuur` als het tabblad Calculatie in beeld is):

*Correctie 29-11-2026 (v4.132.0): er loopt geen timer. `renderCalcStructuur` draait alleen als de calculatie opnieuw getekend wordt, dus als iemand er iets in doet. Een akkoord dat binnenkomt terwijl de calculatie open staat en niemand iets doet, wordt pas bij de eerstvolgende handeling of opening opgepikt. De tabel hieronder beschrijft v4.131.x; wat er sinds v4.132.0 anders is staat in de sectie van 29 november 2026 onderaan.*

| Situatie | Wat er gebeurt |
|---|---|
| Calculatie zonder opties | Niets, ook geen vraag aan de database |
| Geen akkoord met een onverwerkte keuze | Eén leesvraag, verder niets |
| Bedrag gelijk op de cent (incl. en excl.), calculatie op de basis | Stempel opeisen, vinkjes en staartposten omzetten, `optiesKeuze` vullen, venster met wat er gedaan is |
| Dezelfde keuze stond al met de hand vastgelegd | Alleen het stempel |
| Bedrag wijkt af, of er staat al een andere keuze | Niets verwerkt. Vraag: OK = toch in deze samenstelling zetten, Annuleren = nu niets doen |
| Gekozen optie bestaat niet meer, of fouten in het blok Opties | Niets verwerkt. Vraag: OK = met de hand regelen en niet meer melden (alleen het stempel), Annuleren = nu niets doen |
| Opslaan mislukt onderweg | Vinkjes terug (`_optPasStandToe`), stempel weer vrij, melding |
| Een ander had het stempel al | Melding dat het elders verwerkt is; niets geschreven |

Annuleren onthoudt de app tot de pagina opnieuw geladen wordt; daarna komt de vraag terug.

**De klantpagina.** Functies `_accordOpt*` in `index.html`. Het totaal komt altijd uit `combi`, nooit uit optellen: in de test is basis plus twee meerprijzen € 7.100,70 en de samenstelling € 7.099,41. Particulier: inclusief btw groot. Zakelijk en VvE: exclusief groot. Wijzigt de klant een vinkje, dan gaat het akkoordvinkje uit. Na het akkoord zijn er geen vinkjes meer.

**Rechten.** GEMETEN 25-11-2026: policy `ingelogd alles offerte_accorderingen [ALL]`; de app mag het stempel schrijven. De klantpagina praat alleen met de Edge Function.

**Tests.** `test_online_v4.131.0.js`: `node test_online_v4.131.0.js <index.html v4.130.0> <index.html v4.131.0> <offerte-accord_index.ts>`. Vraagt `npm install acorn jsdom pdf-lib`, Node 22.13 of nieuwer, en in dezelfde map `test_keuzes_laad.js`, `test_keuzes_fixture.js` en `test_online_edge.js`. De set doet er enkele minuten over. `test_online_edge.js` laadt de echte Edge Function in Node: de typen gaan eraf, de import van supabase-js wordt een nagebootste database, mail wordt opgevangen. Wijzigt de functie, draai deze set dan opnieuw voordat ze wordt uitgerold.

**Uitrollen van de Edge Function (besluit Gian 22-11-2026; op 25-11-2026 overdag gedaan, Gian op kantoor).** Door Claude via de Supabase-koppeling, `verify_jwt` aan laten. De koppeling neemt alleen tekst aan, geen bestand: de uitgerolde tekst is niet machinaal met het geteste bestand vergeleken. Vooraf versie 43 volledig ophalen en bewaren. Direct daarna:
1. Een bestaande link openen (bijvoorbeeld via Zelf bekijken bij een open offerte): het document moet verschijnen zoals altijd, zonder vinkjes.
2. Deze query moet na het openen een bijgewerkte `laatst_geopend_op` tonen als de link niet met Zelf bekijken is geopend:

```sql
select status, laatst_geopend_op, geopend_aantal, optiekeuze, optie_verwerkt_op
from offerte_accorderingen order by laatst_geopend_op desc nulls last limit 5;
```

Gaat het mis: versie 43 terugzetten. De twee kolommen mogen blijven staan.

**Testplan in echt gebruik (nog te doen; tot dan heet dit niet werkend).**
1. Proefcalculatie met je eigen e-mailadres, twee opties (één "in plaats van", één gevel met een post erbij). Maak een link. In het venster Accordeerlink staat: "Online kiezen: de klant kan op de pagina uit 2 opties kiezen".
2. Open de link uit de mail op je telefoon. Vink aan en uit: het totaal loopt mee en is bij elke samenstelling gelijk aan wat het blok Opties voor de klant in de app toont.
3. Geef akkoord met één optie. Controleer mail B (de optie en het totaal), mail C (Keuze klant, Totaal samenstelling) en het getekende exemplaar (laatste pagina: bedrag en de gekozen optie).
4. Open de calculatie in de app. Er komt een venster dat de klant online gekozen heeft en dat de calculatie in die samenstelling is gezet, op de cent gelijk. Het blok Opties toont de vastgelegde keuze met "klant ... (online akkoord)". De post staat bij de staartkosten.
5. Open de calculatie nog eens: er gebeurt niets meer.
6. Tweede proef: maak een link, wijzig daarna een hoeveelheid in de calculatie, geef via de link akkoord met een optie. Bij het openen moet de app melden dat het niet klopt en vragen wat je wilt.
7. Derde proef: een offerte zonder opties. De link, het akkoord en de mails zijn precies als voorheen.

**Als het misgaat.**
- De klant ziet geen vinkjes terwijl het document ze belooft: de link heeft het merkteken niet (venster Accordeerlink zegt "Online kiezen: niet op deze link"), of de Edge Function is nog versie 43. Maak een nieuwe link, of rol de functie uit.
- De klant krijgt "Deze samenstelling is niet beschikbaar": de tabel van de link mist die samenstelling. Maak een nieuwe link.
- De keuze wordt niet verwerkt bij het openen. Kijk wat er ligt:

```sql
select a.id, a.status, a.bedrag, a.optiekeuze, a.optie_verwerkt_op, c.naam,
       c.offerte_config->'optiesKeuze' as keuze_in_calculatie
from offerte_accorderingen a join calculaties c on c.id = a.calculatie_id
where a.optiekeuze is not null order by a.gereageerd_op desc;
```

- *Sinds v4.132.0 (29-11-2026) staat zo'n link op `bezig` en biedt de app bij het openen aan het af te maken; zie de sectie van 29 november 2026 onderaan. Wat hier volgt geldt voor een stempel dat door v4.131.x is gezet.*
- Het stempel staat er maar de vinkjes kloppen niet (browser gesloten tijdens het verwerken): het blok Opties voor de klant meldt dat de vinkjes niet overeenkomen. Leg de keuze met de hand vast (knop Leg deze keuze vast), of haal het stempel weg zodat de app het opnieuw doet: `update offerte_accorderingen set optie_verwerkt_op = null where id = '...';` en open de calculatie opnieuw.
- De klant koos iets anders dan hij bedoelde: na het akkoord kan hij niet meer wijzigen. Pas de keuze aan in het blok Opties voor de klant (Keuze wissen, opnieuw vastleggen) en bevestig het hem zelf.
- Terug naar v4.130.0 en versie 43 kan zonder de database aan te raken. Een link die met v4.131.0 is gemaakt draagt dan nog het merkteken, maar versie 43 leest het niet: de klant geeft akkoord op de basis. Let op de slotzin in zo'n document.

## Ook op 25 november 2026: de opties staan bij Akkoord geven (index.html v4.131.1, geen SQL, geen Edge Function)

**Wat er veranderd is.** In v4.131.0 stond het blok met de vinkjes onder het document. De balk met Akkoord geven blijft altijd in beeld, dus een klant kon akkoord geven op de basis zonder de opties gezien te hebben (gezien in de eerste proef, 25-11-2026). Sinds v4.131.1 staan de vinkjes in het akkoordformulier zelf: `_accordFormHtml` zet `_accordOptBlokHtml` boven het naamveld, `_accordWireActies` bedraadt ze. De stand van de vinkjes leeft in `_accordOpt.ids` en overleeft het wisselen tussen Akkoord geven, Afwijzen en Vraag stellen. De wijzer bovenaan (`#acOptWijzer`, tekst uit `_accordOptWijzer`) en de aanwijzing boven de knoppen (`#acOptHint`) zegt de klant waar hij kiest. De Edge Function `offerte-accord` (versie 44) is niet gewijzigd: zij krijgt nog steeds alleen ids en zoekt het bedrag zelf op.

**De mail.** `_offerteMailStandaardtekst(aanhef, nOpties)` voegt een alinea over de opties toe als `_optOnlineAantal(rij)` groter is dan nul, dat wil zeggen als `cijfers.opties.online` op de link 1 is. De tekst in het venster blijft aanpasbaar; wat er in het venster staat gaat naar `offerte-verzenden`.

**Wat de eerste proef heeft aangetoond (25-11-2026, TESTEN Calculatie 140).** Link 12:17, gemaild 12:18, akkoord met één optie 12:21, verwerkt 12:25:01. Bedrag op de link, bedrag van het akkoord en totaal van de calculatie alle drie € 1.935,40; basis € 405,70. `optiesKeuze.door` = "klant gian (online akkoord)". Niet geraakt door de proef: twee of meer opties tegelijk, een optie met een post, een afwijking, zakelijk of VvE, een telefoon.

**Inloggen in de suite: wie deelt wat.** GEMETEN 25-11-2026 in de bestanden op GitHub.

| Pagina | Waar de sessie bewaard wordt | Uitloggen |
|---|---|---|
| `index.html`, `planning.html`, `financieel.html`, `klanten.html` | Gedeeld (standaardnaam van supabase-js) | `signOut()` in `index.html` en `klanten.html`; `planning.html` en `financieel.html` hebben geen uitlogknop in de code. De accountpoort van `planning.html` logt sinds v0.31.2 (29-11-2026) alleen lokaal uit: `signOut({ scope: 'local' })` |
| `taken.html` | Eigen: `sb-taken-auth` | `signOut()` |
| `start.html` | Eigen: `sb-start-auth` | `signOut()` |

`signOut()` zonder beperking logt het account overal uit (in het logboek: `logout?scope=global`): alle sessies van die gebruiker worden gewist, ook in andere tabbladen en op andere apparaten. Een tabblad waarvan de sessie zo gewist is, merkt dat niet meteen: gewone databasevragen werken tot het inlogbewijs verloopt (een uur na de laatste verversing). Functies die de sessie zelf controleren weigeren direct. Dat zijn in elk geval `offerte-verzenden` (versie 38, gelezen 25-11) en volgens de toelichting in die functie ook `yoobi-klant` (niet gelezen).

**Als het misgaat.**
- "Mailen mislukt: je bent in dit tabblad niet meer ingelogd": log in dat tabblad uit en opnieuw in. Alleen verversen helpt niet. Oorzaak is bijna altijd dat in een ander tabblad of op een ander apparaat met hetzelfde account is uitgelogd. Nakijken kan in het logboek van Supabase: zoek op `session_not_found` en op `/logout`.
- De klant zegt dat hij geen opties zag: hij heeft niet op Akkoord geven gedrukt, of de link heeft het merkteken niet (venster Accordeerlink: "Online kiezen: niet op deze link").
- De strook met miniaturen staat toch open: de browser van de klant leest `navpanes=0` niet. Daar is niets aan te doen zonder een eigen PDF-weergave.
- Terug naar v4.131.0 kan zonder iets anders aan te raken: de vinkjes staan dan weer onder het document.

**Tests.** `test_online_v4.131.1.js` (94 controles): `node test_online_v4.131.1.js <index.html v4.131.0> <index.html v4.131.1> <offerte-accord_index.ts>`; vraagt `npm install acorn jsdom` en dezelfde hulpbestanden als `test_online_v4.131.0.js`. Die oudere set is bijgewerkt en slaat bij v4.131.1 of nieuwer zijn sectie over de klantpagina over; de rekenkant (tabel, Edge Function, keten op de cent, verwerken) blijft daar getest.

**Testplan in echt gebruik (nog te doen).**
1. Proefcalculatie met twee opties, link maken, venster Offerte mailen openen: de tekst bevat de alinea "De offerte bevat 2 opties…".
2. Link openen in een privévenster: de blauwe regel bovenaan, geen vinkjes onder het document, de PDF zonder strook miniaturen (in Chrome).
3. Akkoord geven: de vinkjes staan boven het naamveld en het totaal loopt mee. Een optie aanvinken, naar Vraag stellen en terug: het vinkje staat er nog.
4. Akkoord bevestigen en de calculatie openen: verwerkt, op de cent gelijk.

## Ook op 25 november 2026: bij elke optie staat waar ze voor geldt (index.html v4.131.2, Edge Function offerte-accord versie 45, geen SQL)

**Wat het is.** Onder de titel van elke optie staat de regel "Geldt voor: hoofdgroep › onderdeel › omschrijving van de regel". De app maakt die tekst zelf uit de calculatie (`_optWaar` in `index.html`). Aanleiding: twee opties met bijna dezelfde titel waren voor de klant niet uit elkaar te houden (proef 25-11-2026).

**Waar de tekst vandaan komt.**

| Soort optie | Wat er staat |
|---|---|
| Andere uitvoering van een regel, of een hele regel als optie | hoofdgroep › onderdeel › Locatie/omschrijving van de optieregel; is die leeg, dan die van de basisregel; zijn beide leeg, dan stopt het bij het onderdeel |
| Heel onderdeel als optie | hoofdgroep › onderdeel |
| Hele hoofdgroep als optie | hoofdgroep |
| Optie op meer plekken | de plekken na elkaar, gescheiden door een puntkomma; hooguit drie, daarna "en N andere" |

De naam van het verfsysteem komt er nooit in. Een deel zonder naam wordt overgeslagen; heeft niets een naam, dan is de tekst leeg en staat de regel er niet. In het blok Opties voor de klant staat onder de omschrijving wat de klant te lezen krijgt.

**Waar de tekst getoond wordt, en waar hij bewaard wordt.**

| Plek | Bron |
|---|---|
| Offertedocument, scherm en PDF (`_optDocHtml`, `_optDocContent`) | Vers berekend bij het maken van het document |
| Vinkjes op de klantpagina (`_accordOptBlokHtml`) | `cijfers.opties.opties[].waar` op de link, doorgegeven door `offerte-accord` |
| "Uw keuze" op de klantpagina, mail B, mail C, akkoordbevestiging | `optiekeuze.waar` op de link: een lijst naast `titels`, zelfde volgorde, vastgelegd door `offerte-accord` bij het akkoord |

De tekst op de link is een momentopname van het maken van de link. Wijzig je daarna een naam in de calculatie, dan verandert de link niet.

**Edge Function.** Versie 45, uitgerold op 25-11-2026. Enige verschil met versie 44: het veld `waar` gaat mee bij ophalen, wordt vastgelegd bij akkoord en staat in mail B en C. Een link zonder het veld gedraagt zich als onder versie 44. Terugzetten naar versie 44 kan zonder gevolgen: de pagina toont dan geen "Geldt voor" bij de vinkjes en de mails noemen het niet; het document heeft het nog wel.

**Als het misgaat.**
- "Geldt voor" staat niet bij de vinkjes maar wel op het document: de link is gemaakt voor v4.131.2, of de functie staat niet op versie 45. Maak een nieuwe link; kijk in Supabase welke versie van `offerte-accord` actief is.
- De tekst klopt niet met wat je bedoelt: hij volgt de namen van hoofdgroep en onderdeel en het veld Locatie/omschrijving van de regel. Pas die aan en maak een nieuwe link.
- Twee opties zijn nog steeds moeilijk uit elkaar te houden: geef ze een eigen titel; het blok Opties voor de klant meldt het als twee titels gelijk zijn.

**Tests.** `test_online_v4.131.2.js` (73 controles): `node test_online_v4.131.2.js <index.html v4.131.1> <index.html v4.131.2> <offerte-accord versie 44 .ts> <offerte-accord versie 45 .ts>`. De bron van versie 44 staat niet in de openbare repo; bewaar hem naast die van versie 45.

**Testplan in echt gebruik (nog te doen).**
1. Open de proefcalculatie. In het blok Opties voor de klant staat onder elke omschrijving "De klant ziet onder de titel: Geldt voor: …". Hebben twee opties dezelfde titel, dan staat daar een melding.
2. Bekijk het offertedocument: onder elke optie "Geldt voor: …".
3. Maak een nieuwe link en open hem op je telefoon. Na Akkoord geven staat het vinkje naast de titel en "Geldt voor" eronder.
4. Geef akkoord met een optie: "Geldt voor" staat in "Uw keuze", in mail B, in het seintje naar info@ en op de laatste pagina van het getekende exemplaar.

## Wat er op 26 november 2026 gedaan is: melding als de klant een kennisgeving bevestigt (planning.html v0.31.0, SQL claude_planning_13, Edge Function planning-kennisgeving-bevestig v2.2)

**Wat er veranderd is.** Een bevestiging van een klant (knop in de kennisgevingsmail → bevestig.html → `planning-kennisgeving-bevestig`) was alleen te zien in het paneel van het project. Nu krijgt Gian een groene knop **✓ n** in de kop van planning.html met de bevestigingen die hij nog niet als gezien markeerde, en bij een bevestigde startdag een mailtje op gian@ernes.nl. Besluit Gian 26-11-2026: melding op het bord voor alle soorten, mail alleen bij de startdag, alleen voor Gian.

**Waar het zit.**
- Kolom `plan_kennisgevingen.bevestiging_gezien_op` (leeg = nog niet gezien). Gezet door planning.html (Gezien / Alles gezien). De 74 bevestigingen van vóór 26-11-2026 staan op gezien.
- planning.html: brok "v0.31.0: nieuwe bevestigingen" (`bevFilter`, `bevLaad`, `tekenBevKnop`, `bevGezien`, `bevToon`). Alleen zichtbaar voor de gebruiker met `taken_rollen.persoon = 'gian'`. Ververst elke 2 minuten en bij terugkeer naar het venster.
- `planning-kennisgeving-bevestig` v2.2 (functieversie 10, Verify JWT UIT): na het vastleggen bij soort `dag` een mail via Resend (`RESEND_API_KEY`) aan `taken_rollen.mail` van `gian`, terugval gian@ernes.nl. De code is via de Supabase-koppeling op te halen; een kopie is meegeleverd als `planning-kennisgeving-bevestig_v2.2_index.ts` voor het archief `ernes-edge-functions`.

**Als het misgaat.**
- Geen mailtje bij een bevestigde startdag: Supabase → Edge Functions → `planning-kennisgeving-bevestig` → Logs. "seintje verstuurd aan …" = Resend heeft hem aangenomen (dan spam of inbox nakijken); "seintje mislukt" of "geen RESEND_API_KEY" staat er met de reden bij. De bevestiging zelf staat in alle gevallen gewoon vast.
- Ander adres gewenst: `taken_rollen.mail` van persoon `gian` aanpassen; de functie leest het bij elk seintje.
- Groene knop staat op **✓ !**: de bevestigingen konden niet geladen worden, de reden staat in de tooltip.
- Knop weg terwijl er wel nieuwe bevestigingen zijn: kijk of je als Gian bent ingelogd (`taken_rollen`).
- Terug naar de oude toestand: planning.html v0.30.0 negeert de kolom; de functie kan terug naar v2.1 (versie 9) door de oude bron opnieuw te deployen, maar dan vervalt alleen het mailtje.

## Wat er op 27 november 2026 gedaan is: de planning alleen met het administratie-account (planning.html v0.31.1)

**Wat er veranderd is.** De planning laat net als de calculatie alleen administratie@ernes.nl toe; een ander account wordt bij inloggen of openen uitgelogd met de melding "De planning werkt alleen met het administratie-account." De groene knop voor nieuwe bevestigingen (v0.31.0) is daarom voor het account `administratie` in plaats van `gian`. Besluit Gian 27-11-2026, nadat bleek dat hij in Chrome alleen als administratie kan werken (de calculatie dwingt dat af en deelt de inlog met de planning).

**Waar het zit.** planning.html: `TOEGESTANE_ACCOUNTS`, `accountToegestaan`, `poortOpen` (bij `inloggen` en bij het openen in `start`), `BEV_PERSOON = 'administratie'`. De lijst is dezelfde als `TOEGESTANE_ACCOUNTS` in index.html; wie hem verandert, verandert beide.

**Wat er niet verandert.** De Takenapp houdt een eigen inlog per persoon (opslagsleutel `sb-taken-auth`). *Correctie 29-11-2026: dat gold voor de opslag in de browser, niet voor de server. De poort van v0.31.1 logde het geweigerde account overal uit, ook in de Takenapp. Hersteld in planning.html v0.31.2, zie de sectie van 29 november 2026.* Het mailtje bij een bevestigde startdag gaat nog steeds naar gian@ernes.nl (Edge Function `planning-kennisgeving-bevestig` v2.2, adres uit `taken_rollen`).

**Als het misgaat.**
- Iemand kan de planning niet meer in: alleen administratie@ernes.nl werkt. Een extra account toelaten = het adres toevoegen aan `TOEGESTANE_ACCOUNTS` in planning.html.
- Groene knop verschijnt niet terwijl er een nieuwe bevestiging is: controleer of `taken_rollen` voor administratie@ernes.nl de persoon `administratie` heeft; de knop leest die koppeling.
- Uitloggen of wisselen in de planning: via Uitloggen in de calculatie (gedeelde inlog). De planning heeft zelf geen uitlogknop.

## Wat er op 29 november 2026 gedaan is: de accountpoort van de planning logt alleen lokaal uit (planning.html v0.31.2, geen SQL, geen Edge Function)

**Wat er veranderd is.** De poort van de planning stuurde een verkeerd account weg met `signOut()` zonder beperking. Dat logt het account overal uit, ook in de Takenapp op een ander apparaat (zie "Inloggen in de suite: wie deelt wat", 25-11-2026). Sinds v0.31.2 is het `signOut({ scope: 'local' })`: alleen de sessie in die browser vervalt. Aanleiding: controlerapport 29-11-2026, bevinding 4.

**Waar het zit.** planning.html, functie `poortOpen`. Het is de enige `signOut` in dat bestand (GEMETEN 29-11-2026).

**Wat nog overal uitlogt (GEMETEN 29-11-2026 in de bestanden op GitHub).**

| Bestand | Functie | Stand |
|---|---|---|
| `index.html` v4.131.2 | `_showApp` (de poort van de calculatie) | Zelfde lek als de planning had. Gepland in stap 2 van het plan uit het controlerapport. *Correctie 29-11-2026: stap 2 werd "opties veilig maken" (index.html v4.132.0) en heeft het uitloggen niet aangeraakt. Dit lek staat in v4.132.0 nog open.* |
| `index.html` v4.131.2 | `logout` (knop Uitloggen), `cancelRecovery` | Besluit volgt in stap 5. |
| `taken.html` | knop Afmelden | Besluit volgt in stap 5. |

`financieel.html` en `oplevering.html` hebben geen `signOut`. `klanten.html` en `start.html` zijn op 29-11 niet opnieuw gemeten.

**Als het misgaat.**
- Iemand raakt na het openen van de planning toch zijn inlog in de Takenapp kwijt: kijk eerst of hij ook de calculatie heeft geopend met een eigen account (die poort logt nog overal uit). Nakijken in het logboek van Supabase: zoek op `/logout`; `scope=local` komt van de planning v0.31.2, `scope=global` van iets anders.
- Terug naar de oude toestand: planning.html v0.31.1 terugzetten. Er hangt geen SQL en geen Edge Function aan.

**Nog niet bewezen op 29-11-2026.** De proef in de echte browser (aantal sessies in `auth.sessions` voor en na een geweigerde inlog, Takenapp na ruim een uur) moet Gian nog doen.

## Ook op 29 november 2026: opties veilig, de app zegt alleen "gelukt" als het in de database staat (index.html v4.132.0, SQL opties_05_afhandeling, geen Edge Function)

**Wat er veranderd is.** Stap 2 uit het Controlerapport 2026-11-29 (bevindingen 3, 5, 6, 7, 8 en 9). Een keuze vastleggen is alles of niets, elke schrijfopdracht in de optiecode wordt afgewacht en gecontroleerd, en bij een online akkoord legt de app vast hoe het is afgehandeld. Er is geen Edge Function gewijzigd.

**Wat er nieuw is in de database.** Kolom `offerte_accorderingen.optie_afhandeling` (`sql/opties_05_afhandeling.sql`, gedraaid op 29-11-2026 via de koppeling; 131 links, 0 met een waarde). Zij zegt wat het stempel `optie_verwerkt_op` betekent:

| Stempel | Afhandeling | Betekenis | Venster Accordeerlink |
|---|---|---|---|
| leeg | leeg | Nog te verwerken | Nog niet verwerkt in de calculatie |
| gezet | `bezig` | De app is aan het omzetten, of is daarin blijven hangen | Verwerking begonnen maar niet afgerond |
| gezet | `verwerkt` | De app heeft de calculatie in de samenstelling van de klant gezet | Verwerkt in de calculatie op … |
| gezet | `afgetekend` | De keuze stond al zo in de calculatie (met de hand vastgelegd) | Stond al zo in de calculatie; afgetekend op … |
| gezet | `hand` | De app kon het niet verwerken; de gebruiker koos "ik regel dit met de hand" | Niet door de app verwerkt; afgetekend als met de hand afgehandeld |
| gezet | leeg | Afgehandeld door v4.131.x | Afgehandeld door een oudere versie; hoe is niet vastgelegd |

De database weigert elke andere waarde (check `offerte_accorderingen_optie_afhandeling_check`). Er is bewust geen constraint die kolom en stempel aan elkaar koppelt.

**Hoe vastleggen nu loopt** (`optLegVast`, en hetzelfde binnen `_optOnlineVerwerk`):

1. Vinkjes omzetten, één voor één, elk gecontroleerd (`_optPasStandToe`).
2. Staartposten bijwerken, toevoegen en weghalen, elk gecontroleerd (`_optSchrijfStaart`, `_optStaartBij`).
3. De aantekening van de keuze opslaan in `calculaties.offerte_config.optiesKeuze`, met controle dat precies één rij is geraakt (`_optZetCfg` → `_offCfgGerichtZetten` met `tel`).
4. Mislukt een van de drie, dan gaat alles wat al gedaan was terug, in omgekeerde volgorde. Een weggehaalde staartpost komt terug met een nieuw id.

| Uitkomst | Wat de gebruiker ziet | Stand in de database |
|---|---|---|
| Alles gelukt | "Keuze vastgelegd: € …" | De nieuwe samenstelling, met aantekening |
| Mislukt, terugzetten gelukt | "… mislukt (reden). Er is niets gewijzigd." | Zoals het stond |
| Mislukt, terugzetten ook | Venster: de app weet niet zeker wat er in de database staat, met wat te doen | Onbekend, mogelijk half omgezet |

**Hoe een online akkoord nu loopt** (`_optOnlineVerwerk`). Er loopt geen timer: de controle draait bij het openen van een calculatie (`openCalc`) en bij hertekenen (`renderCalcStructuur`), dan hooguit eens per vijf minuten.

| Situatie | Wat er gebeurt | Afhandeling daarna |
|---|---|---|
| Zoeken lukt niet (fout, of geen antwoord binnen 20 seconden) | Balkje met de reden; niets gewijzigd; de vlag komt vrij | ongewijzigd |
| Bedrag gelijk op de cent | Opeisen met `bezig`, omzetten, aantekening met `bron: 'klant'`, afronden | `verwerkt` |
| Stond al zo met de hand vastgelegd | Alleen aftekenen | `afgetekend` |
| Niet te verwerken, gebruiker kiest OK | Alleen aftekenen | `hand` |
| Opeisen: een ander was eerder | Balkje "zojuist elders afgehandeld" | van de ander |
| Opeisen: geen bruikbaar antwoord | Venster: geen antwoord van de database, de app weet niet of het is aangekomen | leeg, of `bezig` als het toch aankwam |
| Omzetten mislukt, alles staat weer zoals het stond | Venster "er is niets gewijzigd"; het akkoord komt vrij | leeg |
| Omzetten mislukt en vrijgeven ook | Venster: het akkoord staat nog op bezig | `bezig` |
| Omzetten mislukt en terugzetten ook | Venster: de app weet de stand niet | `bezig` |
| Verwerkt, maar afronden van de link mislukt | Venster met het resultaat en "LET OP: het aftekenen is niet gelukt" | `bezig` |
| Link staat op `bezig` bij het openen | Vraag: OK = nu afmaken, Annuleren = nu niets doen. Bij OK: overnemen, zo nodig eerst terug naar de basis, dan verwerken en narekenen | `verwerkt` |

**Als het misgaat.**

- Kijk eerst wat er ligt:

```sql
select a.id, a.status, a.bedrag, a.optie_verwerkt_op, a.optie_afhandeling, c.naam,
       c.offerte_config->'optiesKeuze' as keuze_in_calculatie
from offerte_accorderingen a join calculaties c on c.id = a.calculatie_id
where a.optiekeuze is not null order by a.gereageerd_op desc;
```

- Een link blijft op `bezig` staan en de app pakt hem niet op (bijvoorbeeld: de melding "zojuist elders afgehandeld" komt elke keer terug). Geef de link met de hand vrij en open de calculatie opnieuw; de app verwerkt dan vanaf het begin:

```sql
update offerte_accorderingen set optie_verwerkt_op = null, optie_afhandeling = null
where id = '...' and optie_afhandeling = 'bezig';
```

- Na het venster "de app weet niet zeker wat er in de database staat" bij vastleggen met de hand: herladen, in het blok Opties voor de klant kijken. Klopt het niet: Keuze wissen (dat zet de calculatie terug naar de basis, ook de staart) en opnieuw vastleggen. Getest in de testopstelling: dat komt exact op de basis uit.
- De melding "De kolom optie_afhandeling ontbreekt": `sql/opties_05_afhandeling.sql` is niet gedraaid in dit project. Draai het bestand; het is idempotent.
- Het totaal na een online akkoord controleer je tegen de mail aan info@ (regel "Totaal samenstelling"); die mail komt van `offerte-accord` en staat los van de app.
- Terug naar v4.131.2 kan zonder de database aan te raken. v4.131.2 kent de kolom niet: een link die v4.132.0 op `bezig` heeft laten staan ziet v4.131.2 als verwerkt. Geef zo'n link dan eerst vrij met de query hierboven.

**Wat nog open staat.**

- Bevinding 2 van het rapport (`_offCfgSave` schrijft het hele blok `offerte_config`): een collega met dezelfde calculatie open kan een vastgelegde `optiesKeuze` overschrijven. Tot stap 4: na het verwerken van een akkoord laten collega's de calculatie herladen.
- `_updateStaartCalcDB` heeft buiten de opties nog 10 aanroepers die niet op het antwoord wachten (GEMETEN 29-11-2026 in index.html v4.131.2).
- Het uitloggen in `index.html` (`_showApp`, `logout`, `cancelRecovery`) is in v4.132.0 niet aangeraakt en logt nog overal uit; zie de sectie over de accountpoort van de planning hierboven.
- `sql/opties_02_delen.sql` staat in de root van de repo in plaats van in de map `sql` (GEMETEN 29-11-2026 in de repo-boom). Dat doet verder niets.

**Nog niet bewezen op 29-11-2026.** Alles is getest in Node tegen een nagebootste database (`test_veilig_v4.132.0.js`, 112 controles). De proeven in de echte browser moet Gian nog doen, op een testcalculatie met opties en een post kleinschaligheidstoeslag, met zijn eigen mailadres als klant:

| Proef | Handeling | Verwacht |
|---|---|---|
| A | Keuze vastleggen die de uren flink verandert; totaal noteren; app herladen | Zelfde totaal na herladen |
| B | Chrome op de Mac, DevTools › Network › Offline, dan keuze vastleggen | Geen "Keuze vastgelegd", wel een foutmelding; na Online en herladen staat de oude stand er nog |
| C | Calculatie open laten; op de telefoon via de link akkoord geven met een optie; niets aanraken | Geen melding zolang je niets doet; bij de eerstvolgende handeling of opening wel; de mail op info@ komt meteen |
| D | Na een online akkoord de gekozen optie opheffen; calculatie openen; OK bij "kan niet verwerken"; venster Accordeerlink lezen | "Niet door de app verwerkt … met de hand afgehandeld", niet "Verwerkt in de calculatie" |
| E | Bij de vraag van de app eerst DevTools op Offline, dan OK | Venster over het antwoord van de database, niet "zojuist elders"; na Online en herladen biedt de app het akkoord opnieuw aan |
| F | Online akkoord met optie; calculatie openen; verwerken | Totaal gelijk aan de mail op info@; venster Accordeerlink zegt "Verwerkt in de calculatie op …" |
| G | Claude zet de testlink via de koppeling op `bezig`; Gian opent de calculatie en kiest OK | Vraag "niet afgerond"; daarna verwerkt op de cent. Dit is de enige proef van het overnemen tegen de echte database |

## Ook op 29 november 2026: de tabel taak_top5 voor de Top 5 in Taken (SQL taak_top5, geen Edge Function; de app-kant staat in de sectie hierna)

**Wat het is.** De database-stap voor een Top 5 in de takenapp: per persoon per dag hooguit vijf taken met een cijfer 1 tot en met 5, bedoeld om de avond ervoor te kiezen wat de dag erna eerst moet. Aanleiding: Actueel groeit, omdat een taak die met de pijl is gehaald daar blijft staan tot hij af is (GEMETEN 29-11-2026 in `taken.html` v0.28.0: `taak_dagkeuze.stand = 'gehaald'` geldt ongeacht de dag).

**Stand direct na de aanleg: alleen de tabel stond er.** `taken.html` v0.28.0 kent de tabel niet. De app-kant is dezelfde dag gebouwd als v0.29.0; zie de sectie hierna.

**Wat Gian besloten heeft (29-11-2026).**

- Een punt dat aan het eind van de dag niet af is, verliest zijn cijfer. De taak zelf blijft staan waar hij stond.
- Alle taken mogen een cijfer krijgen, ook die uit Yoobi. Dat de pijl naar Actueel sinds v0.22.0 niet bij Yoobi-taken staat, had volgens Gian geen technische reden.
- Het cijfer 1 tot en met 5 is de prioriteit; er komt geen aparte ster naast.
- Vijf is een harde grens.

**Wat er nieuw is in de database.** Tabel `public.taak_top5` (`sql/taak_top5.sql`, idempotent, gedraaid op 29-11-2026 via de koppeling na uitdrukkelijk akkoord van Gian; migratie `20261129161518 taak_top5`).

| Kolom | Type | Betekenis |
|---|---|---|
| `persoon` | text | van wie de Top 5 is, zelfde waarde als in `taak_dagkeuze.persoon` |
| `dag` | date | de dag waarvoor het punt geldt |
| `taak_id` | text | verwijst naar `taken.crmtaskid`, `on delete cascade` |
| `positie` | smallint | de prioriteit, 1 tot en met 5 |
| `gezet_op` | timestamptz | wanneer het punt gekozen is |

- Sleutel `taak_top5_pkey` op (`persoon`, `dag`, `taak_id`): één taak staat per persoon per dag hooguit één keer in de lijst. Er is geen `id`-kolom en dus geen reeks (sequence) die bij een herbouw apart moet worden gezet.
- Check `taak_top5_positie_geldig`: de database weigert elke positie buiten 1 tot en met 5.
- Er is bewust geen unieke sleutel op `positie`. Twee punten met hetzelfde cijfer kunnen dus bestaan; de app moet sorteren op `positie` en daarna op `gezet_op`.
- Trigger `taak_top5_max_vijf`, zie 3.3.
- Rijbeveiliging aan, vier policies naar het voorbeeld van `taak_dagkeuze`: `taak_top5_lezen` (eigen regels, of alles bij rol `alles`), `taak_top5_zetten`, `taak_top5_wijzigen` en `taak_top5_wissen` (alleen eigen regels), alle vier voor `authenticated` via `taken_mijn_persoon()` en `taken_mijn_rol()`. De rol `anon` heeft geen rechten op de tabel.

**Hoe het vervallen werkt.** Er is geen cronjob en geen opruimtaak. Een regel met een `dag` in het verleden telt voor de app niet meer mee; meer is het niet. Oude regels blijven liggen als historie tot iemand besluit ze op te ruimen.

**GEMETEN op 29-11-2026 direct na de aanleg, via de koppeling.** Vijf kolommen zoals in de tabel hierboven, vier policies, rijbeveiliging aan, één trigger, drie constraints (`taak_top5_pkey`, `taak_top5_positie_geldig`, `taak_top5_taak_id_fkey`), nul regels in de tabel. In `public` staan 79 tabellen en 83 triggers. De databaseversie is PostgreSQL 17.6.

**Hoe het getest is.** Het bestand is twee keer achter elkaar gedraaid in een lokale proefdatabase (PostgreSQL 16) met nagemaakte versies van `taken`, `taken_mijn_persoon()` en `taken_mijn_rol()`, daarna zestien proeven: vijf punten erin, een zesde geweigerd, een andere dag is een eigen lijst, positie 6 geweigerd, dezelfde taak twee keer geweigerd, twee posities wisselen in één opdracht, verplaatsen op een volle dag via `on conflict`, een nieuw zesde punt via `on conflict` geweigerd, invoegen namens een ander geweigerd, een ander ziet, wijzigt en wist niets, rol `alles` leest alles, `anon` geweigerd, en een verwijderde taak neemt zijn punt mee. Alle zestien gaven de verwachte uitkomst.

**Nog niet bewezen op 29-11-2026.** In de echte database is alleen de opbouw teruggelezen. Er is daar geen proefregel ingevoegd, dus dat de bewaking en de policies zich in PostgreSQL 17.6 met de echte functies net zo gedragen als in de proefdatabase is een AANNAME, te beslissen bij de eerste proef van de app-versie op de telefoon.

**Backup.** Volgens de meting in de sectie van 8 september 2026 kiest `backup-dump` zijn tabellen dynamisch uit `public`, zodat een nieuwe tabel vanzelf meegaat. Voor `taak_top5` is dat op 29-11-2026 niet nagemeten: VERMOEDEN, te beslissen door in de eerstvolgende nachtelijke dump naar `taak_top5` te zoeken.

**Als het misgaat of als het er weer uit moet.** Met `taken.html` v0.28.0 raakt weghalen niets anders. Met v0.29.0 werkt de app daarna gewoon door, maar zegt het Top 5-blok dat laden niet lukt (getest met een nagebootste database):

```sql
drop table if exists public.taak_top5;
drop function if exists public.taak_top5_max_vijf();
```

Opnieuw aanleggen: `sql/taak_top5.sql` draaien; het bestand is idempotent.

**Wat nog open staat.**

- De app-kant in `taken.html`: gebouwd als v0.29.0, zie de sectie hierna.
- `taak_top5.sql` staat nog niet in de map `sql` van de repo; Gian moet het daar neerzetten.
- De oorzaak van de groei van Actueel is hiermee niet weggenomen: een gehaalde taak blijft daar staan tot hij af is.

## Ook op 29 november 2026: de Top 5 in de takenapp (taken.html v0.29.0, SQL taak_top5 uit de sectie hiervoor, geen Edge Function)

**Wat het is.** Een blok Top 5 bovenaan in `taken.html`, boven Actueel. Je kiest hooguit vijf taken voor een dag en geeft ze de cijfers 1 tot en met 5. Gebouwd op de live v0.28.0, opgehaald van GitHub bij de start en opnieuw direct voor het klaarzetten (228.703 bytes, beide keren identiek). Geen bestaand gedrag is weggehaald: Actueel, Taken, de pijl naar Actueel en het afvinken werken zoals in v0.28.0. De wijziging staat ook in `CHANGELOG_taken.md`.

**Hoe het werkt.**

| Wat | Hoe |
|---|---|
| Kiezen | Bij elke open taak staat een vakje. Gestippeld met het cijfer dat de taak zou krijgen; tik erop en hij staat op de lijst. Ook bij Yoobi-taken, waar de pijl naar Actueel niet staat |
| Eraf halen | Tik op het gevulde cijfer, in het blok of bij de taak zelf. De lagere cijfers schuiven op |
| Volgorde | In het blok twee knoppen per punt, omhoog en omlaag. Twee buren wisselen van cijfer |
| Vol | Bij vijf punten weigert de app een zesde; het vakje bij de andere taken toont dan een punt in plaats van een cijfer. De database weigert het ook (trigger `taak_top5_max_vijf`) |
| Vandaag of morgen | Schakelaar bovenin het blok. Voor 16.00 uur staat hij bij het openen op Vandaag, vanaf 16.00 uur op Morgen. Alles wat je kiest, verplaatst of eraf haalt geldt voor de dag waarop de schakelaar staat; ook de cijfers bij de taken buiten het blok |
| Afgevinkt | Het punt blijft die dag met zijn cijfer staan, doorgestreept, en telt mee in "2 van 5 klaar" |
| Herhaler afgevinkt | Een herhaler schuift door en blijft open. Stond hij vandaag op de lijst, dan verhuist het cijfer naar de voltooide kopie (`top5NaarKopie`), zodat het punt als klaar telt. Ongedaan maken zet het cijfer terug (`top5TerugVanKopie`) |
| Niet af aan het eind van de dag | Het cijfer vervalt: de app leest alleen de regels van vandaag en morgen. De taak blijft staan waar hij stond. Er is geen cronjob |
| Niets gekozen | Het blok zegt dat er niets gekozen is; Actueel werkt zoals altijd |
| Actueel | Bij het openen van de app klapt Actueel dicht zolang de Top 5 van vandaag open punten heeft en de schakelaar op Vandaag staat. Alleen bij het openen; een tik op de balk opent Actueel weer |
| Per persoon | Ieder ziet en wijzigt alleen zijn eigen Top 5, ook met rol `alles`. De persoonsknoppen en het categoriefilter bovenin filteren de Top 5 niet |

**Waar het in de code zit.** Eén blok in `taken.html` met de kop "v0.29.0: Top 5": `haalTop5` (laden, in `laadTaken`), `top5Klik` (erop en eraf), `top5Schuif`, `top5Schrijf` (één schrijfhandeling tegelijk; daarna komt de lijst vers uit de database en pas dan de melding), `bouwTop5` (het blok) en een derde parameter aan `kaart`. Het cijfer in beeld is de plaats in de gesorteerde lijst (`positie`, dan `gezet_op`), niet de kale waarde uit de database; een gat of een dubbel cijfer breekt de weergave dus niet en wordt bij de eerstvolgende wijziging rechtgezet.

**Als het misgaat.**

- Het blok zegt "De Top 5 laden lukt niet", met de melding van de database erbij. De rest van de app werkt dan gewoon door en de cijfervakjes bij de taken zijn weg. Meest waarschijnlijke oorzaak: de tabel `taak_top5` bestaat niet in dit project of de policies ontbreken. Draai `sql/taak_top5.sql`; het bestand is idempotent.
- Kijken wat er ligt:

```sql
select t5.persoon, t5.dag, t5.positie, t.onderwerp, t.voltooid_op
from taak_top5 t5 left join taken t on t.crmtaskid = t5.taak_id
where t5.dag >= current_date order by t5.persoon, t5.dag, t5.positie;
```

- Een lijst leegmaken voor één persoon en één dag (vul de naam in zoals hij in `taken_rollen.persoon` staat):

```sql
delete from taak_top5 where persoon = '...' and dag = current_date;
```

- Terug naar v0.28.0 kan zonder de database aan te raken: v0.28.0 kent de tabel niet en laat haar met rust.
- Een taak die uit `taken` verdwijnt neemt zijn cijfer mee (`on delete cascade`). Voor een Yoobi-taak die de sync weghaalt betekent dat: het punt verdwijnt van de lijst in plaats van als klaar te tellen. VERMOEDEN, niet gemeten; te beslissen door een Yoobi-taak op de lijst in Yoobi af te handelen en daarna op te halen met de ophaalknop.

**Wat bewust niet gebouwd is.**

- Geen opruiming van oude regels in `taak_top5`.
- Geen wijziging aan Actueel zelf: een gehaalde taak blijft daar staan tot hij af is. De Top 5 legt er een laag bovenop; de groei van Actueel is er niet mee weggenomen.
- Vinkt een ander de herhaler af die op jouw lijst staat, dan verhuist jouw cijfer niet mee; het punt blijft dan open staan.

**Hoe het getest is (29-11-2026).** Alle tests draaien op het gepatchte bestand zelf.

| Test | Wat | Uitkomst |
|---|---|---|
| Poorten | `node --check` op beide inline scriptblokken, div-balans (92/92), scripttags (3/3), CSS-accolades (268/268), `APP_VERSION` v0.29.0 | goed |
| `test_top5.js` | 72 controles in Node op functies die uit het bestand zijn gesneden, tegen een nagebootste database met de regels van `sql/taak_top5.sql`: datums rond maand- en jaareinde, sorteren, hernummeren, kiezen, vol, eraf, schuiven, morgen apart, fouten van de database, twee tikken tegelijk, herhaler, wat er in beeld komt | 72 van 72 |
| `test_pagina.js` | 33 controles met de hele pagina in jsdom, de knoppen echt aangeklikt, om 10.00 en om 17.00 uur | 33 van 33 |
| `test_herhaler.js` | 11 controles in jsdom: herhaler op de lijst afvinken met de echte knop, Ongedaan maken, gewone taak afvinken | 11 van 11 |
| Tegenproef | Drie keer de code opzettelijk stukgemaakt; de tests vielen elke keer om. `test_pagina.js` op v0.28.0: valt om | goed |
| Chromium | De pagina op telefoonbreedte (390 px) met een nagebootste database, ochtend en avond: geen paginafouten, geen zijwaarts schuiven | goed |

De testbestanden staan niet in de repo.

**GEMETEN in Chromium op 390 px breed.** Het cijfervakje is 30 bij 30 px, een schuifknop 34 bij 26 px. De titel van een taak in Actueel en Taken heeft door het extra vakje ongeveer 40 px minder breedte dan in v0.28.0 (179 px in de proef); lange titels breken dus een woord eerder af.

**Nog niet bewezen op 29-11-2026.** Niets hiervan is tegen de echte database of op een echte telefoon geprobeerd. Dat de policies en de bewaking zich in PostgreSQL 17.6 gedragen zoals in de proefdatabase (versie 16) is een AANNAME. De proeven die Gian nog moet doen, op zijn iPhone:

| Proef | Handeling | Verwacht |
|---|---|---|
| A | App openen voor 16.00 uur; bij een taak op het gestippelde vakje tikken | Blok Top 5 bovenaan, "Top 5 · vandaag"; de taak staat erin als nummer 1; melding "Top 5 vandaag: nummer 1" |
| B | Vijf taken kiezen, waaronder een Yoobi-taak; dan een zesde proberen | De Yoobi-taak staat erop; bij de zesde de melding dat de Top 5 vol is |
| C | In het blok een punt omhoog en omlaag schuiven; op een cijfer tikken | De cijfers wisselen; het aangetikte punt is eraf en de lagere schuiven op |
| D | Een punt openen en afvinken | Doorgestreept met zijn cijfer; de kop telt "1 van … klaar" |
| E | Een herhaler op de lijst afvinken; daarna Ongedaan maken | Eerst klaar in het blok; na ongedaan maken weer open met hetzelfde cijfer |
| F | Na 16.00 uur de app openen en twee taken kiezen; de volgende ochtend openen | 's Avonds "Top 5 · morgen"; 's ochtends staan dezelfde twee onder vandaag en is Actueel dichtgeklapt |
| G | Een collega opent de app | Die ziet zijn eigen, lege Top 5 en niets van Gian |
| H | Een dag later kijken naar de punten die niet af waren | Het cijfer is weg; de taak staat nog in Actueel of Taken |

## Ook op 29 november 2026: het standaardlijstje automatisch bij elk nieuw project (SQL taken_30, planning.html v0.31.3 alleen handleiding, geen Edge Function)

Vervolg op de sectie van 19 november 2026 over voorbereidingstaken per planningsproject (SQL taken_29).

**Wat het is.** Komt er na een Yoobi-verversing een project in `fin_werkvoorraad` dat er nog niet was, dan hangt de database er zelf de taken van het standaardlijstje (`plan_taak_sjablonen`) aan. Besluit Gian 29-11-2026: het hele lijstje, automatisch. Het gebeurt één keer per project.

**Waar het staat.**

| Onderdeel | Plek |
|---|---|
| Welke projecten hun beurt gehad hebben | tabel `plan_taak_auto_gezien` (`yoobi_code`, `gezien_op`, `taken_gemaakt`, `reden`); rijbeveiliging aan, alleen leesbaar voor rol `alles`, niet schrijfbaar vanuit de apps |
| Het aanhangen | functie `plan_taken_auto_nieuw()`; geeft het aantal gemaakte taken terug; niet aanroepbaar door gebruikers |
| Wanneer | trigger `trg_fin_werkvoorraad_taken_auto` (functie `plan_taken_auto_trg`), na elke insert of update op `fin_werkvoorraad` |
| SQL-bestand | `claude_taken_30_lijstje_automatisch.sql`, live gedraaid op 29-11-2026 via de Supabase-koppeling (`execute_sql`, dus niet in `supabase_migrations`) |

**Regels.**
- `reden` zegt wat er gebeurd is: `start` = het project bestond al bij de invoering (233 codes: alles wat ooit in `fin_werkvoorraad` stond, in `plan_projecten` staat of al een gekoppelde taak had), `nieuw` = taken gemaakt, `paraplu` of `verborgen` = bewust overgeslagen.
- Paraplu is dezelfde naamregel als `PARAPLU_REGEL` in planning.html. Die regel blijft naast "verborgen" nodig: een gloednieuw paraplu-project heeft nog geen rij in `plan_projecten` en staat dus nog niet als verborgen genoteerd.
- Een taak die op naam al bij het project staat wordt niet nog eens gemaakt. Een taak die de gebruiker weghaalt komt niet terug, want het project is al gezien.
- De taken zijn gewone taken: bron `eigen`, categorie Werkvoorbereiding, melding aan, persoon en dagen van het lijstje, `aangemaakt_door` leeg. De datum zet de trigger `taken_plan_zet` uit taken_29; zonder bekende start staat de taak zonder datum en krijgt hij die zodra de start er is.
- Een project dat verborgen was toen het voor het eerst langskwam krijgt later geen automatische taken; dan de knop Standaardlijstje toevoegen in de planning.
- De trigger vangt zijn eigen fout af en logt de waarschuwing `plan_taken_auto_trg` in de Postgres-log; de werkvoorraad-sync wordt nooit geblokkeerd. Na een fout is het project niet als gezien genoteerd en krijgt het zijn taken bij de volgende stand.

**Eenmalige gegevensactie op dezelfde dag.** 50 taken "Materiaal klaarzetten/bestellen" (gian, 10 dagen vóór start) aangemaakt bij de zichtbare niet-paraplu-projecten met een start tussen 9-12-2026 en 31-12-2027, en de regel "Materiaal bestellen" (7 dagen) in het lijstje hernoemd naar "Materiaal klaarzetten/bestellen" met 10 dagen. Het lijstje had daarna twee regels: Voorschot nota sturen (14 dagen) en Materiaal klaarzetten/bestellen (10 dagen).

**Nakijken.** `select * from plan_taak_auto_gezien where reden <> 'start' order by gezien_op desc;` laat zien welke projecten sinds de invoering zijn langsgekomen en hoeveel taken ze kregen.

**Bij nood.** `alter table public.fin_werkvoorraad disable trigger trg_fin_werkvoorraad_taken_auto;` zet het automatisme uit zonder iets te verliezen. Bestaande taken blijven staan en de knop in de planning blijft werken.

**Getest.** Lokaal op Postgres 16 naast taken_29: 20 controles geslaagd. Live: direct na invoering 0 taken aangemaakt en 0 projecten gemist; proefrit met een verzonnen project in een teruggedraaide transactie gaf 2 taken met de juiste datums. **Niet getest:** een echte Yoobi-verversing met een echt nieuw project.

## Wat er op 3 december 2026 gedaan is: tegel Verzekeringen op de startpagina, een link naar Claude (start.html v0.5.0, geen SQL, geen Edge Function)

**Wat het is.** De startpagina heeft een elfde tegel, **Verzekeringen**, na Voorraad. De tegel opent de Verzekeringsmap: het overzicht van de bedrijfsverzekeringen (polissen, premies, opzegdata, advies). Besluit Gian 3-12-2026: alleen een tegel met een link, de map wordt niet omgebouwd naar de suite.

**Dit is de eerste app op de startpagina die niet op GitHub en niet in Supabase staat.** De Verzekeringsmap is een pagina (artifact) in Claude, op het Claude-account van Gian. Gevolgen:

- De code en de gegevens van de map zitten niet in `GianErnes/schilders-calc`, niet in de Supabase-database en dus ook **niet in de spiegelbackup**. Wat in dit document over backup en herstel staat, geldt niet voor de map.
- De map staat in Claude op alleen-eigenaar (GEMETEN 3-12-2026 in de artifact-gegevens: `read: owner`). De tegel werkt alleen in een browser waarin Gian bij Claude is ingelogd. AANNAME, niet getest: een collega die klikt krijgt een inlog- of geen-toegang-pagina van Claude.
- De onderliggende stukken (polissen, facturen) bewaart Gian in de map "Verzekeringen" op de Google Drive van administratie@ernes.nl. Die map is de bron als de pagina in Claude niet bereikbaar is.

**Waar het staat.**

| Onderdeel | Plek |
|---|---|
| De tegel | `start.html`, lijst `APPS`, de regel met `id:'verzekeringen'` |
| Het adres | `https://claude.ai/artifact/9pAMGPyJnXFFGfXYjsKmce` (veld `link`) |
| Geen versiecheck | veld `extern:'in Claude'` op de tegel; `haalVersie` keert daarbij direct terug zonder iets op te halen en toont "in Claude" met eronder "buiten de suite · geen versiecheck" |

**Regels.**
- De tegel staat er voor iedereen, ook uitgelogd, net als de andere tegels (besluit Gian 3-12-2026). De startpagina kent geen tegels per rol.
- Een volgende tegel naar iets buiten de suite krijgt hetzelfde veld `extern` met de tekst die in het versievak moet staan. Zonder `extern` en zonder `bestand` toont een tegel "onbekend" met een rode regel.
- Verandert het adres van de map in Claude (bijvoorbeeld als de pagina opnieuw wordt aangemaakt), dan moet `link` in `start.html` mee. De startpagina kan dat niet zelf merken: er is geen controle of de link nog werkt.

**Bij nood.**
- De tegel weghalen: in `start.html` de regel met `id:'verzekeringen'` (vier regels, tot en met de `},`) uit de lijst `APPS` halen. Verder hangt er niets aan.
- De map zelf onbereikbaar: de stukken staan op de Drive van administratie@ernes.nl, map "Verzekeringen".

**Getest.** `node --check` op het scriptblok van `start.html`, div- en scripttagbalans, `APP_VERSION` gelijk aan de bovenste entry van `CHANGELOG_start.md`; `haalVersie` uit het gepatchte bestand gesneden en gedraaid met een nagemaakte pagina: de externe tegel doet geen fetch en krijgt geen foutklasse, een gewone tegel gedraagt zich als in v0.4.0. **Niet getest:** in de browser, op de iMac, en met een tweede account.

**Los punt, gemeten maar niet opgelost.** Op 3-12-2026 om 15:38 stond onderaan de startpagina in rood "Status ophalen mislukt: canceling statement due to statement timeout" (GEMETEN op een schermafbeelding van Gian). Dezelfde middag gemeten via de Supabase-koppeling, alleen lezen (`execute_sql`), niets gewijzigd:

- De rol `authenticated` heeft een tijdslimiet van 8 seconden; de server zelf 120 seconden (GEMETEN, `pg_roles.rolconfig` en `pg_settings`). De startpagina roept `systeem_status()` aan als ingelogde gebruiker en valt dus onder de 8 seconden.
- Blok 4 van `systeem_status()` (de cronjobs) leest voor elke job de hele tabel `cron.job_run_details` door: 14 jobs, 14 keer de hele tabel, samen 3,0 seconden met alles al in het geheugen (GEMETEN, `explain analyze` van precies die query, 3-12-2026 rond 16:05).
- `cron.job_run_details` heeft 110.369 rijen en is 61 MB; de oudste rij is van 29-06-2026, er is nooit opgeruimd en de enige index staat op `runid` (GEMETEN). 101.664 rijen zijn van `taken-mail-melding`, 7.743 van `offerte-wachtrij-5min`.
- De andere blokken lezen kleine tabellen (`storage.objects` 3 MB, `fin_werkvoorraad` 1 MB, `yoobi_sync_log` 0,7 MB; GEMETEN). Hun tijd is niet apart gemeten.
- VERMOEDEN: de overschrijding om 15:38 kwam door blok 4 op een moment dat de tabel niet in het geheugen stond of de database druk was; 3 seconden nu verklaart de 8 seconden van toen niet volledig. De meting die het beslist: de tijd van de hele functie op het moment dat de melding er staat. De functie zelf is niet uitgevoerd, want die eist een ingelogde gebruiker met rol `alles`.
- Zeker is wel: blok 4 wordt met elke cronrun trager, want de tabel groeit en wordt niet opgeruimd.

Er is niets gebouwd. Het meetbestand `start_02_meting_status_timeout.sql` (alleen lezen) is op 3-12-2026 geleverd en hoeft niet in de repo. `start_01_systeem_status.sql` staat niet in de openbare repo (GEMETEN 3-12-2026: 404 in de hoofdmap en in `sql/`); de geldende tekst van de functie is die uit `pg_get_functiondef`.

## Ook op 3 december 2026: de melding over online akkoord bij opties is weg (index.html v4.132.1, geen SQL, geen Edge Function)

**Wat er was.** In het controlepaneel van een calculatie met opties stond onder Ter overweging: "Online akkoord geven kan alleen op de basis; kiest de klant een optie, leg die dan vast in het blok Opties voor de klant." Die zin kwam uit v4.125.0 (20-11-2026). Sinds v4.131.0 (25-11-2026) kiest de klant bij zijn digitale akkoord zelf; de zin is toen blijven staan (GEMETEN 3-12-2026 in index.html v4.132.0, r.6185 en r.17061).

**Wat er nu is.** De melding is weg. De regel onder het veld "Zin onder de opties op de offerte" zegt nu dat de klant online zelf kiest, en dat het akkoord voor jouw keuze geldt als jij er al een hebt vastgelegd. Verder is er niets gewijzigd: niet aan het rekenen, niet aan de link, niet aan de klantpagina.

**Goed om te weten: het controlepaneel heeft twee lagen met hetzelfde kopje.**

| Laag | Wat het is | Waar het staat | Kosten |
|---|---|---|---|
| 1. Harde controles | Vaste regels in de app. Geen AI. De tekst van elke melding staat letterlijk in `index.html`. | `_controleerVerzamel`, getoond door `_ctlRenderLaag1` | Geen |
| 2. Leescontrole | Claude leest de teksten voor de klant na. | Edge Function `offerte-leescontrole`, aangeroepen door `_leescontroleStart`; wat er meegaat staat in `_leescontroleVerzamel` | Per beurt, gelogd in `offerte_controle_log` |

Beide lagen tonen "Ter overweging · kan kloppen, maar sta er even bij stil". Klopt een melding niet, zoek dan eerst de zin op in `index.html`: staat hij er letterlijk, dan is het laag 1 en volstaat een tekstwijziging in de app. De leescontrole krijgt geen opties mee en kan er dus niets over zeggen (GEMETEN 3-12-2026, `_leescontroleVerzamel`).

**Als het misgaat.** Terug naar v4.132.0 kan zonder iets anders aan te raken; dan staat de oude melding er weer.

**Niet gebouwd (voorgesteld, niet gekozen).** Een waarschuwing voor het omgekeerde geval: de offerte heeft opties, maar de klant kan op deze link niet online kiezen (een keuze is al vastgelegd, of er zit een fout in de opties). Het venster Accordeerlink zegt bij een open link al of de klant online kan kiezen (sinds v4.131.0).

**Let op het versienummer.** Op 29-11-2026 was v4.132.1 toegezegd aan "venster Accordeerlink zegt de reden". Die versie is nooit op GitHub gekomen en de bestanden zijn op 3-12-2026 niet teruggevonden; het nummer is voor deze wijziging gebruikt. Wat toen ook in SYSTEEM.md zou komen, staat er dus nog niet: dat proef F van v4.132.0 op 29-11-2026 geslaagd is, en dat de klacht over opnieuw inloggen op de iPhone over de voorraad-app ging en niet over deze suite. Dat hoort bij de herbouw van die wijziging. Een oudere `index.html` of `SYSTEEM.md` met het opschrift v4.132.1 van 29-11 niet meer uploaden.

**Getest.** `test_melding_v4.132.1.js` (20 controles): `node test_melding_v4.132.1.js <index.html v4.132.0> <index.html v4.132.1>`. **Niet getest:** in de echte browser; dat doet Gian op een offerte met opties.

## Wat er op 5 december 2026 gedaan is: melding vooraf bij een taak (taken.html v0.30.0, SQL claude_taken_31_vooraf, Edge Function taken-mail-melding v4, functieversie 25)

**Wat het is.** Een taak kan zich behalve op tijd ook al eerder melden: 15 minuten, 30 minuten, 1 uur of 1 dag vooraf. Per taak te kiezen in het taakvenster, standaard uit. Wens van Gian van 05-12-2026; besluiten in `CHANGELOG_taken.md` bij v0.30.0. De versietabel bovenaan stond voor Taken nog op v0.18.2 en is nu op v0.30.0 gezet; de regel van `taken-mail-melding` in de cronjobtabel is bijgewerkt.

**Volgorde van aanleg op 05-12-2026.** Eerst de database, dan de Edge Function, dan de app. Elke stap is veilig zonder de volgende: met alleen de kolommen gebeurt er niets, met de functie erbij ook niet zolang `vooraf_min` nergens gevuld is, en `taken.html` v0.29.0 kent de kolommen niet en laat ze met rust.

| Onderdeel | Wat | Stand |
|---|---|---|
| SQL-bestand | `claude_taken_31_vooraf.sql`, live gedraaid op 05-12-2026 via de Supabase-koppeling (`apply_migration`, naam `claude_taken_31_vooraf`) | GEMETEN: `vooraf_min` (integer) en `vooraf_gemeld_voor` (timestamptz) staan op `public.taken`, met controle `taken_vooraf_min_bereik` (1 t/m 1440) |
| Edge Function | `taken-mail-melding` v4, functieversie 25, Verify JWT uit, bron `taken-mail-melding_v4_index.ts` | GEMETEN: de ronden van 17:04, 17:06 en 17:08 uur gaven een rapport met het blok `vooraf` |
| App | `taken.html` v0.30.0 | geleverd, door Gian te uploaden |
| Cronjob | `taken-mail-melding`, `*/2 * * * *` | niet gewijzigd |

**Hoe het werkt.**
- `taken.vooraf_min`: minuten vóór `piep_op`. Leeg = geen melding vooraf.
- `taken.vooraf_gemeld_voor`: de piep-tijd waarvoor de melding vooraf al is afgehandeld (verstuurd, of bewust overgeslagen). Is deze gelijk aan `piep_op`, dan komt er geen melding vooraf meer. Verschuift `piep_op` langs welke weg ook (app, `taken_plan_zet`, `plan_taken_herreken`, `offerte_taken_sync`), dan klopt de vergelijking niet meer en staat de melding vooraf vanzelf weer scherp. Er is daarom geen trigger bijgekomen: het aantal triggers op `taken` is niet veranderd.
- De functie draait na de gewone ronde een ronde vooraf: taken met `piep = true`, niet voltooid, `vooraf_min` gevuld en `piep_op` tussen nu en nu + 1441 minuten. Per rij rekent `voorafBesluit` uit of het vooraf-moment bereikt is. Claimen gaat met een PATCH die alleen aanslaat als `piep_op` en het oude merk nog zijn zoals gelezen.
- Alleen push (`taak-push`), geen mail. Lukt de push niet, dan gaat de claim terug en probeert de volgende ronde het opnieuw.
- Venster van 10 minuten (`VOORAF_VENSTER_MS`): is het vooraf-moment langer voorbij en is er niets verstuurd, dan wordt de taak gemerkt en gaat er niets uit. De app merkt zo'n taak zelf al bij het bewaren (`voorafGemeld` in `taken.html`); het venster is het vangnet voor wijzigingen vanuit de database en voor een storing van de klok.
- `mail_op` en `push_op` worden door de ronde vooraf niet aangeraakt. De leesregel van v3 blijft: `mail_op` gevuld = de melding op tijd is afgehandeld.

**Waar het in de code zit.** `taken.html`: blok "v0.30.0: melding vooraf" direct na `naarUTC` (`voorafMin`, `voorafGemeld`, `voorafTekst`, `toonVooraf`, `kiesVooraf`), de rij `s_vooraf` in het taakvenster, en één regel in `slaOp`, `laterTerugbellen`, `vinkAf` (herhaler), `maakOngedaan`, `schakelPiep` en `verzetMelding`. Edge Function: `voorafKop`, `voorafBesluit`, `rondeVooraf`.

**Grenzen, bewust.**
- De melding kan tot 2 minuten na het vooraf-moment komen, door de klok van 2 minuten.
- Wie geen toestel met push heeft (GEMETEN in `taken.html`: de meldingsknop is er voor gian, max, bjorn en jens, niet voor Maud) krijgt geen melding vooraf, ook als hij is ingesteld. De app zegt dat niet.
- Taken die de database zelf aanmaakt (offerte, planning, herplan) krijgen geen `vooraf_min`. Bij een niet-Yoobi-taak kan hij daarna in het taakvenster worden aangezet.
- De takenlijst toont niet welke taak een melding vooraf heeft.
- Een taak zonder datum heeft geen `piep_op`; een keuze bij Vooraf doet daar niets.

**Als het misgaat of als het er weer uit moet.**
- De ronde vooraf uitzetten zonder iets terug te draaien: `update taken set vooraf_min = null where vooraf_min is not null;` Daarna vindt de ronde niets meer.
- Faalt de ronde vooraf (bijvoorbeeld omdat de kolommen weg zijn), dan staat er in het logboek "Ronde vooraf mislukt" en in het rapport `vooraf: { fout: ... }`. De meldingen op tijd zijn dan al verstuurd (getest met een nagebootste database).
- Terug naar v3: functieversie 24 opnieuw uitrollen; de kolommen mogen blijven staan. Worden de kolommen weggehaald terwijl `taken.html` v0.30.0 draait, dan lukt Bewaren en Toevoegen niet meer; dan eerst v0.29.0 terugzetten.

**Getest op 05-12-2026.**

| Wat | Hoe | Uitkomst |
|---|---|---|
| Poorten `taken.html` | `node --check` op beide inline scriptblokken, div-balans (135/135), scripttags (3/3), CSS-accolades (269/269), `APP_VERSION` v0.30.0 | goed |
| Pagina | `test_pagina.js`, 30 controles in jsdom, knopjes echt aangeklikt | goed |
| Edge Function | `test_edge.js`, 34 controles tegen een nagebootste REST-laag, ook het gedrag van v3 | goed |
| Tegenproef | drie regels opzettelijk stukgemaakt | tests vielen om |
| SQL | twee keer in lokale PostgreSQL 16, bereik en projectguard geprobeerd | goed |
| In het echt | proeftaak op naam van Gian, `piep_op` 17:21, `vooraf_min` 15 | GEMETEN: ronde van 17:08 uur `vooraf: gevonden 1, verstuurd_push 1`; `vooraf_gemeld_voor` gelijk aan `piep_op`; `mail_op` en `push_op` leeg; Gian 17:08 uur: "Melding gekregen" |

De proeftaak is na de proef verwijderd. De testbestanden staan niet in de repo.

**Nog niet bewezen, proef voor Gian na het uploaden.**
1. Takenapp verversen; onderaan hoort `taken v0.30.0` te staan.
2. Nieuwe taak op je eigen naam, tijd ruim een half uur vooruit, bij Vooraf `15 min` kiezen, Toevoegen. Je hoort twee meldingen te krijgen: "Over 15 min: ..." en op tijd de gewone.
3. Meld in de chat hoe de taak heette; Claude leest dan `vooraf_min`, `vooraf_gemeld_voor`, `mail_op` en `push_op` na in de database.

**Open.** VERMOEDEN, niet gemeten: een melding vooraf van 1 dag bij een taak op maandagochtend komt op zondagochtend; of dat gewenst is moet het gebruik uitwijzen.

## Ook op 5 december 2026: de voornaam van de contactpersoon komt niet meer op de offerte (index.html v4.132.2, Edge Function yoobi-klant functieversie 41 van 1 december, geen SQL)

**Wat er was.** Bij Klant uit Yoobi kreeg de app de naam van de contactpersoon als één stuk tekst (voornaam, tussenvoegsel en achternaam aan elkaar, zonder voorletters) en raadde hij wat wat was. De voornaam kwam daardoor in het vakje Tussenvoegsel, en zo op de offerte achter t.a.v. en in de aanhef (gemeld door Gian op 1-12-2026).

**Hoe het nu loopt.**

| Stap | Waar | Wat |
|---|---|---|
| 1 | Yoobi | Kent `initials`, `firstname`, `infix` en `lastname` als losse velden per contactpersoon |
| 2 | Edge Function `yoobi-klant`, route `?code=`, `mapContacten` (functieversie 41, live sinds 1-12-2026 14:30 uur) | Geeft per contactpersoon `naam`, `email`, `telefoon` en los `voorletters`, `voornaam`, `tussenvoegsel`, `achternaam` |
| 3 | `index.html`, `_yoobiRenderDetail` | Toont de contactpersonen en onthoudt de lijst in `_yoobiContactenHuidig`; onder elke naam de regel "Op de offerte: ..." |
| 4 | `index.html`, `_yoobiVulIn` → `_yoobiContactDelen` | Zet voorletters, tussenvoegsel en achternaam in `offerte_config.contactpersoon`. De voornaam wordt niet bewaard |
| 5 | `_offContactVol`, `_offAanhef` (ongewijzigd) | Maken de t.a.v.-regel en de aanhef uit die drie vakjes |

**De regels in stap 4.**
- Yoobi heeft voorletters: die gaan er letterlijk in, ook als ze slordig zijn ingevoerd (zonder punt, of een voornaam in het voorlettersveld). Verbeteren doe je in Yoobi.
- Yoobi heeft geen voorletters maar wel een voornaam: de voorletter komt uit de voornaam (`_yoobiVoorletterUitVoornaam`, die `_yoobiInitialen` van het venster Naar Yoobi gebruikt). Nick wordt N., twee voornamen geven twee letters, voorletters in het voornaamveld blijven. Het venster zegt dan "(voorletters uit de voornaam)".
- Yoobi heeft geen van beide, of de voornaam is geen naam: het vakje Voorletters blijft leeg; het venster zegt "(geen voorletters in Yoobi)" en de controle van de offerte meldt de ontbrekende voorletters.
- De losse delen komen niet mee (oudere koppeling, of een lege achternaam): terugval op `_yoobiSplitContactVeilig`. Die raadt uit de aaneengeplakte naam, maar zet alleen echte tussenvoegsels (lijst `YOOBI_TUSSENVOEGSELS`) in dat vakje. Het venster zegt dan "(naam geraden, controleer de vakjes)".

**De stand in Yoobi (GEMETEN 5-12-2026 in de spiegel `yoobi_klanten`, kolom `ruw`).** 850 contactpersonen: 644 met voorletters, 132 met alleen een voornaam, 74 zonder beide. Zo tel je het na:

```sql
with cp as (
  select jsonb_array_elements(k.ruw->'contactpersons') as p
  from yoobi_klanten k where jsonb_typeof(k.ruw->'contactpersons') = 'array'
)
select count(*) as contactpersonen,
  count(*) filter (where coalesce(trim(p->>'initials'),'') <> '') as met_voorletters,
  count(*) filter (where coalesce(trim(p->>'initials'),'') = '' and coalesce(trim(p->>'firstname'),'') <> '') as alleen_voornaam,
  count(*) filter (where coalesce(trim(p->>'initials'),'') = '' and coalesce(trim(p->>'firstname'),'') = '') as geen_van_beide
from cp;
```

**Niet gemeten.** Of de detailroute van Yoobi (`customers/{code}?expand=all`, die de import gebruikt) de voorletters net zo meegeeft als de lijstroute van de spiegel. Vanuit de bouwsessie was de koppeling niet aan te roepen. Het venster beslist het: staat er bij een contactpersoon die in Yoobi voorletters heeft "(voorletters uit de voornaam)", dan geeft de detailroute ze niet mee. De offerte is dan nog steeds goed, omdat de voorletter uit de voornaam komt.

**Als het misgaat.**
- Het venster zegt overal "(naam geraden, controleer de vakjes)": de koppeling levert de delen niet. Kijk welke functieversie van `yoobi-klant` live staat; het moet 41 of nieuwer zijn. Tot die tijd werkt de app door op de terugval en zet hij geen voornaam meer in het tussenvoegsel.
- Terug naar v4.132.1 kan zonder iets anders aan te raken; de koppeling geeft de oude vorm `naam` nog steeds mee. Dan komt de voornaam weer in het tussenvoegsel.
- Bestaande calculaties zijn niet omgezet. Staat er nog een voornaam in het vakje Tussenvoegsel: leegmaken, of de klant opnieuw ophalen.

**Bewust niet gedaan.** De klantnaam van een particulier komt nog uit de relatienaam via de oude splitser (`_yoobiKlantAchternaam`). De aanspreekvorm wordt niet uit het geslacht in Yoobi gehaald. De twee oude VvE-calculaties op verloren met een voornaam in het tussenvoegsel zijn niet aangepast.

**Open.** Of de bron van functieversie 41 ook in de besloten repo `ernes-edge-functions` staat, is vanuit deze sessie niet te zien.

**Getest.** `test_voorletter_v4.132.2.js` (76 controles, met een tegenproef): `node test_voorletter_v4.132.2.js <index.html v4.132.1> <index.html v4.132.2>`. **Niet getest:** in de echte browser met de echte koppeling; dat doet Gian met de VvE van de aanleiding.


## Wat er op 6 december 2026 gedaan is: herplan_taak_maak dicht voor de buitenwereld en de schema-exports vernieuwd (SQL herplan_taak_maak_dicht, geen app-wijziging, geen Edge Function)

**Aanleiding.** Controlerapport van 6 december 2026 (Schilders Calc v4.132.2). De veiligheidscontroleur heeft de open vragen uit dat rapport zelf in de database nagelopen, alleen-lezend, en de Supabase-adviseur (beveiliging) geraadpleegd.

**Gevonden.** De functie `herplan_taak_maak(p_code text, p_oud date, p_nieuw date)` is `security definer` en mocht worden uitgevoerd door `anon` en `authenticated`. Met de openbare sleutel uit de repo kon een niet-ingelogde bezoeker via `/rest/v1/rpc/herplan_taak_maak` taken met eigen tekst voor Maud aanmaken of een open herplan-taak overschrijven. Lezen of wissen kon er niet mee. Of het ooit misbruikt is, is niet onderzocht.

**Gedaan.** `sql/herplan_taak_maak_dicht.sql`, door Claude live gedraaid op 06-12 (migratie `herplan_taak_maak_dicht`): `revoke execute ... from public, anon, authenticated`. De planning roept de functie niet rechtstreeks aan; dat doen de triggers `trg_plan_projecten_herplan` en `trg_plan_fasen_herplan`, die als eigenaar draaien.

**Getest (06-12, in de live database, beide proeven teruggedraaid).**
- Rechten: `anon` nee, `authenticated` nee, `service_role` ja, `postgres` ja.
- Aanroep als `anon` en als `authenticated`: beide geweigerd.
- Trigger: `plan_start` van een project zonder fasen een week verschoven; de herplan-taak kwam (0 taken voor, 1 na).
- **Niet getest:** een verschoven startdatum in planning.html zelf. Dat doet Gian bij de eerstvolgende echte verschuiving: komt de taak bij Maud, dan is het goed.

**Let op bij herbouw.** Wordt de functie met `drop` en `create` opnieuw gemaakt, dan komen de standaardrechten terug en moet `sql/herplan_taak_maak_dicht.sql` opnieuw gedraaid worden. `create or replace` laat de rechten ongemoeid.

**Schema-exports.** `Kolommen.csv` en `FKS.csv` in de root zijn op 06-12 opnieuw uit de live database gemaakt: 965 kolommen in 83 tabellen en views (was 915 in 79), 52 sleutels binnen public (was 51). Erbij: de tabellen `fin_belasting_invoer`, `fin_belasting_tarieven`, `plan_taak_auto_gezien`, `taak_top5`; de kolommen `staart.optie_id`, `staart.optie_post`, `offerte_accorderingen.optiekeuze`, `optie_verwerkt_op`, `optie_afhandeling`, `plan_kennisgevingen.bevestiging_gezien_op`, `taken.vooraf_min`, `taken.vooraf_gemeld_voor`; de sleutel `taak_top5.taak_id → taken.crmtaskid`. Per tabel met een controlesom tegen de database vergeleken: geen verschil.

**Verder vastgesteld (06-12, gemeten).** Alle tabellen in public hebben rijbeveiliging aan. `sync_state`, `fin_belasting_invoer` en `fin_belasting_tarieven` hebben geen policy en zijn daarmee dicht voor de apps; alleen `service_role` komt erbij. Zes accounts in Auth, allemaal @ernes.nl. Geen dubbele automatische staartposten (er staat er nog geen enkele). Supabase-abonnement: Pro.

**Open.**
- Controle op gelekte wachtwoorden staat uit in Supabase Auth (melding van de adviseur). Gian zet hem aan in het dashboard. **Afgehandeld op 16-12-2026, zie de sectie van die dag.**
- De adviseur noemt nog 28 andere `security definer`-functies die `anon` mag uitvoeren. De meeste zijn triggerfuncties; `prullenbak_ouder_bestaat` laat een buitenstaander nagaan of een id in een tabel bestaat (geen inhoud). Per functie nalopen staat nog open. **Afgehandeld op 16-12-2026, zie de sectie van die dag.**

## 6 december 2026 — Yoobi wijkt af van de planning: taak voor Maud en knop in de planning (planning.html v0.32.0, planning_14)

**De regel (Gian 6-12-2026).** Staan start of eind van een project in Yoobi anders dan in onze planning, dan corrigeert Maud dat in Yoobi. De planning schrijft zelf niets naar Yoobi; dat blijft zo.

**Hoe het loopt.**

| Stap | Waar | Wat |
|---|---|---|
| 1 | `plan_projecten`, `plan_fasen`, `fin_werkvoorraad` | Opslaan in de planning of een nieuwe Yoobi-stand vuurt een trigger (`trg_plan_projecten_yoobi_sync`, `trg_plan_fasen_yoobi_sync`, `trg_fin_werkvoorraad_yoobi_sync`) |
| 2 | `herplan_sync_trg` → `herplan_sync(true)` | Vergelijkt en trekt de taken gelijk. Een fout geeft alleen een waarschuwing in de Postgres-log; het opslaan gaat door |
| 3 | `plan_yoobi_afwijkingen()` | De lijst: zichtbare projecten uit de laatste stand met een eigen datum, eind vandaag of later, waarvan start of eind afwijkt. Bij fasen: eerste start, laatste eind |
| 4 | `taken` | Eén open taak per project: bron `herplan`, kenmerk `start:<code>`, op naam van maud, gepland via `maud_maandag()` (maandag 13:30). Uniek door index `taken_herplan_open_uidx` |
| 5 | `planning.html` | Knop `⚠ N Yoobi` leest dezelfde functie via `sb.rpc` |

**Toestanden.** `open`: taak staat bij Maud. `nieuw`: wijkt af, de sync maakt de taak. `wacht`: Maud vinkte af ná de laatste Yoobi-stand en de datums in haar taak zijn de huidige; er komt geen nieuwe taak tot de volgende stand. Klopt het dan, dan staat het project niet meer in de lijst; klopt het niet, dan is het weer `nieuw` en komt de taak terug. Verschuift Gian het project opnieuw nadat Maud afvinkte, dan komt er meteen een nieuwe taak.

**Zo tel je het na.**

```sql
select toestand, count(*) from plan_yoobi_afwijkingen() group by 1;
select count(*) from taken where bron = 'herplan' and voltooid_op is null and status <> 'vervallen';
```

Het aantal open taken hoort gelijk te zijn aan `open` in de eerste telling. GEMETEN 6-12-2026 na de eerste run: 45 en 45, Yoobi-stand van 1-12-2026.

**Als het misgaat.**
- Er komen geen taken meer: kijk in de Postgres-log naar `herplan_sync_trg`. Met de hand draaien kan: `select herplan_sync(true);`.
- De knop toont `⚠ Yoobi ?`: de lijst kon niet geladen worden; de titel van de knop geeft de melding. Alleen een account met rol `alles` mag `fin_werkvoorraad` lezen.
- Alle taken vervallen tegelijk: dat kan alleen als bijna alle projecten uit de stand verdwenen zijn. Een helemaal lege stand wordt overgeslagen.
- Terug naar de oude werking (alleen bij een verschoven start): de vijf opdrachten onderaan `sql/claude_planning_14_yoobi_afwijking.sql`.

**Bewust niet gedaan.** Zelf naar Yoobi schrijven. Afgelopen en verborgen projecten meenemen. Een regel voor de orderdatum: de taak zegt alleen dat de orderdata aangepast moeten worden.

**SQL-bestand.** `claude_planning_14_yoobi_afwijking.sql`. Het staat op GitHub in de hoofdmap (gemeten 6-12-2026); de andere SQL-bestanden staan in `sql/`.

**Open.** De oude functies `herplan_taak_maak`, `plan_projecten_herplan` en `plan_fasen_herplan` staan er nog, ongebruikt. De toestand `wacht` is nog niet in echt gebruik voorgekomen. In hoofdstuk 1 staat nog "een verschoven datum zet Gian zelf in Yoobi"; dat is nu: Maud, via de taak.

## Ook op 6 december 2026: offertereserveringen op het planbord (planning.html v0.33.0, planning_15)

Stap 2 van het ontwerp `claude/Ontwerp_Periodereservering_offerte.md` (projectkennis). Stap 1 (de calculatie schrijft de reservering) en stap 3 (akkoordpagina en taak bij een laat akkoord) zijn nog niet gebouwd.

**Wat het is.** Bij een offerte zegt Gian de klant een week of maand toe die 14 dagen wordt vrijgehouden. Die toezegging staat als eigen rij op het planbord, met de uren van het werk, en telt mee in een telling per week en per maand (gepland, offertes, vrij). Zo is te zien hoeveel uren er nog in lopende offertes zitten. Besluiten Gian 3-12 en 6-12-2026.

**Waar het staat.**

| Onderdeel | Plek |
|---|---|
| De reserveringen | tabel `plan_reserveringen`; rijbeveiliging aan, policy `plan_reserveringen_authenticated_alles` (ingelogd: alles), anon niets |
| Wat nu geldt | view `plan_reserveringen_actief` (`security_invoker`); leest ook `calculaties.status` en `offerte_accorderingen` |
| Het bord | `planning.html` v0.33.0: rij per reservering, telregels *Per week* en *Per maand* onderaan, kaart *Offertes gereserveerd* rechts, handleiding sectie 18 |
| SQL-bestand | `sql/claude_planning_15_reserveringen.sql`, live gedraaid op 6-12-2026 via de Supabase-koppeling (`execute_sql`, dus niet in `supabase_migrations`) |
| Test | `test_reserveringen_v0.33.0.py` (Playwright, 71 controles) |

**Wie schrijft wat.** Sinds index.html v4.133.0 (6-12-2026, zie de sectie hieronder) zet de database een rij zodra een offerte met een reservering voor het eerst gemaild is. De planning leest alleen de view en zet bij *weg* de kolommen `weggehaald_op`, `weggehaald_door` en `weggehaald_reden`. Er is geen cronjob, geen trigger behalve `plan_reserveringen_set_updated_at`, en geen Edge Function: of een reservering nog geldt wordt bij elke lezing uitgerekend.

**Regels (in de view).**
- `vervalt_op` is sinds v4.133.0 de offertedatum plus 14 dagen (bij de vier proefrijen: de verzenddatum plus 14) en verandert daarna niet, ook niet bij een V2 of een langere geldigheid van de offerte.
- Niet meer op het bord: weggehaald; calculatie op `verloren`; de laatste reactie via de accordeerlink is `afgekeurd`; de vervaldatum is voorbij zonder akkoord; het akkoord kwam ná de vervaldatum.
- Wel, met toestand `akkoord`: akkoord via de link op of vóór de vervaldatum, of een calculatie op `geaccepteerd` zonder akkoord via de link (dan is de datum onbekend).
- Alleen reacties op of na `verzonden_op` tellen; een afwijzing van een eerdere versie doet niet mee.

**Regels (in planning.html).**
- De uren landen op de eerstvolgende vrije dagen van de ploeg binnen de periode, vanaf vandaag; de oudste vervaldatum eerst. Wat niet past staat rood (*past niet*).
- Een reservering met akkoord verdwijnt zodra een project van dezelfde klant uren heeft die op of na het akkoord op het bord zijn gezet. Zelfde klant = Yoobi-relatienummer, of dezelfde projectnaam als de naam van de calculatie, of hetzelfde deel vóór de streep, of de klantnaam als heel woord in de Yoobi-klantnaam. GEMETEN 6-12-2026: die regels samen herkennen 39 van de 43 akkoorden van de laatste 75 dagen.
- *Vrij* = wat de ploeg kan werken, min vrije en gesloten dagen, min gepland, min offertes; geteld vanaf vandaag.

**Zo tel je het na.**

```sql
select klant, soort, van, tot, uren, vervalt_op, toestand, akkoord_datum from plan_reserveringen_actief order by van;
select count(*) filter (where weggehaald_op is null) as lopend, count(*) as alles from plan_reserveringen;
```

GEMETEN 6-12-2026 na het draaien: vier rijen, alle `open`. Het zijn proefrijen (`aangemaakt_door` = `claude-proef 06-12-2026`) uit vier offertes van 1 t/m 3 december: Kollee (week 5 2027), Leclercq en VvE Leonard Stassenstraat 2-72 (juni 2027), VvE Mgr Schrijnenstraat 37-71 (maart 2027). Ze vervallen op 15, 16 en 17 december 2026.

**Als het misgaat.**
- De kaart zegt "Reserveringen konden niet geladen worden": de view ontbreekt of het account mag hem niet lezen. Het bord werkt dan verder zonder reserveringen. Draai `sql/claude_planning_15_reserveringen.sql` opnieuw; dat kan zonder risico.
- Een groene rij blijft staan terwijl het project al gepland is: de planning herkent de klant niet. Haal hem weg met *weg* in de kaart.
- Een reservering is te vroeg verdwenen: onderaan de kaart staat bij *Vervangen door de planning* door welk project. Terugzetten kan alleen in de database: `update plan_reserveringen set weggehaald_op = null, weggehaald_door = null, weggehaald_reden = null where id = '…';` (alleen nodig na *weg*; een reservering die door de planning vervangen is staat nog gewoon in de tabel).
- Helemaal weg: de twee opdrachten onderaan het SQL-bestand. De gegevens zijn dan ook weg; planning.html v0.33.0 werkt daarna gewoon, zonder reserveringen.

**Backup.** `plan_reserveringen` is een nieuwe tabel. VERMOEDEN: de nachtelijke dump neemt hem vanzelf mee, zoals bij `plan_middelen` op 8 september 2026 is vastgesteld (de dump kiest zijn tabellen niet uit een vaste lijst). Niet gemeten; te controleren in de dump van 7-12-2026.

**Open.** Stap 3 van het ontwerp (stap 1 is gebouwd, zie hieronder). De proefrijen weghalen of laten verlopen zodra stap 1 er is. `Kolommen.csv` en `FKS.csv` kennen de nieuwe tabel nog niet; die worden bij de volgende schema-export vernieuwd.

## Ook op 6 december 2026: de calculatie reserveert een week of maand bij een offerte (index.html v4.133.0, accord_06, geen Edge Function)

Stap 1 van het ontwerp `claude/Ontwerp_Periodereservering_offerte.md` (projectkennis). Stap 2 is de sectie hierboven (planning.html v0.33.0). Stap 3 (akkoordpagina en taak bij een laat akkoord) is nog niet gebouwd.

**Wat het is.** Bij Offerte-instellingen kiest Gian een week of maand en de uren. De offerte krijgt de zin "Wij reserveren … voor u tot en met …" en de periode komt als strook in de planning zodra de offerte gemaild is.

**De keten, van keuze tot strook.**

| Stap | Wat er gebeurt | Waar |
|---|---|---|
| 1 | Keuze in het vak *Periode reserveren* | `calculaties.offerte_config.reservering` = `{ soort, van, uren }`; `uren` leeg = uit de calculatie |
| 2 | De zin in het document, datum = offertedatum + 14 dagen | `index.html`: `_resvZin`, `RESV_DAGEN`, `RESV_ZIN_SLOT`; in `_bouwOfferteDocHtml`, `_bouwOfferteDocDef`, het voorbeeld en de leescontrole |
| 3 | Bij het maken van de accordeerlink gaat de reservering mee | kolom `offerte_accorderingen.reservering` (jsonb): `{ v, soort, van, tot, uren, vervalt_op, door }` |
| 4 | `offerte-verzenden` mailt en zet `gemaild_op`; `trg_eerst_gemaild_op` zet `eerst_gemaild_op` | Edge Function `offerte-verzenden` (ongewijzigd, functieversie 38), ook via `offerte-wachtrij` |
| 5 | De trigger zet één rij in `plan_reserveringen` | `trg_reservering_bij_verzenden`, functie `fn_reservering_bij_verzenden` |
| 6 | Het bord toont de strook | `planning.html` v0.33.0 via de view `plan_reserveringen_actief` (ongewijzigd) |

De app schrijft `plan_reserveringen` zelf niet. Ze leest de tabel wel (`_resvLaden`): staat er een rij voor de calculatie, dan ligt de reservering vast.

**Regels in de trigger.** Alleen offertelinks (calculatie gevuld, geen onderhoudsplan, geen oplevering). Alleen bij de eerste mail van die link. Eén rij per calculatie, voor altijd: staat er al een (lopend, verlopen of weggehaald), dan komt er niets bij; een V2 of opnieuw mailen verandert de reservering dus niet. `verzonden_op` = de dag van de mail in onze tijd. Is `vervalt_op` op die dag al voorbij, dan komt er geen rij. Elke fout wordt gevangen en als waarschuwing in het Postgres-logboek gezet (zoek op `fn_reservering_bij_verzenden`); het verzendstempel komt er altijd.

**Regels in de app.**
- Geen link bij een gekozen periode als: het blok Planning uit staat, er geen uren zijn, de periode in het verleden ligt, de datum "tot en met" voorbij is, of de stand in de planning niet te lezen is. De reden staat in het venster en in de controle.
- Na de eerste mail: velden dicht, elk nieuw document toont de periode en datum van de rij. Datum voorbij of rij weggehaald: de zin staat niet meer in een nieuw document. Uitzondering: calculatie op `geaccepteerd` en een akkoord op een link met een reservering.
- Dupliceren neemt de keuze niet mee.

**Afwijking van het ontwerp, besluit Gian 6-12-2026.** `vervalt_op` is de offertedatum plus 14 dagen, niet de verzenddatum plus 14. Reden, GEMETEN 6-12-2026: de PDF met de datum wordt gemaakt bij het maken van de link, en van 83 gemailde links in 90 dagen gingen er 5 op een andere dag weg; 3 gingen via later versturen.

**Zo tel je het na.**

```sql
-- links die een periode beloven, en of de strook er staat
select a.aangemaakt_op::date as link, a.eerst_gemaild_op::date as gemaild, a.reservering->>'soort' as soort,
       a.reservering->>'van' as van, a.reservering->>'vervalt_op' as vervalt, c.naam,
       exists (select 1 from plan_reserveringen r where r.calculatie_id = a.calculatie_id) as in_planning
  from offerte_accorderingen a join calculaties c on c.id = a.calculatie_id
 where a.reservering is not null order by a.aangemaakt_op desc;
-- de trigger staat aan
select tgname, tgenabled from pg_trigger where tgrelid = 'public.offerte_accorderingen'::regclass and not tgisinternal;
```

GEMETEN 6-12-2026 na het draaien: kolom aanwezig (jsonb, leeg toegestaan); drie triggers op de tabel, alle aan (`offerte_accorderingen_prullenbak`, `trg_eerst_gemaild_op`, `trg_reservering_bij_verzenden`); 0 links met een reservering; de vier proefrijen in `plan_reserveringen` ongewijzigd.

**Als het misgaat.**
- Gemaild, maar geen strook: kijk met de eerste query of `in_planning` onwaar is. Oorzaken: de datum was bij het mailen al voorbij; er stond voor die calculatie al een rij (ook een weggehaalde of een proefrij); of een fout, dan staat er een waarschuwing in het Postgres-logboek. Met de hand alsnog zetten: één `insert` in `plan_reserveringen` met de waarden van de link (`soort`, `van`, `tot`, `uren`, `vervalt_op`), `verzonden_op` = de dag van de mail, `klant` en `omschrijving` van de calculatie.
- Het vak zegt dat er niet gelezen kon worden of er al een reservering staat: het account mag `plan_reserveringen` niet lezen of de kolom `reservering` ontbreekt. De app maakt dan geen link voor een offerte met een reservering; offertes zonder reservering werken gewoon. Draai `sql/accord_06_reservering.sql` opnieuw; dat kan zonder risico.
- Een verkeerde periode is de deur uit: de rij in `plan_reserveringen` aanpassen in de database (`van`, `tot`, `soort`, `uren`), of in de planning *weg*. De PDF bij de klant verandert daar niet door.
- Terug naar v4.132.2: kan zonder de database aan te raken. De trigger doet dan niets, want er komen geen links met een reservering meer bij. De keuze in `offerte_config.reservering` blijft staan en wordt door v4.132.2 genegeerd.
- De trigger weg: de twee opdrachten bovenin het SQL-bestand, onder *Terugdraaien*.

**Herbouwen (4.8).** Volgorde: eerst `claude_planning_15_reserveringen.sql` (de tabel), dan `accord_06_reservering.sql`; het tweede bestand stopt als de tabel ontbreekt. De trigger heeft `trg_eerst_gemaild_op` nodig; het bestand controleert dat. VERMOEDEN: `schema_dump()` neemt de kolom, de functie en de trigger vanzelf mee, zoals bij eerdere triggers; te controleren in de dump van 7-12-2026.

**SQL-bestand.** `sql/accord_06_reservering.sql`, live gezet op 6-12-2026 via de Supabase-koppeling als migratie `accord_06_reservering` (staat dus wel in `supabase_migrations`).

**Getest.** `test_reservering_v4.133.0.py` (Playwright, 107 controles, met een tegenproef van zes) en 16 gevallen op een lokale Postgres 16. **Niet getest:** in de echte browser met een echte mail; dat doet Gian met een proefofferte naar zijn eigen adres. Later versturen via de wachtrij is niet echt gedraaid.

**Open.** Stap 3 van het ontwerp. Eén reservering per calculatie voor altijd: een nieuwe periode na een verlopen reservering kan nu alleen via een kopie van de calculatie of in de database. `Kolommen.csv` kent de nieuwe kolom nog niet.

---

## Wat er op 8 december 2026 gedaan is: de taak Offerte uitbrengen op de dag na de opname (SQL offerte_uitbreng_moment_v2, geen app-versie)

**Wat het is.** De taak "Offerte uitbrengen · projectnaam" voor Gian stond sinds 22 november 2026 op de eerstvolgende maandag na de opname om 13:30. Gian, 8-12-2026: hij wil een uit te brengen offerte meteen in de Takenapp zien, "doe maar vanaf een dag na de opname". Alleen de hulpfunctie `offerte_uitbreng_moment` in de database is gewijzigd; `offerte_taken_sync`, `index.html` en `taken.html` niet.

**De regel.**

| Situatie | Taak staat op |
|---|---|
| Opnamedatum ingevuld | de dag na de opname, 08:00 (elke weekdag hetzelfde; de uitzondering voor maandag is vervallen) |
| Geen opnamedatum, wel een deadline | deadline min 3 dagen, 09:00 (ongewijzigd) |
| Geen van beide | geen taak (ongewijzigd) |
| Het berekende moment ligt in het verleden | vandaag, op hetzelfde uur (ongewijzigd, zit in `offerte_taken_sync`) |

De dag is de keuze van Gian. Het tijdstip 08:00 komt uit het voorstel van dezelfde dag (toen nog voor de opnamedag zelf), dat hij met "doe maar" overnam; over het tijdstip zelf heeft hij zich niet apart uitgesproken. De taak piept, zoals voorheen.

**Waar het staat.**

| Onderdeel | Plek |
|---|---|
| Het moment uitrekenen | functie `offerte_uitbreng_moment(opname, deadline)`, v2 |
| SQL-bestand | `sql/offerte_uitbreng_moment_v2.sql`, live gedraaid op 8-12-2026 via de Supabase-koppeling (`apply_migration`, versie `20261208145353`, naam `offerte_uitbreng_moment_v2`) |
| Terug naar de maandagregel | `sql/offerte_taken_sync_v4.sql` opnieuw draaien; dat zet de hulpfunctie en de triggerfunctie terug op de stand van 22 november |

**Bestaande taken, eenmalig verplaatst.** Los van het bestand, via de Supabase-koppeling. Alleen open uitbreng-taken van een calculatie in afspraak, concept of gereed, met een opnamedatum, die nog in de toekomst stonden. GEMETEN in het antwoord van de opdracht zelf, 6 taken:

| Taak | Opname | Stond op | Staat nu op |
|---|---|---|---|
| Trost · Binnenwerk | 8-12 | 14-12 13:30 | 9-12 08:00 |
| Golob · Binnenwerk | 12-12 | 14-12 13:30 | 13-12 08:00 |
| Starmans · Buitenwerk | 12-12 | 14-12 13:30 | 13-12 08:00 |
| Wrzesniewska · Binnenwerk | 16-12 | 21-12 13:30 | 17-12 08:00 |
| Scheepers · Binnen- en buitenwerk | 2-12 | 13-12 09:00 (oude deadlineregel) | 8-12 08:00 (vandaag) |
| Brassé · Binnen- en buitenwerk | 5-12 | 16-12 09:00 (oude deadlineregel) | 8-12 08:00 (vandaag) |

Bij alle zes is `piep_op` gelijk aan `gepland_op` in Nederlandse tijd (07:00 UTC) en zijn `mail_op` en `push_op` leeggemaakt. Niet aangeraakt: Kindermann en Hubbers-Boumans (stonden al over datum en dus al in beeld) en Steijvers Italielaan (geen opnamedatum, deadlineregel).

**Hoeveel uitbreng-taken er echt open staan.** GEMETEN 8-12-2026: 97 uitbreng-taken hebben `status` actueel, maar 88 daarvan hebben een gevulde `voltooid_op` en zijn dus afgevinkt (48 geaccepteerd, 18 verzonden, 18 verloren, 1 planbasis, 3 waarvan de calculatie niet meer bestaat). Er stonden 9 taken werkelijk open, alle 9 bij een calculatie in afspraak of concept. Les: bij taken zegt `status = 'actueel'` niets over open of dicht; blok C van `offerte_taken_sync` vult bij verzenden alleen `voltooid_op`. Open is `voltooid_op is null and status = 'actueel'`. In deze sessie is dat eerst verkeerd geteld (97 open, 89 over datum) en daarna rechtgezet; er is niets afgevinkt.

**Getest.**
- Live, na het uitrollen, de functie zelf: opname za 5-12 geeft zo 6-12 08:00; zo 6-12 (met deadline) geeft ma 7-12 08:00, de opname gaat dus voor de deadline; ma 7-12 geeft di 8-12 08:00; 31-12-2026 geeft 1-1-2027 08:00; 30-6-2027 geeft 1-7-2027 08:00; 28-2-2028 geeft 29-2-2028 08:00; alleen deadline 14-12 geeft 11-12 09:00; geen van beide geeft niets. 8 van 8 goed.
- Live: de md5 van `offerte_taken_sync` is nog `0eac4b817fbe3cbfdec8d45bae55219b`, gelijk aan 22 en 29 november; de triggerfunctie is dus niet geraakt. `offerte_uitbreng_moment` heeft nu md5 `b1ae3582847dbc57e5d9047bc9425a54`.
- Live: de enige functie in `public` die `offerte_uitbreng_moment` aanroept is `offerte_taken_sync`.
- Niet lokaal getest: in deze sessie was geen lokale Postgres beschikbaar. De wijziging is een rekenregel van één regel in een functie zonder bijwerkingen.
- Niet getest in gebruik: een nieuwe opnamedatum invullen in de calculatie en zien dat de taak de dag erna om 08:00 in de Takenapp staat en piept. Of de twee taken die op vandaag 08:00 zijn gezet (een tijdstip dat al voorbij was) nog een melding geven, is niet nagekeken.

**Bekende grenzen.**
- De taak piept om 08:00, ook op zondag en op feestdagen. Er is geen feestdagenkalender in de database.
- De toelichting bij de maandagregel in de sectie van 22 november ("op hetzelfde tijdstip als de maandagtaken van Maud") geldt niet meer; de maandagtaken van Maud zelf (blok C en D) zijn niet gewijzigd.
- Een taak die met de hand is verzet, gaat bij een andere opnamedatum naar de dag na de nieuwe opname (ongewijzigd gedrag van v4).

---

## Wat er op 11 december 2026 gedaan is: de tekst bij Werkzaamheden uit de calculatie, een klantzin per bewerking (index.html v4.134.0 en v4.134.1, SQL klantzin_01, geen Edge Function)

Bouw van het ontwerp `claude/Ontwerp_Klanttekst_bewerkingen.md` (projectkennis, 9-12-2026). Keuzes van Gian van 9 en 11 december staan in het ontwerp en in de CHANGELOG bij v4.134.0.

**Wat het is.** Elke bewerking heeft een zin voor de klant. In een offerte kan het blok Werkzaamheden de keuze *Uit de calculatie* krijgen; de app stelt de tekst dan zelf samen uit de regels en percentages van de calculatie. Zonder die keuze verandert er niets aan een offerte.

**Waar het staat.**

| Onderdeel | Plek |
|---|---|
| De zinnen | tabel `bewerkingen`: `klantzin` (hele zin, begint met Wij), `klantzin_waar_nodig` (zinsdeel, werkwoord voorop), `klantzin_dekt` (id van de hulpbewerking waarvan deze zin het werk ook noemt) |
| Beheren | tabblad Bewerkingen, vinkje *Klantzinnen tonen*; opslaan per veld met `updBewKlant` (schrijft alleen die ene kolom) |
| De keuze in een offerte | `calculaties.offerte_config.secties.werkzaamheden.blokken[]`: een blok met `variantId` = `__uit_calculatie__` (`OFF_VARIANT_CALC`) |
| Een met de hand aangepaste tekst | hetzelfde blok: `tekst` = de eigen tekst, `basis` = de samengestelde tekst van het moment van aanpassen |
| De samensteller | `index.html`: `_wkcSamenstellen` (hele tekst), `_wkcRegel` en `_wkcAlinea` (één regel), `_wkcBasisRegels` (welke regels), `_wkcStand` en `_wkcMeldingen` (stand en aandachtspunten) |
| In het document | `_offBlokTekst` geeft voor zo'n blok de samengestelde tekst; `_bouwOfferteDocHtml` en `_bouwOfferteDocDef` zetten de kopjes vet (`_wkcDocHtml`, `_wkcDocContent`); het voorbeeld, de leescontrole en Craft krijgen dezelfde tekst via `_offBlokTekst` |

**De regels van de samensteller.**

| Percentage van de bewerking | In de tekst |
|---|---|
| 0 | de zin vervalt |
| tussen 0 en 100 | de vorm "waar nodig"; opeenvolgende vormen worden één zin van hooguit vier delen (`WKC_MAX_WN`) |
| 100 of meer | de hele zin; opeenvolgende zinnen worden aaneengeregen, hooguit drie per zin (`WKC_MAX_PER_ZIN`) |
| beide zinnen leeg | de bewerking wordt nooit genoemd; de interne naam komt nooit in de tekst |

Dezelfde zin twee keer direct na elkaar wordt "twee lagen". Een zin waar al "en" in staat, of die niet met Wij begint, blijft een eigen zin. Regels met precies dezelfde tekst staan onder één kopje: het onderdeel met daarachter de naam van de regel of regels (`Voorgevel: Gevelvlakken`; sinds v4.134.1 altijd, zie verderop), en de hoofdgroep ervoor als de onderdeelnaam vaker voorkomt. De tekst beschrijft de basisuitvoering: dezelfde regels als de prijstabel, zonder optieregels en zonder delen die als optie worden aangeboden.

**Niets wordt vastgelegd tot Gian de tekst aanpast.** De tekst wordt bij elk gebruik opnieuw samengesteld uit de percentages en de klantzinnen van dat moment. De klantzin wordt opgezocht in de bibliotheek, op `bewerkingId` van de regelstap; in `calc_regel_stappen` staat hij niet. Het vaste exemplaar is de PDF van de accordeerlink. Gevolg: wijzigt Gian een klantzin, dan verandert die zin in elke offerte met het blok die daarna opnieuw als document wordt gemaakt, ook een al verstuurde. Zo werken de bibliotheekteksten van het Offerte-blok ook (besluit Gian 11-12-2026).

**Zo tel je het na.**

```sql
-- hoeveel bewerkingen hebben een klantzin, en wijst elke verwijzing naar een bewerking zonder eigen zin
select count(*) filter (where klantzin is not null) as met_zin,
       count(*) filter (where klantzin_waar_nodig is not null) as met_waar_nodig,
       count(*) filter (where klantzin_dekt is not null) as verwijzingen
  from bewerkingen;
-- bewerkingen in een verfsysteem zonder zin die ook door geen andere zin genoemd worden (hoort 0 te zijn)
select b.naam, b.eenheid from bewerkingen b
 where b.klantzin is null
   and exists (select 1 from verfsysteem_stappen s where s.bewerking_id = b.id)
   and not exists (select 1 from bewerkingen h where h.klantzin_dekt = b.id);
-- welke offertes gebruiken het blok, en is de tekst daar met de hand aangepast
select c.naam, c.status, (b.blok->>'tekst') is not null as aangepast
  from calculaties c, jsonb_array_elements(c.offerte_config->'secties'->'werkzaamheden'->'blokken') b(blok)
 where b.blok->>'variantId' = '__uit_calculatie__';
```

GEMETEN 11-12-2026 na het draaien: 85 bewerkingen met een zin, 85 met de vorm "waar nodig", 9 verwijzingen; de tweede query geeft 0 rijen; nog geen offerte gebruikt het blok.

**Als het misgaat.**
- De tekst in een offerte is leeg of mist een bewerking: de knop Controleer noemt de bewerking zonder klantzin bij naam. Vul de zin in bij Bewerkingen (Klantzinnen tonen). Is de bewerking uit de bibliotheek verwijderd, dan staat er "staat niet meer bij de bewerkingen": koppel in de regel een bestaande bewerking.
- "Klantzin opslaan mislukt": de drie kolommen ontbreken of het account mag `bewerkingen` niet schrijven. De app zet de oude zin terug in het scherm. Draai `sql/klantzin_01_bewerkingen.sql` opnieuw; dat kan zonder risico en vult niets opnieuw zolang er al zinnen staan.
- De zinnen zijn weg of door elkaar: de startvulling staat in het SQL-bestand, maar draait alleen als nog geen enkele bewerking een klantzin heeft. Volledig terug naar de start: eerst `update bewerkingen set klantzin = null, klantzin_waar_nodig = null, klantzin_dekt = null;` en dan het bestand draaien. Dat gooit alles weg wat Gian daarna heeft aangepast.
- Een verkeerde tekst is de deur uit: de PDF bij de klant verandert niet meer. In de calculatie de tekst aanpassen of de klantzin verbeteren en een nieuwe versie sturen.
- Terug naar v4.133.0: kan zonder de database aan te raken. v4.133.0 kent de keuze niet: een blok met `__uit_calculatie__` toont dan geen tekst in het document, en de keuzelijst staat op "kies tekst". De keuze blijft in `offerte_config` staan en werkt weer zodra v4.134.0 terug is. De kolommen op `bewerkingen` leest en schrijft v4.133.0 niet.
- De kolommen weg: de drie opdrachten bovenin het SQL-bestand, onder *Terugdraaien*. De zinnen zijn dan weg.

**Herbouwen (4.8).** `sql/klantzin_01_bewerkingen.sql` na het aanmaken van `bewerkingen`. De startvulling zoekt de bewerkingen op het begin van hun id (8 tekens): in een herbouwde database met de oude id's vult ze alles, met nieuwe id's vult ze niets en meldt ze het aantal dat ze oversloeg. VERMOEDEN: een gewone back-up van `bewerkingen` neemt de drie kolommen vanzelf mee; te controleren bij de eerstvolgende hersteltest.

**SQL-bestand.** `sql/klantzin_01_bewerkingen.sql`, live gezet op 11-12-2026 via de Supabase-koppeling als migratie `klantzin_01_bewerkingen` (versie `20261211175807`). De md5 van alle zinnen in de database was na het draaien `f1fabad43a72e2c50c766df9eeb9584b`, gelijk aan de lijst die Gian heeft nagelopen.

**Getest.** `test_klanttekst_v4.134.0.py` (Playwright, 147 controles, met een tegenproef van 21) en 26 controles op een lokale Postgres 16. De samensteller is ook gedraaid op alle 49 verfsystemen (lijst in de sheet *Concept klantzinnen bewerkingen*, tabblad *49 systemen*) en op de structuur van drie echte calculaties. **Niet getest:** in de echte browser met de echte database; dat doet Gian met een echte calculatie. De leescontrole en Craft met de nieuwe tekst zijn niet gedraaid.

**Ook op 11 december, in de bibliotheek.** De eerste stap van het verfsysteem `Plafond glad stucwerk` was reinigen onder hoge druk; dat doet Ernes binnen niet. Op het ja van Gian is die stap 's avonds vervangen door `Reinigen` (Algemeen, m²): één rij in `verfsysteem_stappen`, via de Supabase-koppeling. Het systeem rekent daar nu 5 minuten per m² in plaats van 10. Bestaande calculaties houden hun eigen stappen (15 regels hebben de hogedrukstap nog, GEMETEN).

**v4.134.1, dezelfde avond: de regelnaam altijd in het kopje.** Bij zijn eerste proef in de echte app zag Gian dat de tekst alleen het onderdeel noemde (`Voorgevel`) en niet wat er geschilderd wordt (`Gevelvlakken`). In zijn calculaties is het onderdeel de plek en de regel het bouwdeel (GEMETEN in vier calculaties). Sinds v4.134.1 staat de regelnaam altijd achter het onderdeel; hoe namen en onderdelen worden samengevoegd staat in de CHANGELOG. Alleen `_wkcSamenstellen` is gewijzigd, geen database. Test: `test_klanttekst_v4.134.1.py` (154 controles, tegenproef van 27). De test van v4.134.0 verwacht de oude kopjes en hoort niet meer bij de live versie. De sectie Onderdelen is niet gewijzigd: wie het blok gebruikt kan haar per offerte uitzetten met het vinkje. **Niet getest:** in de echte browser.

**Open.** `Balkon onderkant` en `Balkon onderkanten` hebben twee stappen zonder bewerking. `Behangwerk` onder Steenachtig binnen eindigt op inlijmen. De handleiding van de vraagbaak, `Kolommen.csv` en de datadictionary kennen de drie kolommen nog niet. Een regel zonder verfsysteem of zonder hoeveelheid staat niet in de samengestelde tekst en de Controleer-knop meldt dat niet. Dezelfde bewerking eerst gedeeltelijk en dan volledig geeft twee bijna gelijke zinnen achter elkaar. `klantzin_01_bewerkingen.sql` staat in de hoofdmap van de repo in plaats van in `sql/`.

## Wat er op 12 december 2026 gedaan is: het optievenster kiest een systeem zoals bij wisselen, en ⧉ neemt opties mee (index.html v4.135.0, geen SQL, geen Edge Function)

Bouw van het ontwerp `claude/Ontwerp_Optievenster_en_opties_kopieren.md` (projectkennis, 12-12-2026). Keuzes van Gian van die avond: A1, B2 en de naam onder C. Details en testuitslag staan in de CHANGELOG bij v4.135.0.

**Wat het is.** Vier dingen aan de opties voor de klant, zonder iets aan het rekenen of aan de database te veranderen.

| Onderdeel | Hoe het nu werkt | Plek in de code |
|---|---|---|
| Het andere verfsysteem kiezen | Dezelfde keuzelijst als bij Verfsysteem wisselen, in het optievenster zelf: zoeken, binnen of buiten naar de naam van de hoofdgroep, alleen de eenheid van de regel, prijs per systeem. Niets is vooraf gekozen. | `_optSysLocatie`, `_optSysKeuze`, `_optSysLijstHtml`, `optSysTeken`, `optSysKies`; de keuze staat in `_optMaakCtx.sysId` |
| De naam van de optieregel | Een alternatief heet naar de titel van zijn optie. | `optMaakBevestig` |
| "Geldt voor" | Bij een alternatief de naam van de basisregel (wat er vervangen wordt); is die leeg, dan die van de optieregel. | `_optWaar` |
| De tweede soort | Heet op het scherm "Zelfde systeem, andere uitvoering". In de code blijft de waarde `kopie`; in `offerte_config.opties[].soort` staat net als voorheen `vervang`. | `optOpenMaak`, `_optRegelKnopHtml`, `renderOptiesBlok` |
| ⧉ Regels kopiëren | Neemt optieregels mee. Per doelonderdeel komt er per optie uit de bron een nieuwe optie in `offerte_config.opties` met dezelfde titel, omschrijving en soort; het alternatief krijgt `alternatief_voor` = de kopie van zijn basisregel. | `_kopieerOptiePlan`, `_kopieerOptieInfoHtml`, `executeKopieerRegels` |

**Volgorde van schrijven bij ⧉ met opties.** Eerst de nieuwe opties in `calculaties.offerte_config` (één gerichte schrijfronde, met telling), dan per doel de regels en hun bewerkingen. Lukt de eerste stap niet, dan wordt er niets gekopieerd. Komt bij een optieregel de koppeling niet terug uit de database, dan wordt die regel weer verwijderd. Een nieuwe optie die geen regel heeft gekregen wordt in een tweede schrijfronde weer uit `offerte_config` gehaald. Tijdens het kopiëren met opties staat `_optBezig` aan.

**Grenzen.** Hooguit acht opties per offerte (`OPT_MAX`); past de kopie daar niet in, dan kopieert ⧉ niets. Geen optie binnen een keuze: naar een onderdeel of hoofdgroep die zelf een keuze is gaan alleen de gewone regels. Bij een vergrendelde offerte of een vastgelegde keuze gaan optieregels niet mee. Posten bij een optie en meetstaatkoppelingen gaan nooit mee. Met het vinkje in het venster uit werkt ⧉ zoals in v4.134.1.

**Als het misgaat.**
- Na ⧉ staat er een optie zonder regels in het blok Opties voor de klant: de opruimronde is mislukt (de melding zegt dat). Hef de lege optie op met de knop in het blok.
- Terug naar v4.134.1: kan zonder de database aan te raken. De opties en regels die v4.135.0 heeft gemaakt zijn gewone opties en optieregels; v4.134.1 leest ze. Alleen "Geldt voor" toont dan weer de naam van de optieregel.

**Edge Function.** `offerte-accord` (versie 45) is niet gewijzigd: het veld `waar` wordt in de app berekend en door de functie alleen doorgegeven (GEMETEN in de bron op 12-12-2026).

**Getest.** `test_optievenster_v4.135.0.js` (Node, 127 controles, met een tegenproef van 30), met v4.134.1 ernaast. **Niet getest:** in de echte browser met de echte database; dat doet Gian met een proef. `test_online_v4.131.2.js` is in deze sessie niet gedraaid.

**v4.135.1, dezelfde avond: de naam van de optieregel is de titel van de optie.** Bij zijn eerste proef zag Gian op de offerte twee keer "Glasweefsel" terwijl de optie renovlies was: de titel van de optie en de naam van de optieregel waren twee losse velden, en sinds v4.135.0 bereikte alleen de titel de klant. Sinds v4.135.1 zijn ze bij een optie "in plaats van" hetzelfde: `updReg` stuurt een naamswijziging van een alternatief naar `optRegelNaam`, `optZetVeld` doet dat voor een titelwijziging, en `_optNaamEnTitel` schrijft eerst de titel in `calculaties.offerte_config.opties[].titel` en dan `calc_regels.naam` van alle alternatieven van die optie (`_optAltRegels`). Leegmaken kan niet. Bij een hele regel als optie blijven naam en titel los. De app past bestaande opties niet vanzelf aan; de koppeling werkt vanaf de eerstvolgende wijziging. Staan naam en titel toch ongelijk (een regel die niet kon worden opgeslagen, of een offerte van vóór deze versie): vul de naam bij de optieregel opnieuw in. Getest met `test_optienaam_v4.135.1.js` (35 controles, tegenproef van 14); niet getest in de echte browser.

---

## Wat er op 12 december 2026 gedaan is: onderaannemers als lijst, meer bedrijven per vakgebied (index.html v4.136.0, Edge Function onderaannemer-aanvraag versie 7, geen SQL)

Bouw van het ontwerp `claude/Ontwerp_Onderaannemers_lijst.md` (projectkennis, 12-12-2026). Aanleiding en besluiten van Gian van die avond staan in de CHANGELOG-entry van v4.136.0. Deze sectie vervangt, waar ze verschillen, de beschrijving in de sectie van 29 oktober 2026.

| Onderdeel | Stand na 12-12-2026 |
|---|---|
| `app_settings.data.onderaannemers` | nieuw: lijst `[{ id, vak, naam, email }]`, beheerd onder Instellingen, Onderaannemers. Ontstaat bij de eerste wijziging daar; tot dan leiden app en server de lijst af uit de oude velden, met id `oud-<vak>` |
| `app_settings.data.oaVakken` | nieuw: eigen vakgebieden `[{ key, label, werk }]`, sleutel begint met `x` |
| `app_settings.data.<vak>Email` / `<vak>Naam` | blijven staan, worden niet meer bijgewerkt; alleen nog gelezen zolang `onderaannemers` geen lijst is |
| Vaste vakgebieden | `steiger`, `timmer`, `glas`, `installatie`, `stuc` (nieuw). Staan op twee plekken die gelijk moeten blijven: `VAKGEBIEDEN` in index.html en `VAKGEBIEDEN` in de Edge Function |
| Edge Function `onderaannemer-aanvraag` versie 7 | `POST { calculatie_id, vakgebied, ontvanger_ids, tekst, fotos }`; zoekt de bedrijven zelf op en weigert id's van een ander vakgebied; per bedrijf een eigen mail via Resend met bcc administratie en de aanhef erboven; per mail een rij in `calculatie_aanvragen`; per aanroep één taak (bron `onderaannemer`, `bron_kenmerk` `<vak>-opvolging`); antwoord met `resultaten` per bedrijf. Zonder `ontvanger_ids` (app tot v4.135.0): het eerste bedrijf met geldig adres van dat vakgebied, zonder extra aanhef. Verify JWT aan. De bron staat niet in deze repo maar in `ernes-edge-functions` |
| index.html v4.136.0 | blok "AANVRAAG ONDERAANNEMER": `_oaVakken`, `_oaLijst`, `_oaBedrijvenVan`, `_oaRender`, `_oaVerstuur`, en het instellingendeel `_oaInstRender`, `oaInstBedrijfErbij` / `Wijzig` / `Weg`, `oaInstVakErbij` / `Weg` |
| `calculatie_aanvragen`, `taken` | ongewijzigd van opzet; bij meer bedrijven meer rijen met hetzelfde tijdstip, en één taak |

**Als het stukgaat.**
- Een vakgebied is in het venster niet te kiezen → er staat geen bedrijf met een geldig e-mailadres onder (Instellingen, Onderaannemers; een fout adres is rood).
- De melding zegt "de server draait nog de oude versie" → de Edge Function staat op versie 6 of ouder; versie 7 opnieuw uitrollen uit `ernes-edge-functions`.
- "staat niet (meer) in de lijst onderaannemers" → het bedrijf is op een ander apparaat weggehaald; pagina verversen.
- Eén bedrijf rood in de melding met "Resend …" → de verzenddienst weigerde die mail; het bedrijf blijft aangevinkt, nog een keer versturen. Logboek van de functie voor de reden.
- De lijst is leeg na een wijziging op een ander apparaat → de instellingen worden als één geheel opgeslagen en de laatste wint. De oude velden staan er nog; haal je `onderaannemers` uit `app_settings.data`, dan komt de steigerbouwer daaruit terug.
- Terug naar v4.135.1: kan zonder de database aan te raken; de oude velden zijn niet gewijzigd. Versie 7 van de functie bedient ook de oude app (tot en met v4.135.1).

**Getest.** `test_onderaannemers_v4.136.0.js` (Node, 80 controles, tegenproef 16); de Edge Function met `deno check` en 62 controles tegen een nagebootste database en verzenddienst (tegenproef 14); zes live aanroepen via pg_net die geen mail kunnen versturen (GEMETEN 12-12-2026, 21:10 uur). **Niet getest:** in de echte browser, en een echte mail naar een onderaannemer; dat doet Gian met een proef.

## Wat er op 12 december 2026 gedaan is: wagenpark, storing melden vervangt het aandachtspunt en er is een formulier voor de garage (wagenpark.html v0.2.0, SQL wagenpark_03_storingen, geen Edge Function)

Aanleiding en besluiten van Gian staan in de entry van v0.2.0 in `CHANGELOG_wagenpark.md`. Deze sectie vervangt, waar ze verschillen, wat de secties van 21 en 22 november 2026 over aandachtspunten zeggen.

| Onderdeel | Stand na 12-12-2026 |
|---|---|
| Begrip | een **storing** is een rij in `wp_aandachtspunten`. De tabel, de functies van bestand 01 en de kop "— Aandachtspunten voor de garage —" in de onderhoudstaak houden hun naam; alleen op het scherm heet het storing |
| `wp_aandachtspunten` | drie kolommen erbij: `km_stand` (integer, niet negatief), `urgentie` (`beurt` of `eerder`, standaard `beurt`, niet leeg) en `taak_id` (tekst, wijst naar `taken.crmtaskid`, zonder verwijssleutel, net als bij `wp_logboek`) |
| `wp_bijlagen` | kolom `aandachtspunt_id` erbij (verwijst naar `wp_aandachtspunten`, cascade) met index `wp_bijlagen_aandachtspunt_idx`, en de regel `wp_bijlagen_een_ouder`: een bijlage hoort bij een logboekregel of bij een storing, nooit bij beide |
| Pad in de bak `wagenpark` | foto bij een storing: `<voertuig>/storing-<storing-id>/<tijdstempel>_<naam>`. Valt onder de bestaande spiegelbackup van de bak |
| Trigger `wp_storing_taak` | before insert en before update of `urgentie`, `afgehandeld_op` op `wp_aandachtspunten`, `security definer`. Doet alleen iets bij een nieuwe rij of als urgentie of afhandeling echt verandert. `eerder` en open → taak voor Gian (`bron` `eigen`, `bron_kenmerk` `wagenpark-storing:<id>`, `bron_ref` de bus, onderwerp "Storing · bus · eerste regel", `piep` uit). Afgehandeld → de open taak wordt afgevinkt. Weer open → dezelfde taak gaat weer open; bestaat hij niet meer, dan komt er een nieuwe. Urgentie terug naar `beurt` → de open taak wordt verwijderd. Vangt zijn eigen fouten op: de storing wordt altijd opgeslagen, `taak_id` blijft dan leeg en er staat een WARNING in het Postgres-logboek |
| Trigger `wp_storing_taak_weg` | after delete op `wp_aandachtspunten` als `taak_id` gevuld is: de open taak verdwijnt, een afgevinkte blijft staan |
| Trigger `wp_storing_km_naar_voertuig` | after insert en after update of `km_stand`, `voertuig_id`: de bus krijgt de stand als die hoger is, met de datum van melden |
| Tabel `taken` | niet gewijzigd: geen kolom, geen trigger, geen policy. Er staan nog steeds precies twee wagenpark-triggers op (bestand 02) |
| Rijbeveiliging | ongewijzigd, het huismodel van 21-11-2026. De nieuwe kolommen vallen onder de bestaande regels; er is geen tabel bijgekomen |
| `wagenpark.html` v0.2.0 | `formPunt` (Storing melden), `formPuntWijzig`, `formPuntFoto`, `htmlPunten`, en het blok "Formulier voor de garage": `toonGarage`, `garagePrint`, `garageDeel`, `sluitGarage`. Pure functies `storingenOpVolgorde`, `storingMeta`, `busRegels`, `garageTekst` staan in het PUUR-blok. Het formulier is een laag `#garage` in de pagina; de afdrukopmaak (`@media print`) verbergt al het andere. Er wordt niets opgeslagen en niets verstuurd |
| SQL-bestand | `sql/wagenpark_03_storingen.sql`. Live gedraaid op 12-12-2026 om 23:30 uur door Claude via de Supabase-koppeling (`execute_sql`, dus niet in `supabase_migrations`), twee keer achter elkaar in één opdracht. GEMETEN direct daarna: acht controleregels GOED, de drie functies in de database zijn teken voor teken gelijk aan het bestand (md5 van de functietekst), de twee bestaande rijen hebben urgentie `beurt` en er is geen taak bijgekomen. Een eerste poging om 23:10 uur liep niet: de toestemmingsvraag van de koppeling bleef onbeantwoord. |
| Telling | GEMETEN op 12-12-2026 om 23:30 uur na die aanleg: 82 tabellen in `public`, 9 opslagbakken, 89 triggers op tabellen in `public`. |

**Bewuste grenzen.**
- De taak afvinken in de Takenapp handelt de storing niet af. De taak is "afspraak maken"; de storing verdwijnt pas van het formulier als hij bij een beurt is aangevinkt of is vervallen.
- De taak verwijderen in de Takenapp laat `taak_id` op de storing staan tot de eerstvolgende wijziging van urgentie of afhandeling; de pagina toont in die tussentijd geen "zonder taak".
- `Kolommen.csv` en `DATADICTIONARY_SchildersCalc.md` in de repo kennen de vier nieuwe kolommen nog niet.

**Als het stukgaat.**
- De pagina meldt "De database is nog niet bijgewerkt voor deze versie" → `sql/wagenpark_03_storingen.sql` is niet gedraaid. Draaien in Supabase Studio; de uitkomst is acht keer GOED.
- Een storing "moet eerder naar de garage" heeft het label "zonder taak" → de taak is niet gemaakt; reden in het Postgres-logboek, zoek op `wp_storing_taak`. De storing zelf is goed opgeslagen. Op *Wijzigen* de keuze even op "kan wachten" en weer terug zetten maakt een nieuwe taak.
- Het afdrukvenster opent niet → *Als tekst delen* gebruiken, of de pagina in Safari of Chrome openen in plaats van via het icoon op het beginscherm.
- Foto's ontbreken op het formulier ("Foto niet geladen") → de ondertekende link kon niet gemaakt worden; formulier sluiten en opnieuw openen.
- De koppeling met de Takenapp uitzetten zonder gegevens te verliezen: `alter table public.wp_aandachtspunten disable trigger wp_storing_taak;`
- Terug naar v0.1.0 van de pagina kan zonder de database aan te raken: de oude pagina leest de nieuwe kolommen niet en schrijft storingen met urgentie `beurt`. Foto's bij storingen zijn dan niet zichtbaar.
- Het bestand mag opnieuw gedraaid worden; het is idempotent en de zelftest (proefbus ZZ-TEST-97) draait zichzelf terug.

**Getest.** Zie de entry van v0.2.0 in `CHANGELOG_wagenpark.md`: 11 groepen pure functies, 56 controles in Chromium op telefoonbreedte met zes tegenproeven, en het SQL-bestand drie keer in een echte Postgres in het geheugen bovenop bestand 01 en 02. Tegen de echte database: de zelftest in het bestand (13 punten, proefbus ZZ-TEST-97, tegen de echte tabel `taken`) is twee keer geslaagd en teruggedraaid. **Niet getest:** op een echte iPhone en door een mens; dat doet Gian in echt gebruik.

## Wat er op 13 december 2026 gedaan is: tijd per calculatie meet alleen apptijd, zonder doortellen (index.html v4.137.0, SQL tijd_03_meting, geen Edge Function)

Aanleiding, metingen en besluiten van Gian staan in de entry van v4.137.0 in `CHANGELOG.md`. Deze sectie vervangt wat eerder over de tijdregistratie van v4.95.0 en v4.99.0 gold (elke stilte telt 10 minuten mee; iPad altijd Opname).

| Onderdeel | Stand na 13-12-2026 |
|---|---|
| Wat gemeten wordt | **apptijd**: de tijd tussen aanrakingen (`pointerdown`, `keydown`) in een geopende calculatie op de tabs Calculatie (met offerte, notities en foto's), Meetstaat en Onderhoudsplan. Niet: dashboard, lijst, instellingen, verfsystemen, materialen, offerteteksten, planning |
| Einde van een blok | de laatste aanraking. Er wordt niet doorgeteld. Eén aanraking zonder vervolg is een blok van nul (einde = begin) |
| `TIJD_STILTE_MS` | 5 minuten: een stilte tot en met 5 minuten tussen twee aanrakingen telt mee; een langere stilte telt niet en begint een nieuw blok. Aanname van 13-12-2026, niet gemeten |
| `TIJD_BEZOEK_MS` | 45 minuten: bepaalt alleen het label Opname of Uitwerking, voegt geen tijd toe |
| Opname of Uitwerking | `_tijdVoorzetStand`: (1) een tik op de knoppen geldt tot 45 minuten stilte aan die calculatie; (2) iMac en iPhone: Uitwerking; (3) iPad zonder eerdere opname bij die calculatie: Opname; (4) iPad met een aanraking in Opname hooguit 45 minuten geleden: Opname; (5) anders Uitwerking |
| `calculatie_tijd.meting` | nieuwe kolom (smallint, standaard 1, leeg toegestaan, regel `calculatie_tijd_meting_check`: 1 of 2). 1 of leeg = blok van vóór v4.137.0, einde = laatste aanraking + 10 minuten. 2 = einde = laatste aanraking |
| Oude blokken | staan ongewijzigd in de database. De app haalt bij het optellen 10 minuten van elk blok met meting 1 of leeg af (`_tijdCorrigeerBlokken`), behalve als een ander blok van dezelfde calculatie binnen 2 seconden na zijn einde begint (gesloten door een stand-wissel, had geen staart) |
| Wie zelf rekent in SQL | dezelfde regel toepassen: `case when meting = 2 or <door wissel gesloten> then einde - begin else greatest(einde - begin - interval '10 minutes', interval '0') end`. Zonder die correctie tel je oude en nieuwe blokken door elkaar |
| Laden | `_tijdLaadTotalen` haalt de blokken op in bladzijden van 1000, gesorteerd op `begin`, `id` |
| Op het apparaat bewaard | `verfcalc_tijdhand_<calculatie-id>` = `{ s, t }`, de laatste tik op de knoppen. `verfcalc_tijdstand_<id>` (v4.95.0) wordt niet meer gelezen en mag blijven staan |
| SQL-bestand | `sql/tijd_03_meting.sql`. Live gedraaid op 13-12-2026 om 22:09 uur door Claude via de Supabase-koppeling (`execute_sql`, dus niet in `supabase_migrations`). Idempotent |
| Telling | GEMETEN op 13-12-2026 om 22:09 uur: 607 blokken, alle meting 1; 82 tabellen in `public` (ongewijzigd, er is alleen een kolom bijgekomen); geen trigger, functie of policy erbij |

**Bewuste grenzen.** Het getal is apptijd en geen opnametijd: lopen, meten en praten bij de klant zonder de iPad aan te raken zit er niet in, reistijd ook niet. Een tweede bezoek bij de klant telt als Uitwerking tenzij er op Opname getikt wordt. De prullenbak zet een tijdblok van vóór 13-12-2026 terug met een lege `meting`; dat telt als oude meting en dat klopt. `Kolommen.csv` en `DATADICTIONARY_SchildersCalc.md` kennen de kolom nog niet.

**Als het stukgaat.**
- De tijden in de lijst zijn ineens veel lager dan vroeger → dat is de bedoeling: de staart van 10 minuten per blok telt niet meer mee.
- Er komt geen tijd meer bij → kijk in de browserconsole naar `[Tijdblok aanmaken] error`. Noemt de melding de kolom `meting`, dan is `sql/tijd_03_meting.sql` niet gedraaid; de app schrijft dan zonder de kolom en die blokken vallen 10 minuten te laag uit. Draai het bestand in Supabase Studio; de uitkomst is drie keer GOED.
- Op de iPad staat een opname onder Uitwerking → er zat meer dan 45 minuten stilte tussen, of het is een tweede bezoek. Tik op Opname; rechtzetten achteraf kan in de tabel (`update public.calculatie_tijd set stand = 'opname' where id = …`).
- Terug naar v4.136.0 kan zonder de database aan te raken. Blokken met meting 2 vallen in de oude telling korter uit dan de rest.

**Getest.** `test_tijd_v4.137.0.js` (Node, 62 controles, tegenproef op de module van v4.136.0 zakt op 16 punten) en het SQL-bestand twee keer in een lokale Postgres 16. Niet getest in een echte browser; dat doet Gian op de iPad en de iMac.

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

**Aangevuld op 17-12-2026.** Deze sectie stond sinds 16-12 als los bestand `SYSTEEM_sectie_2026-12-16_anon_dicht.md` in de repo en is op 17-12 hier ingevoegd; het losse bestand kan weg. Het punt onder "Niet getest" is afgehandeld: Gian meldde op 16-12-2026 dat *Yoobi ophalen* in de takenapp en de prullenbak in de calculatie-app allebei werken (bron: de notitie van de uploadtaak van 16-12 in de tabel `taken`).

## Wat er op 17 december 2026 gedaan is: de inleidende zin staat vanzelf boven de werkzaamheden uit de calculatie (index.html v4.138.0, geen SQL-bestand, geen Edge Function)

Aanleiding, besluit van Gian en de tests staan in de entry van v4.138.0 in `CHANGELOG.md`. Dit is een aanvulling op de sectie van 11 december 2026 (de tekst bij Werkzaamheden uit de calculatie).

| Onderdeel | Stand na 17-12-2026 |
|---|---|
| Wat de klant leest | Staat bij Werkzaamheden het blok *Uit de calculatie*, dan staat er direct boven dat blok één alinea met de inleidende zin. In het voorbeeld, het HTML-document, de PDF, de leescontrole en de tekst naar Craft |
| Waar de zin vandaan komt | tabel `offerte_teksten`, sectie `werkzaamheden`, naam `Inleiding bij Uit de calculatie` (`_wkcInleiding`). Aanpassen: tabblad Offerteteksten. GEMETEN op 17-12-2026: "Hieronder leest u per onderdeel welke werkzaamheden in onze prijs zijn opgenomen.", volgorde 5, standaard aangevinkt voor Particulier, VvE en Zakelijk |
| Tekst bestaat niet | de vaste zin in de app (`WKC_INLEIDING_VAST`, dezelfde zin) |
| Tekst is leeg | geen zin. Zo zet je hem uit, voor alle offertes |
| Wanneer niet | de zin staat al in de sectie (eigen blok, eigen tekst of de aangepaste tekst van het blok); het blok levert geen tekst op; er is geen blok *Uit de calculatie* |
| Opslag | niets. `_wkcMetInleiding(code, blokken)` voegt bij het tonen een los blok in; `offerte_config` van de calculatie verandert niet |
| Controleer | een blok met alleen de inleidende zin telt niet als "andere tekst naast de tekst uit de calculatie" (`_wkcIsInleidingBlok`) |
| Niet aangesloten | de brief bij een onderhoudsplan (`_ohpBriefBlokken`) en het Offerte-blok zelf (daar zie je de zin niet, in het voorbeeld wel) |

**Ook op 17 december 2026: klantzinnen gevelverf.** Door Claude via de Supabase-koppeling gewijzigd in `bewerkingen` (14:36 uur, teruggelezen), voor `Aanbrengen gevelverf`, `Aanbrengen gevelverf Alphaloxan` en `Aanbrengen gevelverf Keim Soldalan`: `klantzin` is "Wij werken af met een laag gevelverf." (was "Wij brengen een laag gevelverf aan."), `klantzin_waar_nodig` is "werken wij bij met gevelverf" (was "brengen wij een laag gevelverf aan"). Reden: dezelfde bewerking eerst gedeeltelijk en dan volledig gaf twee bijna gelijke zinnen achter elkaar. Zelfde formulering als de drie muurverf-bewerkingen sinds 13-12-2026.

**Bewuste grenzen.** De koppeling loopt via de naam van de bibliotheektekst: hernoemen maakt dat de app de vaste zin gebruikt en aanpassingen niet meer volgt, zonder melding. Verwijderen zet de zin niet uit (leegmaken wel). Uitzetten per offerte kan niet.

**Als het stukgaat.**
- De zin staat er niet → staat er wel een blok *Uit de calculatie* en levert dat tekst op? Is de bibliotheektekst leeg? Kijk in de browserconsole naar "Inleidende zin bij Werkzaamheden overgeslagen".
- De zin staat er dubbel → dan wijkt het ene exemplaar in woorden af van het andere (bijvoorbeeld een oude getypte versie). Haal het getypte blok weg.
- Er staat een andere zin dan in de bibliotheek → de bibliotheektekst is hernoemd; geef hem de naam `Inleiding bij Uit de calculatie` terug.
- Terug naar v4.137.0 kan zonder de database aan te raken.

**Getest.** `test_klanttekst_v4.138.0.py` (Playwright in Chrome, 166 controles, tegenproef op v4.137.0 zakt op 13 punten) en `test_inleiding_v4.138.0.js` (Node, 21 controles). Niet getest in de echte app met de echte database; dat doet Gian.


## Wat er op 18 december 2026 gedaan is: Yoobi wijkt af, Maud krijgt er een verzameltaak bij op maandag 15:30 (SQL claude_planning_16_yoobi_verzameltaak, geen app-wijziging, geen Edge Function)

**De regel (Gian 18-12-2026).** Staan er projecten in de lijst *Yoobi wijkt af van de planning*, dan krijgt Maud naast de losse taken per project (6-12-2026, planning_14) één verzameltaak met het onderwerp `Yoobi wijkt af van de planning` op de eerstvolgende maandag 15:30. De losse taken per project (maandag 13:30) blijven ongewijzigd.

**Hoe het loopt.** Dezelfde drie triggers als bij planning_14 roepen `herplan_sync_trg` aan. Die doet nu twee dingen na elkaar, elk in een eigen foutblok: eerst `herplan_sync(true)` (de losse taken, ongewijzigd), daarna `yoobi_verzameltaak_sync()`.

| Situatie | Wat `yoobi_verzameltaak_sync()` doet |
|---|---|
| Lijst heeft projecten (toestand `open` of `nieuw`; `wacht` telt niet mee), er staat nog geen open verzameltaak | Maakt de taak: bron `eigen`, kenmerk `yoobi-afwijking:<datum van die maandag>`, op naam van maud, maandag 15:30, met melding |
| Er staat al een open verzameltaak | Werkt alleen het aantal in de notitie bij. Ook een niet afgevinkte van een eerdere maandag blijft de enige; er komt geen tweede naast |
| Maud vinkte de verzameltaak van deze maandag al af | Niets tot na die maandag 15:30; daarna komt er bij de eerstvolgende wijziging of Yoobi-stand een voor de maandag erna, als de lijst dan nog projecten heeft |
| Lijst is leeg | Een open verzameltaak krijgt status `vervallen` |
| De laatste Yoobi-stand is helemaal leeg | Overgeslagen, net als bij `herplan_sync` |

**Wanneer hij loopt.** Alleen als een van de drie triggers vuurt: opslaan in de planning, of een nieuwe Yoobi-stand (dinsdagochtend of *Yoobi verversen*). Er is geen eigen cronjob. Gebeurt er een hele week niets, dan komt er die week ook geen nieuwe verzameltaak; in de praktijk vuurt de dinsdagstand hem.

**Zo tel je het na.**

```sql
select count(*) from plan_yoobi_afwijkingen() where toestand <> 'wacht';
select crmtaskid, gepland_op, status, bron_kenmerk, left(notitie, 30)
  from taken where bron_kenmerk like 'yoobi-afwijking:%' order by gepland_op desc;
```

Is het eerste getal groter dan 0, dan hoort er precies één rij te zijn zonder `voltooid_op` en met status `actueel`. GEMETEN 18-12-2026 na de eerste run: 17 projecten, één verzameltaak op 21-12-2026 15:30, 17 losse taken ongewijzigd.

**Als het misgaat.**
- Er komt geen verzameltaak: kijk in de Postgres-log naar `yoobi_verzameltaak_sync`. Met de hand draaien kan: `select yoobi_verzameltaak_sync();` (het antwoord zegt wat hij deed en waarom).
- Een fout hierin raakt de losse taken niet en het opslaan in de planning gaat altijd door.
- Terug naar de oude werking: de opdrachten onderaan `sql/claude_planning_16_yoobi_verzameltaak.sql`.

**Getest.** Acht gevallen in één transactie op de echte database, daarna teruggedraaid: bestaande taak overnemen, tweede run verandert niets, aantal bijwerken, al afgevinkt voor dezelfde maandag, nieuwe taak voor de volgende maandag (15:30, melding 14:30 UTC), lege lijst laat vervallen, opnieuw gevuld maakt een nieuwe, en de trigger zelf via `plan_projecten`. Niet getest: of de taak in taken.html bij Maud goed in beeld staat; dat kijkt Gian na.

**Bijzonderheden.** Live gedraaid op 18-12-2026 via de Supabase-koppeling (`apply_migration`, dus wel in `supabase_migrations`). De functie is dicht voor `anon` en `authenticated`. De eerste verzameltaak (21-12-2026) is op 18-12 met de hand gezet en daarna door het SQL-bestand als verzameltaak gemerkt. `p_aantal` in de functie is alleen voor testen.

**Open.** De handleiding in planning.html (hoofdstuk Yoobi verversen) noemt de verzameltaak nog niet.

---

## Wat er op 18 december 2026 gedaan is: takenbundel bij ziekmelding, herstel en gewijzigd percentage (SQL personeel_verzuim_bundel, geen app-versie, geen Edge Function)

**Aanleiding.** Per 1-1-2027 loopt de verzuimverzekering als MKB Verzuim-ontzorgverzekering (Quantum Leben via CVB Inkomen, arbodienst Amplio). De voorwaarden QL-VOV 2027 eisen een ziekmelding binnen twee werkdagen (art. 10.1); te laat melden kost uitkering (art. 10.4). De bestaande poortwachterketen in `personeel.html` begon pas bij week 6. Gian, 17 en 18-12-2026: geen losse stappenkaart, maar een takenbundel met uitleg in de notitie, gestart door de registratie van de ziekmelding; alle verzuimtaken altijd naar Gian.

**Hoe de keten werkte tot 18-12 (GEMETEN 17-12-2026 in de database; stond tot vandaag niet in dit document).**
- Trigger `pers_verzuim_na_wijziging` op `pers_verzuim` (after insert or update of `tot`) riep `pers_verzuim_plan_volgende(id, 0)` aan.
- `pers_verzuim_plan_volgende` maakt van de eerstvolgende actieve rij in `pers_verzuim_mijlpalen` (week 6, 8, 26, 42, 52, 87) één taak in `taken`: `bron 'verzuim'`, `bron_ref` = id van de ziekmelding, `bron_kenmerk` = het weeknummer, gepland op `van` + week x 7 dagen om 09:00.
- Trigger `taken_verzuim_afgevinkt` op `taken` plant bij afvinken de volgende mijlpaal.
- Wordt `pers_verzuim.tot` gevuld, dan gaan alle open verzuimtaken naar `status 'vervallen'`.

**Wat er vandaag is gewijzigd (alles in de database, uitgevoerd door Claude via de Supabase-koppeling als twee migraties; het bestand `personeel_verzuim_bundel.sql` bevat het geheel en is idempotent).**

| Onderdeel | Wat het doet |
|---|---|
| Tabel `pers_verzuim_bundel` (nieuw) | De taken die direct klaargezet worden. Kolommen: `code` (pk), `moment` (`start`, `herstel` of `wijziging`), `volgorde`, `titel`, `toelichting`, `werkdagen` (uiterste termijn in werkdagen na de gebeurtenis), `actief`. RLS aan, policy `pers_verzuim_bundel_directie` (`pers_mag_zien()`), gelijk aan `pers_verzuim_mijlpalen`. Vijf rijen: `melden`, `navragen`, `planning` (start), `herstel` (herstel), `percentage` (wijziging). |
| Functie `pers_werkdag_plus(datum, werkdagen)` (nieuw) | Telt maandag t/m vrijdag. Feestdagen tellen mee als werkdag; dat geeft hooguit een te vroege datum. |
| Functie `pers_verzuim_plan_bundel(verzuim_id, moment)` (nieuw) | Maakt per actieve rij van dat moment een taak: `bron 'verzuim'`, `bron_ref` = id van de ziekmelding, `bron_kenmerk` = `<moment>:<code>` (bijvoorbeeld `start:melden`), `toegewezen_aan 'gian'`, de uiterste datum in het onderwerp, de toelichting als notitie. Slaat een taak over die al openstaat. Niet aanroepbaar voor `anon`. |
| Functie `pers_verzuim_na_wijziging` (vervangen) | Nieuwe ziekmelding: eerste mijlpaal plus de startbundel. `tot` gevuld: open taken vervallen, daarna de hersteltaak. `tot` weer leeg: hersteltaak vervalt en de keten gaat verder na de laatst afgevinkte mijlpaal (was: opnieuw vanaf het begin). Ander `percentage` bij een lopende melding: de wijzigtaak. |
| Trigger `pers_verzuim_na_wijziging` (opnieuw aangemaakt) | Nu `after insert or update of tot, percentage`. Was alleen `tot`; zonder `percentage` kwam de wijzigtaak nooit. |
| Functie `pers_verzuim_plan_volgende` (vervangen) | Taken gaan altijd naar `gian` (was: `taken_rollen.persoon` van wie registreerde). Notitie krijgt een regel over de poortwachtergarantie (art. 7.6). `aangemaakt_door` valt terug op het account van gian als de ziekmelding geen maker heeft. |
| Functie `taken_verzuim_afgevinkt` (vervangen) | Plant alleen de volgende mijlpaal als `bron_kenmerk` een getal is. Zonder die controle liep het afvinken van een bundeltaak stuk op de omzetting naar een getal. |
| Trigger en functie `pers_verzuim_verwijderd` (nieuw, later op de dag) | Zie verderop in deze sectie: een verwijderde ziekmelding neemt al haar taken mee. |
| `pers_verzuim_mijlpalen` week 6 en 42 | Toelichting aangevuld met de verzekeringsregel (passend werk na zes weken, art. 7.3; aansprakelijke derde melden, art. 10.8). |

**Fout die hiermee ook weg is (GEMETEN 18-12-2026).** `taken_toegewezen_aan_check` staat alleen `gian`, `max`, `maud`, `jens` en `bjorn` toe. De oude functie wees de taak toe aan `taken_rollen.persoon` van de maker; bij het account `administratie` is dat `administratie`. Een ziekmelding die met het administratie-account werd vastgelegd, zou daardoor zijn geweigerd. VERMOEDEN dat dit nooit is opgetreden: `pers_verzuim` had 0 rijen.

**Getest (18-12-2026, in de database, in een blok dat zichzelf terugdraait; er is niets van blijven staan: `pers_verzuim` 0 rijen, `taken` met `bron 'verzuim'` 0 rijen).** Nieuwe melding door het administratie-account: 4 taken bij gian (week 6 plus drie starttaken), termijn vrijdag + 2 werkdagen = dinsdag. Starttaak afvinken: geen fout, geen extra mijlpaal. Week 6 afvinken: week 8 gepland. Bewaren met ongewijzigd percentage: geen taak. Percentage 100 naar 50: één wijzigtaak; daarna naar 25: geen tweede. Herstel: open taken vervallen, hersteltaak erbij. Herstel teruggedraaid: hersteltaak vervalt, week 8 opnieuw (niet week 6). Melding zonder maker: taken op naam van gian. Melding die al afgesloten wordt ingevoerd: geen taken. De vijf functies in de database zijn gelijk aan het bestand (md5 van `prosrc` vergeleken). SQL gevalideerd met pglast.

**Getest in de echte apps door Gian (18-12-2026, 09:50 uur).** Proefziekmelding op zichzelf in `personeel.html`: vier taken in de takenapp, één afgevinkt, melding verwijderd. Gelukt, met één bevinding: na het verwijderen van de ziekmelding verdwenen de taken niet. GEMETEN: `personeel.html` v0.5.0 zet open verzuimtaken vóór het verwijderen op `status 'vervallen'`; `taken.html` toont die in de rubriek Vervallen, en de afgevinkte taak bleef als voltooid staan.

**Daarop toegevoegd (18-12-2026): trigger `pers_verzuim_verwijderd`** (after delete op `pers_verzuim`, functie met dezelfde naam, `security definer`). Verwijdert alle taken met `bron 'verzuim'` en `bron_ref` = de verwijderde ziekmelding: open, vervallen en afgevinkt. Reden: verwijderen is volgens de app alleen voor foutieve invoer, dus de taken hebben geen waarde als historie. Werkt ook als een medewerker wordt verwijderd (de ziekmeldingen gaan dan via de foreign key mee). Herstel melden verwijdert niets; daar blijven vervallen en afgevinkte taken als historie staan. Getest in een blok dat zichzelf terugdraait: 4 taken, één afgevinkt, melding verwijderd, 0 taken over; de taken van een andere ziekmelding en alle andere taken ongemoeid. De vier taken van Gians proef zijn daarna met de hand verwijderd. De trigger zelf is nog niet via `personeel.html` beproefd.

**Bekend en bewust zo gelaten.**
- `personeel.html` v0.5.0 toont bij een lopende melding één open taak als "Open taak: week <bron_kenmerk> — ...". Pakt hij een bundeltaak, dan staat er "week start:melden". Alleen de weergave; op te lossen in een volgende versie van `personeel.html` (alle open taken tonen, of alleen die met een getal als kenmerk).
- De bundelteksten staan in `pers_verzuim_bundel` en zijn nog niet in de app te bewerken. Aanpassen kan in Supabase Studio of via Claude.
- Wordt een herstel teruggedraaid, dan komen starttaken die door het herstel waren vervallen niet terug.
- De hersteltaak komt altijd, ook als in de app "Hersteld gemeld op" is ingevuld.
- De teksten noemen de Verzuimregisseur van Amplio (Petra Dam, 06-14 60 29 63) en de artikelen van QL-VOV 2027. Bij een andere verzekeraar, arbodienst of nieuwe voorwaarden: de vijf rijen en de twee mijlpalen nalopen.

**Terugdraaien.** De vorige versies van de drie vervangen functies staan niet in dit document en niet in het SQL-bestand. Ze horen in de schema-export van de backup van vóór 18-12-2026 te staan **[TE CONTROLEREN]**. Terugdraaien is naar verwachting niet nodig: de tabel `pers_verzuim_bundel` leegmaken of `actief` op false zetten schakelt de bundel uit zonder iets terug te draaien; de keten blijft dan werken.

## Wat er op 20 december 2026 gedaan is: Claude kan zelf schrijven in de GitHub-repositories (geen app-wijziging, geen SQL, geen Edge Function)

**Wat er veranderd is.** Gian heeft de GitHub-integratie aangezet voor het Team-account Ernes schilders bij Claude en de Claude GitHub App geïnstalleerd op het GitHub-account GianErnes, voor drie repositories. De stand, de rechten en het intrekken staan in 2.1.

**Gemeten op 20 december 2026.**
- Vanuit twee chats is `schilders-calc` met schrijfrechten gekoppeld en opgehaald; `main` stond beide keren op `b92ecc0`.
- Een testtak `claude/test-schrijftoegang` kwam aan op GitHub en `main` bleef ongewijzigd. Claude kon die tak niet verwijderen (403); Gian heeft hem zelf weggehaald.
- Bij een wijziging van Claude staat "claude" als maker; bij de tak staat Gian als afzender.
- Op `main` staat sinds 15 mei 2026 de regel "Bescherm main branch" (niet verwijderen, geschiedenis niet overschrijven), met een uitzondering voor de beheerder. Gelezen via de API van GitHub: voor de toegang van Claude geldt die uitzondering ook.
- "Automatically delete head branches" staat uit; er was nog geen enkel voorstel (pull request) in deze repo.
- In 2.1 stond de openbare repo van de voorraad-app als `schilder-voorraad`. Dat is de naam van het Supabase-project; de repo heet `voorraad-app`. Verbeterd.

**Nog niet getest.**
- Of GitHub een rechtstreekse wijziging van Claude in `main` werkelijk doorlaat, en of Claude de geschiedenis kan overschrijven. Bewust niet geprobeerd.
- Schrijven in `voorraad-app` en `ernes-edge-functions`. Bij de laatste eerst nagaan of er sleutels in de code staan.
- Dit voorstel is het eerste dat de hele keten doorloopt: tak, voorstel, goedkeuring door Gian, live.

**Besluit Gian, 20 december 2026.** Het slot komt er nu op en wordt dit weekend in gebruik getest. De afspraak voor alle chats staat in het nieuwe bestand `CLAUDE.md`.

**Uitgevoerd op 20 december 2026.** Gian heeft om 12:54 uur het slot ingesteld (Settings, Rulesets, "Bescherm main branch": uitzondering voor Repository admin verwijderd, "Require a pull request before merging" aan, 0 goedkeurders). Om 13:16 uur heeft hij voorstel 1 goedgekeurd; `main` ging daarmee van `b92ecc0` naar `612369c`. Daarmee is de hele keten een keer doorlopen: tak, voorstel, goedkeurknop, live. "Automatically delete head branches" staat nog uit (Settings van de repo, General, kopje Pull Requests); takken ruimt Gian tot die tijd zelf op met de knop "Delete branch" onder het voorstel. Om 13:19 uur is het slot bewezen: een rechtstreekse lege wijziging van Claude in `main`, eenmalig en met uitdrukkelijk akkoord van Gian, werd door GitHub geweigerd (GH013). Die proef is geen vrijbrief: de afspraak in `CLAUDE.md` blijft dat een chat dit nooit doet. Nog te testen in gebruik: een upload van Gian via de website, die nu via een nieuwe tak met voorstel moet lopen. Nog te doen: hetzelfde slot en dezelfde afspraak voor `voorraad-app` en `ernes-edge-functions`.

**Later op 20 december 2026: de andere twee repositories.**
- `voorraad-app`: Gian heeft om 13:31 uur hetzelfde slot gezet (regel "Protect main") en om 13:33 uur het voorstel met `CLAUDE.md` goedgekeurd; `main` ging van `6e222dd` naar `c19f52d`. GELEZEN via de API: omzeilen kan voor niemand.
- `ernes-edge-functions`: eerst alle 39 bestanden van de huidige versie doorzocht op de bekende vormen van sleutels en wachtwoorden: niets gevonden, de code haalt geheimen uit de instellingen van Supabase. Beperking: gezocht op patronen en alleen in de huidige versie, niet in de geschiedenis. Daarna heeft Gian de repo om 13:34 uur weggehaald bij de Claude-app (GitHub, Settings van het account, Applications, Claude, Configure). GETEST: toegang geweigerd.
- Nog open: "Automatically delete head branches" staat in beide openbare repositories uit; een upload van Gian via de website door het slot heen is nog niet gedaan.

## Wat er op 21 december 2026 gedaan is: de vier Yoobi-functies sturen de beveiligingskop X-Yoobi-Api-Header mee (Edge Functions, geen app-wijziging, geen SQL)

**Aanleiding.** Gian liet de documentatie van de Yoobi API naast onze koppeling leggen (drie pdf's van developer.yoobi.nl van 21-12-2026; de site laat zich niet geautomatiseerd ophalen). De bevindingen staan in de projectkennis, in `Yoobi_API_verkenning_bevindingen.md`, onder "Aanvulling 21-12-2026". Yoobi raadt sinds 1 oktober 2026 aan om bij het inloggen en bij elke aanroep de kop `X-Yoobi-Api-Header` mee te sturen: een eigen code per koppeling die de integratie moet laten doorwerken als Yoobi onder aanval ligt. Aanbevolen, niet verplicht. Gian zei "Doe maar A".

| Onderdeel | Stand na 21-12-2026 |
|---|---|
| `fin-werkvoorraad-sync` | functieversie 28 (was 27), Verify JWT uit |
| `yoobi-backup-sync` | functieversie 11 (was 10), Verify JWT uit |
| `yoobi-taken-sync` | functieversie 34 (was 33), Verify JWT uit |
| `yoobi-klant` | functieversie 42 (was 41), Verify JWT aan |
| Nieuw secret `YOOBI_API_HEADER` | de code van de leeskoppeling; gebruikt door alle vier |
| Nieuw secret `YOOBI_SCHRIJF_API_HEADER` | de code van de schrijfkoppeling; alleen `yoobi-klant` (e-mailcontrole en relatie aanmaken) |

**Hoe het werkt.** Elke functie heeft een hulpje `yoobiKop()` dat het secret bij elke aanroep leest en de kop toevoegt aan het inloggen (`/yoobioauth2/token`) en aan elke aanroep naar `api.yoobi.nl`. Verder is er niets aan de functies veranderd; de eigen versienamen in de code (`v5`, `0.2.0`, `2026-08-13d`) zijn gelijk gebleven.

**Terugval, twee lagen.**
- Staat het secret er niet (of is het leeg), dan gaat de kop niet mee en doet de functie precies wat hij deed. Dat is de stand direct na het uitrollen, tot Gian de secrets zet.
- Mislukt het inloggen bij Yoobi mét de kop (elke fout behalve 429), dan logt de functie de waarschuwing "Yoobi-inloggen met X-Yoobi-Api-Header mislukt" en probeert hij het één keer zonder; de kop blijft dan voor die ronde uit. Een verkeerd overgetikte code legt de koppeling dus niet plat. AANNAME: dat Yoobi een verkeerde code al bij het inloggen weigert. Weigert Yoobi pas bij de aanroepen daarna, dan vangt deze terugval dat niet en is de noodgreep: het secret weghalen.

**Wat Gian nog doet.** In Yoobi de code van beide koppelingen opzoeken (volgens de changelog van Yoobi: Administration, Integrations, Yoobi external links, tabblad External link data, onder de client_secret; de Nederlandse menunamen zijn niet nagekeken) en ze in Supabase als secret zetten (Edge Functions, Secrets). Opnieuw uitrollen is niet nodig. De bron van de vier functies in de besloten repo `ernes-edge-functions` bijwerken met de vier bestanden uit de chat van 21-12-2026.

**Als het stukgaat.**
- In het logboek van een functie staat "Yoobi-inloggen met X-Yoobi-Api-Header mislukt" → de code in het secret klopt niet met die in Yoobi, of hij is in Yoobi opnieuw gegenereerd. De functie werkt door zonder kop; secret verbeteren.
- Yoobi-aanroepen falen sinds het zetten van een secret → het secret weghalen; de functie stuurt de kop dan niet meer mee.
- Helemaal terug: de vorige functieversies (27, 10, 33, 41) opnieuw uitrollen uit `ernes-edge-functions`.

**Getest.** De vier aangepaste bestanden gedraaid in Deno 2.9.9 tegen een nagebootst Yoobi en een nagebootste database, elk in drie situaties: zonder secret (geen kop op enige aanroep, gelijk aan de oude versie), met secret (kop op het inloggen en op elke aanroep; bij `yoobi-klant` de leescode op de leesroutes en de schrijfcode op e-mailcontrole en aanmaken), en met een geweigerde kop (inloggen opnieuw zonder, daarna zonder kop verder). Bij `fin-werkvoorraad-sync` is in die proef alleen het inloggen vastgelegd; het ophalen van de projecten loopt daar op de achtergrond. `deno check` op de twee getypeerde functies. GEMETEN op 21-12-2026 na het uitrollen: de teruggelezen bron van alle vier is byte voor byte gelijk aan het geteste bestand, Verify JWT staat zoals het stond, en alle vier de functies starten en antwoorden.

**Niet getest.** De kop tegen het echte Yoobi: dat kan pas als de secrets staan. De nachtelijke rondes met de nieuwe versies. De schrijfroute van `yoobi-klant` live.

**Volgende stappen, nog niet gebouwd.** De backup van het verouderde `GET /infoOrder` naar `GET /orders/{code}` (eerst één proefaanroep; daarvoor moet het recht GET op `/orders` aan op de leesgebruiker), en `changedSince` in de taken-sync en de backup.

## Wat er op 21 december 2026 gedaan is: de wekelijkse controleur kijkt ook naar toegang en naar het logboek (rolinstructie_controleur.md, geen app-wijziging, geen SQL)

**Aanleiding.** De controleur keek alleen naar de wijzigingen van de afgelopen week in de openbare repo. De code van de Edge Functions zag hij niet, en verkeer van buiten zag hij ook niet. Gian vroeg op 21 december of de controleur daar wekelijks op kan letten en ging akkoord met het voorstel.

**Wat er veranderd is.** `rolinstructie_controleur.md` heeft een nieuwe sectie "Wekelijkse toegangscontrole", die elke ronde draait, ook in een week zonder changelog-entries:
- onderdeel A: per Edge Function vaststellen dat de functie zelf controleert wie er binnen mag;
- onderdeel B: het logboek van de afgelopen zeven dagen nalopen op vreemd verkeer.

**De harde regel is aangevuld, niet verruimd naar schrijven.** Naast `select`-queries mag de controleur de lijst en de code van de Edge Functions ophalen en het logboek bevragen. Hij rolt niets uit, wijzigt niets, roept geen functie aan, en leest de kluis en de planner-tabel niet.

**Waar de uitkomst staat.** In het wekelijkse rapport (Claude Doc van Gian). De tabel met de toegangscontrole per functie komt niet in deze repo.

**Als het stukgaat.**
- Het rapport begint met "logboek niet te lezen" of "functiecode niet te lezen" → de koppeling van de geplande taak mist die leesrechten of was niet bereikbaar; de rest van de ronde is wel gedaan.
- Het logboek gaat zeven dagen terug. Slaat de controleur een week over, dan is die week niet meer na te lopen.

**Getest.** De twee logboekvragen zijn op 21 december 2026 in deze vorm gedraaid tegen het live logboek, op één dagvenster (18 op 19 december); beide gaven een leesbare uitkomst. **Niet getest:** de geplande taak zelf met de nieuwe instructie; de eerste ronde is zondag 27 december 2026.

## Wat er op 21 december 2026 gedaan is: onderaannemer-aanvraag controleert zelf wie er aanklopt (Edge Function versie 8, geen app-wijziging, geen SQL)

**Aanleiding.** Uitkomst van het nalopen van de Edge Functions op 21 december 2026. Gian zei om 14:31 uur "Graag" op het voorstel.

**Wat er veranderd is.** De functie laat alleen nog een ingelogde medewerker binnen: een geldige sessie van een account dat in `taken_rollen` staat. Dat wordt gecontroleerd voordat de aanvraag gelezen wordt. De verzender in `calculatie_aanvragen.verstuurd_door` komt uit dezelfde controle en is daardoor altijd gevuld. Aan de mail, de foto's, de logrij en de opvolgtaak is niets gewijzigd; `index.html` is niet gewijzigd.

**Wat de gebruiker ervan merkt.** Is de sessie verlopen, dan toont het venster "Niet ingelogd of de sessie is verlopen. Log opnieuw in en probeer het nog eens." en gaat er geen mail weg.

**Als het stukgaat.**
- Melding "Niet ingelogd of de sessie is verlopen" (401) → uitloggen, opnieuw inloggen en opnieuw versturen.
- Melding "Dit account mag geen aanvragen naar onderaannemers versturen" (403) → het account staat niet in `taken_rollen`; Gian zet het erin.
- Melding "De toegangscontrole is mislukt" (503) → de functie kon de sessie of `taken_rollen` niet nalezen; later opnieuw proberen, en bij herhaling het logboek van de functie bekijken (regels die met "poort:" beginnen).
- Terugzetten: versie 7 is de bron van 12-12-2026; opnieuw uitrollen via de Supabase-koppeling zet de oude stand terug.

**Getest.** GETEST 21-12-2026 in Deno 2.9.9 tegen een nagebootste auth, database en verzenddienst, 15 situaties: zonder sessie, met de openbare sleutel, met een verlopen sessie, met een account buiten `taken_rollen` en bij een onbereikbare controle gaat er niets weg en wordt de aanvraag niet gelezen; met een medewerker zijn de mails, logrijen en taak gelijk aan die van versie 7 (ook de steigeraanvraag en een oude app zonder `ontvanger_ids`). In de nabootsing kwam de bibliotheek `supabase-js` uit npm in plaats van esm.sh. GEMETEN na het uitrollen om 14:35 uur: de teruggelezen code is byte voor byte gelijk aan het geteste bestand, en één proefaanroep zonder sessie en met lege inhoud gaf 401; er is geen logrij en geen taak bijgekomen. **In echt gebruik getest** door Gian op 21-12-2026 om 14:50 uur, in Chrome op de iMac: één aanvraag vanuit een calculatie naar een proefbedrijf met zijn eigen adres. Gian meldde dat de mail aankwam en de taak klaarstond. GEMETEN daarna: de aanroep gaf 200, de logrij heeft een verzender die in `taken_rollen` staat, en de opvolgtaak is aangemaakt. **Niet getest in echt gebruik:** een aanvraag met foto's en een aanvraag naar meer dan één bedrijf (wel in de nabootsing).

## Wat er op 21 december 2026 gedaan is: planning-kennisgeving laat alleen nog medewerkers binnen (Edge Function versie 20, geen app-wijziging, geen SQL)

**Aanleiding.** Vervolg op het nalopen van de Edge Functions op 21 december 2026 (stap 2 van de reparaties). Gian zei om 15:06 uur "ga maar verder" op het voorstel.

**Wat er veranderd is.** De functie laat alleen nog een ingelogde medewerker binnen: een geldige sessie van een account dat in `taken_rollen` staat. Tot en met versie 19 volstond elke geldige sessie. De controle staat nu vooraan, voordat de aanvraag gelezen wordt. De naam in `plan_kennisgevingen.door` komt uit dezelfde controle. Aan de mail, de rij in `plan_kennisgevingen` en de contactpersoon op het project is niets gewijzigd; `planning.html` is niet gewijzigd.

**Wat de gebruiker ervan merkt.** Niets, zolang het account in `taken_rollen` staat. GEMETEN 21-12-2026, 15:06 uur: 6 accounts, alle 6 in `taken_rollen`. Is de sessie verlopen, dan toont het venster "Versturen mislukt: Niet ingelogd of de sessie is verlopen. Log opnieuw in en probeer het nog eens." en gaat er geen mail weg.

**Let op bij een nieuw account.** Wie kennisgevingen moet kunnen versturen, moet in `taken_rollen` staan. Een nieuw account zonder rij daar krijgt de melding van 403 hieronder.

**Als het stukgaat.**
- Melding "Niet ingelogd of de sessie is verlopen" (401) → de pagina verversen, opnieuw inloggen en opnieuw versturen.
- Melding "Dit account mag geen kennisgevingen versturen" (403) → het account staat niet in `taken_rollen`; Gian zet het erin.
- Melding "De toegangscontrole is mislukt" (503) → de functie kon de sessie of `taken_rollen` niet nalezen; later opnieuw proberen, en bij herhaling het logboek van de functie bekijken (regels die met "poort:" beginnen).
- Terugzetten: versie 19 is de bron van 24-11-2026 (v3.6); opnieuw uitrollen via de Supabase-koppeling zet de oude stand terug.

**Getest.** GETEST 21-12-2026 in Deno 2.9.9 tegen een nagebootste auth, database en verzenddienst, 21 situaties (37 controles), versie 19 en 20 naast elkaar: zonder sessie, met de openbare sleutel (oud en nieuw), met een verlopen sessie, met een account buiten `taken_rollen` en bij een onbereikbare controle gaat er niets weg en wordt de aanvraag niet gelezen; met een medewerker zijn de mail, de rij en de contactpersoon gelijk aan die van versie 19 (weekmelding, afsluitmail met merkregel, melding met fase). GEMETEN na het uitrollen om 15:10 uur: de teruggelezen code is gelijk aan het geteste bestand op één regelovergang aan het eind na; de nabootsing is daarna opnieuw gedraaid op de teruggelezen code, met dezelfde uitkomst. Eén proefaanroep zonder sessie en met lege inhoud gaf om 15:11 uur 401 met de melding van de functie zelf; `plan_kennisgevingen` telde ervoor en erna 280 rijen. **In echt gebruik getest** door Gian op 21-12-2026 om 15:18 uur, in Chrome op de iMac: één afsluitmail vanuit de planning naar zijn eigen adres. GEMETEN daarna: de aanroep gaf 200, de mail is afgeleverd, de rij noemt als verzender een account dat in `taken_rollen` staat. De proefrij is weggehaald en de contactpersoon van het project is teruggezet. **Niet getest in echt gebruik:** een melding met bevestigingsknop (opdracht, maand, week, dag); wel in de nabootsing.

**Bijvangst, zelfde middag.** Tussen 15:14 en 15:16 uur weigerde de functie Gian met "Niet ingelogd of de sessie is verlopen". Oorzaak was niet deze versie: om 14:51 uur was er als administratie uitgelogd met "overal uitloggen", waardoor de sessie van de planning op de server weg was terwijl de planning zelf nog dacht ingelogd te zijn (GEMETEN in het logboek van de inlogdienst: "session not found"). Versie 19 had hetzelfde geweigerd. Oplossing: in de calculatie uitloggen en opnieuw inloggen als administratie; planning en calculatie delen in één browser dezelfde inlog. Het onderliggende punt (een uitlogknop die overal uitlogt) staat al open sinds 29-11-2026.

## Wat er op 21 december 2026 gedaan is: offerte-verzenden laat alleen nog medewerkers binnen (Edge Function versie 39, geen app-wijziging, geen SQL)

**Aanleiding.** Vervolg op het nalopen van de Edge Functions op 21 december 2026 (stap 2 van de reparaties, tweede functie). Gian zei om 15:24 uur "ga maar verder" op het voorstel.

**Wat er veranderd is.** Bij de deur voor een ingelogde gebruiker moet het account nu ook in `taken_rollen` staan. Tot en met versie 38 volstond elke geldige sessie. De deur voor de wachtrij (offertes die later verstuurd worden) is niet gewijzigd. Aan de mail, de dubbele-mailrem, de stempels en de opvolging is niets gewijzigd; `index.html` en `oplevering.html` zijn niet gewijzigd.

**Wat de gebruiker ervan merkt.** Niets, zolang het account in `taken_rollen` staat. GEMETEN 21-12-2026, 15:23 uur: 6 accounts, alle 6 in `taken_rollen`. Dat geldt ook voor de buitendienst, die via de oplever-app met een eigen inlog de houtrot-opgave mailt.

**Let op bij een nieuw account.** Wie offertes, onderhoudsplannen of houtrot-opgaven moet kunnen mailen, moet in `taken_rollen` staan.

**Als het stukgaat.**
- Melding "je bent in dit tabblad niet meer ingelogd … (Geen toegang: …)" (401, ongewijzigd) → uitloggen, opnieuw inloggen en opnieuw mailen.
- Melding "Dit account mag geen offertes versturen." (403) → het account staat niet in `taken_rollen`; Gian zet het erin.
- Melding "De toegangscontrole is mislukt. Probeer het later opnieuw." (503) → de functie kon `taken_rollen` niet nalezen; er is niets verstuurd. Later opnieuw proberen, en bij herhaling het logboek van de functie bekijken (regels die met "poort:" beginnen).
- Een ingeplande offerte gaat niet uit → de wachtrij zet de rij op mislukt en maakt een taak voor Gian (ongewijzigd).
- Terugzetten: versie 38 is de bron van 15-11-2026; opnieuw uitrollen via de Supabase-koppeling, met "Verify JWT" UIT, zet de oude stand terug.

**Getest.** GETEST 21-12-2026 in Deno 2.9.9 tegen een nagebootste auth, database en verzenddienst, 27 situaties (42 controles), versie 38 en 39 naast elkaar: zonder sessie, met de openbare sleutel (oud en nieuw) en met een gewiste sessie blijft het antwoord 401 met dezelfde tekst als versie 38; een account buiten `taken_rollen` krijgt 403 en bij een onbereikbare controle 503, telkens zonder dat de link gelezen of iets verstuurd wordt; voor een medewerker en voor de wachtrij zijn antwoord, mail en stempel gelijk aan versie 38 (offerte, onderhoudsplan, houtrot-opgave, dubbele-mailrem, afgehandelde en onbekende link). In de nabootsing kwam de bibliotheek `supabase-js` uit npm in plaats van esm.sh. GEMETEN voor het uitrollen om 15:35 uur: geen offerte in de wachtrij. GEMETEN na het uitrollen (15:37 uur): de teruggelezen code is byte voor byte gelijk aan het geteste bestand; één proefaanroep zonder sessie en met lege inhoud gaf om 15:38 uur 401 en er is niets gemaild; de wachtrij liep om 15:40 uur gewoon (niets te versturen). **In echt gebruik getest** door Gian op 21-12-2026, in Chrome op de iMac, met een proefcalculatie en zijn eigen adres: om 15:44 uur een offerte direct gemaild, en dezelfde link ingepland op 15:47 uur. GEMETEN daarna in het logboek: de directe aanroep gaf 200 ("gemaild … door administratie@ernes.nl"); de wachtrij pakte de ingeplande rij op in de ronde van 15:50 uur, de aanroep gaf 200 ("gemaild … door wachtrij") en de rij staat op verstuurd. Gian meldde dat beide mails aankwamen. **Niet getest in echt gebruik:** een onderhoudsplan en een houtrot-opgave vanuit de oplever-app (wel in de nabootsing; zelfde deur als de directe offerte).

## Wat er op 21 december 2026 gedaan is: fin-werkvoorraad-sync laat alleen nog medewerkers binnen (Edge Function versie 29, geen app-wijziging, geen SQL)

**Aanleiding.** Vervolg op het nalopen van de Edge Functions op 21 december 2026 (stap 2 van de reparaties, derde functie). Gian zei om 15:54 uur "ga maar verder met 3".

**Wat er veranderd is.** Bij de knop "Yoobi verversen" in de planning moet het account nu ook in `taken_rollen` staan. Tot en met versie 28 volstond elke geldige sessie. De deur voor de planner (de wekelijkse taak `werkvoorraad-sync-wekelijks`) is niet gewijzigd. Aan het ophalen uit Yoobi en aan de stand in `fin_werkvoorraad` is niets gewijzigd; `planning.html` is niet gewijzigd.

**Wat de gebruiker ervan merkt.** Niets, zolang het account in `taken_rollen` staat (GEMETEN 21-12-2026: 6 accounts, alle 6 erin).

**Als het stukgaat.**
- De knop meldt "functie antwoordde 401" → de sessie is verlopen of elders uitgelogd: in de calculatie uitloggen en opnieuw inloggen als administratie, de planning verversen en opnieuw proberen.
- De knop meldt "functie antwoordde 403" → het account staat niet in `taken_rollen`; Gian zet het erin.
- De knop meldt "functie antwoordde 503" → de functie kon `taken_rollen` niet nalezen; de sync is niet gestart. Later opnieuw proberen, en bij herhaling het logboek van de functie bekijken (regels die met "poort:" beginnen).
- De wekelijkse stand ontbreekt op dinsdagochtend → logboek van de functie bekijken; de planner klopt aan met de sleutel uit de kluis, die weg is niet gewijzigd.
- Terugzetten: versie 28 is de bron van 21-12-2026 (ochtend, met de Yoobi-kop); opnieuw uitrollen via de Supabase-koppeling, met "Verify JWT" UIT, zet de oude stand terug.

**Getest.** GETEST 21-12-2026 in Deno 2.9.9 tegen een nagebootste auth, database en Yoobi, 19 situaties (31 controles), versie 28 en 29 naast elkaar: zonder sessie, met de openbare sleutel (oud en nieuw) en met een gewiste sessie blijft het antwoord 401 zoals versie 28; een account buiten `taken_rollen` krijgt 403 en bij een onbereikbare controle 503, telkens zonder dat Yoobi wordt aangeroepen of een stand wordt geschreven; voor een medewerker en voor de planner zijn het antwoord, de vragen aan Yoobi en de geschreven stand gelijk aan versie 28. GEMETEN na het uitrollen (15:57 uur): de teruggelezen code is byte voor byte gelijk aan het geteste bestand; één proefaanroep zonder sessie gaf 401 en de stand is niet gewijzigd. **Getest in echt gebruik** door Gian op 21-12-2026 om 16:13 uur: de knop "Yoobi verversen" in de planning meldde "Yoobi ververst: 149 projecten". GEMETEN direct daarna: het logboek toont antwoord 202 om 16:13:54 uur en de regel "klaar" met 149 projecten; de stand in `fin_werkvoorraad` van 21-12 heeft een nieuw tijdstip (16:13:56 uur) en 149 projecten. De deur voor de planner is op 21-12-2026 om 16:16 uur bewezen: met akkoord van Gian is de opdracht van de geplande taak `werkvoorraad-sync-wekelijks` één keer met de hand gedraaid. GEMETEN: antwoord 202, de regel "klaar (cron)" met 149 projecten in het logboek, en de stand van 21-12 met `gestart_door` = `cron`. De taak zelf is niet gewijzigd.

## Wat er op 21 december 2026 gedaan is: kleur-analyse laat alleen nog medewerkers binnen, en de kleurproef is uit de repo gehaald (Edge Function versie 8, `kleur.html` verwijderd, geen SQL)

**Aanleiding.** Vervolg op het nalopen van de Edge Functions op 21 december 2026 (stap 2 van de reparaties, vierde functie). Gian zei om 16:19 uur "ja" op het voorstel om de poort te bouwen. De kleurproef zelf is op 29-09-2026 gestopt en blijft als proefversie staan (`CHANGELOG_kleur.md`).

**Wat er veranderd is.** Bij de analyse van een foto in `kleur.html` moet het account nu ook in `taken_rollen` staan. Tot en met versie 7 volstond elke geldige sessie. De controle staat vóór het lezen van de foto en vóór de aanroep van de AI-dienst. Aan de analyse, aan de tabel `kleur_analyse_log` en aan `kleur.html` (v0.1.1) is niets gewijzigd. "Verify JWT" staat uit, zoals het stond.

**Wat de gebruiker ervan merkt.** Niets, zolang het account in `taken_rollen` staat (GEMETEN 21-12-2026, 16:19 uur: 6 accounts, alle 6 erin). GEMETEN: alleen `kleur.html` roept de functie aan, geen pagina verwijst naar `kleur.html`, geen geplande taak raakt de functie, en de logtabel telt 3 analyses, alle van 29-09-2026.

**Als het stukgaat.** De app toont de melding in de regel "Analyse mislukt (…)"; een vlak met de hand aanwijzen blijft werken.
- "Niet ingelogd" → de sessie is verlopen of elders uitgelogd. `kleur.html` heeft een eigen inlog, los van de calculatie (GELEZEN r.476): de pagina verversen en opnieuw aanmelden.
- "Geen toegang: dit account staat niet in de lijst met medewerkers" → het account staat niet in `taken_rollen`; Gian zet het erin.
- "De toegangscontrole is mislukt, probeer het later opnieuw" → de functie kon `taken_rollen` niet nalezen; er is geen analyse gestart. Bij herhaling het logboek van de functie bekijken (regels die met "poort:" beginnen).
- "De AI-dienst gaf status …" → dat ligt niet aan de poort; die is dan al gepasseerd.
- Terugzetten: versie 7 opnieuw uitrollen via de Supabase-koppeling, met "Verify JWT" UIT. De bron van versie 7 is op 21-12-2026 als terugvalbestand aan Gian geleverd.

**Getest.** GETEST 21-12-2026 in Deno 2.9.9 tegen een nagebootste auth, database, AI-dienst en logtabel, 24 situaties (57 controles), versie 7 en 8 naast elkaar: zonder sessie, met de openbare sleutel (oud en nieuw) en met een gewiste sessie blijft het antwoord 401 zoals versie 7; een account buiten `taken_rollen` krijgt 403 en bij een onbereikbare controle 503, telkens zonder aanroep van de AI-dienst en zonder logregel; voor een medewerker zijn het antwoord, de vraag aan de AI-dienst en de logregel gelijk aan versie 7. GEMETEN na het uitrollen (16:23 uur): de teruggelezen code is byte voor byte gelijk aan het geteste bestand; één proefaanroep zonder sessie gaf 401 en de logtabel telt nog 3 rijen. **Niet getest in echt gebruik, bewust:** zie het besluit hieronder.

**Besluit Gian, 21-12-2026, 16:25 uur.** "kleur was een probeersel en kan volledig verwijderd worden, geen aandacht meer aan besteden." Daarom in hetzelfde voorstel: `kleur.html` (v0.1.1) en `CHANGELOG_kleur.md` zijn uit de repo gehaald; ze blijven terug te vinden in de geschiedenis van GitHub. GEMETEN vooraf: geen andere pagina verwijst naar `kleur.html`. Na het samenvoegen roept niets de functie `kleur-analyse` nog aan; alles wat hierboven over de app staat geldt vanaf dan alleen nog voor wie de pagina uit de geschiedenis terughaalt. **Nog op te ruimen, buiten de repo:** de Edge Function `kleur-analyse` zelf (Gian, in het Supabase-dashboard; de koppeling van Claude kan geen functie verwijderen). De tabel `kleur_analyse_log` (3 proefrijen van 29-09-2026) is op 21-12-2026 om 16:33 uur met akkoord van Gian verwijderd via de Supabase-koppeling; GEMETEN vooraf: niets hing ervan af, en erna: geen tabel met "kleur" in de naam meer. De functie `kleur-analyse` kan sindsdien haar logregel niet meer wegschrijven; dat blokkeert haar niet en doet er na het verwijderen van de functie niet meer toe.

## Wat er op 21 december 2026 gedaan is: offerte-leescontrole laat alleen nog medewerkers binnen (Edge Function versie 31, geen app-wijziging, geen SQL)

**Aanleiding.** Vervolg op het nalopen van de Edge Functions op 21 december 2026 (stap 2 van de reparaties, vijfde functie). Gian zei om 20:16 uur "zeker" op het voorstel.

**Wat er veranderd is.** Bij de knop "🔎 Leescontrole starten" (onder Controleer in de calculatie) moet het account nu ook in `taken_rollen` staan. Tot en met versie 30 volstond elke geldige sessie. De controle staat vóór het lezen van de offerte en vóór de aanroep van de AI-dienst. Aan de leescontrole zelf, de spelregels, de tabel `offerte_controle_log` en `index.html` (v4.138.0) is niets gewijzigd. "Verify JWT" staat aan, zoals het stond; de kop van de functie zei abusievelijk "uit" en is verbeterd.

**Wat de gebruiker ervan merkt.** Niets, zolang het account in `taken_rollen` staat (GEMETEN 21-12-2026, 20:16 uur: 6 accounts, alle 6 erin). GEMETEN: alleen `index.html` roept de functie aan; geen geplande taak raakt haar.

**Als het stukgaat.** De app toont de melding onder de knop als "Dat lukte even niet: …".
- "Niet ingelogd" → de sessie is verlopen of elders uitgelogd: in de calculatie uitloggen en opnieuw inloggen, daarna opnieuw proberen.
- "Geen toegang: dit account staat niet in de lijst met medewerkers" → het account staat niet in `taken_rollen`; Gian zet het erin.
- "De toegangscontrole is mislukt, probeer het later opnieuw" → de functie kon `taken_rollen` niet nalezen; er is geen leescontrole gestart. Bij herhaling het logboek van de functie bekijken (regels die met "poort:" beginnen).
- "De AI-dienst gaf status …" → dat ligt niet aan de poort; die is dan al gepasseerd.
- Terugzetten: versie 30 opnieuw uitrollen via de Supabase-koppeling, met "Verify JWT" AAN. De bron van versie 30 is op 21-12-2026 als terugvalbestand aan Gian geleverd.

**Getest.** GETEST 21-12-2026 in Deno 2.9.9 tegen een nagebootste auth, database, AI-dienst en logtabel, 23 situaties (51 controles), versie 30 en 31 naast elkaar: zonder sessie, met de openbare sleutel (oud en nieuw) en met een gewiste sessie blijft het antwoord 401 zoals versie 30; een account buiten `taken_rollen` krijgt 403 en bij een onbereikbare controle 503, telkens zonder aanroep van de AI-dienst en zonder logregel; voor een medewerker zijn het antwoord, de vraag aan de AI-dienst en de logregel gelijk aan versie 30. GEMETEN na het uitrollen (20:20 uur): de teruggelezen code is gelijk aan het geteste bestand op de laatste regelovergang na (die ontbreekt live); de nabootsing is daarom opnieuw gedraaid op de teruggelezen code, met dezelfde uitkomst. Eén proefaanroep zonder sessie gaf 401 en de logtabel telt nog 76 rijen. **Getest in echt gebruik** door Gian op 21-12-2026 om 20:24 uur: "Leescontrole laag 1 en 2 werkt." GEMETEN direct daarna: het logboek toont antwoord 200 om 20:24:55 uur, en de logtabel heeft één rij erbij (77) van `administratie@ernes.nl` met 8 meldingen.

## Wat er op 21 december 2026 gedaan is: app-hulp (de vraagbaak) laat alleen nog medewerkers binnen (Edge Function versie 27, geen app-wijziging, geen SQL)

**Aanleiding.** Vervolg op het nalopen van de Edge Functions op 21 december 2026 (stap 2 van de reparaties, zesde functie). Gian zei om 20:28 uur "graag" op het voorstel.

**Wat er veranderd is.** Bij een vraag in het venster Vraagbaak van de calculatie moet het account nu ook in `taken_rollen` staan. Tot en met versie 26 volstond elke geldige sessie. De controle staat vóór het lezen van de vraag en vóór de aanroep van de AI-dienst. Daarnaast vraagt de functie de auth-dienst nu na met de service-sleutel in plaats van de openbare sleutel uit de omgeving, net als de andere functies; de vraagbaak hangt daardoor niet meer van die openbare sleutel af. Valt de auth-dienst uit, dan komt er een nette melding in plaats van een kale serverfout. Aan de vraagbaak zelf, de kennisbron `app_help_kb`, de tabel `app_help_log` en `index.html` (v4.138.0) is niets gewijzigd. "Verify JWT" staat aan, zoals het stond; de kop van de functie zei abusievelijk "uit" en is verbeterd.

**Wat de gebruiker ervan merkt.** Niets, zolang het account in `taken_rollen` staat (GEMETEN 21-12-2026, 20:16 uur: 6 accounts, alle 6 erin). GEMETEN: alleen `index.html` roept de functie aan; geen geplande taak raakt haar.

**Als het stukgaat.** De vraagbaak toont de melding als "Dat lukte even niet: …".
- "Niet ingelogd. Log opnieuw in en probeer het nog eens." → de sessie is verlopen of elders uitgelogd: in de calculatie uitloggen en opnieuw inloggen.
- "Geen toegang: dit account staat niet in de lijst met medewerkers" → het account staat niet in `taken_rollen`; Gian zet het erin.
- "De toegangscontrole is mislukt, probeer het later opnieuw" → de functie kon `taken_rollen` niet nalezen; er is geen vraag gesteld aan de AI-dienst. Bij herhaling het logboek van de functie bekijken (regels die met "poort:" beginnen).
- "De vraagbaak kon Claude niet bereiken (…)" → dat ligt niet aan de poort; die is dan al gepasseerd.
- Terugzetten: versie 26 opnieuw uitrollen via de Supabase-koppeling, met "Verify JWT" AAN. De bron van versie 26 is op 21-12-2026 als terugvalbestand aan Gian geleverd.

**Getest.** GETEST 21-12-2026 in Deno 2.9.9 tegen een nagebootste auth, database, AI-dienst en logtabel, 25 situaties (53 controles), versie 26 en 27 naast elkaar: zonder sessie, met de openbare sleutel (oud en nieuw) en met een gewiste sessie blijft het antwoord 401 met dezelfde melding als versie 26; een account buiten `taken_rollen` krijgt 403 en bij een onbereikbare controle 503, telkens zonder aanroep van de AI-dienst en zonder logregel; voor een medewerker zijn het antwoord, de vraag aan de AI-dienst en de logregel gelijk aan versie 26. In de nabootsing weigert versie 26 een medewerker zodra de auth-dienst de openbare sleutel uit de omgeving niet meer aanneemt; versie 27 werkt dan door (AANNAME dat de echte auth-dienst zich zo gedraagt; niet in het echt getest). GEMETEN na het uitrollen (20:31 uur): de teruggelezen code is byte voor byte gelijk aan het geteste bestand; één proefaanroep zonder sessie gaf 401 en de logtabel telt nog 5 rijen. **Getest in echt gebruik** door Gian op 21-12-2026 om 20:32 uur: één vraag in de Vraagbaak, "Het werkt". GEMETEN direct daarna: het logboek toont antwoord 200 om 20:32:39 uur, en de logtabel heeft één rij erbij (6) van `administratie@ernes.nl`.

## Wat er op 21 december 2026 gedaan is: reisafstand laat alleen nog medewerkers binnen (Edge Function versie 19, geen app-wijziging, geen SQL)

**Aanleiding.** Vervolg op het nalopen van de Edge Functions op 21 december 2026 (stap 2 van de reparaties, zevende en laatste functie). Gian zei om 20:35 uur "start maar" op het voorstel.

**Wat er veranderd is.** Bij de knop "📍 Afstand ophalen" (bij Werkadres in de calculatie) moet het account nu ook in `taken_rollen` staan. Tot en met versie 18 volstond elke geldige sessie. De controle staat vóór het lezen van de adressen en vóór de aanroep bij OpenRouteService. Daarnaast vraagt de functie de auth-dienst nu na met de service-sleutel in plaats van de openbare sleutel uit de omgeving, net als de andere functies. Aan het ophalen van de afstand zelf en aan `index.html` (v4.138.0) is niets gewijzigd. "Verify JWT" staat uit, zoals het stond.

**Wat de gebruiker ervan merkt.** Niets, zolang het account in `taken_rollen` staat (GEMETEN 21-12-2026, 20:16 uur: 6 accounts, alle 6 erin). GEMETEN: alleen `index.html` roept de functie aan; geen geplande taak raakt haar.

**Als het stukgaat.** De app toont de melding bij de knop.
- "Niet ingelogd." of "Je sessie is verlopen. Log opnieuw in." → in de calculatie uitloggen en opnieuw inloggen.
- "Geen toegang: dit account staat niet in de lijst met medewerkers." → het account staat niet in `taken_rollen`; Gian zet het erin.
- "De toegangscontrole is mislukt, probeer het later opnieuw." → de functie kon `taken_rollen` niet nalezen; er is geen afstand opgevraagd. Bij herhaling het logboek van de functie bekijken (regels die met "poort:" beginnen). De afstand kan altijd met de hand worden ingevuld.
- Een melding over OpenRouteService → dat ligt niet aan de poort; die is dan al gepasseerd.
- Terugzetten: versie 18 opnieuw uitrollen via de Supabase-koppeling, met "Verify JWT" UIT. De bron van versie 18 is op 21-12-2026 als terugvalbestand aan Gian geleverd.

**Getest.** GETEST 21-12-2026 in Deno 2.9.9 tegen een nagebootste auth, database en OpenRouteService, 20 situaties (45 controles), versie 18 en 19 naast elkaar: zonder sessie, met de openbare sleutel (oud en nieuw) en met een gewiste sessie blijft het antwoord 401 met dezelfde meldingen als versie 18; een account buiten `taken_rollen` krijgt 403 en bij een onbereikbare controle 503, telkens zonder aanroep bij OpenRouteService; voor een medewerker zijn het antwoord en de vraag aan OpenRouteService gelijk aan versie 18. De functie is ongetypeerd geschreven: de typecontrole van Deno geeft bij versie 18 en bij versie 19 dezelfde 16 opmerkingen, alle in de bestaande code; het platform controleert die niet. GEMETEN na het uitrollen (20:37 uur): de teruggelezen code is byte voor byte gelijk aan het geteste bestand; één proefaanroep zonder sessie gaf 401. **Getest in echt gebruik** door Gian op 21-12-2026 om 20:38 uur: "Afstand ophalen" in de calculatie, "werkt". GEMETEN direct daarna: het logboek toont antwoord 200 om 20:38:42 uur.

**Stap 2 van de reparaties is hiermee af aan de kant van de functies:** planning-kennisgeving, offerte-verzenden, fin-werkvoorraad-sync, offerte-leescontrole, app-hulp en reisafstand eisen een account in `taken_rollen`; kleur-analyse ook, tot Gian die functie verwijdert.

## Wat er op 21 december 2026 gedaan is: yoobi-taken-sync neemt de sleutel alleen nog aan uit de kop (Edge Function versie 35, geen app-wijziging, geen SQL)

**Aanleiding.** Vervolg op het nalopen van de Edge Functions op 21 december 2026 (stap 3 van de reparaties). Gian zei om 20:43 uur "nu doen".

**Wat er veranderd is.** De functie nam de sleutel voor de planner tot en met versie 34 ook aan als die achter in het webadres stond. Een webadres belandt in logboeken; een kop niet. Sinds versie 35 telt alleen de kop. De schakelaar voor de zelfaanroep in het webadres is gebleven; dat is geen geheim. Het is één regel code. Aan het ophalen uit Yoobi, het opruimen, het slot "er loopt al een ronde" en `taken.html` (v0.30.0) is niets gewijzigd. "Verify JWT" staat uit, zoals het stond.

**Wat de gebruiker ervan merkt.** Niets. De knop "Yoobi ophalen" (↻ bij Klantopvolging in de Takenapp) werkt met de eigen inlog van een gebruiker met rol alles, zonder sleutel. GEMETEN 21-12-2026, 20:44 uur: alleen `taken.html` roept de functie aan; in geen enkele pagina, geen enkel sql-bestand in de repo en geen van de 14 geplande taken staat een sleutel in een webadres; geen geplande taak roept deze functie aan.

**Als het stukgaat.**
- De Takenapp meldt "Geen rechten om op te halen, meld opnieuw aan" → de sessie is verlopen of het account heeft niet de rol alles. De Takenapp heeft een eigen inlog: daar opnieuw aanmelden.
- "Er loopt al een ronde, even geduld" → geen storing; het slot verjaart vanzelf.
- Wie de functie ooit met de hand of vanuit een nieuwe geplande taak aanroept, geeft de sleutel mee in de kop, nooit in het webadres.
- Terugzetten: versie 34 opnieuw uitrollen via de Supabase-koppeling, met "Verify JWT" UIT. De bron van versie 34 is op 21-12-2026 als terugvalbestand aan Gian geleverd.

**Getest.** GETEST 21-12-2026 in Deno 2.9.9 tegen een nagebootste auth, database en Yoobi, 14 situaties (23 controles), versie 34 en 35 naast elkaar: met de juiste sleutel in het webadres weigert versie 35 (401, geen ronde gestart) waar versie 34 een ronde startte; met de sleutel in de kop, via de knop met rol alles, bij de zelfaanroep en bij het slot is de uitkomst gelijk aan versie 34; een andere rol, een account buiten `taken_rollen`, een gewiste sessie en de openbare sleutel blijven 401. GEMETEN na het uitrollen (20:47 uur): de teruggelezen code is byte voor byte gelijk aan het geteste bestand; één proefaanroep met een verzonnen sleutel in het webadres gaf 401 en de stand bleef onaangeroerd. **Getest in echt gebruik** door Gian op 21-12-2026: de knop "Yoobi ophalen" in de Takenapp. GEMETEN: antwoord 202 om 20:48:45 uur, zes brokken, "ronde klaar" om 20:53:54 uur met 862 klanten, 0 fouten en 54 weggeschreven taken; de stand staat weer op idle. **Alleen in de nabootsing bewezen:** de zelfaanroep; die komt in het echt pas voor bij meer dan 1.800 klanten in één ronde.

## Wat er op 22 december 2026 gedaan is: offerte-accord stelt grenzen aan naam, bericht en aantal vragen (Edge Function versie 46, geen app-wijziging, geen SQL)

**Aanleiding.** Vervolg op het nalopen van de Edge Functions op 21 december 2026 (stap 4 van de reparaties, de punten die alleen de functie raken). Gian koos op 22-12-2026 om 13:02 uur de grenzen en zei om 13:13 uur "ja" op bouwen en testen.

**Wat er veranderd is.** De functie achter de accordeerpagina (`?accord=…`), waar een klant een offerte, onderhoudsplan of houtrot-opgave bekijkt en erop reageert:
- Een naam mag maximaal 200 tekens zijn, een opmerking, reden of vraag maximaal 5000 tekens. Langer wordt geweigerd met een zin voor de klant; er wordt niets afgekapt, zodat wat er staat altijd is wat de klant schreef.
- Via één link kunnen maximaal 20 vragen gesteld worden. Akkoord geven en afwijzen blijven daarna gewoon mogelijk.
- Een vraag zonder tekst wordt geweigerd.
- Gaat er aan onze kant iets mis, dan krijgt de bezoeker één algemene zin; wat er precies misging staat in het logboek van de functie.

Aan openen, akkoord, afwijzen, de verloopcontrole, het online kiezen van opties, de mails en `index.html` (v4.138.0) is niets gewijzigd. "Verify JWT" staat aan, zoals het stond.

**Wat de gebruiker ervan merkt.** Niets bij gewoon gebruik. GEMETEN 22-12-2026 op 153 links: de langste naam tot nu toe was 56 tekens, de langste opmerking 512, de langste vraag 550, en het meeste aantal vragen op één link 2.

**Als het stukgaat.** De accordeerpagina toont een weigering als "Versturen mislukt: …".
- "Uw naam is te lang (maximaal 200 tekens)." of "Uw bericht is te lang (maximaal 5000 tekens). …" → de klant kort zijn tekst in, of belt of mailt.
- "U heeft via deze link al 20 vragen gesteld. …" → de klant neemt rechtstreeks contact op; akkoord en afwijzen werken nog.
- "Typ uw vraag." → er is een vraag zonder tekst verstuurd.
- "Er ging iets mis aan onze kant. Probeer het later opnieuw of neem contact met ons op." → de functie kon de link niet lezen of de reactie niet opslaan. Er is dan niets vastgelegd en geen mail verstuurd. In het logboek van de functie staat een regel die begint met "offerte-accord fout bij", met de plek en de oorzaak.
- Terugzetten: versie 45 opnieuw uitrollen, met "Verify JWT" AAN. De bron van versie 45 is op 22-12-2026 als terugvalbestand aan Gian geleverd. Aan de gegevens is niets veranderd.

**Hoe er is uitgerold.** Anders dan de functies van 21 december heeft Gian deze versie zelf in het Supabase-dashboard geplakt (22-12-2026, rond 13:29 uur): de werkruimte van Claude mocht de code niet versturen omdat het afzenderadres van de mails erin staat. Reken daar bij een volgende wijziging van deze functie opnieuw op.

**Getest.** GETEST 22-12-2026 in Deno 2.9.9 tegen een nagebootste database, opslag en mailserver, versie 45 en 46 naast elkaar, 78 controles: in 32 bestaande situaties (openen, intern bekijken, verlopen link, akkoord, dubbel akkoord, afwijzen, vraag, onderhoudsplan met en zonder betaalkeuze, houtrot-opgave, en precies op de grenzen 200, 5000 en de 20e vraag) is het antwoord, de opgeslagen rij en de verstuurde mail gelijk aan versie 45; de nieuwe weigeringen slaan niets op en versturen niets. Niet nagebootst: het online kiezen van opties en de PDF-link; die code is niet aangeraakt. GEMETEN na het uitrollen (13:30 uur): de teruggelezen code is gelijk aan het geteste bestand, op de laatste twee regelovergangen na die bij het plakken zijn weggevallen; de nabootsing is opnieuw gedraaid op de teruggelezen code, met dezelfde uitkomst. Eén proefaanroep met een niet-bestaande link en een lege vraag gaf de nieuwe weigering; er is niets opgeslagen. **Getest in echt gebruik** door Gian op 22-12-2026 op een proefofferte naar zijn eigen adres: "werkt allemaal". GEMETEN in het logboek en de tabel: de link is tussen 17:28 en 17:31 uur twee keer geopend, één vraag opgeslagen (17:29 uur), één reactie geweigerd (17:31:13 uur) en het akkoord vastgelegd om 17:31:37 uur, waarna de calculatie op geaccepteerd stond; geen waarschuwing of fout in het logboek van de functie. **Niet in echt gebruik getest:** afwijzen, de knop Zelf bekijken en een verlopen link; die zijn alleen in de nabootsing bewezen en volgen in het gewone gebruik.

**Nog open van stap 4.** Twee punten die `index.html` raken (de knop Zelf bekijken en een terugval bij het maken van een link) komen in een gewone app-levering met eigen versienummer.

## Wat er op 22 december 2026 gedaan is: Zelf bekijken stuurt de eigen inlog mee en een accordeerlink krijgt alleen een sterk token (index.html v4.139.0, oplevering.html v0.4.1, geen SQL)

**Aanleiding.** Vervolg op het nalopen van de Edge Functions op 21 december 2026 (stap 4, de twee punten die de app raken). Gian koos op 22-12-2026 om 18:02 uur voor alle drie de plekken en zei "bouw door".

**Wat er veranderd is.**
- De knop Zelf bekijken (in het venster Accordeerlink en op de Onderhoudsplan-tab) opent de klantpagina zoals altijd. De klantpagina leest dan de inlog van de calculatie uit dezelfde browser en stuurt die mee naar de Edge Function offerte-accord. Een klant die zijn link opent, stuurt niets extra mee; voor hem verandert er niets.
- De klantpagina meldt vóór het versturen als een naam (meer dan 200 tekens) of bericht (meer dan 5000 tekens) te lang is. De grenzen zijn dezelfde als in offerte-accord.
- Een nieuwe accordeerlink (offerte, onderhoudsplan, houtrot-opgave) krijgt zijn token alleen nog uit de sterke bron van de browser. Kan de browser dat niet, dan komt er geen link.

**Wat de gebruiker ervan merkt.** Bij gewoon gebruik niets.

**Als het stukgaat.**
- Zelf bekijken toont "Deze link werkt niet" → de klantpagina kon de offerte niet ophalen. Kijk in het logboek van offerte-accord. De inlog kan het niet zijn: wordt die geweigerd, dan vraagt de pagina het vanzelf nog een keer op als bezoeker.
- Bij het maken van een link staat "Deze browser kan geen veilige link maken." (in de oplever-app: "deze browser kan geen veilige link maken") → een actuele versie van Chrome, Edge, Safari of Firefox gebruiken. Er is dan geen link gemaakt en geen mail verstuurd.
- Terugzetten: `index.html` v4.138.0 en `oplevering.html` v0.4.0 uit de geschiedenis van GitHub. Aan de gegevens is niets veranderd.

**Getest.** GETEST 22-12-2026 met `test_accordeerlink_v4.139.0.js` (35 controles, alle goed); zie `CHANGELOG.md`. Test in echt gebruik door Gian volgt na het samenvoegen; de uitkomst komt in de sectie over versie 47 van offerte-accord.

## Wat er op 22 december 2026 gedaan is: Zelf bekijken telt alleen nog stil voor een ingelogde medewerker (Edge Function offerte-accord versie 47, geen app-wijziging, geen SQL)

**Aanleiding.** Sluitstuk van de sectie hierboven over index.html v4.139.0: de app stuurt bij Zelf bekijken de eigen inlog mee, de functie kijkt er nu naar. Besluit Gian 22-12-2026, 18:02 uur: zonder geldige inlog van een medewerker opent de pagina wel, maar telt de opening mee.

**Wat er veranderd is.** offerte-accord behandelt een opening met `intern=1` alleen nog als interne opening (niet geteld, geen seintje "voor het eerst geopend") als er een geldige sessie bij zit van een account dat in `taken_rollen` staat. In elk ander geval opent de pagina gewoon en telt de opening als die van een bezoeker. Zonder `intern=1` wordt er niets nagevraagd; de route van de klant, het reageren en de mails zijn niet gewijzigd. "Verify JWT" staat aan, zoals het stond.

**Wat de gebruiker ervan merkt.** Zelf bekijken werkt stil in de browser waarin je in de calculatie bent ingelogd. Open je een accordeerlink in een privévenster of op een apparaat waar je niet bent ingelogd, dan telt hij mee en komt bij de eerste keer het seintje, ook als `intern=1` in het adres staat. Een nieuw account moet in `taken_rollen` staan om stil te kunnen kijken.

**Als het stukgaat.**
- Je krijgt een seintje "voor het eerst geopend" van je eigen Zelf bekijken → je was in die browser niet (meer) ingelogd in de calculatie, of je account staat niet in `taken_rollen`. Log in de calculatie opnieuw in en kijk in `taken_rollen`. In het logboek van de functie staat bij een storing van de controle een regel die begint met "intern:".
- De pagina zelf blijft altijd openen: een mislukte controle weigert niets, ze laat de opening alleen meetellen.
- Terugzetten: versie 46 opnieuw uitrollen, met "Verify JWT" AAN. De bron van versie 46 is op 22-12-2026 als terugvalbestand aan Gian geleverd. Aan de gegevens is niets veranderd.

**Hoe er is uitgerold.** Door Gian zelf geplakt in het Supabase-dashboard (22-12-2026, 19:47 uur), nadat index.html v4.139.0 live stond en Zelf bekijken daarmee werkte. Die volgorde is nodig: zonder de inlog uit de app zou elke Zelf bekijken meetellen.

**Getest.** GETEST 22-12-2026 in Deno 2.9.9 tegen een nagebootste database, auth-dienst en mailserver, versie 46 en 47 naast elkaar, 73 controles: de klantroute en het reageren zijn gelijk aan versie 46; een medewerker met geldige inlog kijkt stil; alleen de openbare sleutel, geen inlog, een verzonnen sessie, een account buiten `taken_rollen` en een onbereikbare controle tellen mee en de pagina opent in al die gevallen. GEMETEN na het uitrollen: de teruggelezen code is gelijk aan het geteste bestand op de laatste regelovergang na; de nabootsing is opnieuw gedraaid op de teruggelezen code, zelfde uitkomst. **Getest in echt gebruik** door Gian op 22-12-2026 op een proefofferte. GEMETEN in het logboek en de tabel: Zelf bekijken om 19:47 en 19:48 uur kwam binnen met `intern=1` en een ingelogde sessie en werd niet geteld (de link bleef op 0 keer geopend, geen seintje); dezelfde link in een venster zonder inlog om 19:51 uur werd geteld (1 keer geopend) en Gian meldde dat het seintje kwam ("klopt nu"). Daarmee is ook bewezen dat de app van v4.139.0 de inlog meestuurt. **Niet in echt gebruik getest:** `intern=1` in een venster zonder inlog, en een account buiten `taken_rollen`; die zijn alleen in de nabootsing bewezen.

**Hiermee is stap 4 van de reparaties van 21 december 2026 af.**

## Wat er op 24 december 2026 gedaan is: een regel eerst alleen benoemen, het verfsysteem later (index.html v4.140.0, geen SQL)

**Aanleiding.** Gian wil bij de opname soms alleen een regel benoemen en meten, en op kantoor het verfsysteem erbij zetten. Tot v4.139.0 kon een regel in de app alleen ontstaan door een verfsysteem te kiezen. Besluiten Gian 24-12-2026, 15:03 uur: de keuze komt in de bestaande keuzelijst, en een offerte wordt geblokkeerd zolang zo'n regel aan staat.

**Wat er veranderd is.**
- Achter "+ Verfsysteem toevoegen" staat bovenaan "Nog geen verfsysteem, alleen benoemen". Dat maakt een rij in `calc_regels` zonder `systeem_id`, met lege `systeem_naam`, `systeem_eenheid` m² en zonder rijen in `calc_regel_stappen`.
- Zo'n regel draagt het label "nog geen verfsysteem" en kost € 0. Met "🔄 kies verfsysteem" komt het systeem erbij; naam, hoeveelheid, toeslag en meetstaat blijven. Rekent het gekozen systeem in een andere eenheid en zijn er metingen, dan volgt de hoeveelheid de meetstaat in die eenheid en noemt de melding het nieuwe totaal.
- Zolang een regel zonder verfsysteem meetelt (aan, of bij een optie), maakt de app geen offerte, geen PDF, geen Yoobi-offerte en geen accordeerlink. De melding noemt de regels.

**Geen wijziging in de database, geen Edge Function, geen cronjob.** De kolommen lieten dit al toe (gemeten 24-12-2026). De eerste regels van dit soort zijn op 17-12-2026 door Claude rechtstreeks in de database gezet (twee calculaties).

**Bewust niet.** Een regie-offerte wordt niet tegengehouden. Het onderhoudsplan heeft dit vangnet niet: een regel zonder verfsysteem telt daar voor € 0 mee.

**Als het stukgaat.**
- "Er kan nog geen offerte gemaakt worden" met een lijst regels → die regels hebben geen verfsysteem. Kies er een met 🔄 in de Calculatie-tab, of zet de regel uit. Op 24-12-2026 gold dit voor 14 regels in één calculatie en voor geen andere.
- Wordt een offerte geweigerd terwijl elke regel een systeem lijkt te hebben → zoek in de Calculatie-tab naar het label "nog geen verfsysteem", ook in onderdelen die een optie voor de klant zijn. In de database: `select * from calc_regels where systeem_id is null and coalesce(systeem_naam,'') = ''`.
- Een regel toont "onbekend systeem" in plaats van het label → die heeft wel bewerkingen maar geen systeemnaam. Dat hoort de app niet te kunnen maken; geef hem met 🔄 een systeem.
- Terugzetten: `index.html` v4.139.0 uit de geschiedenis van GitHub. Regels zonder verfsysteem die intussen zijn gemaakt blijven bestaan en werken in v4.139.0 zoals de regels van 17-12: ze tonen "onbekend systeem", kosten € 0 en houden een offerte niet tegen.

**Getest.** GETEST 24-12-2026 met `test_regel_zonder_systeem_v4.140.0.js` (79 controles, alle goed); zie `CHANGELOG.md`. Niet getest in de browser of op de iPad; test in echt gebruik door Gian volgt na het uploaden.

## Wat er op 27 december 2026 gedaan is: een losse pagina om een wachtwoord te wijzigen of te herstellen (wachtwoord.html v0.1.0, geen SQL, geen Edge Function)

**Aanleiding.** Voor twee accounts was er geen plek waar Gian zelf een nieuw wachtwoord kon intikken: het account van de voorraad-app (die app heeft geen wachtwoordvenster) en een account dat de Calculatie-app niet binnenlaat. Besluiten Gian 27-12-2026, 11:42 en 11:44 uur. Dit herziet zijn besluit van 26-12-2026 om geen losse pagina te maken.

**Wat er is.**
- Eén bestand, `wachtwoord.html`, adres https://gianernes.github.io/schilders-calc/wachtwoord.html. Geen tegel op de startpagina en geen link in de apps.
- De pagina werkt voor twee Supabase-projecten: `schilders-calc` (de suite) en `schilder-voorraad` (de voorraad-app). Je kiest bovenaan welke.
- Wijzigen: vers inloggen met het huidige wachtwoord, het nieuwe zetten, daarna het account op alle toestellen uitloggen.
- Vergeten: herstelmail naar het adres van het account; de link komt terug op deze pagina.
- De pagina laadt niets van buiten, gebruikt geen sessie die al op het toestel staat en bewaart zelf niets.

**Ook op 27 december 2026, door Gian in het dashboard van Supabase.** Sessies hebben in beide projecten een einddatum gekregen (een maximale duur en een time-out bij stilte). De waarden en de overige instellingen voor wachtwoorden staan in de projectkennis van het Claude-project, niet hier.

**Nodig in het dashboard, beide projecten.** Bij Authentication, URL Configuration staat het adres van deze pagina bij de toegestane doorstuuradressen. Alleen "Wachtwoord vergeten" heeft dat nodig.

**Geen wijziging in de database, geen Edge Function, geen cronjob.** De andere pagina's zijn niet gewijzigd. "Wachtwoord vergeten?" in de Calculatie-app zelf is niet aangepast.

**Als het stukgaat.**
- "E-mailadres of huidig wachtwoord klopt niet" → er is niets gewijzigd. Kijk of bovenaan het juiste project gekozen is: Suite en Voorraad hebben elk hun eigen accounts.
- "Het wachtwoord is gewijzigd, maar overal uitloggen is niet gelukt" → het nieuwe wachtwoord geldt. Oude sessies lopen dan door tot ze vanzelf verlopen. Log het account uit met de uitlogknop van de app, of beëindig de sessies in het dashboard van Supabase bij Authentication, Users.
- De herstelmail komt niet aan → kijk in het postvak van het adres van het account, ook bij ongewenste mail. Komt er niets, kijk dan bij Authentication, URL Configuration of het adres van de pagina er staat.
- De link uit de herstelmail opent de pagina met "verlopen of al gebruikt" → vraag een nieuwe herstelmail aan; een link werkt één keer.
- De pagina meldt bij herstel dat de server om het huidige wachtwoord vraagt → dat hangt aan een instelling bij Authentication, Sign In / Providers, Email. Gian zet die tijdelijk uit, herstelt het wachtwoord en zet haar weer aan.
- Wachtwoord kwijt en de pagina werkt niet → Gian kan in het dashboard van Supabase bij Authentication, Users een herstelmail laten sturen. (Gecorrigeerd 30-12-2026: hier stond "altijd", zonder dat het getest was. Zie de sectie van 30 december 2026 voor wat wel en niet geproefd is.)
- Terugzetten: `wachtwoord.html` uit de repo halen. De pagina verandert zelf niets aan de database of aan de apps.

**Getest.** GETEST 27-12-2026 in een nabootsing met `test_wachtwoord_v0.1.0.js` (63 controles, alle goed, met tegenproef); zie `CHANGELOG_wachtwoord.md`. Niet getest tegen de echte inlogdienst, niet in een echte browser en niet met een echte herstelmail. De proef op een proefaccount volgt na het goedkeuren; tot dan geldt de pagina niet als werkend.

## Wat er op 30 december 2026 gedaan is: wachtwoord.html v0.1.1 (alleen tekst), de noodroute rechtgezet, en voorraad-app 2.27.4 vastgelegd (geen SQL, geen Edge Function)

**Aanleiding.** De wachtwoordpagina is tussen 27 en 30 december 2026 in het echt gebruikt. Daarbij bleken twee teksten niet duidelijk genoeg, en bleek een zin in de sectie van 27 december niet getest. Akkoord Gian 30-12-2026, 12:43 uur.

**wachtwoord.html v0.1.1.** Alleen tekst; de pagina doet hetzelfde als v0.1.0.
- Onder de knop Suite staat nu dat de Suite meerdere accounts heeft, elk met een eigen wachtwoord, en dat het ingevulde e-mailadres bepaalt welk wachtwoord wijzigt.
- De groene regels noemen het e-mailadres van het gewijzigde account.
- Bij "op alle toestellen uitgelogd" staat dat een toestel waarop de app nog open stond, nog korte tijd kan blijven werken en daarna vanzelf om opnieuw inloggen vraagt.

**De noodroute, rechtgezet.** In de sectie van 27 december stond dat Gian "altijd" vanuit het dashboard een herstelmail kan laten sturen. Zo'n mail komt uit op het adres dat in het project bij Authentication, URL Configuration als Site URL staat.
- Voorraadproject: geproefd op 27-12-2026 op een proefaccount; de mail kwam uit op de wachtwoordpagina.
- Suite: niet geproefd. De Site URL van de suite wijst naar de startpagina van de suite en niet naar de wachtwoordpagina. Gebruik in de suite de knop "Wachtwoord vergeten?" op de wachtwoordpagina zelf; die geeft het adres van de pagina mee. Ook die route is in de suite nog niet geproefd.
- Vóór een herstelmail in de suite nodig is: eerst proeven, of Gian besluit de Site URL te wijzigen. Dat raakt ook andere mails van de inlogdienst en is daarom een eigen besluit.

**In het echt gebruikt (door Gian, Chrome op de Mac, v0.1.0).** Wijzigen met het huidige wachtwoord: proefaccount (27-12), voorraad-app (28-12) en suite (30-12). Wachtwoord vergeten met een echte herstelmail: proefaccount in het voorraadproject (27-12).

**Les.** Het nieuwe wachtwoord eerst op het kluisblad, dan pas op de pagina. En: de suite heeft meerdere accounts; een wissel van het ene account vervangt niet het wachtwoord van het andere.

**Voorraad-app 2.27.4 (28-12-2026, eigen repo `GianErnes/voorraad-app`).** Na een verlopen of beëindigde sessie kon het venster "Wie ben jij vandaag?" verschijnen met een lege lijst en na het inloggen blijven staan. Sinds 2.27.4 haalt de app zonder inlog niets op en sluit dat venster zodra de medewerker bekend is. GETEST in een nabootsing (`test_voorraad_inlogvenster.js` in die repo); de versie is door Gian op zijn toestel gezien op 29-12-2026.
- Als het stukgaat: verschijnt het lege venster toch, herlaad dan de app en log opnieuw in; tik geen naam in.

**Getest.** GETEST 30-12-2026 in een nabootsing met `test_wachtwoord_v0.1.1.js` (68 controles, alle goed; tegenproef op v0.1.0 zakt op 5). Niet getest: v0.1.1 in een echte browser.

## Wat er op 31 december 2026 gedaan is: Financieel over de jaarwissel (financieel.html v1.3.0, geen SQL, geen Edge Function)

**Aanleiding.** De eerste jaarwissel van de Financieel-app. De Yuki-vuller
rekent vanaf 1 januari vanzelf met het nieuwe jaar als lopend jaar en het
oude als vergelijkingsjaar. In de pagina stonden de jaartallen vast in de
opschriften.

**Wat er nu is.**

- De opschriften met een jaartal volgen het tijdstip waarop de cijfers zijn
  ververst (`bijgewerkt_op` van `fin_dashboard`), niet de klok van het
  toestel.
- Het btw-blok heet "Lopende maand" met maand en jaar. De aangifte gaat per
  maand (opgave Gian, 31-12-2026).
- In januari tonen de tegels Omzet en Resultaat geen percentage tegen vorig
  jaar.
- De knoppen van de werkvoorraad zijn "tot en met": werk dat eerder is
  gestart en nog open staat, telt mee.

**Wat een opvolger moet weten.**

- De vuller levert alleen het lopende en het vorige jaar. Een derde jaar in
  beeld vraagt een wijziging van de vuller; dat is voorgesteld en nog niet
  gebouwd.
- Niets aan toegang, geplande taken, Edge Functions of tabellen is gewijzigd.
- Test: `test_financieel_jaarwissel_v1.3.0.js` (testbrowser, nagebootste
  cijfers, klok rond de jaarwissel).
- Niet getest in echt gebruik op het moment van schrijven; dat kan pas na de
  eerste verversing van 1 januari 2027.

## Wat er op 31 december 2026 gedaan is: dashboard, ook Verzonden per jaar in- en uit te klappen (index.html v4.141.0, geen SQL, geen Edge Function)

**Aanleiding.** Vraag Gian 31-12-2026: hebben alle lijsten op het dashboard een sublijst met jaartal? Alleen Geaccepteerd en Verloren hadden die (v4.42.0). Besluiten Gian 31-12-2026, 13:25 uur: alleen Verzonden erbij, oudere jaren dicht.

**Wat er veranderd is.**
- `JAAR_STATUSSEN` is `['verzonden', 'geaccepteerd', 'verloren']`: die drie statusgroepen krijgen op het calculatiedashboard een jaarkop met aantal en totaal. Het jaar is het jaar van aanmaak van de calculatie (`_jaarVan`, kolom `aangemaakt`), niet van verzenden of akkoord.
- Startstand bij meer dan één jaar. Geaccepteerd en Verloren: alle jaren dicht (ongewijzigd). Verzonden (`JAAR_NIEUWSTE_OPEN`): het nieuwste jaar open, de oudere dicht. Bij precies één jaar staat dat jaar in alle drie open.
- De stand zit alleen in het geheugen van de browser (`_jaarCollapsed`, `_jaarGezien`); na opnieuw laden geldt de startstand weer. Bij zoeken is de lijst plat.

**Geen wijziging in de database, geen Edge Function, geen cronjob.**

**Bewust niet.** Afspraak, Concept, Gereed, Planbasis, de Prullenbak en de lijst met onderhoudsplannen blijven plat.

**Als het stukgaat.**
- "Ik mis verzonden offertes van vorig jaar" → ze staan onder de dichte jaarkop in Verzonden; klik op de kop, of zoek op naam (zoeken toont alles plat).
- Een calculatie staat onder een onverwacht jaar → het jaar volgt de aanmaakdatum, niet de verzenddatum.
- Terugzetten: in `index.html` `'verzonden'` uit `JAAR_STATUSSEN` halen, of v4.140.0 uit de geschiedenis van GitHub. Er zijn geen gegevens om terug te draaien.

**Getest.** GETEST 31-12-2026 met `test_verzonden_jaarlaag_v4.141.0.js` (36 controles, alle goed, Geaccepteerd en Verloren vergeleken met v4.140.0); zie `CHANGELOG.md`. Niet getest in de browser of op de iPad; test in echt gebruik door Gian volgt na het uploaden.

## Wat er op 2 januari 2027 gedaan is: herstellen uit de backup zonder oude sleutel (herstel.html, nieuwe hulpfunctie herstel-hulp voor een nieuw project, geen SQL, niets in live)

**Aanleiding.** `herstel.html` eiste de legacy service-sleutel van het nieuwe project. Supabase voert de oude sleutels af; de nieuwe geheime sleutel werkt niet vanuit een browser. Of een project dat vandaag wordt aangemaakt nog een oude sleutel heeft, is niet bekend. De noodroute kon dus stuk zijn zonder dat iemand het wist. Ontwerp vastgesteld door Gian op 2-1-2027, na een controle door een tweede project.

**Wat er veranderd is.**
- `herstel.html`: nieuw vak 0 maakt een herstelwachtwoord en een eindtijd (6 uur vooruit, wereldtijd) en toont de twee secretnamen met een kopieerknop. Keuze tussen de nieuwe weg (voorkeur) en de oude weg. Langs de nieuwe weg gaan de twee aanroepen (`herstel_tel`, `herstel_laad_tabel`) naar de Edge Function `herstel-hulp` in het doelproject in plaats van rechtstreeks naar de database. De pagina weigert het adres van het live project, langs beide wegen.
- `herstel-hulp`: nieuwe, tijdelijke Edge Function voor een **nieuw** project. Staat in `ernes-edge-functions`, niet hier, en wordt in live nooit uitgerold.
- `INSTAP.md` hoofdstuk 5: stap 2a (nieuw project dichtzetten vóór het laden) en stap 3 herschreven. `SYSTEEM.md` 4.9 bijgewerkt; de alinea "Sleutels (weetje 08-11)" rechtgezet.

**Niet veranderd.** De databasefuncties, het herbouwbestand, de backup, de geplande taken, de functies in live, de apps.

**Getest.** GETEST 2-1-2027 in een nabootsing: 32 controles op de functie, 34 op de pagina in een testbrowser, alle goed. **Niet getest in een echt project.** De hersteltest in een nieuw, leeg project volgt; tot die gelukt is, is de nieuwe weg niet bewezen en blijft de oude weg in de pagina.

**Wat een opvolger moet weten.**
- Na een geslaagde hersteltest gaat de oude weg uit de pagina (besluit Gian 2-1-2027) en gaat de aantekening "nog niet in het echt geoefend" uit `INSTAP.md`.
- De eindtijd is geen gemak maar een slot: zonder geldige eindtijd doet de functie niets. Tik haar niet zelf; laat de pagina haar maken.
- Terugzetten: de vorige `herstel.html` uit de geschiedenis van GitHub. Er is niets in live of in de database om terug te draaien.
