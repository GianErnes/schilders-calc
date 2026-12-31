// test_financieel_jaarwissel_v1.3.0.js — hoort bij financieel.html v1.3.0 (jaartallen lopen mee met de
// cijfers, btw-opschrift per maand, geen pijltje in januari, werkvoorraad "tot en met" over de jaargrens).
// Gebruik: node test_financieel_jaarwissel_v1.3.0.js <financieel.html>
// Nodig: playwright met chromium. De pagina draait in een echte browser; Supabase is nagebootst en alle
// cijfers zijn verzonnen. Er gaat niets naar buiten: elk verzoek dat geen bestand is wordt afgebroken.
const path = require('path');
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/npm-tools/node_modules/playwright'); }
const pad = process.argv[2];
if (!pad) { console.log('Gebruik: node test_financieel_jaarwissel_v1.3.0.js <financieel.html>'); process.exit(2); }
let goed = 0, mis = 0;
function check(naam, v, detail) { if (v) goed++; else { mis++; console.log('  MIS  ' + naam + (detail !== undefined ? ' :: ' + String(detail).slice(0, 200) : '')); } }

const M = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
// Dashboardcijfers zoals de vuller ze schrijft, met n maanden van het lopende jaar gevuld.
function dash(n) {
  return {
    omzet: { jaar: 1000 * n, vorig: 9000 * n }, resultaat: { jaar: 300 * n, vorig: 2000 * n },
    banksaldo: 25000, banksaldoOpbouw: { bankrekeningen: 30000, creditcard: -1000, betalingenOnderweg: -4000 },
    werkkapitaal: { bank: 25000, debiteuren: 8000, voorraad: 2000, crediteuren: 3000, btw: 1500 },
    maanden: M.map((m, i) => ({ m, nu: i < n ? 1000 : null, res: i < n ? 300 : null, vorig: 9000 })),
    banksaldoMnd: M.map((m, i) => ({ m, nu: i < n ? 25000 : null, vorig: 20000 })),
    debiteuren: { d0: 5000, d30: 2000, d60: 1000 }, crediteuren: { d0: 2000, d30: 1000, d60: 0 },
    btw: { bedrag: 1200, type: 'te betalen', omzetBtw: 2100, voorbelasting: 900, periode: '2026-12', ingediend: false, deadline: '28 februari 2027' },
    kosten: [{ naam: 'Inkoop', bedrag: 400 }], kostenPerMaand: M.slice(0, n).map(m => ({ m, kosten: [{ naam: 'Inkoop', bedrag: 400 }] })),
  };
}
// Werkvoorraad: startjaren rond de jaargrens, plus een project zonder startdatum.
const WV = { projecten: [
  { klant: 'Proef A', naam: 'loopt door, eerder gestart', startdatum: '03-11-2025', einddatum: '15-02-2027', aanneemsom: 100, resturen: 1 },
  { klant: 'Proef B', naam: 'loopt door, vorig jaar gestart', startdatum: '01-12-2026', einddatum: '20-01-2027', aanneemsom: 200, resturen: 2 },
  { klant: 'Proef C', naam: 'start dit jaar', startdatum: '10-03-2027', einddatum: '20-03-2027', aanneemsom: 400, resturen: 4 },
  { klant: 'Proef D', naam: 'start volgend jaar', startdatum: '10-03-2028', einddatum: '20-03-2028', aanneemsom: 800, resturen: 8 },
  { klant: 'Proef E', naam: 'start later', startdatum: '10-03-2030', einddatum: '20-03-2030', aanneemsom: 1600, resturen: 16 },
  { klant: 'Proef F', naam: 'zonder start', startdatum: '', einddatum: '', aanneemsom: 3200, resturen: 32 },
] };

// Nagebootste supabase-js: sessie aanwezig, drie tabellen.
function stub(dashData, bijgewerkt) {
  return `window.supabase = { createClient: function () {
    var T = { fin_dashboard: { data: ${JSON.stringify(dashData)}, bijgewerkt_op: ${JSON.stringify(bijgewerkt)} },
              fin_werkvoorraad: [{ peildatum: '2026-12-30', data: ${JSON.stringify(WV)} }], fin_berichten: [] };
    function q(t) { var o = { select: function () { return o; }, eq: function () { return o; }, order: function () { return o; }, limit: function () { return o; },
        single: function () { return Promise.resolve({ data: T[t], error: null }); },
        then: function (a, b) { return Promise.resolve({ data: T[t], error: null }).then(a, b); } }; return o; }
    return { auth: { getSession: function () { return Promise.resolve({ data: { session: { user: { id: 'x' } } } }); },
                     signInWithPassword: function () { return Promise.resolve({ error: null }); } },
             from: q };
  } };`;
}

