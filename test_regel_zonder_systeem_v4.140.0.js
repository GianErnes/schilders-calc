// Test bij index.html v4.140.0: een regel eerst alleen benoemen, het verfsysteem later.
// Draaien: node test_regel_zonder_systeem_v4.140.0.js index.html [index_v4.139.0.html]
// Leest de functies uit het bestand zelf en draait ze met nagebootste onderdelen.
// Met de vorige versie als tweede bestand erbij wordt ook oud naast nieuw gelegd.
const fs = require('fs');
const vm = require('vm');
const idx = fs.readFileSync(process.argv[2], 'utf8');
const oud = process.argv[3] ? fs.readFileSync(process.argv[3], 'utf8') : null;

let goed = 0, fout = 0;
function t(naam, ok, extra) { if (ok) { goed++; console.log('  goed  ' + naam); } else { fout++; console.log('  FOUT  ' + naam + (extra ? '  -> ' + extra : '')); } }

// Een functie op naam uit de bron knippen (ook async), tot en met de sluitende accolade.
function fn(src, naam) {
  let i = src.indexOf('\nasync function ' + naam + '(');
  if (i < 0) i = src.indexOf('\nfunction ' + naam + '(');
  if (i < 0) throw new Error('ontbreekt: ' + naam);
  const j = src.indexOf('{', src.indexOf(')', i));
  let d = 0, k = j;
  for (; k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}') { d--; if (d === 0) break; } }
  return src.slice(i + 1, k + 1);
}
function ctxMet(src, namen, extra) {
  const ctx = Object.assign({ console, Math, JSON, String, Number, Array, Object, Set, Map, Promise, parseFloat, parseInt, isNaN, setTimeout: (f) => { try { f(); } catch (e) {} } }, extra || {});
  vm.createContext(ctx);
  vm.runInContext(namen.map(n => fn(src, n)).join('\n'), ctx);
  return ctx;
}
const isActief = 'function _isActief(item) { return !item || item.actief !== false; }';

// ---------- 1. Geldige JavaScript en versie ----------
console.log('\n1. Parse-test en versie');
{
  const re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g; let m, n = 0, ok = true, wat = '';
  while ((m = re.exec(idx))) { n++; try { new vm.Script(m[1]); } catch (e) { ok = false; wat = e.message; } }
  t('index.html: ' + n + ' scriptblok(ken) zonder syntaxfout', ok && n > 0, wat);
  t("APP_VERSION is v4.140.0", idx.includes("const APP_VERSION = 'v4.140.0';"));
  t('welkomsttekst noemt v4.140.0', idx.includes('Welkom bij v4.140.0</h2>') && idx.includes('(v4.140.0).</strong>'));
  t('versielijst heeft 4.140.0 bovenaan', idx.indexOf("{ v: '4.140.0'") > 0 && idx.indexOf("{ v: '4.140.0'") < idx.indexOf("{ v: '4.139.0'"));
}

// ---------- 2. Wat is een regel zonder verfsysteem ----------
console.log('\n2. Regel zonder verfsysteem herkennen');
const leeg = (o) => Object.assign({ id: 'r' + Math.random(), naam: 'Plafond', systeemId: null, systeemNaam: '', systeemEenheid: 'm²', stappen: [], actief: true }, o || {});
const vol = (o) => Object.assign({ id: 'r' + Math.random(), naam: 'Kozijnen', systeemId: 's1', systeemNaam: 'Kozijn buiten', systeemEenheid: 'm²', systeemOndergrond: 'Hout', stappen: [{ id: 'st1', bewerkingNaam: 'Schuren' }], actief: true }, o || {});
{
  const c = ctxMet(idx, ['_regelZonderSysteem']);
  t('alleen een naam, geen systeem, geen bewerkingen: ja', c._regelZonderSysteem(leeg()) === true);
  t('gewone regel met systeem: nee', c._regelZonderSysteem(vol()) === false);
  t('systeem uit de bibliotheek verwijderd (geen id, wel naam en bewerkingen): nee', c._regelZonderSysteem(vol({ systeemId: null })) === false);
  t('geen id, wel een systeemnaam: nee', c._regelZonderSysteem(leeg({ systeemNaam: 'Oud systeem' })) === false);
  t('geen id en geen naam, wel bewerkingen: nee', c._regelZonderSysteem(leeg({ stappen: [{ id: 'x' }] })) === false);
  t('systeemnaam van alleen spaties telt als leeg', c._regelZonderSysteem(leeg({ systeemNaam: '   ' })) === true);
  t('geen regel: nee', c._regelZonderSysteem(null) === false && c._regelZonderSysteem(undefined) === false);
}

