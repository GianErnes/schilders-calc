// Test v4.141.0 — Verzonden per jaar. Gebruik: node test_verzonden_jaarlaag_v4.141.0.js index.html [vorige index.html]
const fs = require('fs'); const vm = require('vm');
const src = fs.readFileSync(process.argv[2] || 'index.html', 'utf8');
let goed = 0, fout = 0;
const ok = (naam, v) => { if (v) goed++; else { fout++; console.log('FOUT: ' + naam); } };

// 1. parse-test van alle inline scriptblokken
const blokken = [...src.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)]
  .filter(m => !/type="(application\/json|text\/template|application\/ld\+json)"/.test(m[1]));
blokken.forEach((m, i) => { try { new vm.Script(m[2]); ok('parse ' + i, true); } catch (e) { ok('parse blok ' + i + ': ' + e.message, false); } });
ok('er zijn scriptblokken', blokken.length > 0);

// 2. versienummers
ok('APP_VERSION', /const APP_VERSION = 'v4\.141\.0';/.test(src));
ok('welkomsttekst', /Welkom bij v4\.141\.0<\/h2>/.test(src));
ok('versielijst', /\{ v: '4\.141\.0', d: '2026-12-31'/.test(src));
ok('geen oude welkomstkop', !/Welkom bij v4\.140\.0/.test(src));

// 3. JAAR_STATUSSEN uit het bestand
const js = src.match(/const JAAR_STATUSSEN = (\[[^\]]*\]);/);
const JAAR_STATUSSEN = eval(js[1]);
ok('verzonden erin', JAAR_STATUSSEN.includes('verzonden'));
ok('geaccepteerd en verloren nog erin', JAAR_STATUSSEN.includes('geaccepteerd') && JAAR_STATUSSEN.includes('verloren'));
ok('precies drie', JAAR_STATUSSEN.length === 3);
ok('JAAR_NIEUWSTE_OPEN alleen verzonden', /const JAAR_NIEUWSTE_OPEN = \['verzonden'\];/.test(src));
['afspraak', 'concept', 'gereed', 'planbasis'].forEach(s => ok(s + ' blijft plat', !JAAR_STATUSSEN.includes(s)));
ok('toepassing ongewijzigd', src.includes("if (!zoek && JAAR_STATUSSEN.includes(s)) {"));

// 4. de jaarlaag-functies uit het bestand knippen en draaien
const a = src.indexOf('  const _jaarVan = (cl) => {');
const b = src.indexOf('  // Tabel-kop met sorteerbare datakolommen');
ok('functies gevonden', a > 0 && b > a);
const maak = () => {
  const ctx = { _jaarCollapsed: new Set(), _jaarGezien: new Set(), JAAR_NIEUWSTE_OPEN: ['verzonden'],
    _calcBedrag: cl => cl.bedrag, eur: n => 'EUR' + n, _renderRow: cl => '[' + cl.id + ']' };
  vm.createContext(ctx);
  vm.runInContext(src.slice(a, b).replace('const _jaarVan', 'var _jaarVan').replace('const _renderJaarLaag', 'var _renderJaarLaag'), ctx);
  return ctx;
};
const c26 = id => ({ id, aangemaakt: '2026-06-15T10:00:00Z', bedrag: 100 });
const c27 = id => ({ id, aangemaakt: '2027-01-15T10:00:00Z', bedrag: 50 });

let x = maak(); let h = x._renderJaarLaag('verzonden', [c26('a'), c26('b')]);
ok('een jaar: open', h.includes('[a]') && h.includes('[b]') && !x._jaarCollapsed.has('verzonden:2026'));
ok('een jaar: kop met aantal en totaal', h.includes('2026 <span') && h.includes('(2)') && h.includes('EUR200'));
ok('een jaar: klik-sleutel', h.includes("toggleDashJaar('verzonden', 2026)"));

