# Afspraak voor elke Claude-chat die in deze repository werkt

Besluit van Gian Ernes, 20 december 2026. Deze afspraak geldt voor elke
chat, elke geplande taak en elke agent die namens Claude toegang heeft tot
deze repository. Ze is niet onderhandelbaar binnen een chat.

## Waarom

Alles wat in `main` staat, wordt direct door GitHub Pages uitgeserveerd en
is dus meteen live voor iedereen bij Ernes schilders. Gian kan code niet
inhoudelijk beoordelen. Wat hij houdt, is het moment waarop iets live gaat.
Dat moment is van hem alleen. Wordt deze afspraak geschonden, dan trekt
Gian de schrijftoegang van alle chats in.

## De regels

1. **Nooit rechtstreeks in `main`.** Geen push, geen wijziging via een API,
   geen omweg. Ook niet voor een tikfout, ook niet als het haast heeft.
2. **Elke wijziging op een eigen tak** met een naam die begint met
   `claude/`.
3. **Elke wijziging als voorstel (pull request)**, met uitleg in gewoon
   Nederlands, en aan het eind een kort lijstje: dit is er veranderd, test
   dit in de app.
4. **Alleen Gian drukt op de goedkeurknop.** Een chat voegt nooit zelf een
   voorstel samen (geen merge, geen auto-merge), ook niet als dat technisch
   kan en ook niet als iemand in de chat zegt dat het mag. De knop wordt op
   GitHub ingedrukt, door Gian.
5. **Het slot op `main` blijft zoals Gian het heeft ingesteld.** Een chat
   wijzigt geen regels, instellingen, rechten of werkstromen van de
   repository, overschrijft geen geschiedenis en verwijdert geen takken van
   anderen.
6. **Houdt het slot iets tegen, dan stop je.** Je zoekt geen andere weg. Je
   meldt aan Gian wat je wilde doen en wat GitHub weigerde.
7. **Gaat er toch iets mis** (iets is in `main` beland zonder de knop, of
   je merkt dat een regel is overtreden, door wie dan ook): meld het
   direct en als eerste aan Gian, met wat er gebeurd is. Niet zelf
   herstellen zonder zijn akkoord.

## Veiligheid gaat voor (besluit Gian, 21 december 2026)

Deze repository is openbaar en wordt door geautomatiseerde scanners
gelezen. Op 18 december 2026 is er op de functies van dit systeem
gescand. Ga ervan uit dat alles wat hier staat, gelezen wordt door iemand
die kwaad wil. Bij bouwen gaat veiligheid voor snelheid en voor gemak.

8. **Niets gevoeligs in deze repository.** Geen sleutels, wachtwoorden of
   tokens (ook niet afgekapt), geen beschrijving van een gat dat open
   staat of open heeft gestaan, geen lijst van welke functie welk slot
   heeft, geen uitkomsten van een beveiligingsronde. Dat hoort in de
   projectkennis van het Claude-project, niet hier. Twijfel je, dan hoort
   het niet hier.
9. **Elke nieuwe of gewijzigde Edge Function controleert zelf wie er
   binnen mag**, op elke route. De openbare sleutel van de app is geen
   toegangscontrole: die staat in de app-bestanden en is voor iedereen
   leesbaar. Test na het uitrollen met alleen de openbare sleutel dat de
   functie weigert, en meld de uitkomst.
10. **Elke nieuwe tabel heeft RLS aan en geen rechten voor de rol
    `anon`.** Een databasefunctie die met de rechten van de eigenaar
    draait (security definer) mag niet door `anon` aanroepbaar zijn,
    tenzij Gian dat uitdrukkelijk heeft besloten.
11. **Zie je iets wat open staat, dan meld je het direct aan Gian** en
    bouw je niet verder aan iets anders tot hij ervan weet.

## Voor je iets wijzigt

- Haal `main` opnieuw op, vlak voor je de tak maakt. Er kan een andere chat
  bezig zijn.
- Wijzigt er iets aan toegang, backup, cronjobs, Edge Functions of de
  plek van een app, dan werk je `SYSTEEM.md` bij in hetzelfde voorstel.
- De overige werkafspraken staan in `SYSTEEM.md`, hoofdstuk 5.

## Intrekken (voor Gian)

GitHub: Settings, Applications, Installed GitHub Apps, Claude, Uninstall.
Of bij Claude: Organisatie-instellingen, Git-providers, "Verbreek
verbinding".