async function open(browser, klok, n, bijgewerkt) {
  const ctx = await browser.newContext({ timezoneId: 'Europe/Amsterdam', locale: 'nl-NL' });
  const page = await ctx.newPage();
  const fouten = [];
  page.on('pageerror', e => fouten.push(String(e)));
  await page.clock.install({ time: new Date(klok) });
  await page.route('**/*', r => {
    const u = r.request().url();
    if (u.startsWith('file:')) return r.continue();
    if (u.includes('supabase-js')) return r.fulfill({ contentType: 'application/javascript', body: stub(dash(n), bijgewerkt) });
    return r.abort();
  });
  await page.goto('file://' + path.resolve(pad));
  await page.waitForFunction(() => document.querySelector('#wvFilter') && document.querySelector('.wrap').style.display !== 'none');
  const tekst = sel => page.$eval(sel, e => e.textContent.replace(/\s+/g, ' ').trim());
  const wv = async knop => { if (knop) await page.click('#wvFilter button[data-wvf="' + knop + '"]');
    return { som: await tekst('.wv-totalen .wt:nth-child(1) .v'), aantal: await tekst('.wv-totalen .wt:nth-child(3) .v'),
             knoppen: await page.$$eval('#wvFilter button', bs => bs.map(b => b.textContent)),
             actief: await page.$eval('#wvFilter button.actief', b => b.dataset.wvf) }; };
  return { page, ctx, fouten, tekst, wv, alles: () => page.$eval('.wrap', e => e.innerText) };
}

