// test_optienaam_v4.135.1.js — hoort bij index.html v4.135.1 (bij een optie "in plaats van" zijn de naam van
// de optieregel en de titel van de optie hetzelfde: wat je bij de een invult krijgt de ander).
// Gebruik: node test_optienaam_v4.135.1.js <index.html v4.135.0> <index.html v4.135.1>
// Nodig: acorn (npm install acorn), en test_keuzes_laad.js en test_keuzes_fixture.js in dezelfde map.
const { laad } = require('./test_keuzes_laad.js');
const FIX = require('./test_keuzes_fixture.js');
const padOud = process.argv[2], padNieuw = process.argv[3];
if (!padOud || !padNieuw) { console.log('Gebruik: node test_optienaam_v4.135.1.js <index.html v4.135.0> <index.html v4.135.1>'); process.exit(2); }
let goed = 0, mis = 0; const misLijst = [];
function check(naam, v, detail) { if (v) goed++; else { mis++; misLijst.push(naam + (detail ? ' :: ' + detail : '')); console.log('  MIS  ' + naam + (detail ? ' :: ' + String(detail).slice(0, 400) : '')); } }
const J = x => JSON.stringify(x);
const PIJL = ' › ';
// tijdstempel van de calculatie en rekentijd verschillen per run en tellen niet mee
const vast = t => String(t).replace(/"gewijzigd":"[^"]*"/g, '"gewijzigd":"T"').replace(/"ms":\d+/g, '"ms":0');
const HULP = String.raw`
_toast = function (t) { __meldingen.toast.push(String(t)); };
renderCalcStructuur = function () { __getekend++; }; renderTotals = function () {}; renderDashboard = function () {};
var __getekend = 0;
function __log() { return JSON.stringify(__db.log.filter(function (x) { return x.op !== 'select'; })); }
function __titels() { return (__db.tabellen.calculaties[0].offerte_config.opties || []).map(function (o) { return o.titel; }); }
function __titelsGeh() { return _optCfgLijst(data.calc).map(function (o) { return o.titel; }); }
function __naamDb(id) { var r = __db.tabellen.calc_regels.filter(function (x) { return x.id === id; })[0]; return r ? r.naam : null; }
function __laatsteToast() { return __meldingen.toast.length ? __meldingen.toast[__meldingen.toast.length - 1] : ''; }
function __doc() { var cij = _optVoorDocument(data.calc, null); return _optDocHtml(cij) + '|||' + JSON.stringify(_optDocContent(cij)) + '|||' + JSON.stringify(Object.assign(_optTabelVoorLink(data.calc), { ms: 0 })); }
// het geval van 12-12: de basisregel heet Glasweefsel, de optie heeft nog de titel Glasweefsel
function __geval() { __vind('r8').naam = 'Glasweefsel'; __vind('r8b').naam = 'Glasweefsel'; data.calc.offerteConfig.opties[0].titel = 'Glasweefsel'; __db.tabellen.calculaties[0].offerte_config.opties[0].titel = 'Glasweefsel';
  __db.tabellen.calc_regels.forEach(function (x) { if (x.id === 'r8' || x.id === 'r8b') x.naam = 'Glasweefsel'; }); }
`;
function vers(pad, variant, extra) { const L = laad(pad); L.run(FIX); L.run("__zetKlaar(__maakCalc(" + J(variant) + "))"); L.run(HULP); if (extra) L.run(extra); L.run("__db.log.length = 0; __meldingen.toast.length = 0"); return L; }
const tik = L => L.run("new Promise(r => setTimeout(r, 10))");
const naamRegel = async (L, hg, od, r, v) => { L.run("updReg(" + [hg, od, r, 'naam', v].map(J).join(',') + ")"); await tik(L); };
const titelBlok = async (L, id, v) => { await L.run("optZetVeld(" + J(id) + ", 'titel', " + J(v) + ")"); await tik(L); };

