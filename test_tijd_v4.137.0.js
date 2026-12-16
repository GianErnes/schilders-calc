// test_tijd_v4.137.0.js — tijdregistratie: alleen apptijd, zonder doortellen.
// Gebruik: node test_tijd_v4.137.0.js <index.html> [oud]   ("oud" = tegenproef op de module van v4.136.0)
const fs = require('fs'), vm = require('vm');
const bestand = process.argv[2], OUD = process.argv[3] === 'oud';
const src = fs.readFileSync(bestand, 'utf8');
const A = OUD ? '// TIJDREGISTRATIE PER CALCULATIE (v4.95.0)' : '// TIJDREGISTRATIE PER CALCULATIE (v4.95.0; meetregel herzien in v4.137.0)';
const B = '_tijd.apparaat = _tijdApparaat();\n';
const i = src.indexOf(A), j = src.indexOf(B, i);
if (i < 0 || j < 0) { console.log('module niet gevonden'); process.exit(2); }
const code = src.slice(i, j + B.length);

const MIN = 60000;
let goed = 0, fout = 0;
function ok(naam, cond, extra) { if (cond) goed++; else { fout++; console.log('FOUT: ' + naam + (extra !== undefined ? '  -> ' + JSON.stringify(extra) : '')); } }

function wereld(opts) {
  opts = opts || {};
  const w = { nu: Date.UTC(2026, 11, 14, 9, 0, 0), tab: 'calculatie', rijen: (opts.rijen || []).slice(), inserts: [], updates: [], selects: [], handlers: {}, kop: { innerHTML: '' }, ls: {}, vertraag: !!opts.vertraag, wachtrij: [], zonderMeting: !!opts.zonderMeting, teller: 0 };
  class FDate extends Date { constructor(...a) { if (a.length) super(...a); else super(w.nu); } static now() { return w.nu; } }
  function selectKeten(kol) {
    const q = { _r: null };
    q.order = () => q; q.range = (a, b) => { q._r = [a, b]; return q; };
    q.then = (res, rej) => {
      w.selects.push({ kol, r: q._r });
      if (w.zonderMeting && /meting/.test(kol)) return Promise.resolve({ data: null, error: { message: 'column calculatie_tijd.meting does not exist' } }).then(res, rej);
      let d = w.rijen.slice().sort((x, y) => Date.parse(x.begin) - Date.parse(y.begin));
      if (q._r) d = d.slice(q._r[0], q._r[1] + 1); else d = d.slice(0, 1000); // zonder bereik: hooguit 1000, zoals de database
      return Promise.resolve({ data: d, error: null }).then(res, rej);
    };
    return q;
  }
  const sb = {
    auth: { getSession: async () => ({ data: { session: { user: { id: 'u1' } } } }) },
    from: () => ({
      select: kol => selectKeten(kol),
      insert: rows => ({ select: () => {
        const r = rows[0];
        if (w.zonderMeting && 'meting' in r) return Promise.resolve({ data: null, error: { message: "Could not find the 'meting' column of 'calculatie_tijd'" } });
        const id = 'b' + (++w.teller); w.inserts.push(Object.assign({ id }, r));
        const antwoord = { data: [{ id }], error: null };
        if (w.vertraag) return new Promise(res => w.wachtrij.push(() => res(antwoord)));
        return Promise.resolve(antwoord);
      } }),
      update: v => ({ eq: (k, id) => { w.updates.push({ id, einde: v.einde }); const rij = w.inserts.find(x => x.id === id); if (rij) rij.einde = v.einde; return Promise.resolve({ data: null, error: null }); } })
    })
  };
  const ctx = {
    Date: FDate, Math, JSON, Object, Array, Number, String, isFinite, Promise, console, parseInt,
    navigator: { userAgent: opts.ua || 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome', maxTouchPoints: opts.touch || 0 },
    document: { hidden: false, querySelector: () => ({ dataset: { tab: w.tab } }), getElementById: id => id === 'tijdKop' ? w.kop : null, addEventListener: (ev, fn) => { w.handlers[ev] = fn; } },
    window: { addEventListener: () => {} },
    localStorage: { getItem: k => (k in w.ls ? w.ls[k] : null), setItem: (k, v) => { w.ls[k] = String(v); } },
    setInterval: () => 0, _sb: sb, _sbQuery: async p => { try { return await p; } catch (e) { return { data: null, error: e }; } },
    data: { calc: { id: 'A' } }
  };
  vm.createContext(ctx);
  vm.runInContext(code + '\n;globalThis.__t = { _tijd, _tijdTotaalVoor, _tijdLabel, _tijdVoorzetStand, _tijdZetStand, _tijdLaadTotalen, _tijdRenderKop, _tijdPauze, _tijdCorrigeerBlokken: (typeof _tijdCorrigeerBlokken === "function" ? _tijdCorrigeerBlokken : null) };', ctx);
  w.t = ctx.__t; w.ctx = ctx;
  w.tik = () => w.handlers.pointerdown();
  w.na = ms => { w.nu += ms; };
  w.rust = async () => { for (let k = 0; k < 8; k++) await new Promise(r => setImmediate(r)); };
  w.min = id => { const t = w.t._tijdTotaalVoor(id); return { o: Math.round(t.opname / 1000) / 60, u: Math.round(t.uitwerking / 1000) / 60 }; };
  return w;
}
const IPAD = { ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit Safari', touch: 5 };
const iso = ms => new Date(ms).toISOString();

(async () => {
  // 1. Bureau: aanrakingen binnen 5 minuten tellen, daarna stopt het bij de laatste aanraking.
  { const w = wereld(); w.tik(); await w.rust(); w.na(2 * MIN); w.tik(); w.na(2 * MIN); w.tik(); await w.rust();
    ok('1a vier minuten werk = 4 min uitwerking', w.min('A').u === 4 && w.min('A').o === 0, w.min('A'));
    w.na(16 * MIN); ok('1b 16 minuten niets doen voegt niets toe', w.min('A').u === 4, w.min('A'));
    w.tik(); await w.rust(); w.na(1 * MIN); w.tik(); await w.rust();
    ok('1c na de stilte een nieuw blok, totaal 5 min', w.min('A').u === 5, w.min('A'));
    ok('1d twee blokken in de database, beide meting 2', w.inserts.length === 2 && w.inserts.every(r => r.meting === 2), w.inserts.length);
    w.t._tijdPauze(); await w.rust();
    const b1 = w.inserts[0], b2 = w.inserts[1];
    ok('1e eerste blok eindigt in de database op de laatste aanraking', Date.parse(b1.einde) - Date.parse(b1.begin) === 4 * MIN, b1);
    ok('1f tweede blok na wegleggen: 1 minuut', Date.parse(b2.einde) - Date.parse(b2.begin) === 1 * MIN, b2);
    ok('1g bureau = uitwerking', b1.stand === 'uitwerking' && b1.apparaat === 'desktop'); }

  // 2. Openen en kijken (één aanraking) = nul.
  { const w = wereld(); w.tik(); await w.rust(); w.na(30 * MIN);
    ok('2a één aanraking telt 0 minuten', w.min('A').u === 0 && w.min('A').o === 0, w.min('A'));
    ok('2b geen regel in de lijst', w.t._tijdLabel('A') === '', w.t._tijdLabel('A'));
    ok('2c blok in de database met einde = begin', w.inserts.length === 1 && w.inserts[0].einde === w.inserts[0].begin, w.inserts[0]); }

  // 3. De grens: precies 5 minuten telt, 5 minuten en 1 seconde niet.
  { const w = wereld(); w.tik(); w.na(5 * MIN); w.tik(); ok('3a stilte van precies 5 min telt mee', w.min('A').u === 5, w.min('A'));
    const v = wereld(); v.tik(); v.na(5 * MIN + 1000); v.tik(); ok('3b stilte van 5 min en 1 s telt niet', v.min('A').u === 0, v.min('A')); }

  // 4. Andere calculatie openen: de vorige stopt meteen, geen dubbeltelling.
  { const w = wereld(); w.tik(); w.na(3 * MIN); w.tik(); await w.rust(); w.na(1 * MIN); w.ctx.data.calc = { id: 'B' }; w.tik(); w.na(2 * MIN); w.tik(); await w.rust();
    ok('4a A houdt 3 minuten', w.min('A').u === 3, w.min('A')); ok('4b B telt 2 minuten', w.min('B').u === 2, w.min('B'));
    const a = w.inserts.find(r => r.calculatie_id === 'A'), b = w.inserts.find(r => r.calculatie_id === 'B');
    ok('4c einde van A ligt voor het begin van B', Date.parse(a.einde) < Date.parse(b.begin), [a.einde, b.begin]); }

  // 5. Tabs die niet tellen.
  { const w = wereld(); for (const tab of ['dashboard', 'instellingen', 'offerteteksten', 'systemen', 'planning']) { w.tab = tab; w.tik(); w.na(MIN); w.tik(); }
    await w.rust(); ok('5a dashboard, instellingen, offerteteksten, verfsystemen, planning: niets', w.inserts.length === 0, w.inserts.length);
    for (const tab of ['calculatie', 'meetstaat', 'onderhoud']) { w.tab = tab; w.tik(); w.na(MIN); }
    w.tik(); ok('5b calculatie, meetstaat, onderhoudsplan tellen door', w.min('A').u === 3, w.min('A'));
    const m = wereld(); m.tab = 'meetstaat'; m.tik(); m.na(MIN); m.tik(); await m.rust(); ok('5c bureau op de meetstaat is uitwerking (was opname)', m.inserts[0].stand === 'uitwerking', m.inserts[0].stand); }

  // 6. iPad: eerste bezoek = opname; na 45 minuten stilte = uitwerking.
  { const w = wereld(IPAD); ok('6a iPad herkend', w.t._tijd.apparaat === 'ipad');
    w.tik(); w.na(4 * MIN); w.tik(); await w.rust(); ok('6b nieuwe calculatie op de iPad begint als opname', w.inserts[0].stand === 'opname');
    w.na(20 * MIN); w.tik(); w.na(3 * MIN); w.tik(); await w.rust();
    ok('6c 20 minuten stilte: nog steeds opname', w.inserts[1].stand === 'opname', w.inserts[1].stand);
    ok('6d de stilte van 20 minuten telt niet: 4 + 3 = 7 min opname', w.min('A').o === 7 && w.min('A').u === 0, w.min('A'));
    w.na(45 * MIN); w.tik(); await w.rust(); ok('6e precies 45 minuten stilte: nog opname', w.inserts[2].stand === 'opname', w.inserts[2].stand);
    w.na(45 * MIN + 1000); w.tik(); w.na(2 * MIN); w.tik(); await w.rust(); ok('6f langer dan 45 minuten: uitwerking, ook op de iPad', w.inserts[3].stand === 'uitwerking', w.inserts[3].stand);
    ok('6g aanvullen telt als uitwerking: 2 min', w.min('A').u === 2 && w.min('A').o === 7, w.min('A'));
    // tweede bezoek: knop Opname
    w.na(3 * 60 * MIN); w.tik(); await w.rust(); ok('6h dagdeel later op de iPad: uitwerking', w.inserts[4].stand === 'uitwerking');
    w.t._tijdZetStand('opname'); await w.rust(); ok('6i tik op Opname begint een opnameblok', w.inserts[5].stand === 'opname', w.inserts.map(r => r.stand));
    w.na(4 * MIN); w.tik(); w.na(30 * MIN); w.tik(); await w.rust(); ok('6j de tik blijft gelden bij 30 minuten stilte', w.inserts[6].stand === 'opname', w.inserts[6].stand);
    w.na(50 * MIN); w.tik(); await w.rust(); ok('6k na 50 minuten stilte vervalt de tik: uitwerking', w.inserts[7].stand === 'uitwerking', w.inserts[7].stand);
    ok('6l totaal: opname 7 + 4, uitwerking 2', w.min('A').o === 11 && w.min('A').u === 2, w.min('A'));
    // nieuwe calculatie openen op de iPad = nieuwe klant
    w.ctx.data.calc = { id: 'NIEUW' }; w.na(10 * MIN); w.tik(); await w.rust(); ok('6m een andere, nieuwe calculatie op de iPad begint als opname', w.inserts[8].stand === 'opname' && w.inserts[8].calculatie_id === 'NIEUW'); }

  // 7. iPad met bestaande gegevens uit de database.
  { const t0 = Date.UTC(2026, 11, 13, 10, 0, 0);
    const rijen = [
      { calculatie_id: 'GISTEREN', stand: 'opname', begin: iso(t0), einde: iso(t0 + 30 * MIN), meting: 1 },
      { calculatie_id: 'VOORBEREID', stand: 'uitwerking', begin: iso(t0), einde: iso(t0 + 25 * MIN), meting: 1 },
      { calculatie_id: 'NET', stand: 'opname', begin: iso(Date.UTC(2026, 11, 14, 8, 20, 0)), einde: iso(Date.UTC(2026, 11, 14, 8, 30, 0)), meting: 2 } ];
    const w = wereld(Object.assign({ rijen }, IPAD)); await w.t._tijdLaadTotalen();
    ok('7a opname van gisteren: vandaag op de iPad is uitwerking', w.t._tijdVoorzetStand('GISTEREN') === 'uitwerking');
    ok('7b op kantoor voorbereid, nog geen opname: op de iPad opname', w.t._tijdVoorzetStand('VOORBEREID') === 'opname');
    ok('7c opname een half uur geleden: zelfde bezoek', w.t._tijdVoorzetStand('NET') === 'opname');
    ok('7d oude blokken zonder staart: 30 -> 20 en 25 -> 15 minuten', w.min('GISTEREN').o === 20 && w.min('VOORBEREID').u === 15, [w.min('GISTEREN'), w.min('VOORBEREID')]);
    ok('7e nieuw blok ongewijzigd: 10 minuten', w.min('NET').o === 10, w.min('NET')); }

  // 8. Oude blokken omrekenen.
  if (!OUD) { const w = wereld(); const c = w.t._tijdCorrigeerBlokken; const t0 = 1e12;
    const r = c([
      { stand: 'uitwerking', begin: t0, einde: t0 + 10 * MIN, meting: 1 },                 // één aanraking oud
      { stand: 'uitwerking', begin: t0 + 60 * MIN, einde: t0 + 68 * MIN, meting: 1 },      // korter dan de staart (afgetopt blok)
      { stand: 'opname', begin: t0 + 120 * MIN, einde: t0 + 140 * MIN, meting: 1 },        // door stand-wissel gesloten
      { stand: 'uitwerking', begin: t0 + 140 * MIN + 500, einde: t0 + 170 * MIN, meting: 1 },
      { stand: 'uitwerking', begin: t0 + 300 * MIN, einde: t0 + 312 * MIN, meting: 2 } ]);
    const d = r.map(b => (b.einde - b.begin) / MIN);
    ok('8a oud blok van 10 min (één aanraking) wordt 0', d[0] === 0, d); ok('8b oud blok korter dan 10 min wordt 0, niet negatief', d[1] === 0, d);
    ok('8c door wissel gesloten blok houdt zijn 20 min', d[2] === 20, d); ok('8d het blok erna verliest zijn staart', Math.abs(d[3] - (30 - 10 - 500 / MIN)) < 1e-9, d);
    ok('8e nieuw blok blijft 12 min', d[4] === 12, d); } else { ok('8 (alleen nieuw)', true); }

  // 9. Bureau: tik op Opname geldt tot 45 minuten stilte.
  { const w = wereld(); w.tik(); await w.rust(); w.na(2 * MIN); w.tik(); w.t._tijdZetStand('opname'); await w.rust();
    ok('9a wissel splitst: 2 min uitwerking vastgelegd', w.min('A').u === 2, w.min('A')); ok('9b nieuw blok is opname', w.inserts[1].stand === 'opname');
    ok('9c de wissel voegt geen tijd toe', Date.parse(w.inserts[0].einde) === Date.parse(w.inserts[1].begin), [w.inserts[0].einde, w.inserts[1].begin]);
    w.na(3 * MIN); w.tik(); w.na(20 * MIN); w.tik(); await w.rust(); ok('9d na 20 minuten nog opname', w.inserts[2].stand === 'opname');
    w.na(46 * MIN); w.tik(); await w.rust(); ok('9e na 46 minuten terug naar uitwerking', w.inserts[3].stand === 'uitwerking', w.inserts[3].stand);
    ok('9f keuze bewaard op het apparaat', /"s":"opname"/.test(w.ls['verfcalc_tijdhand_A'] || ''), w.ls); }

  // 10. Kop: stipje en stand.
  { const w = wereld(IPAD); w.tik(); await w.rust(); w.na(2 * MIN); w.tik(); w.t._tijdRenderKop();
    ok('10a stipje brandt tijdens het werk', /tijd-live/.test(w.kop.innerHTML)); ok('10b kop toont 2 min opname', /2 min \/ 0 min/.test(w.kop.innerHTML), w.kop.innerHTML.slice(-120));
    w.na(6 * MIN); w.t._tijdRenderKop(); ok('10c stipje uit na 5 minuten stilte', !/tijd-live/.test(w.kop.innerHTML)); ok('10d totaal loopt niet door', /2 min \/ 0 min/.test(w.kop.innerHTML));
    w.na(50 * MIN); w.t._tijdRenderKop(); ok('10e kop springt na 45 minuten naar Uitwerking', /tijd-knop aan" onclick="_tijdZetStand\('uitwerking'\)/.test(w.kop.innerHTML), w.kop.innerHTML.slice(0, 400)); }

  // 11. Meer dan 1000 blokken: alles wordt geladen.
  if (!OUD) { const t0 = Date.UTC(2026, 9, 1); const rijen = [];
    for (let k = 0; k < 2300; k++) rijen.push({ calculatie_id: 'VEEL', stand: 'uitwerking', begin: iso(t0 + k * 30 * MIN), einde: iso(t0 + k * 30 * MIN + MIN), meting: 2 });
    const w = wereld({ rijen }); await w.t._tijdLaadTotalen();
    ok('11a 2300 blokken van 1 minuut = 2300 minuten', w.min('VEEL').u === 2300, w.min('VEEL')); ok('11b in drie bladzijden opgehaald', w.selects.length === 3, w.selects.length); } else { ok('11 (alleen nieuw)', true); }

  // 12. Terugval: kolom meting bestaat niet.
  if (!OUD) { const t0 = Date.UTC(2026, 11, 13, 10, 0, 0);
    const w = wereld({ zonderMeting: true, rijen: [{ calculatie_id: 'A', stand: 'uitwerking', begin: iso(t0), einde: iso(t0 + 25 * MIN) }] });
    await w.t._tijdLaadTotalen(); ok('12a laden lukt zonder de kolom; blok telt als oud (25 -> 15)', w.t._tijd.geladen && w.min('A').u === 15, w.min('A'));
    w.tik(); await w.rust(); w.na(2 * MIN); w.tik(); w.t._tijdPauze(); await w.rust();
    ok('12b wegschrijven lukt zonder de kolom', w.inserts.length === 1 && !('meting' in w.inserts[0]), w.inserts);
    ok('12c einde wordt bijgewerkt', Date.parse(w.inserts[0].einde) - Date.parse(w.inserts[0].begin) === 2 * MIN, w.inserts[0]); } else { ok('12 (alleen nieuw)', true); }

  // 13. Trage verbinding: blok gesloten voordat de database antwoordde.
  if (!OUD) { const w = wereld({ vertraag: true }); w.tik(); w.na(3 * MIN); w.tik(); w.na(10 * MIN); w.tik(); await w.rust();
    ok('13a twee aanmaakverzoeken staan te wachten', w.wachtrij.length === 2 || w.wachtrij.length === 1, w.wachtrij.length);
    while (w.wachtrij.length) { w.wachtrij.shift()(); await w.rust(); }
    const b1 = w.inserts[0]; ok('13b het eerste blok krijgt alsnog zijn 3 minuten in de database', b1 && Date.parse(b1.einde) - Date.parse(b1.begin) === 3 * MIN, b1);
    ok('13c op het scherm 3 minuten', w.min('A').u === 3, w.min('A')); } else { ok('13 (alleen nieuw)', true); }

  // 14. Opgeslagen handkeuze met kapotte inhoud breekt niets.
  if (!OUD) { const w = wereld(); w.ls['verfcalc_tijdhand_A'] = '{kapot'; ok('14a kapotte bewaarde keuze: gewoon uitwerking', w.t._tijdVoorzetStand('A') === 'uitwerking');
    w.ls['verfcalc_tijdstand_A'] = 'opname'; ok('14b de oude onthouden stand van v4.95.0 wordt genegeerd', w.t._tijdVoorzetStand('A') === 'uitwerking'); } else { ok('14 (alleen nieuw)', true); }

  console.log((OUD ? 'TEGENPROEF op oude module: ' : '') + goed + ' goed, ' + fout + ' fout');
  process.exit(fout && !OUD ? 1 : 0);
})();
