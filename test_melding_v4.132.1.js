// node test_melding_v4.132.1.js <index.html v4.132.0> <index.html v4.132.1>
const fs = require('fs'), vm = require('vm'), cp = require('child_process'), os = require('os'), path = require('path');
const [oudP, nieuwP] = process.argv.slice(2);
const oud = fs.readFileSync(oudP, 'utf8'), nieuw = fs.readFileSync(nieuwP, 'utf8');
let n = 0, fout = 0;
function ok(naam, v) { n++; if (!v) { fout++; console.log('FOUT  ' + naam); } else console.log('goed  ' + naam); }

// 1. Alle inline scriptblokken door node --check
function blokken(h) { const r = []; const re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g; let m; while ((m = re.exec(h))) r.push(m[1]); return r; }
const bl = blokken(nieuw);
ok('aantal inline scriptblokken gelijk aan v4.132.0 (' + bl.length + ')', bl.length === blokken(oud).length && bl.length > 0);
bl.forEach((b, i) => {
  const f = path.join(os.tmpdir(), 'blok' + i + '.js'); fs.writeFileSync(f, b);
  const r = cp.spawnSync(process.execPath, ['--check', f]);
  ok('node --check scriptblok ' + (i + 1) + ' (' + b.length + ' tekens)', r.status === 0);
  if (r.status !== 0) console.log(String(r.stderr).slice(0, 600));
});
// 2. Balans
const tel = (h, re) => (h.match(re) || []).length;
ok('div-balans gelijk aan v4.132.0', tel(nieuw, /<div\b/g) - tel(nieuw, /<\/div>/g) === tel(oud, /<div\b/g) - tel(oud, /<\/div>/g));
ok('aantal <p> open en dicht elk 1 hoger', tel(nieuw, /<p\b/g) === tel(oud, /<p\b/g) + 1 && tel(nieuw, /<\/p>/g) === tel(oud, /<\/p>/g) + 1);
ok('scripttags in balans', tel(nieuw, /<script\b/g) === tel(nieuw, /<\/script>/g) && tel(nieuw, /<script\b/g) === tel(oud, /<script\b/g));
// 3. Versieankers
ok('APP_VERSION v4.132.1', /const APP_VERSION = 'v4\.132\.1';/.test(nieuw));
ok('welkomstkop v4.132.1', nieuw.includes('Welkom bij v4.132.1</h2>'));
ok('eerste introalinea noemt v4.132.1', /<div class="intro-body">\s*<p><strong>[^<]*\(v4\.132\.1\)\.<\/strong>/.test(nieuw));
ok('bovenste RELEASE_HIGHLIGHTS is 4.132.1', /const RELEASE_HIGHLIGHTS = \[\s*\{ v: '4\.132\.1', d: '2026-12-03'/.test(nieuw));
// 4. De oude teksten zijn weg
ok('"alleen op de basis" komt niet meer voor als melding', !/Online akkoord geven kan (nu )?alleen op de basis[^"]/.test(nieuw.replace(/\/\/ v4\.132\.1[^\n]*/g, '')));
ok('"volgt in stap 2" is weg', !nieuw.includes('online zelf kiezen volgt in stap 2'));
ok('nieuwe regel onder het zinveld staat er een keer', nieuw.split('De klant kiest online zelf bij zijn digitale akkoord. Heb jij hieronder al een keuze vastgelegd, dan geldt het akkoord voor die keuze.').length === 2);

// 5. Het optieblok uit _controleerVerzamel, uit het bestand gesneden, met een nagemaakte _optBereken
function snij(h) {
  const a = h.indexOf('  // v4.125.0 — Opties voor de klant\n  try {');
  const b = h.indexOf('  // 10. Toeslagen in de staart', a);
  if (a < 0 || b < 0) throw new Error('optieblok niet gevonden');
  return h.slice(a, b);
}
function draai(h, ob) {
  const uit = { blok: [], check: [], overweeg: [] };
  const ctx = { c: {}, _optBereken: () => ob, _optLabel: o => 'Optie ' + o.nr,
    blok: t => uit.blok.push(t), check: t => uit.check.push(t), overweeg: t => uit.overweeg.push(t) };
  vm.runInNewContext(snij(h), ctx);
  return uit;
}
const opt = (nr, tekst) => ({ nr, klanttekst: tekst });
const zes = [1, 2, 3, 4, 5, 6].map(i => opt(i, 'omschrijving ' + i));
const basis6 = { n: 6, keuze: null, huidig: 0, fouten: [], waarsch: [], opties: zes };
const o1 = draai(oud, basis6), n1 = draai(nieuw, basis6);
ok('v4.132.0: zes opties op de basis gaf de melding (ijkpunt)', o1.overweeg.length === 1 && o1.overweeg[0].startsWith('De offerte heeft 6 opties. Online akkoord geven kan alleen op de basis'));
ok('v4.132.1: zes opties op de basis geeft geen enkele melding', n1.blok.length + n1.check.length + n1.overweeg.length === 0);
const n2 = draai(nieuw, { n: 1, keuze: null, huidig: 0, fouten: [], waarsch: [], opties: [opt(1, 'x')] });
ok('v4.132.1: een optie op de basis geeft geen melding', n2.blok.length + n2.check.length + n2.overweeg.length === 0);
const metKeuze = { n: 2, keuze: { ids: ['a'] }, huidig: 1, fouten: [], waarsch: [], opties: [opt(1, 'x'), opt(2, 'y')] };
ok('vastgelegde keuze: oud en nieuw gelijk (geen melding)', JSON.stringify(draai(oud, metKeuze)) === JSON.stringify(draai(nieuw, metKeuze)) && draai(nieuw, metKeuze).overweeg.length === 0);
const metFout = { n: 2, keuze: null, huidig: 0, fouten: ['regel ontbreekt'], waarsch: ['let op'], opties: [opt(1, ''), opt(2, 'y')] };
const o5 = draai(oud, metFout), n5 = draai(nieuw, metFout);
ok('fout in de opties blijft blokkerend', n5.blok.length === 1 && n5.blok[0] === 'Opties: regel ontbreekt');
ok('waarschuwing en lege omschrijving blijven onder Controleer', n5.check.length === 2 && JSON.stringify(n5.check) === JSON.stringify(o5.check));
ok('geen opties (null): geen melding, geen fout', (() => { const u = draai(nieuw, null); return u.blok.length + u.check.length + u.overweeg.length === 0; })());
// 6. Buiten de bedoelde regels is niets gewijzigd
const oL = oud.split('\n'), nL = nieuw.split('\n');
const oSet = new Map(); oL.forEach(l => oSet.set(l, (oSet.get(l) || 0) + 1));
let nieuwRegels = 0; nL.forEach(l => { const k = oSet.get(l) || 0; if (k) oSet.set(l, k - 1); else nieuwRegels++; });
ok('precies 6 regels nieuw of gewijzigd (' + nieuwRegels + ') en 2 regels erbij (' + (nL.length - oL.length) + ')', nieuwRegels === 6 && nL.length - oL.length === 2);
console.log('\n' + (n - fout) + ' van ' + n + ' goed');
process.exit(fout ? 1 : 0);