// ---------- 3. Welke regels houden een offerte tegen ----------
console.log('\n3. Welke regels houden een offerte tegen');
function calcMet(regels, od, hg) {
  return { id: 'c1', hoofdgroepen: [Object.assign({ id: 'h1', naam: 'Binnen', actief: true, onderdelen: [Object.assign({ id: 'o1', naam: 'Woonkamer', actief: true, regels }, od || {})] }, hg || {})] };
}
{
  const c = ctxMet(idx, ['_regelZonderSysteem', '_geenSysRegels', '_geenSysStopTekst']);
  vm.runInContext(isActief, c);
  t('geen regels zonder systeem: niets, lege melding', c._geenSysRegels(calcMet([vol(), vol()])).length === 0 && c._geenSysStopTekst(calcMet([vol()])) === '');
  const een = c._geenSysRegels(calcMet([vol(), leeg()]));
  t('één regel zonder systeem die aan staat: gevonden met zijn pad', een.length === 1 && een[0].pad === 'Binnen › Woonkamer › Plafond', een[0] && een[0].pad);
  t('regel staat uit: telt niet', c._geenSysRegels(calcMet([leeg({ actief: false })])).length === 0);
  t('onderdeel staat uit: telt niet', c._geenSysRegels(calcMet([leeg()], { actief: false })).length === 0);
  t('hoofdgroep staat uit: telt niet', c._geenSysRegels(calcMet([leeg()], null, { actief: false })).length === 0);
  const o1 = c._geenSysRegels(calcMet([leeg()], { actief: false, optieId: 'opt1' }));
  t('onderdeel uit maar een optie voor de klant: telt wel, met (optie)', o1.length === 1 && / \(optie\)$/.test(o1[0].pad), o1[0] && o1[0].pad);
  const o2 = c._geenSysRegels(calcMet([leeg({ actief: false, optieId: 'opt1' })]));
  t('optieregel die uit staat: telt wel', o2.length === 1 && / \(optie\)$/.test(o2[0].pad));
  t('regel zonder naam krijgt een leesbaar pad', c._geenSysRegels(calcMet([leeg({ naam: '' })]))[0].pad === 'Binnen › Woonkamer › (regel zonder naam)');
  t('lege of onvolledige calculatie geeft geen fout', c._geenSysRegels(null).length === 0 && c._geenSysRegels({}).length === 0 && c._geenSysRegels({ hoofdgroepen: [{ naam: 'x' }] }).length === 0);
  const m1 = c._geenSysStopTekst(calcMet([leeg()]));
  t('melding bij één regel noemt de regel en wat te doen', /geen offerte/.test(m1) && /Deze regel heeft nog geen verfsysteem/.test(m1) && m1.includes('- Binnen › Woonkamer › Plafond') && m1.includes('🔄') && /zet de regel uit/.test(m1), m1);
  const veel = []; for (let i = 1; i <= 14; i++) veel.push(leeg({ naam: 'Regel ' + i }));
  const m14 = c._geenSysStopTekst(calcMet(veel));
  t('melding bij 14 regels: telt ze, toont er 12 en "en nog 2 andere"', /Deze 14 regels/.test(m14) && (m14.match(/\n- Binnen/g) || []).length === 12 && m14.includes('- en nog 2 andere'), m14);
}

