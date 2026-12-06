// test_yoobi_afwijking_v0.32.0.js — node test_yoobi_afwijking_v0.32.0.js <planning.html v0.31.3> <planning.html v0.32.0>
const fs = require('fs'), vm = require('vm');
const [oud, nieuw] = [process.argv[2], process.argv[3]].map(f => fs.readFileSync(f, 'utf8'));
let goed = 0, fout = 0;
function ok(naam, v) { if (v) goed++; else { fout++; console.log('FOUT: ' + naam); } }
function scripts(h) { return [...h.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]); }
// 1. alle scriptblokken parsen
for (const [n, h] of [['oud', oud], ['nieuw', nieuw]]) scripts(h).forEach((s, i) => { try { new vm.Script(s); ok(n + ' script ' + i, true); } catch (e) { ok(n + ' script ' + i + ': ' + e.message, false); } });
// 2. balans
const tel = (h, re) => (h.match(re) || []).length;
ok('div-balans nieuw', tel(nieuw, /<div\b/g) === tel(nieuw, /<\/div>/g));
ok('div-balans gelijk aan oud + venster', tel(nieuw, /<div\b/g) - tel(nieuw, /<\/div>/g) === tel(oud, /<div\b/g) - tel(oud, /<\/div>/g));
const css = h => h.match(/<style[^>]*>([\s\S]*?)<\/style>/)[1];
ok('css-accolades', tel(css(nieuw), /{/g) === tel(css(nieuw), /}/g));
ok('versie', /const APP_VERSION = '0\.32\.0';/.test(nieuw) && !/APP_VERSION = '0\.31\.3'/.test(nieuw));
ok('knop en venster bestaan elk een keer', tel(nieuw, /id="yaKnop"/g) === 1 && tel(nieuw, /id="yaOverlay"/g) === 1 && tel(nieuw, /id="yaInhoud"/g) === 1 && tel(nieuw, /id="yaSluit"/g) === 1);
ok('tegenproef: oud heeft de knop niet', tel(oud, /yaKnop/g) === 0);
ok('handleiding bijgewerkt', /Yoobi wijkt af sinds v0\.32\.0/.test(nieuw));
// 3. de pure functies uit de echte bron halen en draaien
function pak(naam) { const m = nieuw.match(new RegExp('function ' + naam + '\\([^)]*\\) \\{[\\s\\S]*?\\n\\}')); if (!m) throw new Error('niet gevonden: ' + naam); return m[0]; }
const ctx = { console };
vm.createContext(ctx);
vm.runInContext(pak('esc') + ';function bevTijd(i){return "T(" + i + ")";}' + pak('yaTel') + pak('yaDatum') + pak('yaKnopTekst') + pak('yaRijHtml'), ctx);
const { yaTel, yaDatum, yaKnopTekst, yaRijHtml } = ctx;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
ok('tel leeg', eq(yaTel([]), { af: 0, wacht: 0 }) && eq(yaTel(null), { af: 0, wacht: 0 }));
ok('tel gemengd', eq(yaTel([{ toestand: 'open' }, { toestand: 'nieuw' }, { toestand: 'wacht' }, null]), { af: 2, wacht: 1 }));
ok('onbekende toestand telt als afwijkend (veilige kant)', eq(yaTel([{ toestand: 'iets' }]), { af: 1, wacht: 0 }));
ok('datum', yaDatum('2027-05-19') === '19-05-2027' && yaDatum(null) === '—' && yaDatum('rommel') === '—');
ok('knoptekst afwijkend', yaKnopTekst({ af: 45, wacht: 2 }, null) === '⚠ 45 Yoobi');
ok('knoptekst alleen wacht', yaKnopTekst({ af: 0, wacht: 3 }, null) === '⏳ 3 Yoobi');
ok('knoptekst niets = knop weg', yaKnopTekst({ af: 0, wacht: 0 }, null) === '');
ok('knoptekst fout zonder lijst = zichtbaar', yaKnopTekst({ af: 0, wacht: 0 }, 'x') === '⚠ Yoobi ?');
ok('knoptekst fout met lijst = aantal blijft', yaKnopTekst({ af: 4, wacht: 0 }, 'x') === '⚠ 4 Yoobi');
const r = { code: '20261644', naam: 'Adriolo | Buitenwerk <gevels>', klant: 'Fam. A & B', yoobi_start: '2026-09-11', yoobi_eind: '2027-05-28', plan_start: '2026-09-11', plan_eind: '2027-05-19', toestand: 'open' };
const h = yaRijHtml(r);
ok('rij: yoobi-datums', h.includes('Yoobi: 11-09-2026 t/m 28-05-2027'));
ok('rij: alleen het verschil vet', h.includes('planning: 11-09-2026 t/m <b>19-05-2027</b>') && !h.includes('<b>11-09-2026</b>'));
ok('rij: escapen', h.includes('&lt;gevels&gt;') && h.includes('A &amp; B') && !h.includes('<gevels>'));
ok('rij: taak bij Maud en Toon-knop', h.includes('taak staat bij Maud') && h.includes('data-yatoon="20261644"') && !h.includes('yawacht'));
const hw = yaRijHtml({ ...r, toestand: 'wacht', afgevinkt_door: 'maud', afgevinkt_op: '2026-12-07T13:00:00Z' });
ok('rij wacht', hw.includes('yawacht') && hw.includes('afgevinkt door maud op T(2026-12-07T13:00:00Z)') && !hw.includes('taak staat bij Maud'));
const hl = yaRijHtml({ code: '1', toestand: 'nieuw', plan_start: '2027-01-04', plan_eind: '2027-01-08' });
ok('rij zonder yoobi-datums en naam valt niet om', hl.includes('Yoobi: — t/m —') && hl.includes('<b>04-01-2027</b>') && hl.includes('· 1</span>'));
// 4. aansluiting op het bord
ok('tekenBord roept yaStraks', /tekenBevKnop\(\); \/\/ v0\.31\.0\n  yaStraks\(\);/.test(nieuw));
ok('rpc-naam klopt met de database', nieuw.includes("sb.rpc('plan_yoobi_afwijkingen')"));
ok('laadfout laat de lijst staan', /yaFout = \(e && e\.message\) \|\| String\(e\);/.test(nieuw));
console.log(goed + ' goed, ' + fout + ' fout'); process.exit(fout ? 1 : 0);
