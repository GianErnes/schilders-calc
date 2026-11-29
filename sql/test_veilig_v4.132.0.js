// test_veilig_v4.132.0.js — hoort bij index.html v4.132.0 (stap 2: opties veilig maken).
// Controlerapport 2026-11-29, bevindingen 3, 5, 6, 7, 8 en 9: de app meldt alleen "vastgelegd"
// of "verwerkt" als het in de database staat, en elke fout onderweg is zichtbaar.
// Gebruik: node test_veilig_v4.132.0.js <index.html v4.131.2> <index.html v4.132.0>
// Nodig: npm install acorn, en in dezelfde map test_keuzes_laad.js en test_keuzes_fixture.js.
// De code komt rechtstreeks uit het inline script van de opgegeven index.html. De database is
// nagebootst in het geheugen; storingen (fout, geen antwoord, nul rijen, antwoord verloren)
// worden per tabel en per opdracht ingespoten. Geen netwerk, geen echte browser.
const fs = require('fs');
const { laad } = require('./test_keuzes_laad.js');
const FIX = require('./test_keuzes_fixture.js');
const padOud = process.argv[2], padNieuw = process.argv[3];
if (!padOud || !padNieuw) { console.log('Gebruik: node test_veilig_v4.132.0.js <index.html v4.131.2> <index.html v4.132.0>'); process.exit(2); }
let goed = 0, mis = 0; const misLijst = [];
function check(naam, v, detail) { if (v) goed++; else { mis++; misLijst.push(naam); console.log('  MIS  ' + naam + (detail ? ' :: ' + String(detail).slice(0, 500) : '')); } }
const J = x => JSON.stringify(x);
const K = x => JSON.parse(JSON.stringify(x === undefined ? null : x));
const cent = (a, b) => typeof a === 'number' && typeof b === 'number' && Math.abs(a - b) < 0.005;
const wacht = (L, ms) => L.run("new Promise(r => setTimeout(r, " + (ms || 20) + "))");

// Storingen inspuiten. regels: [{ tabel, op, n | vanaf, soort, eenmalig }] met soort
//   fout        de database antwoordt met een foutmelding; er is niets geschreven
//   gooi        de aanroep gooit (netwerk weg); er is niets geschreven
//   hang        er komt nooit een antwoord
//   nul         de database antwoordt zonder fout maar raakte geen rij
//   aangekomen  de opdracht is uitgevoerd, maar het antwoord ging verloren
const STOOR = `
var __toasts = [];
var __toast0 = _toast; _toast = function (m, k) { __toasts.push([String(m), k || 'err']); };
function __stoor(regels) {
  var echt = __db.__echtFrom || (__db.__echtFrom = __db.from);
  var tel = {};
  __db.from = function (tabel) {
    var api = echt(tabel), op = 'select';
    ['insert', 'upsert', 'update', 'delete'].forEach(function (m) { var f = api[m]; api[m] = function () { op = (m === 'upsert' ? 'insert' : m); return f.apply(api, arguments); }; });
    var then0 = api.then;
    api.then = function (ok, nee) {
      var s = tabel + ':' + op; tel[s] = (tel[s] || 0) + 1;
      var r = regels.find(function (x) { return x.tabel === tabel && x.op === op && (!x.n || x.n === tel[s]) && (!x.vanaf || tel[s] >= x.vanaf); });
      if (!r) return then0.call(api, ok, nee);
      if (r.eenmalig) regels.splice(regels.indexOf(r), 1);
      __db.log.push({ tabel: tabel, op: 'gestoord', soort: r.soort });
      if (r.soort === 'hang') return new Promise(function () {}).then(ok, nee);
      if (r.soort === 'gooi') return Promise.reject(new Error('Failed to fetch')).then(ok, nee);
      if (r.soort === 'nul') return Promise.resolve({ data: [], error: null }).then(ok, nee);
      if (r.soort === 'aangekomen') return then0.call(api, function () { return { data: null, error: { message: 'antwoord verloren' } }; }).then(ok, nee);
      return Promise.resolve({ data: null, error: { message: 'verbinding weg' } }).then(ok, nee);
    };
    return api;
  };
}
function __ontstoor() { if (__db.__echtFrom) __db.from = __db.__echtFrom; }
// Database en geheugen naast elkaar: per regel/deel het vinkje, de staart en de keuze.
function __stand() {
  var T = __db.tabellen, uit = { db: {}, mem: {} };
  uit.db.vink = {}; ['calc_regels', 'onderdelen', 'hoofdgroepen'].forEach(function (t) { T[t].forEach(function (r) { uit.db.vink[r.id] = r.actief !== false; }); });
  uit.db.staart = T.staart.map(function (p) { return [p.naam, Number(p.bedrag), Number(p.hoeveelheid), p.gebrek_type || null, p.optie_id || null].join('|'); }).sort();
  var kd = T.calculaties[0].offerte_config.optiesKeuze; uit.db.keuze = kd ? { gekozen: kd.gekozen, bron: kd.bron || null, accordId: kd.accordId || null, akkoordIncl: kd.akkoordIncl == null ? null : kd.akkoordIncl } : null;
  uit.mem.vink = {};
  data.calc.hoofdgroepen.forEach(function (hg) { uit.mem.vink[hg.id] = hg.actief !== false; hg.onderdelen.forEach(function (od) { uit.mem.vink[od.id] = od.actief !== false; od.regels.forEach(function (r) { uit.mem.vink[r.id] = r.actief !== false; }); }); });
  uit.mem.staart = data.calc.staart.map(function (p) { return [p.naam, Number(p.bedrag), Number(p.hoeveelheid), p.gebrekType || null, p.optieId || null].join('|'); }).sort();
  var km = data.calc.offerteConfig.optiesKeuze; uit.mem.keuze = km ? { gekozen: km.gekozen, bron: km.bron || null, accordId: km.accordId || null, akkoordIncl: km.akkoordIncl == null ? null : km.akkoordIncl } : null;
  uit.mem.ids = data.calc.staart.map(function (p) { return p.id; }).sort().join(','); uit.db.ids = T.staart.map(function (p) { return p.id; }).sort().join(',');
  uit.totaal = __totaal().incl;
  return uit;
}
function __zetAkkoord(ids, extra) {
  var tab = _optTabelVoorLink(data.calc);
  var sl = ids.slice().sort().join(',');
  var c = tab.combi.find(function (x) { return x.ids.slice().sort().join(',') === sl; });
  var op = tab.opties.filter(function (o) { return ids.indexOf(o.id) >= 0; });
  var rij = Object.assign({ id: 'L1', calculatie_id: data.calc.id, onderhoudsplan_id: null, status: 'akkoord', klant_naam: 'Jan Test', gereageerd_op: '2026-11-29T10:00:00+00:00', bedrag: c.incl,
    optiekeuze: { v: 1, ids: ids, nrs: op.map(function (o) { return o.nr; }), titels: op.map(function (o) { return o.titel; }), excl: c.excl, incl: c.incl, basisExcl: tab.basis.excl, basisIncl: tab.basis.incl },
    optie_verwerkt_op: null, optie_afhandeling: null }, extra || {});
  __db.tabellen.offerte_accorderingen = [rij];
  return c.incl;
}
function __rij() { return __db.tabellen.offerte_accorderingen[0]; }
`;
async function vers(pad, variant) {
  const L = laad(pad); L.run(FIX);
  L.run("__zetKlaar(__maakCalc(" + J(variant) + ")); data.calc.btwPctOverride = 9;");
  await L.run("__syncAlles()");
  L.run(STOOR);
  return L;
}
const stand = L => K(L.run("__stand()"));
// Database en geheugen zeggen hetzelfde (vinkjes, staart met ids, keuze).
const S = o => J(Object.keys(o).sort().map(k => [k, o[k]]));
const eens = s => S(s.db.vink) === S(s.mem.vink) && J(s.db.staart) === J(s.mem.staart) && s.db.ids === s.mem.ids && J(s.db.keuze) === J(s.mem.keuze);
// Twee standen zijn inhoudelijk gelijk (ids van staartposten mogen verschillen: een teruggezette post krijgt een nieuw id).
const zelfde = (a, b) => S(a.db.vink) === S(b.db.vink) && J(a.db.staart) === J(b.db.staart) && J(a.db.keuze) === J(b.db.keuze) && cent(a.totaal, b.totaal);
const toasts = L => K(L.run("__toasts"));
const laatsteToast = L => { const t = toasts(L); return t.length ? t[t.length - 1] : ['', '']; };
const kies = (L, ids) => L.run("_optKiesConcept = { calcId: data.calc.id, ids: new Set(" + J(ids) + ") }");
const stoor = (L, regels) => { L.ctx.__r = J(regels); L.run("__stoor(JSON.parse(__r))"); };
const succesToast = L => toasts(L).some(t => /^Keuze vastgelegd|^Keuze gewist/.test(t[0]));
const schrijf = (L, vanaf) => K(L.run("__db.log.slice(" + (vanaf || 0) + ").filter(x => x.op !== 'select' && x.op !== 'gestoord').map(x => x.tabel + ':' + x.op)"));