// ---------- 4. Meetstaat: rekenen in een opgegeven eenheid ----------
console.log('\n4. Meetstaat: rekenen in een opgegeven eenheid');
{
  const bijna = (a, b) => Math.abs(a - b) < 1e-9;
  const mk = (data, afrond) => {
    const c = ctxMet(idx, ['_meetstaatRijTotaalMet', '_meetstaatRijTotaal', '_meetstaatSomMet', '_meetstaatSomVoorRegel', '_allCalcRegels'], { data });
    vm.runInContext('function _msIsAan(ms) { return ms.actief !== false; } function _afrondCent() { return ' + (afrond ? 'true' : 'false') + '; } function _r2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }', c);
    return c;
  };
  const rM2 = { id: 'A', systeemEenheid: 'm²' };
  const data = { calc: { hoofdgroepen: [{ id: 'h', naam: 'H', onderdelen: [{ id: 'o', naam: 'O', regels: [rM2] }] }], meetstaat: [
    { calcRegelId: 'A', hCm: 233, bCm: 0, aantal: 2, factor: 1 },
    { calcRegelId: 'A', hCm: 200, bCm: 0, aantal: 2, factor: 1 },
    { calcRegelId: 'A', hCm: 100, bCm: 0, aantal: 5, factor: 1, actief: false },
    { calcRegelId: 'B', hCm: 100, bCm: 100, aantal: 1, factor: 1 }
  ] } };
  const c = mk(data, true);
  t('m²: 270 x 400 cm, 1 stuk, factor 1 = 10,80', bijna(c._meetstaatRijTotaalMet({ hCm: 270, bCm: 400, aantal: 1, factor: 1 }, 'm²'), 10.8));
  t('m¹ met één maat: lengte x aantal', bijna(c._meetstaatRijTotaalMet({ hCm: 233, bCm: 0, aantal: 2, factor: 1 }, 'm¹'), 4.66));
  t('m¹ met twee maten: omtrek x aantal', bijna(c._meetstaatRijTotaalMet({ hCm: 100, bCm: 50, aantal: 2, factor: 1 }, 'm¹'), 6));
  t('stuk: het aantal, maal de factor', bijna(c._meetstaatRijTotaalMet({ hCm: 100, bCm: 50, aantal: 3, factor: 2 }, 'stuk'), 6));
  t('factor ontbreekt: telt als 1', bijna(c._meetstaatRijTotaalMet({ hCm: 100, bCm: 100, aantal: 1 }, 'm²'), 1));
  t('regel in m²: twee lengtes zonder tweede maat geven 0 m²', c._meetstaatSomVoorRegel('A') === 0);
  t('dezelfde rijen geteld in m¹: 8,66 (uitgezette rij telt niet mee)', c._meetstaatSomMet('A', 'm¹') === 8.66, String(c._meetstaatSomMet('A', 'm¹')));
  t('in de eigen eenheid is de nieuwe som gelijk aan de bestaande som', c._meetstaatSomMet('A', 'm²') === c._meetstaatSomVoorRegel('A'));
  t('rij zonder bekende regel: ? en 0, zoals voorheen', c._meetstaatRijTotaal({ calcRegelId: 'weg', hCm: 1, bCm: 1, aantal: 1 }).eenheid === '?' && c._meetstaatRijTotaal({ calcRegelId: 'weg' }).totaal === 0);
  if (oud) {
    // Oud naast nieuw: 600 willekeurige rijen in drie eenheden moeten exact hetzelfde getal geven.
    let zaad = 12345; const rnd = () => { zaad = (zaad * 1103515245 + 12345) & 0x7fffffff; return zaad / 0x7fffffff; };
    const regels = [{ id: 'm2', systeemEenheid: 'm²' }, { id: 'm1', systeemEenheid: 'm¹' }, { id: 'st', systeemEenheid: 'stuk' }, { id: 'geen', systeemEenheid: '' }];
    const d2 = { calc: { hoofdgroepen: [{ id: 'h', naam: 'H', onderdelen: [{ id: 'o', naam: 'O', regels }] }], meetstaat: [] } };
    const rijen = [];
    for (let i = 0; i < 600; i++) rijen.push({ calcRegelId: regels[i % 4].id, hCm: rnd() < 0.2 ? 0 : Math.round(rnd() * 600), bCm: rnd() < 0.2 ? 0 : Math.round(rnd() * 600), aantal: Math.round(rnd() * 6), factor: rnd() < 0.1 ? undefined : Math.round(rnd() * 300) / 100 });
    const cN = ctxMet(idx, ['_meetstaatRijTotaalMet', '_meetstaatRijTotaal', '_allCalcRegels'], { data: d2 });
    const cO = ctxMet(oud, ['_meetstaatRijTotaal', '_allCalcRegels'], { data: d2 });
    let gelijk = 0;
    rijen.forEach(ms => { const a = cN._meetstaatRijTotaal(ms), b = cO._meetstaatRijTotaal(ms); if (a.eenheid === b.eenheid && Object.is(a.totaal, b.totaal)) gelijk++; });
    t('oud naast nieuw: 600 willekeurige meetrijen geven exact hetzelfde totaal', gelijk === 600, gelijk + ' van 600');
  }
}