(async () => {
  const browser = await pw.chromium.launch();

  // 1. 2 januari 2027, eerste cijfers van het nieuwe jaar
  let P = await open(browser, '2027-01-02T09:00:00+01:00', 1, '2027-01-02T05:00:04Z');
  let t = await P.alles();
  check('1 geen scriptfouten', P.fouten.length === 0, P.fouten.join(' | '));
  check('1 kop Boekjaar 2027', (await P.tekst('header .sub')).startsWith('Boekjaar 2027'), await P.tekst('header .sub'));
  check('1 tegel Omzet 2027', /Omzet 2027/.test(await P.tekst('#kpis')));
  check('1 tegel Resultaat 2027', /Resultaat 2027/.test(await P.tekst('#kpis')));
  check('1 geen pijltje in januari', !/[▲▼]\s*\d+%\s*vs vorig jaar/.test(await P.tekst('#kpis')), await P.tekst('#kpis'));
  check('1 uitleg in januari, twee keer', ((await P.tekst('#kpis')).match(/vergelijking volgt na januari/g) || []).length === 2);
  check('1 legenda omzet', /Omzet 2027/.test(t) && /Omzet 2026/.test(t) && /Resultaat 2027 \(opgebouwd\)/.test(t));
  check('1 zelfde periode 2026', /Zelfde periode 2026/.test(await P.tekst('#chartTotals')), await P.tekst('#chartTotals'));
  check('1 liquiditeit 2027 tegen 2026', /Stand per maandeinde, 2027 tegen 2026/.test(t));
  check('1 legenda bank', /Banksaldo 2027/.test(t) && /Banksaldo 2026/.test(t));
  check('1 zelfde maand 2026', /Zelfde maand 2026/.test(await P.tekst('#bankHead')), await P.tekst('#bankHead'));
  check('1 btw lopende maand', (await P.tekst('#btwSub')) === 'Lopende maand (januari 2027)', await P.tekst('#btwSub'));
  check('1 nergens kwartaal', !/kwartaal/i.test(t));
  check('1 nergens 2025 in de vaste opschriften', !/2025/.test(t.replace(/03-11-2025/g, '')), (t.match(/.{20}2025.{10}/) || [''])[0]);
  check('1 aria bankgrafiek', (await P.page.$eval('#bankChart svg', e => e.getAttribute('aria-label'))) === 'Banksaldo per maand, 2027 tegen 2026');
  check('1 versie', /v1\.3\.0/.test(await P.tekst('#appVersie')));
  // werkvoorraad op 2 januari 2027
  let w = await P.wv();
  check('1 wv knoppen', JSON.stringify(w.knoppen) === JSON.stringify(['T/m 2027', 'Alleen 2028', 'T/m 2028', 'Alles']), w.knoppen);
  check('1 wv standaard t/m volgend jaar', w.actief === 'dit_volgend');
  check('1 wv standaard: A+B+C+D', w.som === '€ 1.500' && w.aantal === '4', w.som + ' / ' + w.aantal);
  w = await P.wv('dit');     check('1 wv t/m 2027: A+B+C', w.som === '€ 700' && w.aantal === '3', w.som + ' / ' + w.aantal);
  w = await P.wv('volgend'); check('1 wv alleen 2028: D', w.som === '€ 800' && w.aantal === '1', w.som + ' / ' + w.aantal);
  w = await P.wv('alles');   check('1 wv alles: A t/m E', w.som === '€ 3.100' && w.aantal === '5', w.som + ' / ' + w.aantal);
  check('1 wv zonder startdatum apart', /Zonder startdatum in Yoobi \(1\)/.test(await P.tekst('#wvInhoud')));
  await P.ctx.close();

  // 2. Nieuwjaarsnacht: toestel staat al in 2027, de cijfers zijn nog van 31 december
  P = await open(browser, '2027-01-01T00:30:00+01:00', 12, '2026-12-31T17:00:05Z');
  t = await P.alles();
  check('2 geen scriptfouten', P.fouten.length === 0, P.fouten.join(' | '));
  check('2 opschrift volgt de cijfers: Boekjaar 2026', (await P.tekst('header .sub')).startsWith('Boekjaar 2026'), await P.tekst('header .sub'));
  check('2 Omzet 2026 tegen 2025', /Omzet 2026/.test(await P.tekst('#kpis')) && /Zelfde periode 2025/.test(await P.tekst('#chartTotals')));
  check('2 btw december 2026', (await P.tekst('#btwSub')) === 'Lopende maand (december 2026)', await P.tekst('#btwSub'));
  check('2 pijltje staat er in december', /[▲▼]\s*\d+%\s*vs vorig jaar/.test(await P.tekst('#kpis')), await P.tekst('#kpis'));
  w = await P.wv();
  check('2 werkvoorraad volgt de klok', JSON.stringify(w.knoppen) === JSON.stringify(['T/m 2027', 'Alleen 2028', 'T/m 2028', 'Alles']), w.knoppen);
  await P.ctx.close();

  // 3. 30 december 2026: zoals het vandaag hoort te zijn
  P = await open(browser, '2026-12-30T15:00:00+01:00', 12, '2026-12-30T10:00:05Z');
  check('3 geen scriptfouten', P.fouten.length === 0, P.fouten.join(' | '));
  check('3 Boekjaar 2026', (await P.tekst('header .sub')).startsWith('Boekjaar 2026'));
  w = await P.wv();
  check('3 wv knoppen 2026', JSON.stringify(w.knoppen) === JSON.stringify(['T/m 2026', 'Alleen 2027', 'T/m 2027', 'Alles']), w.knoppen);
  check('3 wv standaard: A+B+C', w.som === '€ 700' && w.aantal === '3', w.som + ' / ' + w.aantal);
  w = await P.wv('dit'); check('3 wv t/m 2026: A+B', w.som === '€ 300' && w.aantal === '2', w.som + ' / ' + w.aantal);
  await P.ctx.close();

  // 4. Maart 2027: het pijltje is terug
  P = await open(browser, '2027-03-10T09:00:00+01:00', 3, '2027-03-10T05:00:04Z');
  check('4 geen scriptfouten', P.fouten.length === 0, P.fouten.join(' | '));
  check('4 pijltje terug na januari', ((await P.tekst('#kpis')).match(/[▲▼]\s*\d+%\s*vs vorig jaar/g) || []).length === 2, await P.tekst('#kpis'));
  check('4 btw maart 2027', (await P.tekst('#btwSub')) === 'Lopende maand (maart 2027)', await P.tekst('#btwSub'));
  await P.ctx.close();

  // 5. Geen tijdstip bij de cijfers: terugval op de klok van het toestel, geen lege opschriften
  P = await open(browser, '2027-02-03T09:00:00+01:00', 2, null);
  check('5 geen scriptfouten', P.fouten.length === 0, P.fouten.join(' | '));
  check('5 terugval Boekjaar 2027', (await P.tekst('header .sub')).startsWith('Boekjaar 2027'), await P.tekst('header .sub'));
  await P.ctx.close();

  await browser.close();
  console.log(goed + ' goed, ' + mis + ' mis');
  process.exit(mis ? 1 : 0);
})().catch(e => { console.log('TEST GESTOPT: ' + e.message); process.exit(3); });
