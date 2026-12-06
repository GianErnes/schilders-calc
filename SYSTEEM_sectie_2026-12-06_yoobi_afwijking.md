## 6 december 2026 — Yoobi wijkt af van de planning: taak voor Maud en knop in de planning (planning.html v0.32.0, planning_14)

> Deze sectie hoort onderaan SYSTEEM.md. Hij is los geleverd omdat er op 6-12 nog een SYSTEEM.md van de wekelijkse controle (542.614 bytes) op upload wachtte. Plak hem erachter zodra die versie op GitHub staat, of laat Claude het doen.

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

**Open.** De oude functies `herplan_taak_maak`, `plan_projecten_herplan` en `plan_fasen_herplan` staan er nog, ongebruikt. De toestand `wacht` is nog niet in echt gebruik voorgekomen. In hoofdstuk 1 staat nog "een verschoven datum zet Gian zelf in Yoobi"; dat is nu: Maud, via de taak.