// ---------- 5. Regel toevoegen zonder verfsysteem ----------
async function deel5() {
  console.log('\n5. Regel toevoegen zonder verfsysteem');
  const mk = (ctxStart, insertOk) => {
    const log = { insert: [], dicht: 0, touch: 0, render: 0, focus: 0 };
    const od = { id: 'o1', regels: [{ id: 'a', volgorde: 10 }, { id: 'b', volgorde: 40 }] };
    const c = ctxMet(idx, ['addRegelZonderSysteem'], {
      data: { calc: { id: 'c1' } },
      _findOnderdeel: (h, o) => (o === 'o1' ? od : null),
      _insertRegelDB: async (regel, odId) => { log.insert.push({ regel, odId }); return insertOk ? Object.assign({ id: 'nieuw' }, regel) : null; },
      closeAddSysModal: () => { log.dicht++; },
      _touchCalc: () => { log.touch++; },
      renderCalcStructuur: () => { log.render++; },
      document: { querySelector: (q) => (q === '#rw_nieuw .regel-kop-naam input' ? { focus: () => { log.focus++; } } : null) }
    });
    vm.runInContext('var addSysCtx = ' + JSON.stringify(ctxStart) + ';', c);
    return { c, log, od };
  };
  let x = mk({ hgId: 'h1', odId: 'o1', regelId: null }, true);
  await x.c.addRegelZonderSysteem();
  const p = x.log.insert[0] && x.log.insert[0].regel;
  t('er wordt één regel opgeslagen, in het juiste onderdeel', x.log.insert.length === 1 && x.log.insert[0].odId === 'o1');
  t('de regel heeft geen systeem, geen systeemnaam en geen bewerkingen', p && p.systeemId === null && p.systeemNaam === '' && Array.isArray(p.stappen) && p.stappen.length === 0);
  t('beginstand: lege naam, hoeveelheid 0, toeslag 0, eenheid m²', p && p.naam === '' && p.hoeveelheid === 0 && p.toeslag === 0 && p.systeemEenheid === 'm²');
  t('de regel komt onderaan (volgorde 50 na 10 en 40)', p && p.volgorde === 50);
  t('de regel staat daarna in de calculatie en het scherm is hertekend', x.od.regels.length === 3 && x.od.regels[2].id === 'nieuw' && x.log.render === 1 && x.log.touch === 1 && x.log.dicht === 1);
  t('de cursor gaat naar het naamveld van de nieuwe regel', x.log.focus === 1);
  x = mk({ hgId: 'h1', odId: 'o1', regelId: null }, false);
  await x.c.addRegelZonderSysteem();
  t('opslaan mislukt: er komt geen regel bij en het venster sluit', x.od.regels.length === 2 && x.log.render === 0 && x.log.dicht === 1);
  x = mk({ hgId: 'h1', odId: 'o1', regelId: 'a' }, true);
  await x.c.addRegelZonderSysteem();
  t('in de wisselstand (bestaande regel) doet de keuze niets', x.log.insert.length === 0 && x.od.regels.length === 2);
  x = mk({ hgId: 'h1', odId: 'bestaat-niet', regelId: null }, true);
  await x.c.addRegelZonderSysteem();
  t('onderdeel niet gevonden: niets opgeslagen, venster dicht', x.log.insert.length === 0 && x.log.dicht === 1);
}

// ---------- 6. De keuzelijst ----------
function deel6() {
  console.log('\n6. De keuzelijst achter + Verfsysteem toevoegen');
  const mk = (ctxStart, zoek, systemen) => {
    const el = { addSysSearch: { value: zoek }, addSysShowAll: { checked: true }, addSysModal: { dataset: { suggested: '' } }, addSysList: { innerHTML: '' } };
    const c = ctxMet(idx, ['renderAddSysList'], {
      data: { systemen, ondergronden: [{ id: 'og', naam: 'Hout' }] },
      document: { getElementById: (id) => el[id] },
      _systeemLocatie: () => 'beide', calcSystem: () => ({ verkoop: 12.5 }), fmt: (n) => String(n)
    });
    vm.runInContext('var addSysCtx = ' + JSON.stringify(ctxStart) + ';', c);
    c.renderAddSysList();
    return el.addSysList.innerHTML;
  };
  const sys = [{ id: 's1', naam: 'Kozijn buiten', ondergrondId: 'og', eenheid: 'm²' }, { id: 's2', naam: 'Plafond latex', ondergrondId: 'og', eenheid: 'm²' }];
  const a = mk({ hgId: 'h', odId: 'o', regelId: null }, '', sys);
  t('bij toevoegen staat "Nog geen verfsysteem, alleen benoemen" bovenaan', a.indexOf('addRegelZonderSysteem()') > 0 && a.indexOf('addRegelZonderSysteem()') < a.indexOf("selectAddSys('s1')") && a.includes('Nog geen verfsysteem, alleen benoemen'));
  t('de systemen staan er nog allemaal onder', a.includes("selectAddSys('s1')") && a.includes("selectAddSys('s2')"));
  const b = mk({ hgId: 'h', odId: 'o', regelId: 'r1' }, '', sys);
  t('bij wisselen op een bestaande regel staat de keuze er niet', !b.includes('addRegelZonderSysteem') && b.includes("selectAddSys('s1')"));
  const d = mk({ hgId: 'h', odId: 'o', regelId: null }, 'plafond', sys);
  t('met een zoektekst staat de keuze er niet tussen de treffers', !d.includes('addRegelZonderSysteem') && d.includes("selectAddSys('s2')") && !d.includes("selectAddSys('s1')"));
  const e = mk({ hgId: 'h', odId: 'o', regelId: null }, '', []);
  t('lege bibliotheek: de keuze staat er toch, boven "Geen systemen gevonden"', e.includes('addRegelZonderSysteem()') && e.includes('Geen systemen gevonden.'));
}