(async () => {
  console.log('oud:   ' + padOud + '\nnieuw: ' + padNieuw + '\n');
  const N = padNieuw;

  console.log('0. Bewijs dat de fouten in de oude versie zitten (referentie ' + padOud.replace(/.*index_/, '') + ')');
  {
    const O = await vers(padOud, 'regels'); const voor = stand(O);
    stoor(O, [{ tabel: 'staart', op: 'update', soort: 'fout' }]);
    kies(O, ['oA']); await O.run("optLegVast(false)"); await wacht(O);
    const na = stand(O);
    check('OUD nr 3: staartpost niet geschreven, toch "Keuze vastgelegd" en database ongelijk aan geheugen', succesToast(O) && !eens(na), J([toasts(O), eens(na)]));
    const O2 = await vers(padOud, 'regels'); O2.run("__zetAkkoord(['oA'])");
    stoor(O2, [{ tabel: 'offerte_accorderingen', op: 'update', soort: 'fout' }]);
    const r2 = K(await O2.run("_optOnlineVerwerk(data.calc)"));
    check('OUD nr 9: een fout bij het stempel heet "elders verwerkt"', r2.status === 'elders' && /zojuist elders verwerkt/.test(laatsteToast(O2)[0]), J([r2.status, laatsteToast(O2)]));
    const O3 = await vers(padOud, 'regels'); O3.run("__zetAkkoord(['oA'])");
    O3.run("data.calc.offerteConfig.opties = data.calc.offerteConfig.opties.filter(o => o.id !== 'oA'); __vind('r8b').optieId = null;");
    await O3.run("_optOnlineVerwerk(data.calc)");
    check('OUD nr 7: met de hand geregeld, venster zegt "Verwerkt in de calculatie"', /Verwerkt in de calculatie/.test(O3.run("_optOnlineAkkoordHtml(__rij())")));
    const O4 = await vers(padOud, 'regels'); O4.run("__zetAkkoord(['oA'])");
    stoor(O4, [{ tabel: 'offerte_accorderingen', op: 'select', soort: 'hang' }]);
    O4.run("_optOnlineVerwerk(data.calc).then(() => { __klaar = true; }); var __klaar = false;"); await wacht(O4, 300);
    check('OUD nr 5: zoekvraag zonder antwoord blijft hangen, de vlag komt niet vrij', O4.run("__klaar") === false && O4.run("_optOnlineLoopt") === true);
  }

  console.log('1. Vastleggen: de gewone weg staat in de database');
  for (const [variant, ids] of [['regels', ['oA']], ['regels', ['oA', 'oB']], ['delen', ['oC']], ['delen', ['oA', 'oC', 'oE']]]) {
    const L = await vers(N, variant); const voor = stand(L);
    const doel = K(L.run("_optTabelVoorLink(data.calc)")).combi.find(c => c.ids.slice().sort().join() === ids.slice().sort().join()).incl;
    kies(L, ids); await L.run("optLegVast(false)"); await wacht(L);
    const na = stand(L);
    check(variant + ' ' + ids.join('+') + ': melding vastgelegd, totaal op de cent, database = geheugen, keuze opgeslagen', succesToast(L) && cent(na.totaal, doel) && eens(na) && na.db.keuze && J(na.db.keuze.gekozen) === J(ids) && L.meldingen.alert.length === 0, J([toasts(L), na.totaal, doel, eens(na), L.meldingen.alert]));
    await L.run("optLegVast(true)"); await wacht(L);
    const terug = stand(L);
    check(variant + ' ' + ids.join('+') + ': wissen brengt alles terug naar de basis, database = geheugen', zelfde(terug, voor) && eens(terug) && terug.db.keuze === null, J([terug.totaal, voor.totaal, eens(terug)]));
  }

  console.log('2. Vastleggen mislukt onderweg (nr 3): alles of niets');
  const mislukt = async (naam, variant, ids, regels, verwacht) => {
    const L = await vers(N, variant); const voor = stand(L);
    stoor(L, regels);
    kies(L, ids); await L.run("optLegVast(false)"); await wacht(L);
    L.run("__ontstoor()");
    const na = stand(L), t = laatsteToast(L), al = L.meldingen.alert;
    if (verwacht === 'schoon') {
      check(naam + ': geen succesmelding, wel "mislukt, niets gewijzigd"', !succesToast(L) && /mislukt/.test(t[0]) && /niets gewijzigd/.test(t[0]) && t[1] === 'err' && al.length === 0, J([toasts(L), al]));
      check(naam + ': database en geheugen staan weer zoals ze stonden', zelfde(na, voor) && eens(na) && na.db.keuze === null && L.run("_optBezig") === false, J([na.db.staart.length, voor.db.staart.length, eens(na), na.totaal, voor.totaal]));
    } else {
      check(naam + ': geen succesmelding en geen "niets gewijzigd", wel de melding dat de stand onbekend is', !succesToast(L) && !toasts(L).some(x => /niets gewijzigd/.test(x[0])) && al.length === 1 && /weet nu niet zeker/.test(al[0]) && /Laad de app opnieuw/.test(al[0]), J([toasts(L), al]));
      check(naam + ': er is geen keuze vastgelegd en de vlag is vrij', na.db.keuze === null && na.mem.keuze === null && L.run("_optBezig") === false);
    }
    return L;
  };
  await mislukt('eerste staartpost weigert', 'regels', ['oA'], [{ tabel: 'staart', op: 'update', n: 1, soort: 'fout' }], 'schoon');
  await mislukt('tweede staartpost weigert (de eerste gaat terug)', 'regels', ['oB'], [{ tabel: 'staart', op: 'update', n: 2, soort: 'fout' }], 'schoon');
  await mislukt('staartpost raakt nul rijen', 'regels', ['oA'], [{ tabel: 'staart', op: 'update', n: 1, soort: 'nul' }], 'schoon');
  await mislukt('nieuwe staartpost toevoegen weigert (updates gaan terug)', 'delen', ['oC'], [{ tabel: 'staart', op: 'insert', n: 1, soort: 'fout' }], 'schoon');
  await mislukt('tweede nieuwe staartpost weigert (de eerste gaat weer weg)', 'delen', ['oC'], [{ tabel: 'staart', op: 'insert', n: 2, soort: 'fout' }], 'schoon');
  await mislukt('tweede vinkje weigert (het eerste gaat terug)', 'regels', ['oA'], [{ tabel: 'calc_regels', op: 'update', n: 2, soort: 'fout' }], 'schoon');
  await mislukt('de aantekening van de keuze weigert (vinkjes en staart gaan terug)', 'delen', ['oC'], [{ tabel: 'calculaties', op: 'update', n: 1, soort: 'fout' }], 'schoon');
  await mislukt('de aantekening raakt nul rijen', 'regels', ['oA'], [{ tabel: 'calculaties', op: 'update', n: 1, soort: 'nul' }], 'schoon');
  await mislukt('tweede staartpost weigert en terugzetten ook', 'regels', ['oB'], [{ tabel: 'staart', op: 'update', vanaf: 2, soort: 'fout' }], 'onzeker');
  await mislukt('tweede vinkje weigert en terugzetten ook', 'regels', ['oA'], [{ tabel: 'calc_regels', op: 'update', vanaf: 2, soort: 'fout' }], 'onzeker');
  await mislukt('staartpost weigert en het vinkje terugzetten ook', 'regels', ['oB'], [{ tabel: 'staart', op: 'update', n: 1, soort: 'fout' }, { tabel: 'calc_regels', op: 'update', vanaf: 2, soort: 'fout' }], 'onzeker');
  await mislukt('de aantekening weigert en terugzetten ook', 'regels', ['oA'], [{ tabel: 'calculaties', op: 'update', n: 1, soort: 'fout' }, { tabel: 'staart', op: 'update', vanaf: 2, soort: 'fout' }], 'onzeker');
  {
    // wissen mislukt: de vastgelegde keuze blijft staan
    const L = await vers(N, 'delen'); kies(L, ['oC']); await L.run("optLegVast(false)"); await wacht(L);
    const vast = stand(L); L.run("__toasts.length = 0");
    stoor(L, [{ tabel: 'staart', op: 'delete', n: 2, soort: 'fout' }]);
    await L.run("optLegVast(true)"); await wacht(L); L.run("__ontstoor()");
    const na = stand(L);
    check('wissen mislukt halverwege (post weghalen weigert): de keuze staat er nog, alles zoals het was', !succesToast(L) && /Wissen mislukt/.test(laatsteToast(L)[0]) && zelfde(na, vast) && eens(na) && na.db.keuze && J(na.db.keuze.gekozen) === J(['oC']), J([toasts(L), na.totaal, vast.totaal, eens(na), na.db.staart.length, vast.db.staart.length]));
    L.run("__toasts.length = 0");
    stoor(L, [{ tabel: 'calculaties', op: 'update', n: 1, soort: 'fout' }]);
    await L.run("optLegVast(true)"); await wacht(L); L.run("__ontstoor()");
    const na2 = stand(L);
    check('wissen mislukt bij de aantekening: weggehaalde posten staan er weer, keuze staat er nog', !succesToast(L) && zelfde(na2, vast) && eens(na2) && na2.db.keuze && J(na2.db.keuze.gekozen) === J(['oC']), J([toasts(L), na2.totaal, vast.totaal, eens(na2)]));
    await L.run("optLegVast(true)"); await wacht(L);
    check('daarna lukt wissen gewoon', succesToast(L) && stand(L).db.keuze === null && eens(stand(L)));
  }
  for (const [naam, variant, ids, regels] of [
    ['na het eerste vinkje', 'regels', ['oA'], [{ tabel: 'calc_regels', op: 'update', vanaf: 2, soort: 'gooi' }]],
    ['halverwege de staart', 'delen', ['oA', 'oC'], [{ tabel: 'staart', op: 'update', vanaf: 3, soort: 'gooi' }, { tabel: 'staart', op: 'insert', soort: 'gooi' }, { tabel: 'calc_regels', op: 'update', vanaf: 3, soort: 'gooi' }, { tabel: 'onderdelen', op: 'update', vanaf: 2, soort: 'gooi' }]]
  ]) {
    // De verbinding valt weg tijdens vastleggen met de hand; daarna de handmatige weg uit de melding.
    const L = await vers(N, variant); const voor = stand(L);
    const doel = K(L.run("_optTabelVoorLink(data.calc)")).combi.find(c => c.ids.slice().sort().join() === ids.slice().sort().join()).incl;
    stoor(L, regels); kies(L, ids); await L.run("optLegVast(false)"); await wacht(L); L.run("__ontstoor()");
    check('verbinding weg ' + naam + ': melding dat de stand onbekend is, met de weg Keuze wissen', L.meldingen.alert.length === 1 && /weet nu niet zeker/.test(L.meldingen.alert[0]) && /Keuze wissen/.test(L.meldingen.alert[0]) && !succesToast(L));
    L.run("__toasts.length = 0; (function(){ var T = __db.tabellen; data.calc.hoofdgroepen.forEach(function (hg) { hg.actief = T.hoofdgroepen.find(function (x) { return x.id === hg.id; }).actief !== false; hg.onderdelen.forEach(function (od) { od.actief = T.onderdelen.find(function (x) { return x.id === od.id; }).actief !== false; od.regels.forEach(function (rr) { rr.actief = T.calc_regels.find(function (x) { return x.id === rr.id; }).actief !== false; }); }); }); data.calc.staart = T.staart.map(_mapStaartFromDB); _optKiesConcept = null; })()");
    await L.run("optLegVast(true)"); await wacht(L);
    const basis = stand(L);
    check('verbinding weg ' + naam + ': na herladen brengt Keuze wissen de calculatie exact terug naar de basis', zelfde(basis, voor) && eens(basis), J([basis.totaal, voor.totaal, eens(basis), toasts(L)]).slice(0, 400));
    L.run("__toasts.length = 0"); kies(L, ids); await L.run("optLegVast(false)"); await wacht(L);
    const na = stand(L);
    check('verbinding weg ' + naam + ': opnieuw vastleggen geeft het juiste totaal, database = geheugen', succesToast(L) && cent(na.totaal, doel) && eens(na), J([na.totaal, doel, toasts(L)]));
  }
  {
    // de vergelijking met de verstuurde link krijgt geen antwoord
    const L = await vers(N, 'regels'); L.run("OPT_ONLINE_DB_MS = 40");
    stoor(L, [{ tabel: 'offerte_accorderingen', op: 'select', soort: 'hang' }]);
    kies(L, ['oA']);
    L.run("var __klaar = false; optLegVast(false).then(() => { __klaar = true; });"); await wacht(L, 400);
    check('links lezen zonder antwoord: de knop hangt niet, de vraag meldt dat er niet vergeleken is, vastleggen lukt', L.run("__klaar") === true && /konden niet worden gelezen/.test(L.meldingen.confirm[0] || '') && succesToast(L) && eens(stand(L)), J([L.run("__klaar"), L.meldingen.confirm, toasts(L)]));
  }

  console.log('3. Online akkoord: de gewone weg en het venster (nr 7)');
  const html = L => L.run("_optOnlineAkkoordHtml(__rij())");
  {
    const L = await vers(N, 'delen'); const incl = L.run("__zetAkkoord(['oA', 'oC'])");
    check('venster voor het verwerken: nog niet verwerkt', /Nog niet verwerkt in de calculatie/.test(html(L)));
    const r = K(await L.run("_optOnlineVerwerk(data.calc)")); const s = stand(L), rij = K(L.run("__rij()"));
    check('verwerkt: status, totaal op de cent gelijk aan het akkoord, database = geheugen', r.status === 'verwerkt' && r.afgerond === 'ok' && cent(s.totaal, incl) && eens(s), J([r.status, s.totaal, incl, eens(s)]));
    check('verwerkt: de keuze draagt bron klant, de link en het bedrag van het akkoord', s.db.keuze && s.db.keuze.bron === 'klant' && s.db.keuze.accordId === 'L1' && cent(s.db.keuze.akkoordIncl, incl), J(s.db.keuze));
    check('verwerkt: de link staat op verwerkt met een stempel; venster zegt Verwerkt in de calculatie', rij.optie_afhandeling === 'verwerkt' && !!rij.optie_verwerkt_op && /Verwerkt in de calculatie op /.test(html(L)), J([rij.optie_afhandeling, html(L)]));
    check('verwerkt: de vlaggen zijn vrij', L.run("_optOnlineLoopt") === false && L.run("_optBezig") === false);
    const n0 = L.run("__db.log.length"); const r2 = K(await L.run("_optOnlineVerwerk(data.calc)"));
    check('tweede keer: niets te doen, niets geschreven', r2.status === 'geen' && schrijf(L, n0).length === 0, J([r2, schrijf(L, n0)]));
  }
  {
    const L = await vers(N, 'regels'); L.run("__zetAkkoord(['oA'])");
    L.run("data.calc.offerteConfig.opties = data.calc.offerteConfig.opties.filter(o => o.id !== 'oA'); __vind('r8b').optieId = null;");
    const voor = stand(L), n0 = L.run("__db.log.length");
    const r = K(await L.run("_optOnlineVerwerk(data.calc)")); const rij = K(L.run("__rij()"));
    check('niet te verwerken + OK: afgetekend als hand, calculatie ongewijzigd, één schrijfopdracht', r.status === 'gemarkeerd' && r.hoe === 'hand' && rij.optie_afhandeling === 'hand' && !!rij.optie_verwerkt_op && zelfde(stand(L), voor) && J(schrijf(L, n0)) === J(['offerte_accorderingen:update']), J([r, rij.optie_afhandeling, schrijf(L, n0)]));
    check('venster: met de hand afgehandeld, NIET "Verwerkt in de calculatie"', /met de hand afgehandeld/.test(html(L)) && !/Verwerkt in de calculatie/.test(html(L)), html(L));
  }
  {
    const L = await vers(N, 'regels'); kies(L, ['oB']); await L.run("optLegVast(false)"); await wacht(L);
    L.run("__zetAkkoord(['oB'])"); const voor = stand(L);
    const r = K(await L.run("_optOnlineVerwerk(data.calc)")); const rij = K(L.run("__rij()"));
    check('zelfde keuze stond al met de hand vast: afgetekend, calculatie ongewijzigd, keuze houdt haar eigen bron', r.status === 'gemarkeerd' && r.hoe === 'afgetekend' && rij.optie_afhandeling === 'afgetekend' && zelfde(stand(L), voor) && stand(L).db.keuze.bron === null, J([r, rij.optie_afhandeling]));
    check('venster: stond al zo in de calculatie', /Stond al zo in de calculatie/.test(html(L)) && !/Verwerkt in de calculatie op/.test(html(L)), html(L));
  }
  {
    const L = await vers(N, 'regels'); L.run("__zetAkkoord(['oA'], { optie_verwerkt_op: '2026-11-26T09:00:00+00:00' })");
    const n0 = L.run("__db.log.length"); const r = K(await L.run("_optOnlineVerwerk(data.calc)"));
    check('stempel van v4.131.x zonder afhandeling: niet opnieuw oppakken; venster zegt dat het hoe niet is vastgelegd', r.status === 'geen' && schrijf(L, n0).length === 0 && /oudere versie/.test(html(L)) && !/Verwerkt in de calculatie op/.test(html(L)), J([r, html(L)]));
    L.run("__rij().optie_afhandeling = 'bezig'");
    check('venster bij bezig: begonnen maar niet afgerond', /niet afgerond/.test(html(L)) && !/Verwerkt in de calculatie op/.test(html(L)), html(L));
  }

  console.log('4. Online akkoord: zoeken (nr 5)');
  {
    const L = await vers(N, 'regels'); L.run("__zetAkkoord(['oA'])"); L.run("OPT_ONLINE_DB_MS = 40");
    stoor(L, [{ tabel: 'offerte_accorderingen', op: 'select', n: 1, soort: 'hang' }]);
    const t0 = Date.now(); const r = K(await L.run("_optOnlineVerwerk(data.calc)"));
    check('zoekvraag zonder antwoord: na de tijdslimiet status fout, zichtbare melding, vlag vrij', r.status === 'fout' && (Date.now() - t0) < 1000 && /kon niet nagaan/.test(laatsteToast(L)[0]) && /geen antwoord binnen/.test(laatsteToast(L)[0]) && L.run("_optOnlineLoopt") === false, J([r, laatsteToast(L)]));
    const r2 = K(await L.run("_optOnlineVerwerk(data.calc)"));
    check('daarna werkt het gewoon: de vlag hield niets vast', r2.status === 'verwerkt', J(r2));
    const M = await vers(N, 'regels'); M.run("__zetAkkoord(['oA'])");
    stoor(M, [{ tabel: 'offerte_accorderingen', op: 'select', n: 1, soort: 'fout' }]);
    const rm = K(await M.run("_optOnlineVerwerk(data.calc)"));
    check('zoekvraag met foutmelding: niet stil, status fout met de reden', rm.status === 'fout' && /verbinding weg/.test(laatsteToast(M)[0]) && M.run("_optOnlineLoopt") === false, J([rm, laatsteToast(M)]));
    const G = await vers(N, 'regels'); G.run("__zetAkkoord(['oA'])");
    stoor(G, [{ tabel: 'offerte_accorderingen', op: 'select', n: 1, soort: 'gooi' }]);
    const rg = K(await G.run("_optOnlineVerwerk(data.calc)"));
    check('zoekvraag gooit (netwerk weg): status fout, vlag vrij', rg.status === 'fout' && G.run("_optOnlineLoopt") === false, J(rg));
  }

  console.log('5. Online akkoord: het stempel opeisen (nr 9): gelukt, bezet en fout zijn drie dingen');
  {
    const L = await vers(N, 'regels'); L.run("__zetAkkoord(['oA'])"); const voor = stand(L);
    stoor(L, [{ tabel: 'offerte_accorderingen', op: 'update', n: 1, soort: 'nul' }]);
    const r = K(await L.run("_optOnlineVerwerk(data.calc)"));
    check('bezet (een ander was eerder): status elders, melding "elders afgehandeld", geen foutvenster, calculatie ongewijzigd', r.status === 'elders' && /elders afgehandeld/.test(laatsteToast(L)[0]) && L.meldingen.alert.length === 0 && zelfde(stand(L), voor), J([r.status, laatsteToast(L), L.meldingen.alert]));
    for (const soort of ['fout', 'gooi', 'hang']) {
      const F = await vers(N, 'regels'); F.run("__zetAkkoord(['oA'])"); F.run("OPT_ONLINE_DB_MS = 40"); const v = stand(F);
      stoor(F, [{ tabel: 'offerte_accorderingen', op: 'update', n: 1, soort: soort }]);
      const rf = K(await F.run("_optOnlineVerwerk(data.calc)")); const al = F.meldingen.alert;
      check('fout bij opeisen (' + soort + '): status fout, melding over het antwoord van de database, NIET "elders"', rf.status === 'fout' && al.length === 1 && /geen antwoord van de database/.test(al[0]) && !/elders/.test(al[0]) && !toasts(F).some(t => /elders/.test(t[0])), J([rf.status, al, toasts(F)]));
      check('fout bij opeisen (' + soort + '): calculatie ongewijzigd, stempel leeg, vlaggen vrij', zelfde(stand(F), v) && F.run("__rij().optie_verwerkt_op") == null && F.run("_optOnlineLoopt") === false && F.run("_optBezig") === false);
      F.run("__ontstoor()"); const rn = K(await F.run("_optOnlineVerwerk(data.calc)"));
      check('fout bij opeisen (' + soort + '): bij opnieuw openen biedt de app het akkoord weer aan en verwerkt', rn.status === 'verwerkt', J(rn));
    }
    // twee gebruikers tegelijk op dezelfde link
    const A = await vers(N, 'regels'), B = await vers(N, 'regels'); A.run("__zetAkkoord(['oB'])");
    B.ctx.__gedeeld = A.run("__db.tabellen.offerte_accorderingen"); B.run("__db.tabellen.offerte_accorderingen = __gedeeld");
    const [ra, rb] = await Promise.all([A.run("_optOnlineVerwerk(data.calc)"), B.run("_optOnlineVerwerk(data.calc)")]);
    const sts = [K(ra).status, K(rb).status].sort();
    const verliezer = K(ra).status === 'elders' ? A : B;
    check('twee gebruikers tegelijk: één verwerkt, de ander krijgt "elders" en schrijft niets aan de calculatie', J(sts) === J(['elders', 'verwerkt']) && !verliezer.run("data.calc.offerteConfig.optiesKeuze") && verliezer.meldingen.alert.length === 0, J(sts));
  }

  console.log('6. Online akkoord: mislukken onderweg en vrijgeven (nr 8)');
  {
    const L = await vers(N, 'delen'); const incl = L.run("__zetAkkoord(['oC'])"); const voor = stand(L);
    stoor(L, [{ tabel: 'staart', op: 'insert', n: 2, soort: 'fout' }]);
    const r = K(await L.run("_optOnlineVerwerk(data.calc)")); const al = L.meldingen.alert, rij = K(L.run("__rij()"));
    check('staartpost weigert: status mislukt, melding "niets gewijzigd" en "weer open", geen verwerkt-melding', r.status === 'mislukt' && r.vrij === 'ok' && al.length === 1 && /niets gewijzigd/.test(al[0]) && /weer open/.test(al[0]) && !/in deze samenstelling gezet/.test(al[0]), J([r, al]));
    check('staartpost weigert: calculatie zoals zij stond, link weer vrij (stempel en afhandeling leeg)', zelfde(stand(L), voor) && eens(stand(L)) && rij.optie_verwerkt_op == null && rij.optie_afhandeling == null, J([rij, eens(stand(L))]));
    L.run("__ontstoor()"); const r2 = K(await L.run("_optOnlineVerwerk(data.calc)"));
    check('daarna alsnog: verwerkt op de cent, bron klant behouden', r2.status === 'verwerkt' && cent(stand(L).totaal, incl) && stand(L).db.keuze.bron === 'klant' && cent(stand(L).db.keuze.akkoordIncl, incl), J(r2));
  }
  {
    // de aantekening van de keuze mislukt: vroeger half gelukt met verlies van bron en akkoordIncl
    const L = await vers(N, 'delen'); const incl = L.run("__zetAkkoord(['oC'])"); const voor = stand(L);
    stoor(L, [{ tabel: 'calculaties', op: 'update', n: 1, soort: 'fout' }]);
    const r = K(await L.run("_optOnlineVerwerk(data.calc)")); const rij = K(L.run("__rij()"));
    check('aantekening weigert: alles terug, status mislukt, link weer vrij, geen halve stand', r.status === 'mislukt' && zelfde(stand(L), voor) && eens(stand(L)) && rij.optie_verwerkt_op == null && rij.optie_afhandeling == null && /niets gewijzigd/.test(L.meldingen.alert[0] || ''), J([r, rij, L.meldingen.alert]));
    L.run("__ontstoor()"); const r2 = K(await L.run("_optOnlineVerwerk(data.calc)")); const s = stand(L);
    check('daarna alsnog: verwerkt, bron klant en akkoordIncl NIET verloren', r2.status === 'verwerkt' && s.db.keuze.bron === 'klant' && s.db.keuze.accordId === 'L1' && cent(s.db.keuze.akkoordIncl, incl) && cent(s.totaal, incl), J([r2.status, s.db.keuze]));
  }
  {
    // vrijgeven mislukt: de link blijft op bezig en wordt bij het volgende openen herkend
    const L = await vers(N, 'regels'); const incl = L.run("__zetAkkoord(['oA'])"); const voor = stand(L);
    stoor(L, [{ tabel: 'calc_regels', op: 'update', n: 1, soort: 'fout' }, { tabel: 'offerte_accorderingen', op: 'update', n: 2, soort: 'fout' }]);
    const r = K(await L.run("_optOnlineVerwerk(data.calc)")); const al = L.meldingen.alert, rij = K(L.run("__rij()"));
    check('verwerken mislukt en vrijgeven ook: de melding zegt dat het akkoord op bezig blijft staan', r.status === 'mislukt' && r.vrij === 'fout' && al.length === 1 && /niets gewijzigd/.test(al[0]) && /staat nog op bezig/.test(al[0]) && !/weer open/.test(al[0]), J([r, al]));
    check('verwerken mislukt en vrijgeven ook: calculatie ongewijzigd, link op bezig; venster zegt niet afgerond', zelfde(stand(L), voor) && rij.optie_afhandeling === 'bezig' && /niet afgerond/.test(html(L)), J(rij));
    L.run("__ontstoor()"); L.ctx.__confirmAntwoord = false; const c0 = L.meldingen.confirm.length, n0 = L.run("__db.log.length");
    const r2 = K(await L.run("_optOnlineVerwerk(data.calc)"));
    check('opnieuw openen: de app herkent de hangende verwerking en vraagt; Annuleren = niets schrijven', r2.status === 'later' && r2.herstel === true && L.meldingen.confirm.length === c0 + 1 && /niet afgerond/.test(L.meldingen.confirm[c0]) && schrijf(L, n0).length === 0, J([r2, schrijf(L, n0)]));
    L.run("_optOnlineLater = {}"); L.ctx.__confirmAntwoord = true;
    const r3 = K(await L.run("_optOnlineVerwerk(data.calc)")); const s = stand(L), rij3 = K(L.run("__rij()"));
    check('OK = afmaken: verwerkt op de cent, bron klant en akkoordIncl behouden, link op verwerkt', r3.status === 'verwerkt' && cent(s.totaal, incl) && eens(s) && s.db.keuze.bron === 'klant' && cent(s.db.keuze.akkoordIncl, incl) && rij3.optie_afhandeling === 'verwerkt', J([r3.status, s.db.keuze, rij3.optie_afhandeling]));
  }
  {
    // het stempel kwam aan maar het antwoord ging verloren
    const L = await vers(N, 'regels'); const incl = L.run("__zetAkkoord(['oA'])");
    stoor(L, [{ tabel: 'offerte_accorderingen', op: 'update', n: 1, soort: 'aangekomen' }]);
    const r = K(await L.run("_optOnlineVerwerk(data.calc)"));
    check('opeisen aangekomen maar antwoord verloren: status fout, de melding zegt dat de app het niet weet', r.status === 'fout' && /weet de app niet/.test(L.meldingen.alert[0] || '') && L.run("__rij().optie_afhandeling") === 'bezig' && !L.run("data.calc.offerteConfig.optiesKeuze"), J([r, L.meldingen.alert]));
    L.run("__ontstoor()"); const r2 = K(await L.run("_optOnlineVerwerk(data.calc)"));
    check('opnieuw openen: herkend als hangend, afgemaakt, verwerkt op de cent met bron klant', r2.status === 'verwerkt' && cent(stand(L).totaal, incl) && stand(L).db.keuze.bron === 'klant' && L.run("__rij().optie_afhandeling") === 'verwerkt', J(r2));
  }
  {
    // verwerkt, maar afronden van de link mislukt
    const L = await vers(N, 'delen'); const incl = L.run("__zetAkkoord(['oC'])");
    stoor(L, [{ tabel: 'offerte_accorderingen', op: 'update', n: 2, soort: 'fout' }]);
    const r = K(await L.run("_optOnlineVerwerk(data.calc)")); const al = L.meldingen.alert, s1 = stand(L);
    check('afronden mislukt: de calculatie is goed verwerkt en de melding zegt er eerlijk bij dat het aftekenen niet lukte', r.status === 'verwerkt' && r.afgerond === 'fout' && cent(s1.totaal, incl) && al.length === 1 && /aftekenen bij de accordeerlink is niet gelukt/.test(al[0]) && L.run("__rij().optie_afhandeling") === 'bezig', J([r, al]));
    L.run("__ontstoor()"); const n0 = L.run("__db.log.length");
    const r2 = K(await L.run("_optOnlineVerwerk(data.calc)")); const s2 = stand(L);
    check('opnieuw openen + OK: alleen de link wordt afgerond (verwerkt), aan de calculatie verandert niets', r2.status === 'gemarkeerd' && r2.hoe === 'verwerkt' && L.run("__rij().optie_afhandeling") === 'verwerkt' && zelfde(s1, s2) && s2.db.keuze.bron === 'klant' && schrijf(L, n0).every(x => x === 'offerte_accorderingen:update'), J([r2, schrijf(L, n0)]));
  }
  {
    // dubbele storing: aantekening weigert én terugzetten weigert
    const L = await vers(N, 'regels'); const incl = L.run("__zetAkkoord(['oA'])");
    stoor(L, [{ tabel: 'calculaties', op: 'update', n: 1, soort: 'fout' }, { tabel: 'calc_regels', op: 'update', vanaf: 3, soort: 'fout' }]);
    const r = K(await L.run("_optOnlineVerwerk(data.calc)")); const al = L.meldingen.alert;
    check('dubbele storing: status onzeker, de melding zegt dat de stand onbekend is, geen "verwerkt" en geen "niets gewijzigd"', r.status === 'onzeker' && al.length === 1 && /weet nu niet zeker/.test(al[0]) && /mail aan info@/.test(al[0]) && !/niets gewijzigd/.test(al[0]) && !/in deze samenstelling gezet/.test(al[0]), J([r, al]));
    check('dubbele storing: de link blijft op bezig (niet vrijgegeven, niet als verwerkt afgetekend), vlaggen vrij', L.run("__rij().optie_afhandeling") === 'bezig' && L.run("_optOnlineLoopt") === false && L.run("_optBezig") === false);
    L.run("__ontstoor()"); const r2 = K(await L.run("_optOnlineVerwerk(data.calc)")); const s = stand(L);
    check('dubbele storing, opnieuw openen: eerst terug naar de basis, dan verwerkt op de cent met bron klant, database = geheugen', r2.status === 'verwerkt' && cent(s.totaal, incl) && eens(s) && s.db.keuze && s.db.keuze.bron === 'klant' && cent(s.db.keuze.akkoordIncl, incl) && L.run("__rij().optie_afhandeling") === 'verwerkt', J([r2.status, s.totaal, incl, s.db.keuze, L.meldingen.confirm.slice(-1)]));
  }
  for (const [naam, variant, ids, regels] of [
    ['de verbinding valt weg na het eerste vinkje', 'regels', ['oA'], [{ tabel: 'calc_regels', op: 'update', vanaf: 2, soort: 'gooi' }, { tabel: 'offerte_accorderingen', op: 'update', vanaf: 2, soort: 'gooi' }]],
    ['de verbinding valt weg na de vinkjes, bij de eerste staartpost', 'delen', ['oC'], [{ tabel: 'staart', op: 'update', vanaf: 1, soort: 'gooi' }, { tabel: 'onderdelen', op: 'update', vanaf: 2, soort: 'gooi' }, { tabel: 'offerte_accorderingen', op: 'update', vanaf: 2, soort: 'gooi' }]],
    ['de verbinding valt weg halverwege de staart', 'delen', ['oA', 'oC'], [{ tabel: 'staart', op: 'update', vanaf: 3, soort: 'gooi' }, { tabel: 'staart', op: 'insert', soort: 'gooi' }, { tabel: 'calc_regels', op: 'update', vanaf: 3, soort: 'gooi' }, { tabel: 'onderdelen', op: 'update', vanaf: 2, soort: 'gooi' }, { tabel: 'offerte_accorderingen', op: 'update', vanaf: 2, soort: 'gooi' }]],
    ['de verbinding valt weg bij de aantekening', 'delen', ['oC'], [{ tabel: 'calculaties', op: 'update', soort: 'gooi' }, { tabel: 'staart', op: 'update', vanaf: 4, soort: 'gooi' }, { tabel: 'staart', op: 'delete', soort: 'gooi' }, { tabel: 'onderdelen', op: 'update', vanaf: 2, soort: 'gooi' }, { tabel: 'offerte_accorderingen', op: 'update', vanaf: 2, soort: 'gooi' }]]
  ]) {
    // Het echte geval: de verbinding valt halverwege weg, dus ook het terugzetten en het vrijgeven mislukken.
    const L = await vers(N, variant); const incl = L.run("__zetAkkoord(" + J(ids) + ")");
    stoor(L, regels);
    const r = K(await L.run("_optOnlineVerwerk(data.calc)")); const al = L.meldingen.alert;
    check(naam + ': geen "verwerkt", geen "niets gewijzigd"; de melding zegt dat de stand onbekend is en de link blijft op bezig', r.status === 'onzeker' && al.length === 1 && /weet nu niet zeker/.test(al[0]) && !/niets gewijzigd/.test(al[0]) && L.run("__rij().optie_afhandeling") === 'bezig' && !stand(L).db.keuze, J([r.status, al, L.run("__rij().optie_afhandeling")]));
    // "herladen": een verse app op dezelfde database
    const H = await vers(N, variant); H.ctx.__T = L.run("__db.tabellen");
    H.run("(function(){ var T = __T; ['calc_regels','onderdelen','hoofdgroepen','staart','calculaties','offerte_accorderingen'].forEach(function (t) { __db.tabellen[t] = T[t]; }); })()");
    H.run("(function(){ var T = __db.tabellen; data.calc.hoofdgroepen.forEach(function (hg) { hg.actief = T.hoofdgroepen.find(function (x) { return x.id === hg.id; }).actief !== false; hg.onderdelen.forEach(function (od) { od.actief = T.onderdelen.find(function (x) { return x.id === od.id; }).actief !== false; od.regels.forEach(function (rr) { rr.actief = T.calc_regels.find(function (x) { return x.id === rr.id; }).actief !== false; }); }); }); data.calc.staart = T.staart.map(_mapStaartFromDB); })()");
    const hs = stand(H);
    const r2 = K(await H.run("_optOnlineVerwerk(data.calc)")); const s = stand(H);
    check(naam + ': na herladen is database = geheugen (de test laadt goed)', eens(hs), J([hs.db.staart, hs.mem.staart]).slice(0, 300));
    check(naam + ': na herladen + OK maakt de app het af: verwerkt, op de cent gelijk aan het akkoord, bron klant', r2.status === 'verwerkt' && cent(s.totaal, incl) && eens(s) && s.db.keuze && s.db.keuze.bron === 'klant' && cent(s.db.keuze.akkoordIncl, incl) && H.run("__rij().optie_afhandeling") === 'verwerkt' && /niet afgerond/.test(H.meldingen.confirm[0] || ''), J([r2.status, s.totaal, incl, s.db.keuze, H.meldingen.confirm.length, H.meldingen.alert]).slice(0, 600));
  }
  {
    // twee gebruikers nemen tegelijk een hangende verwerking over
    const A = await vers(N, 'regels'), B = await vers(N, 'regels');
    A.run("__zetAkkoord(['oB'], { optie_verwerkt_op: '2026-11-29T11:00:00.000+00:00', optie_afhandeling: 'bezig' })");
    B.ctx.__gedeeld = A.run("__db.tabellen.offerte_accorderingen"); B.run("__db.tabellen.offerte_accorderingen = __gedeeld");
    const [ra, rb] = await Promise.all([A.run("_optOnlineVerwerk(data.calc)"), B.run("_optOnlineVerwerk(data.calc)")]);
    check('twee gebruikers nemen tegelijk over: één verwerkt, de ander krijgt "elders"', J([K(ra).status, K(rb).status].sort()) === J(['elders', 'verwerkt']), J([K(ra).status, K(rb).status]));
  }

  console.log('7. Geen timer (nr 6) en wat de code niet meer mag bevatten');
  {
    const html0 = fs.readFileSync(N, 'utf8');
    const a = html0.indexOf('let _optBezig = false;'), b = html0.indexOf('// GEDEELDE REKENKERN VOOR DE OFFERTE');
    const blok = html0.slice(a, b);
    const code = blok.split('\n').filter(r => !/^\s*\/\//.test(r)).join('\n');
    check('het optieblok is gevonden', a > 0 && b > a);
    check('geen timer in het optieblok (setInterval)', !/setInterval\s*\(/.test(code));
    check('de trigger zelf zet geen timer', !/setTimeout|setInterval/.test(blok.slice(blok.indexOf('function _optOnlineTrigger'), blok.indexOf('function _optOnlineOordeel'))));
    check('commentaar bij de trigger belooft geen timer meer', /er loopt geen timer/.test(blok) && /GEEN timer/.test(blok));
    // elke _sb.from( moet binnen 160 tekens na een _sbQuery( of _optOnlineDb( staan
    const rauwEcht = [];
    for (let i = code.indexOf('_sb.from('); i >= 0; i = code.indexOf('_sb.from(', i + 1)) {
      if (!/_sbQuery\(|_optOnlineDb\(/.test(code.slice(Math.max(0, i - 160), i))) rauwEcht.push(code.slice(i, i + 90));
    }
    check('geen database-aanroep in het optieblok buiten _sbQuery of _optOnlineDb', rauwEcht.length === 0, J(rauwEcht));
    check('geen .then(() => {}) in het optieblok', !/\.then\(\(\)\s*=>\s*\{\s*\}\)/.test(code));
    const st = blok.slice(blok.indexOf('async function _optSchrijfStaart'), blok.indexOf('async function _optPasStandToe'));
    check('_optSchrijfStaart gebruikt de stille _updateStaartCalcDB niet meer', st.length > 100 && !/_updateStaartCalcDB\(/.test(st));
    check('"staartpost(en) konden niet worden bijgewerkt" (half gelukt) bestaat niet meer', !/staartpost\(en\) konden niet/.test(code));
    const R = await vers(N, 'regels'); const n0 = R.run("__db.log.length");
    R.run("_optOnlineTrigger(false)"); await wacht(R);
    check('rem ongewijzigd: tabblad Calculatie niet in beeld, geen vraag aan de database', R.run("__db.log.length") === n0);
    R.run("_optOnlineTrigger(true)"); await wacht(R);
    check('bij het openen: precies één leesvraag, geen schrijfopdracht', R.run("__db.log.length") === n0 + 1 && R.run("__db.log[__db.log.length - 1].op") === 'select');
  }

  console.log('\n' + (goed + mis) + ' controles: ' + goed + ' goed, ' + mis + ' mis');
  if (mis) { console.log('MIS:\n - ' + misLijst.join('\n - ')); process.exit(1); }
})().catch(e => { console.log('TEST GECRASHT: ' + (e && e.stack || e)); process.exit(3); });