x = maak(); h = x._renderJaarLaag('verzonden', [c26('a'), c27('n')]);
ok('verzonden, twee jaren bij laden: 2027 open, 2026 dicht', !x._jaarCollapsed.has('verzonden:2027') && x._jaarCollapsed.has('verzonden:2026'));
ok('verzonden: rij 2027 zichtbaar, rij 2026 niet', h.includes('[n]') && !h.includes('[a]'));
ok('nieuwste jaar bovenaan', h.indexOf('2027 <span') < h.indexOf('2026 <span'));
const c25 = id => ({ id, aangemaakt: '2025-03-01T10:00:00Z', bedrag: 5 });
x = maak(); x._renderJaarLaag('verzonden', [c25('o'), c26('a'), c27('n')]);
ok('verzonden, drie jaren: alleen nieuwste open', !x._jaarCollapsed.has('verzonden:2027') && x._jaarCollapsed.has('verzonden:2026') && x._jaarCollapsed.has('verzonden:2025'));

// het echte verloop: eerst alleen 2026 gezien, dan komt 2027 erbij in dezelfde sessie
x = maak(); x._renderJaarLaag('verzonden', [c26('a')]);
h = x._renderJaarLaag('verzonden', [c26('a'), c27('n')]);
ok('verloop zelfde sessie: 2027 open, 2026 blijft zoals het stond', !x._jaarCollapsed.has('verzonden:2027') && !x._jaarCollapsed.has('verzonden:2026'));
// de keuze van de gebruiker blijft staan
x._jaarCollapsed.add('verzonden:2027'); x._renderJaarLaag('verzonden', [c26('a'), c27('n')]);
ok('handmatig dichtgeklapt blijft dicht', x._jaarCollapsed.has('verzonden:2027'));

// Geaccepteerd en Verloren: ongewijzigd, vergeleken met de vorige versie
if (process.argv[3]) {
  const oud = fs.readFileSync(process.argv[3], 'utf8');
  const oa = oud.indexOf('  const _jaarVan = (cl) => {'), ob = oud.indexOf('  // Tabel-kop met sorteerbare datakolommen');
  const maakOud = () => { const ctx = { _jaarCollapsed: new Set(), _jaarGezien: new Set(), _calcBedrag: cl => cl.bedrag, eur: n => 'EUR' + n, _renderRow: cl => '[' + cl.id + ']' };
    vm.createContext(ctx); vm.runInContext(oud.slice(oa, ob).replace('const _jaarVan', 'var _jaarVan').replace('const _renderJaarLaag', 'var _renderJaarLaag'), ctx); return ctx; };
  const sets = [[c26('a')], [c26('a'), c27('n')], [c25('o'), c26('a'), c27('n')], [c27('n'), { id: 'z', aangemaakt: null, bedrag: null }]];
  ['geaccepteerd', 'verloren'].forEach(st => sets.forEach((g, i) => {
    const n = maak(), o = maakOud();
    ok(st + ' set ' + i + ' gelijk aan vorige versie', n._renderJaarLaag(st, g) === o._renderJaarLaag(st, g) && n._renderJaarLaag(st, g) === o._renderJaarLaag(st, g));
  }));
  const o = maakOud(); o._renderJaarLaag('geaccepteerd', [c26('a'), c27('n')]);
  ok('vorige versie: bij twee jaren alles dicht (vastlegging)', o._jaarCollapsed.has('geaccepteerd:2026') && o._jaarCollapsed.has('geaccepteerd:2027'));
} else console.log('(vergelijking met vorige versie overgeslagen: geef het oude bestand als tweede argument)');

x = maak(); h = x._renderJaarLaag('verzonden', [{ id: 'z', aangemaakt: 'onzin', bedrag: 1 }]);
ok('onleesbare datum: Zonder datum', h.includes('Zonder datum'));
x = maak(); x._renderJaarLaag('verzonden', [c26('a')]); x._renderJaarLaag('geaccepteerd', [c26('a'), c27('n')]);
ok('statussen los van elkaar', !x._jaarCollapsed.has('verzonden:2026') && x._jaarCollapsed.has('geaccepteerd:2026'));

console.log(goed + ' goed, ' + fout + ' fout'); process.exit(fout ? 1 : 0);