// ---------- 7. Het verfsysteem erbij zetten met de wisselknop ----------
async function deel7() {
  console.log('\n7. Het verfsysteem erbij zetten met 🔄');
  const mk = (r, snap, meetstaat) => {
    const log = { toast: [], update: [], vervang: 0, render: 0 };
    const od = { id: 'o1', regels: [r] };
    const data = { calc: { id: 'c1', hoofdgroepen: [{ id: 'h1', naam: 'H', onderdelen: [od] }], meetstaat } };
    const c = ctxMet(idx, ['wisselRegelSysteem', '_regelZonderSysteem', '_meetstaatRijTotaalMet', '_meetstaatSomMet'], {
      data,
      _isCalcLocked: () => false, _findOnderdeel: () => od, _snapshotSystem: () => snap,
      _toast: (m, k) => { log.toast.push({ m, k }); },
      _regelHeeftPerStapPlan: async () => false,
      _stappenVervangenDB: async (rId, stappen) => { log.vervang++; return { status: 'ok', stappen: stappen.map((s, i) => Object.assign({ id: 'n' + i }, s)) }; },
      _updateRegelDBAwait: async (regel) => { log.update.push(JSON.parse(JSON.stringify(regel))); return true; },
      _touchCalc: () => {}, renderCalcStructuur: () => { log.render++; }, openCalc: async () => {},
      fmt: (n) => Number(n).toFixed(2).replace('.', ',')
    });
    vm.runInContext('function _msIsAan(ms) { return ms.actief !== false; } function _afrondCent() { return true; } function _r2(n) { return Math.round((n + Number.EPSILON) * 100) / 100; }', c);
    return { c, log, r };
  };
  const snapM1 = { systeemId: 's9', systeemNaam: 'Leidingen', systeemEenheid: 'm¹', systeemOndergrond: 'Metaal', systeemOndergrondId: 'og2', systeemLocatie: 'binnen', stappen: [{ bewerkingNaam: 'Schuren' }, { bewerkingNaam: 'Aflakken' }] };
  const snapM2 = Object.assign({}, snapM1, { systeemId: 's8', systeemNaam: 'Plafond latex', systeemEenheid: 'm²' });
  const lengtes = (id) => [{ calcRegelId: id, hCm: 233, bCm: 0, aantal: 2, factor: 1 }, { calcRegelId: id, hCm: 200, bCm: 0, aantal: 2, factor: 1 }];

  let x = mk(leeg({ id: 'R', naam: 'Leidingen', hoeveelheid: 0, toeslag: 15 }), snapM1, lengtes('R'));
  await x.c.wisselRegelSysteem('h1', 'o1', 'R', 's9');
  let u = x.log.update[0];
  t('alleen benoemde regel met metingen krijgt een m¹-systeem: niet geblokkeerd', x.log.vervang === 1 && x.log.update.length === 1);
  t('naam en toeslag blijven staan, systeem en bewerkingen staan erop', u && u.naam === 'Leidingen' && u.toeslag === 15 && u.systeemId === 's9' && u.systeemEenheid === 'm¹' && u.stappen.length === 2 && x.r.systeemNaam === 'Leidingen');
  t('de hoeveelheid die naar de database gaat is de meetstaat in m¹: 8,66', u && u.hoeveelheid === 8.66, u && String(u.hoeveelheid));
  t('de melding noemt het gekozen systeem en het nieuwe totaal', x.log.toast.length === 1 && /Verfsysteem gekozen: Leidingen/.test(x.log.toast[0].m) && x.log.toast[0].m.includes('8,66 m¹') && /Meetstaat/.test(x.log.toast[0].m), x.log.toast[0] && x.log.toast[0].m);

  x = mk(leeg({ id: 'R', naam: 'Plafond', hoeveelheid: 10.8 }), snapM2, [{ calcRegelId: 'R', hCm: 270, bCm: 400, aantal: 1, factor: 1 }]);
  await x.c.wisselRegelSysteem('h1', 'o1', 'R', 's8');
  u = x.log.update[0];
  t('alleen benoemde regel krijgt een m²-systeem: hoeveelheid ongemoeid (10,80)', u && u.hoeveelheid === 10.8 && u.systeemId === 's8');
  t('melding zonder herrekening: "Verfsysteem gekozen: Plafond latex"', x.log.toast.length === 1 && x.log.toast[0].m === 'Verfsysteem gekozen: Plafond latex' && x.log.toast[0].k === 'ok', x.log.toast[0] && x.log.toast[0].m);

  x = mk(leeg({ id: 'R', naam: 'Plinten', hoeveelheid: 12 }), snapM1, []);
  await x.c.wisselRegelSysteem('h1', 'o1', 'R', 's9');
  u = x.log.update[0];
  t('alleen benoemd, zonder metingen, andere eenheid: ingevulde hoeveelheid blijft (12)', u && u.hoeveelheid === 12 && u.systeemEenheid === 'm¹');

  x = mk(vol({ id: 'R', hoeveelheid: 5 }), snapM1, lengtes('R'));
  await x.c.wisselRegelSysteem('h1', 'o1', 'R', 's9');
  t('gewone regel met metingen naar een andere eenheid: nog steeds geblokkeerd', x.log.vervang === 0 && x.log.update.length === 0 && /Niet gewisseld/.test(x.log.toast[0].m), x.log.toast[0] && x.log.toast[0].m);

  x = mk(vol({ id: 'R', hoeveelheid: 5 }), snapM2, [{ calcRegelId: 'R', hCm: 100, bCm: 100, aantal: 5, factor: 1 }]);
  await x.c.wisselRegelSysteem('h1', 'o1', 'R', 's8');
  t('gewone regel wisselen binnen dezelfde eenheid: werkt als voorheen, zelfde melding', x.log.update.length === 1 && x.log.update[0].hoeveelheid === 5 && x.log.toast[0].m === 'Verfsysteem gewisseld naar Plafond latex');
}