(async () => {
  console.log('1. Naam invullen bij de optieregel');
  {
    const N = vers(padNieuw, 'regels', '__geval()');
    await naamRegel(N, 'hgI', 'odWK', 'r8b', 'Renovlies');
    check('de titel van de optie wordt de naam, in de database en in het geheugen', J(N.run('__titels()')) === J(['Renovlies', 'Plafond slaapkamer']) && J(N.run('__titelsGeh()')) === J(['Renovlies', 'Plafond slaapkamer']), J(N.run('__titels()')));
    check('de optieregel heet zo, in de database en in het geheugen', N.run("__vind('r8b').naam") === 'Renovlies' && N.run("__naamDb('r8b')") === 'Renovlies');
    check('de basisregel houdt zijn naam', N.run("__vind('r8').naam") === 'Glasweefsel' && N.run("__naamDb('r8')") === 'Glasweefsel');
    const d = N.run('__doc()');
    check('de offerte: "Optie 1: Renovlies" met "Geldt voor: Binnen › Woonkamer › Glasweefsel"', d.indexOf('<strong>Optie 1: Renovlies</strong><br><span style="color:#444;">Geldt voor: Binnen' + PIJL + 'Woonkamer' + PIJL + 'Glasweefsel</span>') >= 0, d.slice(0, 500));
    check('de offerte (pdf) en de tabel van de link dragen dezelfde titel', /"text":"Optie 1: Renovlies"/.test(d.split('|||')[1]) && JSON.parse(d.split('|||')[2]).opties[0].titel === 'Renovlies' && JSON.parse(d.split('|||')[2]).opties[0].waar === 'Binnen' + PIJL + 'Woonkamer' + PIJL + 'Glasweefsel');
    check('precies twee schrijfrondes: de opties en de regel', N.run("__db.log.filter(function (x) { return x.op !== 'select' && !(x.tabel === 'calculaties' && !('offerte_config' in x.payload)); }).map(function (x) { return x.tabel + ':' + x.op; }).join()") === 'calculaties:update,calc_regels:update', N.run('__log()').slice(0, 300));
    check('het scherm is opnieuw getekend en _optBezig is vrij', N.run('__getekend') >= 1 && N.run('_optBezig') === false);
    check('geen melding', N.run('__meldingen.toast.length') === 0, N.run('__laatsteToast()'));
    const O = vers(padOud, 'regels', '__geval()');
    await naamRegel(O, 'hgI', 'odWK', 'r8b', 'Renovlies');
    check('v4.135.0 ernaast: daar bleef de titel "Glasweefsel" staan', J(O.run('__titels()')) === J(['Glasweefsel', 'Plafond slaapkamer']) && O.run("__vind('r8b').naam") === 'Renovlies' && O.run('__doc()').indexOf('<strong>Optie 1: Glasweefsel</strong>') >= 0);
    await naamRegel(N, 'hgI', 'odWK', 'r8b', '  Renovlies glad  ');
    check('spaties voor en achter tellen niet', J(N.run('__titels()')[0]) === J('Renovlies glad') && N.run("__vind('r8b').naam") === 'Renovlies glad' && N.run("__naamDb('r8b')") === 'Renovlies glad');
    N.run('__db.log.length = 0');
    await naamRegel(N, 'hgI', 'odWK', 'r8b', '   ');
    check('leegmaken kan niet: melding, niets geschreven, naam en titel blijven', N.run('__laatsteToast()') === 'Een optie heeft een titel nodig; die staat op de offerte. De naam is teruggezet.' && N.run('__log()') === '[]' && N.run("__vind('r8b').naam") === 'Renovlies glad' && N.run('__titels()')[0] === 'Renovlies glad', N.run('__laatsteToast()') + N.run('__log()'));
    check('na het weigeren is het scherm opnieuw getekend (het veld springt terug)', N.run('__getekend') >= 3);
  }

  console.log('2. Titel wijzigen in het blok Opties');
  {
    const N = vers(padNieuw, 'regels', '__geval()');
    await titelBlok(N, 'oA', 'Renovlies');
    check('de optieregel krijgt de titel als naam, in de database en in het geheugen', N.run("__vind('r8b').naam") === 'Renovlies' && N.run("__naamDb('r8b')") === 'Renovlies' && N.run('__titels()')[0] === 'Renovlies' && N.run('__titelsGeh()')[0] === 'Renovlies');
    check('de basisregel en de andere optie blijven zoals ze waren', N.run("__vind('r8').naam") === 'Glasweefsel' && N.run('__titels()')[1] === 'Plafond slaapkamer' && N.run("__vind('r13').naam") === 'Plafond');
    N.run('__db.log.length = 0');
    await titelBlok(N, 'oA', '');
    check('titel leegmaken bij een optie in plaats van: geweigerd, niets geschreven', /Een optie heeft een titel nodig/.test(N.run('__laatsteToast()')) && N.run('__log()') === '[]' && N.run('__titels()')[0] === 'Renovlies' && N.run("__vind('r8b').naam") === 'Renovlies');
    // hele regel als optie: de titel staat los van de regelnaam, precies zoals v4.135.0
    const A = vers(padNieuw, 'regels'), B = vers(padOud, 'regels');
    for (const L of [A, B]) { await titelBlok(L, 'oB', 'Plafond slaapkamer sauzen'); await titelBlok(L, 'oB', ''); await L.run("optZetVeld('oA', 'klanttekst', 'Nieuwe tekst.')"); await tik(L); }
    check('hele regel als optie: titel wijzigen en leegmaken letter voor letter als v4.135.0', vast(A.run('__log()')) === vast(B.run('__log()')) && A.run("__vind('r13').naam") === 'Plafond' && A.run('__titels()')[1] === '');
    check('omschrijving voor de klant wijzigen: letter voor letter als v4.135.0, geen naam aangeraakt', A.run('__db.tabellen.calculaties[0].offerte_config.opties[0].klanttekst') === 'Nieuwe tekst.' && A.run("__db.log.filter(function (x) { return x.tabel === 'calc_regels'; }).length") === 0);
  }

  console.log('3. Wat niet gekoppeld is');
  {
    const stappen = async L => {
      await naamRegel(L, 'hgI', 'odWK', 'r8', 'Wanden woonkamer');        // basisregel van een optie
      await naamRegel(L, 'hgI', 'odSK', 'r13', 'Plafond boven');          // hele regel als optie
      await naamRegel(L, 'hgB', 'odVG', 'r1', 'Kozijnen voor');           // gewone regel
      await naamRegel(L, 'hgI', 'odWK', 'r9', '');                        // gewone regel leegmaken mag
      L.run("updReg('hgI', 'odWK', 'r8b', 'hoeveelheid', 70)"); await tik(L);   // een ander veld van de optieregel
      L.run("updReg('hgI', 'odWK', 'r8b', 'toeslag', 5)"); await tik(L);
    };
    const N = vers(padNieuw, 'regels'), O = vers(padOud, 'regels');
    await stappen(N); await stappen(O);
    check('basisregel, hele regel als optie, gewone regel en andere velden: database letter voor letter als v4.135.0', vast(N.run('__log()')) === vast(O.run('__log()')) && N.run('__log()') !== '[]');
    check('de titels zijn daarbij niet veranderd', J(N.run('__titels()')) === J(['Wanden woonkamer na stucwerk', 'Plafond slaapkamer']) && N.run("__db.log.filter(function (x) { return x.tabel === 'calculaties' && x.payload && 'offerte_config' in x.payload; }).length") === 0);
    check('"Geldt voor" volgt de nieuwe naam van de basisregel', N.run("_optWaar(_optBereken(data.calc).opties[0])") === 'Binnen' + PIJL + 'Woonkamer' + PIJL + 'Wanden woonkamer');
    const K = vers(padNieuw, false), KO = vers(padOud, false);
    for (const L of [K, KO]) { await naamRegel(L, 'hgI', 'odWK', 'r8', 'Wanden'); await naamRegel(L, 'hgB', 'odVG', 'r2', 'Boei'); }
    check('calculatie zonder opties: letter voor letter als v4.135.0', vast(K.run('__log()')) === vast(KO.run('__log()')));
    // de optie van de regel bestaat niet meer: gewoon de naam opslaan, zoals voorheen
    const W = vers(padNieuw, 'regels', "__vind('r8b').optieId = 'weg'"), WO = vers(padOud, 'regels', "__vind('r8b').optieId = 'weg'");
    for (const L of [W, WO]) await naamRegel(L, 'hgI', 'odWK', 'r8b', 'Los');
    check('optieregel zonder optie: letter voor letter als v4.135.0', vast(W.run('__log()')) === vast(WO.run('__log()')) && W.run("__vind('r8b').naam") === 'Los');
  }

  console.log('4. Meer optieregels onder één optie');
  {
    const TWEE = "(function(){ var od = __vind('odHL'); var a = JSON.parse(JSON.stringify(__vind('r8b'))); a.id = 'r10b'; a.alternatiefVoor = 'r10'; a.naam = 'Iets anders'; a.stappen.forEach(function (s, i) { s.id = 'r10b_s' + i; }); od.regels.splice(1, 0, a); __db.tabellen.calc_regels.push(Object.assign({ id: 'r10b' }, _mapRegelToDB(a, 'odHL'))); })()";
    const N = vers(padNieuw, 'regels', TWEE);
    await naamRegel(N, 'hgI', 'odHL', 'r10b', 'Renovlies');
    check('één optieregel hernoemen: de titel en de andere optieregel gaan mee', N.run('__titels()')[0] === 'Renovlies' && N.run("__vind('r8b').naam") === 'Renovlies' && N.run("__vind('r10b').naam") === 'Renovlies' && N.run("__naamDb('r8b')") === 'Renovlies' && N.run("__naamDb('r10b')") === 'Renovlies');
    await titelBlok(N, 'oA', 'Glad behang');
    check('titel wijzigen: beide optieregels heten zo', N.run("__vind('r8b').naam") === 'Glad behang' && N.run("__vind('r10b').naam") === 'Glad behang' && N.run("__naamDb('r10b')") === 'Glad behang');
    check('de basisregels zijn niet aangeraakt', N.run("__vind('r8').naam") === 'Wanden' && N.run("__vind('r10').naam") === 'Wanden');
  }

  console.log('5. Vergrendeld, en een weigerende database');
  {
    let N = vers(padNieuw, 'regels', "data.calc.status = 'verzonden'");
    await naamRegel(N, 'hgI', 'odWK', 'r8b', 'Renovlies');
    check('vergrendeld: naam van de optieregel wijzigt niet, niets geschreven', N.run("__vind('r8b').naam") === 'Wanden' && N.run('__log()') === '[]' && /vergrendeld/.test(N.run('__laatsteToast()')) && N.run('__getekend') >= 1);
    N = vers(padNieuw, 'regels', "__db.fout.calculaties = 'stuk'");
    await naamRegel(N, 'hgI', 'odWK', 'r8b', 'Renovlies');
    check('de titel opslaan mislukt: de regel wordt niet hernoemd', N.run("__vind('r8b').naam") === 'Wanden' && N.run("__naamDb('r8b')") === 'Wanden' && N.run('__titelsGeh()')[0] === 'Wanden woonkamer na stucwerk' && /Optie opslaan mislukt/.test(N.run('__laatsteToast()')) && N.run('_optBezig') === false, N.run('__laatsteToast()'));
    N = vers(padNieuw, 'regels', "__db.fout.calc_regels = 'stuk'");
    await naamRegel(N, 'hgI', 'odWK', 'r8b', 'Renovlies');
    check('de regel opslaan mislukt: de titel staat er, de naam springt terug, met melding', N.run('__titels()')[0] === 'Renovlies' && N.run("__vind('r8b').naam") === 'Wanden' && N.run('__laatsteToast()') === 'De titel van de optie is opgeslagen, maar de naam van 1 optieregel niet. Vul de naam opnieuw in.' && N.run('_optBezig') === false, N.run('__laatsteToast()'));
    // twee wijzigingen direct na elkaar
    N = vers(padNieuw, 'regels');
    N.run("updReg('hgI', 'odWK', 'r8b', 'naam', 'Eerste'); updReg('hgI', 'odWK', 'r8b', 'naam', 'Tweede')"); await tik(N);
    check('twee wijzigingen direct na elkaar: naam en titel blijven gelijk aan elkaar', N.run("__vind('r8b').naam") === N.run('__titels()')[0] && N.run("__naamDb('r8b')") === N.run('__titels()')[0] && N.run('_optBezig') === false, N.run("__vind('r8b').naam") + ' / ' + N.run('__titels()')[0]);
  }

  console.log('6. Scherm en omvang van de wijziging');
  {
    const N = vers(padNieuw, 'regels'), O = vers(padOud, 'regels');
    const hN = N.run("renderRegel('hgI', 'odWK', __vind('r8b'))"), hO = O.run("renderRegel('hgI', 'odWK', __vind('r8b'))");
    const TIP = ' title="Naam van de optie: dit is ook de titel op de offerte"';
    check('naamveld van de optieregel zegt dat het de titel is', hN.indexOf('placeholder="Locatie/omschrijving"' + TIP + ' onchange="updReg(') > 0 && hN.split(TIP).join('') === hO);
    check('andere regels: letter voor letter als v4.135.0', ['r8', 'r9', 'r13'].every(id => N.run("renderRegel('hgI', __vind(" + J(id) + ") && (" + J(id) + " === 'r13' ? 'odSK' : 'odWK'), __vind(" + J(id) + "))") === O.run("renderRegel('hgI', (" + J(id) + " === 'r13' ? 'odSK' : 'odWK'), __vind(" + J(id) + "))")));
    check('rekenen en document zonder wijziging: gelijk aan v4.135.0', N.run('__doc()') === O.run('__doc()') && N.run("JSON.stringify(__totaal())") === O.run("JSON.stringify(__totaal())"));
    const acorn = require('acorn'), fs = require('fs');
    const ontleed = pad => { const html = fs.readFileSync(pad, 'utf8'); const re = /<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g; let m, src = null; while ((m = re.exec(html))) { if (!src || m[1].length > src.length) src = m[1]; } const f = {}; for (const n of acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'script' }).body) { if (n.type === 'FunctionDeclaration') f[n.id.name] = src.slice(n.start, n.end); } return f; };
    const fo = ontleed(padOud), fn = ontleed(padNieuw);
    check('nieuwe functies: precies deze drie', J(Object.keys(fn).filter(k => !(k in fo)).sort()) === J(['_optAltRegels', '_optNaamEnTitel', 'optRegelNaam']), J(Object.keys(fn).filter(k => !(k in fo)).sort()));
    check('gewijzigde functies: precies deze vier', J(Object.keys(fn).filter(k => k in fo && fo[k] !== fn[k]).sort()) === J(['optOpenMaak', 'optZetVeld', 'renderRegel', 'updReg']), J(Object.keys(fn).filter(k => k in fo && fo[k] !== fn[k]).sort()));
    check('geen functie verdwenen; "Geldt voor" en ⧉ zijn niet aangeraakt', Object.keys(fo).every(k => k in fn) && fo._optWaar === fn._optWaar && fo.executeKopieerRegels === fn.executeKopieerRegels && fo.optMaakBevestig === fn.optMaakBevestig);
  }

  console.log('\n' + (goed + mis) + ' controles, ' + goed + ' goed, ' + mis + ' mis');
  if (mis) { console.log(misLijst.map(x => ' - ' + x).join('\n')); process.exit(1); }
})().catch(e => { console.log('TEST GESTOPT: ' + (e && e.stack ? e.stack : e)); process.exit(1); });