// ---------- 8. Geen offerte zolang een regel geen verfsysteem heeft ----------
async function deel8() {
  console.log('\n8. Offerte, Yoobi-offerte en accordeerlink');
  const hulp = ['_regelZonderSysteem', '_geenSysRegels', '_geenSysStopTekst'];
  // 8a. de poort van de documentbouwers
  const poort = (calc, regie) => {
    const log = { alert: [], berekend: 0 };
    const c = ctxMet(idx, ['_offCijfersVoorDocument'].concat(hulp), {
      alert: (m) => { log.alert.push(m); },
      _offKostenAlsTekst: () => regie, _offKostenTekst: () => 'Op regie.',
      _berekenOfferteCijfers: () => { log.berekend++; return { totaalIncl: 100 }; },
      _offCijfersLeeg: () => ({ leeg: true }), _optVoorDocument: () => null
    });
    vm.runInContext(isActief, c);
    const uit = c._offCijfersVoorDocument(calc, {});
    return { uit, log };
  };
  let p = poort(calcMet([vol(), leeg()]), false);
  t('document: regel zonder systeem die aan staat -> geen cijfers, melding, er wordt niet gerekend', p.uit === null && p.log.alert.length === 1 && /nog geen verfsysteem/.test(p.log.alert[0]) && p.log.berekend === 0);
  p = poort(calcMet([vol(), leeg({ actief: false })]), false);
  t('document: dezelfde regel uitgezet -> offerte gaat door', p.uit && p.uit.totaalIncl === 100 && p.log.alert.length === 0);
  p = poort(calcMet([vol()]), false);
  t('document: calculatie zonder zulke regels -> ongewijzigd door', p.uit && p.uit.totaalIncl === 100 && p.log.alert.length === 0);
  p = poort(calcMet([vol(), leeg()]), true);
  t('regie-offerte (kosten als tekst): gaat door, ook met zo\'n regel', !!p.uit && p.log.alert.length === 0);
  t('beide documentbouwers lopen via deze poort', idx.split('const cij = _offCijfersVoorDocument(c, cfg);').length === 3);

  // 8b. offerte voor Yoobi
  const yoobi = (calc) => {
    const log = { alert: [], verder: 0 };
    const c = ctxMet(idx, ['printOfferteYoobi'].concat(hulp), { data: { calc }, alert: (m) => { log.alert.push(m); }, _activeSettings: () => { log.verder++; throw new Error('VERDER'); } });
    vm.runInContext(isActief, c);
    try { c.printOfferteYoobi(); } catch (e) { if (e.message !== 'VERDER') throw e; }
    return log;
  };
  let y = yoobi(calcMet([leeg()]));
  t('Yoobi-offerte: geweigerd met dezelfde melding, er wordt niets berekend', y.alert.length === 1 && /nog geen verfsysteem/.test(y.alert[0]) && y.verder === 0);
  y = yoobi(calcMet([vol()]));
  t('Yoobi-offerte: zonder zulke regels gaat hij gewoon verder', y.alert.length === 0 && y.verder === 1);

  // 8c. accordeerlink
  const link = async (calc, regie) => {
    const log = { verder: 0 };
    const body = { innerHTML: '' };
    const c = ctxMet(idx, ['_accordNieuweLink'].concat(hulp), {
      _offCfgVersLezen: async () => ({}), _offCfgGeheugenGelijk: () => [], renderOfferteBlok: () => {}, _toast: () => {},
      _offerteNummer: () => '2026123', _offKostenAlsTekst: () => regie, _offCfg: () => ({}),
      _accordEsc: (s) => String(s).replace(/</g, '&lt;'),
      _resvKeuze: () => { log.verder++; throw new Error('VERDER'); }
    });
    vm.runInContext(isActief + ' var _offCfgSaveLoopt = 0;', c);
    try { await c._accordNieuweLink(calc, body, null); } catch (e) { if (e.message !== 'VERDER') throw e; }
    return { log, html: body.innerHTML };
  };
  let l = await link(calcMet([vol(), leeg({ naam: 'Wanden <b>' })]), false);
  t('accordeerlink: geweigerd voordat er iets wordt vastgelegd', l.log.verder === 0 && /E\u00e9n regel heeft nog geen verfsysteem/.test(l.html) && /Er is geen link gemaakt/.test(l.html));
  t('accordeerlink: de melding noemt de regel, veilig weergegeven', l.html.includes('<li>Binnen › Woonkamer › Wanden &lt;b></li>'), l.html);
  l = await link(calcMet([vol()]), false);
  t('accordeerlink: zonder zulke regels gaat hij verder', l.log.verder === 1);
  l = await link(calcMet([vol(), leeg()]), true);
  t('accordeerlink bij een regie-offerte: gaat verder', l.log.verder === 1);
}

// ---------- 9. Hoe de regel eruitziet ----------
function deel9() {
  console.log('\n9. De regel in de Calculatie-tab en in de Meetstaat');
  const teken = (src, r, metHulp) => {
    const stub = {
      data: { calc: { id: 'c', meetstaat: [] }, materialen: [], ondergronden: [], bewerkingen: [] },
      _meetstaatAantalVoorRegel: () => 0, _meetstaatSomVoorRegel: () => 0, _msRegelStand: () => ({ uit: 0, allesUit: false }),
      calcRegelTotalen: () => ({ uren: 1, matVerkoop: 2, arbeid: 3, verkoop: 4, minuten: 5 }),
      _optStapVerschillen: () => null, calcSnapshotStep: () => ({ uren: 0.1, minuten: 6, matVerkoop: 1 }), _pctIsLeeg: () => false,
      _S: () => ({ uurloon: 50 }), _resolveExpectedGroup: () => null, _matFilterOffRegelStap: new Set(), _optStapTagHtml: () => '',
      _bewerkingenForOndergrond: () => [{ id: 'b1', naam: 'Schuren', minuten: 5, eenheid: 'm²', ondergrondId: 'x' }],
      _optZoekRegel: () => null, fmt: (n) => String(n), eur: (n) => '€ ' + n, _regelOpen: new Set(),
      _optRegelVinkHtml: () => '', _optRegelTagHtml: () => '', _matAandeel: () => null, _optRegelKnopHtml: () => '', _optRegelHintHtml: () => ''
    };
    const c = ctxMet(src, ['renderRegel'].concat(metHulp ? ['_regelZonderSysteem'] : []), stub);
    vm.runInContext(isActief, c);
    return c.renderRegel('h1', 'o1', r);
  };
  const L = teken(idx, leeg({ id: 'L1', naam: 'Plafond', hoeveelheid: 10.8 }), true);
  t('alleen benoemde regel: label "nog geen verfsysteem" in plaats van "onbekend systeem"', L.includes('<span class="geen-sys-tag"') && L.includes('nog geen verfsysteem') && !L.includes('onbekend systeem'));
  t('alleen benoemde regel: knop "🔄 kies verfsysteem" opent de keuzelijst voor deze regel', L.includes("openWisselSysModal('h1','o1','L1')") && L.includes('🔄 kies verfsysteem</button>'));
  t('alleen benoemde regel: naam, hoeveelheid en toeslag zijn gewoon in te vullen', L.includes('value="Plafond"') && L.includes("'hoeveelheid',parseFloat(this.value)") && L.includes("'toeslag',parseFloat(this.value)"));
  t('alleen benoemde regel: uitleg in plaats van losse bewerkingen toevoegen', L.includes('class="geen-sys-hint"') && !L.includes('regel-stap-add') && !L.includes('addRegelStap('));
  t('alleen benoemde regel: geen knop ⧉ "bewerkingen toepassen op andere regels"', !L.includes('openStToepModal('));
  const V = teken(idx, vol({ id: 'V1' }), true);
  t('gewone regel: systeemnaam, ondergrond, 🔄 zonder extra tekst, ⧉ en + Stap staan er', V.includes('<strong>Kozijn buiten</strong>') && V.includes('(Hout)') && V.includes('>🔄</button>') && V.includes("openStToepModal('h1','o1','V1')") && V.includes('regel-stap-add') && !V.includes('geen-sys'));
  const G = teken(idx, vol({ id: 'G1', systeemId: null }), true);
  t('regel waarvan het systeem uit de bibliotheek is verwijderd: ziet eruit als een gewone regel', G.includes('<strong>Kozijn buiten</strong>') && !G.includes('geen-sys') && G.includes('regel-stap-add'));
  if (oud) {
    const plat = (h) => h.replace(/\s+/g, ' ');
    const a = plat(teken(oud, vol({ id: 'V1' }), false)), b = plat(V);
    t('oud naast nieuw: een gewone regel wordt teken voor teken hetzelfde getekend', a === b, 'lengte oud ' + a.length + ', nieuw ' + b.length);
    const a2 = plat(teken(oud, vol({ id: 'V2', stappen: [], actief: false, toeslag: 15 }), false)), b2 = plat(teken(idx, vol({ id: 'V2', stappen: [], actief: false, toeslag: 15 }), true));
    t('oud naast nieuw: ook een uitgezette regel met systeem maar zonder bewerkingen', a2 === b2);
  }
  const c = ctxMet(idx, ['_calcRegelLabel', '_regelZonderSysteem']);
  t('Meetstaat-keuzelijst: benoemde regel heet "Woonkamer · Plafond (m²)"', c._calcRegelLabel(leeg({ naam: 'Plafond' }), { odNaam: 'Woonkamer' }) === 'Woonkamer · Plafond (m²)');
  t('Meetstaat-keuzelijst: zonder naam staat er "nog geen verfsysteem"', c._calcRegelLabel(leeg({ naam: '' }), { odNaam: 'Woonkamer' }) === 'Woonkamer · nog geen verfsysteem (m²)');
  t('Meetstaat-keuzelijst: gewone regel zonder naam toont het systeem, als voorheen', c._calcRegelLabel(vol({ naam: '' }), { odNaam: 'Voorgevel' }) === 'Voorgevel · Kozijn buiten (m²)');
  // titel van het venster
  const titel = (r) => {
    const el = { addSysTitel: { textContent: '' }, addSysSearch: { value: 'x' }, addSysShowAll: { checked: true }, addSysModal: { classList: { add() {} }, dataset: {} } };
    const od = { id: 'o1', regels: [r] };
    const c2 = ctxMet(idx, ['openAddSysModal', '_regelZonderSysteem'], { data: { calc: { hoofdgroepen: [{ id: 'h1', naam: 'Binnen' }] } }, document: { getElementById: (id) => el[id] }, _findOnderdeel: () => od, renderAddSysList: () => {} });
    vm.runInContext('var addSysCtx = null;', c2);
    c2.openAddSysModal('h1', 'o1', r ? r.id : undefined);
    return el.addSysTitel.textContent;
  };
  t('venstertitel: "Verfsysteem kiezen" op een benoemde regel, "wisselen" op een gewone, "toevoegen" bij een nieuwe', titel(leeg({ id: 'a' })) === 'Verfsysteem kiezen' && titel(vol({ id: 'b' })) === 'Verfsysteem wisselen' && titel(null) === 'Verfsysteem toevoegen');
}

(async () => {
  await deel5();
  deel6();
  await deel7();
  await deel8();
  deel9();
  console.log('\n' + goed + ' goed, ' + fout + ' fout' + (oud ? '' : '  (zonder vorige versie: de vergelijkingen oud naast nieuw zijn overgeslagen)'));
  process.exit(fout ? 1 : 0);
})().catch(e => { console.error('TEST AFGEBROKEN: ' + (e && e.stack || e)); process.exit(2); });
