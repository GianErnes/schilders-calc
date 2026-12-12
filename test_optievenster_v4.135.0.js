// test_optievenster_v4.135.0.js — hoort bij index.html v4.135.0 (optievenster: systeem kiezen zoals bij
// Verfsysteem wisselen, geen voorkeuze, naam van de optieregel, "Geldt voor", de naam van de tweede soort,
// en ⧉ dat optieregels meeneemt naar andere onderdelen, per onderdeel een eigen optie).
// Gebruik: node test_optievenster_v4.135.0.js <index.html v4.134.1> <index.html v4.135.0>
// Nodig: acorn (npm install acorn), en test_keuzes_laad.js en test_keuzes_fixture.js in dezelfde map.
const { laad } = require('./test_keuzes_laad.js');
const FIX = require('./test_keuzes_fixture.js');
const padOud = process.argv[2], padNieuw = process.argv[3];
if (!padOud || !padNieuw) { console.log('Gebruik: node test_optievenster_v4.135.0.js <index.html v4.134.1> <index.html v4.135.0>'); process.exit(2); }
let goed = 0, mis = 0; const misLijst = [];
function check(naam, v, detail) { if (v) goed++; else { mis++; misLijst.push(naam + (detail ? ' :: ' + detail : '')); console.log('  MIS  ' + naam + (detail ? ' :: ' + String(detail).slice(0, 400) : '')); } }
const J = x => JSON.stringify(x);
const PIJL = ' › ';
const tik = L => L.run("new Promise(r => setTimeout(r, 5))");
// tijdstempel van de calculatie, rekentijd en willekeurige optie-ids verschillen per run en tellen niet mee
const vast = t => String(t).replace(/"gewijzigd":"[^"]*"/g, '"gewijzigd":"T"').replace(/"ms":\d+/g, '"ms":0').replace(/"o[a-z0-9]{9,}"/g, '"oID"');

// Bibliotheek met verfsystemen: binnen, buiten, beide, en een andere eenheid. De ids sluiten aan op de
// regels uit de fixture (systeemId = 'sys_' + naam).
const BIB = String.raw`
data.ondergronden = [
  { id: 'oBi', naam: 'Stucwerk binnen', locatie: 'binnen' }, { id: 'oBu', naam: 'Hout buiten', locatie: 'buiten' },
  { id: 'oBe', naam: 'Metaal', locatie: 'beide' }, { id: 'oBt', naam: 'Beton', locatie: 'buiten' }
];
data.systemen = [
  { id: 'sys_Wand overschilderen', naam: 'Wand overschilderen', eenheid: 'm²', ondergrondId: 'oBi', stappen: [] },
  { id: 'sys_Wand na stucwerk', naam: 'Wand na stucwerk', eenheid: 'm²', ondergrondId: 'oBi', stappen: [] },
  { id: 'sys_Plafond sauzen', naam: 'Plafond sauzen', eenheid: 'm²', ondergrondId: 'oBi', stappen: [] },
  { id: 'sysGlas', naam: 'Behangwerk glasweefsel', eenheid: 'm²', ondergrondId: 'oBi', stappen: [] },
  { id: 'sysBalkon', naam: 'Balkon onderkant', eenheid: 'm²', ondergrondId: 'oBt', stappen: [] },
  { id: 'sys_Deur buiten', naam: 'Deur buiten', eenheid: 'm²', ondergrondId: 'oBu', stappen: [] },
  { id: 'sys_Boeideel buiten', naam: 'Boeideel buiten', eenheid: 'm²', ondergrondId: 'oBu', stappen: [] },
  { id: 'sysRadiator', naam: 'Radiator <lak>', eenheid: 'm²', ondergrondId: 'oBe', stappen: [] },
  { id: 'sys_Kozijn buiten', naam: 'Kozijn buiten', eenheid: 'm¹', ondergrondId: 'oBu', stappen: [] },
  { id: 'sysPlint', naam: 'Plinten binnen', eenheid: 'm¹', ondergrondId: 'oBi', stappen: [] }
];
// het venster: wat _optModal krijgt, en welk rondje gekozen is
var __mh = '', __soort = 'systeem';
var __optModalEcht = _optModal;
_optModal = function (h) { __mh = h; __optModalEcht(h); };
document.querySelector = function (sel) { return /optMkSoort/.test(sel) ? (__soort ? { value: __soort } : null) : null; };
Object.assign(document.getElementById('optMkOptie'), { options: [], selectedOptions: [], value: 'nieuw' });
// ⧉: welke doelen zijn aangevinkt
var __doelen = [];
document.querySelectorAll = function (sel) { return /kopieer-target-cb/.test(sel) ? __doelen.map(function (id) { return { checked: true, dataset: { odId: id } }; }) : []; };
function __log() { return JSON.stringify(__db.log); }
function __cfgDb() { return __db.tabellen.calculaties[0].offerte_config.opties || []; }
function __regelsVan(odId) { return __vind(odId).regels.map(function (r) { return { id: r.id, naam: r.naam, sys: r.systeemNaam, hv: r.hoeveelheid, actief: r.actief !== false, optieId: r.optieId || null, alt: r.alternatiefVoor || null, volgorde: r.volgorde, stappen: (r.stappen || []).map(function (s) { return [s.bewerkingNaam, s.percentage, s.minuten]; }) }; }); }
function __laatsteToast() { return __meldingen.toast.length ? __meldingen.toast[__meldingen.toast.length - 1] : ''; }
_toast = function (t) { __meldingen.toast.push(String(t)); };
renderCalcStructuur = function () {}; renderTotals = function () {}; renderDashboard = function () {};
`;
function vers(pad, variant) { const L = laad(pad); L.run(FIX); L.run("__zetKlaar(__maakCalc(" + J(variant) + "))"); L.run(BIB); return L; }
const namen = L => (L.document.getElementById('optMkLijst').innerHTML.match(/data-sys="[^"]*"/g) || []).map(x => x.slice(10, -1));

(async () => {
  console.log('1. De lijst met verfsystemen in het optievenster');
  {
    const N = vers(padNieuw, false);
    const keuze = (rId, hgId, q, alle) => N.run("(function(){ var k = _optSysKeuze(__vind(" + J(rId) + "), __vind(" + J(hgId) + "), " + J(q) + ", " + J(alle) + "); return JSON.stringify({ loc: k.loc, ids: k.lijst.map(function (s) { return s.id; }), ae: k.andereEenheid, al: k.andereLocatie }); })()");
    let k = JSON.parse(keuze('r8', 'hgI', '', false));
    check('hoofdgroep Binnen: alleen binnen en beide, zelfde eenheid, niet het eigen systeem, op naam', k.loc === 'binnen' && J(k.ids) === J(['sysGlas', 'sys_Plafond sauzen', 'sysRadiator', 'sys_Wand na stucwerk']), J(k));
    check('hoofdgroep Binnen: geen enkel buitensysteem in de lijst', !k.ids.some(id => /Balkon|buiten/.test(id)));
    check('telling: 2 systemen in een andere eenheid, 3 passen niet bij binnen', k.ae === 2 && k.al === 3, J(k));
    k = JSON.parse(keuze('r8', 'hgI', '', true));
    check('vinkje aan: ook de buitensystemen, nog steeds zelfde eenheid en zonder het eigen systeem', J(k.ids) === J(['sysBalkon', 'sysGlas', 'sys_Boeideel buiten', 'sys_Deur buiten', 'sys_Plafond sauzen', 'sysRadiator', 'sys_Wand na stucwerk']), J(k.ids));
    k = JSON.parse(keuze('r8', 'hgI', '  GLAS ', false));
    check('zoeken: hoofdletters en spaties tellen niet', J(k.ids) === J(['sysGlas']), J(k.ids));
    check('zoeken zoekt alleen binnen het filter (balkon niet zonder vinkje, wel met)', JSON.parse(keuze('r8', 'hgI', 'balkon', false)).ids.length === 0 && J(JSON.parse(keuze('r8', 'hgI', 'balkon', true)).ids) === J(['sysBalkon']));
    k = JSON.parse(keuze('r2', 'hgB', '', false));
    check('hoofdgroep Buiten: alleen buiten en beide', k.loc === 'buiten' && J(k.ids) === J(['sysBalkon', 'sys_Deur buiten', 'sysRadiator']), J(k));
    check('hoofdgroep "Garage buiten": buiten', JSON.parse(keuze('r14', 'hgG', '', false)).loc === 'buiten');
    k = JSON.parse(keuze('r1', 'hgB', '', false));
    check('regel in m¹: alleen m¹-systemen', J(k.ids) === J([]) && k.ae === 8, J(k));
    check('regel in m¹ met vinkje: het binnensysteem in m¹ komt erbij', J(JSON.parse(keuze('r1', 'hgB', '', true)).ids) === J(['sysPlint']));
    // de naam van de hoofdgroep zegt niets
    N.run("__vind('hgI').naam = 'Begane grond'");
    k = JSON.parse(keuze('r8', 'hgI', '', false));
    check('naam hoofdgroep zegt niets: locatie uit het systeem van de regel', k.loc === 'binnen' && J(k.ids) === J(['sysGlas', 'sys_Plafond sauzen', 'sysRadiator', 'sys_Wand na stucwerk']), J(k));
    N.run("data.systemen.find(function (s) { return s.id === 'sys_Wand overschilderen'; }).ondergrondId = 'oBe'");
    k = JSON.parse(keuze('r8', 'hgI', '', false));
    check('systeem van de regel is voor beide: geen filter', k.loc === '' && k.ids.length === 7 && k.al === 0, J(k));
    N.run("__vind('r8').systeemId = 'bestaat_niet'; __vind('r8').systeemLocatie = 'buiten'");
    check('systeem niet meer in de bibliotheek: locatie uit de regel zelf', JSON.parse(keuze('r8', 'hgI', '', false)).loc === 'buiten');
    N.run("__vind('r8').systeemLocatie = ''");
    check('ook dat onbekend: geen filter', JSON.parse(keuze('r8', 'hgI', '', false)).loc === '');
    check('_optSysKeuze verandert de bibliotheek niet', N.run("data.systemen.map(function (s) { return s.id; }).join()") === 'sys_Wand overschilderen,sys_Wand na stucwerk,sys_Plafond sauzen,sysGlas,sysBalkon,sys_Deur buiten,sys_Boeideel buiten,sysRadiator,sys_Kozijn buiten,sysPlint');
  }

  console.log('2. Het venster: opmaak, geen voorkeuze, kiezen');
  {
    const N = vers(padNieuw, false);
    N.run("optOpenMaak('hgI', 'odWK', 'r8')");
    const mh = N.run('__mh');
    check('venster: geen uitklaplijst meer', !/id="optMkSys"/.test(mh) && !/<select id="optMkSys/.test(mh));
    check('venster: zoekveld, vinkje, lijst', /id="optMkZoek"[^>]*oninput="optSysTeken\(\)"/.test(mh) && /id="optMkAlle"[^>]*onchange="optSysTeken\(\)"[^>]*> Toon ook systemen die niet bij de locatie passen/.test(mh) && /id="optMkLijst"/.test(mh));
    check('venster: de tweede soort heet "Zelfde systeem, andere uitvoering"', /value="kopie"[^>]*> <strong>Zelfde systeem, andere uitvoering\.<\/strong> De klant kiest dezelfde regel in een andere uitvoering: een extra laag, andere percentages of een ander materiaal\.<\/label>/.test(mh) && /De app maakt een kopie van deze regel als optieregel; pas daarin aan wat anders is\./.test(mh) && !/Extra bewerking/.test(mh));
    check('venster: de waarden achter de rondjes zijn ongewijzigd', /value="systeem"/.test(mh) && /value="kopie"/.test(mh) && /value="erbij"/.test(mh) && /<strong>Ander verfsysteem\.<\/strong>/.test(mh) && /<strong>Hele regel als optie\.<\/strong>/.test(mh));
    check('venster: zegt wat de klant onder de titel leest', mh.indexOf('De klant leest onder de titel: <em>Geldt voor: Binnen' + PIJL + 'Woonkamer' + PIJL + 'Wanden</em>') > 0);
    check('venster: div-balans', (mh.match(/<div\b/g) || []).length === (mh.match(/<\/div>/g) || []).length);
    check('geen voorkeuze: er is niets gekozen', N.run('_optMaakCtx.sysId') === null);
    let lh = N.document.getElementById('optMkLijst').innerHTML;
    check('lijst: de vier binnensystemen, klikbaar', J(namen(N)) === J(['sysGlas', 'sys_Plafond sauzen', 'sysRadiator', 'sys_Wand na stucwerk']) && (lh.match(/onclick="optSysKies\('/g) || []).length === 4, J(namen(N)));
    check('lijst: het systeem van de regel staat bovenaan, grijs, niet te kiezen', /^<div class="search-select-item" data-sys-eigen="1" style="cursor:default; color:var\(--muted\); background:var\(--paper-warm\);"><strong>Wand overschilderen<\/strong> <span class="group-tag">systeem van nu<\/span>/.test(lh) && !/optSysKies\('sys_Wand overschilderen'\)/.test(lh) && /Hier niet te kiezen\. Wil je hetzelfde systeem in een andere uitvoering, kies dan hieronder <em>Zelfde systeem, andere uitvoering<\/em>\./.test(lh));
    check('lijst: per systeem label, ondergrond, eenheid en verkoopprijs', lh.indexOf('<strong>Behangwerk glasweefsel</strong> <span class="group-tag">binnen</span><br><span style="font-size:0.7rem; color:var(--muted);">Stucwerk binnen · m² · € ' + N.run("fmt(calcSystem(data.systemen[3]).verkoop)") + '/m² verkoop</span>') > 0, lh.slice(0, 900));
    check('lijst: een naam met tekens wordt als tekst getoond', lh.indexOf('Radiator &lt;lak&gt;') > 0 && lh.indexOf('<lak>') < 0);
    check('lijst: niets gemarkeerd', lh.indexOf('✓') < 0 && /Nog geen systeem gekozen/.test(N.document.getElementById('optMkGekozen').innerHTML));
    check('onder de lijst: wat er niet bij staat', N.document.getElementById('optMkSysVoet').innerHTML === '3 systemen passen niet bij binnen en staan er niet bij; zet het vinkje aan om ze te zien. 2 systemen rekenen in een andere eenheid dan m² en staan er niet bij: de hoeveelheid van de optie volgt de basisregel.', N.document.getElementById('optMkSysVoet').innerHTML);
    // zonder te kiezen: Optie maken doet niets
    N.document.getElementById('optMkTitel').value = 'Glasweefsel'; N.document.getElementById('optMkTekst').value = 'Glasweefsel aanbrengen.';
    let voor = N.run('__log()');
    await N.run('optMaakBevestig()'); await tik(N);
    check('Optie maken zonder keuze: melding "Kies eerst een verfsysteem"', N.run('__laatsteToast()') === 'Kies eerst een verfsysteem.', N.run('__laatsteToast()'));
    check('Optie maken zonder keuze: niets naar de database, geen optie, geen regel erbij', N.run('__log()') === voor && N.run('__cfgDb().length') === 0 && N.run("__vind('odWK').regels.length") === 2 && N.run('_optCfgLijst(data.calc).length') === 0);
    // kiezen
    N.run("optSysKies('sys_Wand overschilderen')");
    check('het eigen systeem aanklikken kiest niets', N.run('_optMaakCtx.sysId') === null);
    N.run("optSysKies('bestaat_niet')");
    check('een onbekend systeem kiest niets', N.run('_optMaakCtx.sysId') === null);
    N.run("__soort = 'kopie'; optSysKies('sysGlas')");
    check('bij een andere soort kiest een klik in de lijst niets', N.run('_optMaakCtx.sysId') === null);
    N.run("__soort = 'systeem'; optSysKies('sysGlas')");
    lh = N.document.getElementById('optMkLijst').innerHTML;
    check('kiezen: het systeem is gemarkeerd en genoemd', N.run('_optMaakCtx.sysId') === 'sysGlas' && /data-sys="sysGlas"[^>]*style="background:var\(--paper-warm\); box-shadow:inset 4px 0 0 var\(--accent\);"><strong>✓ Behangwerk glasweefsel<\/strong>/.test(lh) && (lh.match(/✓/g) || []).length === 1 && N.document.getElementById('optMkGekozen').innerHTML === 'Gekozen: <strong>Behangwerk glasweefsel</strong>');
    N.document.getElementById('optMkZoek').value = 'plafond'; N.run('optSysTeken()');
    check('zoeken na het kiezen: de keuze blijft staan en blijft genoemd', J(namen(N)) === J(['sys_Plafond sauzen']) && N.run('_optMaakCtx.sysId') === 'sysGlas' && /Gekozen: <strong>Behangwerk glasweefsel/.test(N.document.getElementById('optMkGekozen').innerHTML));
    N.document.getElementById('optMkZoek').value = 'zzz'; N.run('optSysTeken()');
    check('zoeken zonder treffer: "Geen systemen gevonden", het eigen systeem blijft staan', /Geen systemen gevonden\./.test(N.document.getElementById('optMkLijst').innerHTML) && /systeem van nu/.test(N.document.getElementById('optMkLijst').innerHTML));
    N.document.getElementById('optMkZoek').value = ''; N.document.getElementById('optMkAlle').checked = true; N.run('optSysTeken()');
    check('vinkje aan: zeven systemen, en de regel over de locatie verdwijnt', namen(N).length === 7 && namen(N).indexOf('sysBalkon') >= 0 && !/passen niet bij/.test(N.document.getElementById('optMkSysVoet').innerHTML));
    // een hoofdgroep waarvan binnen of buiten niet bekend is
    const U = vers(padNieuw, false);
    U.run("__vind('hgI').naam = 'Begane grond'; data.systemen[0].ondergrondId = 'oBe'; optOpenMaak('hgI', 'odWK', 'r8')");
    check('locatie onbekend: geen vinkje, alle systemen, en dat staat erbij', !/id="optMkAlle"/.test(U.run('__mh')) && namen(U).length === 7 && /Binnen of buiten is hier niet bekend: alle systemen staan in de lijst\./.test(U.document.getElementById('optMkSysVoet').innerHTML));
  }

  console.log('3. De naam van de nieuwe optieregel');
  {
    const maak = async (pad, soort, sysId, titel) => {
      const L = vers(pad, false);
      L.run("optOpenMaak('hgI', 'odWK', 'r8')");
      L.document.getElementById('optMkTitel').value = titel; L.document.getElementById('optMkTekst').value = 'Tekst voor de klant.';
      L.document.getElementById('optMkSys').value = sysId || '';          // de uitklaplijst van v4.134.1
      L.run("__soort = " + J(soort) + "; if (typeof optSysKies === 'function' && " + J(sysId || '') + ") { var s = __soort; __soort = 'systeem'; optSysKies(" + J(sysId || '') + "); __soort = s; }");
      await L.run('optMaakBevestig()'); await tik(L);
      return L;
    };
    let N = await maak(padNieuw, 'systeem', 'sysGlas', '  Glasweefsel  ');
    let rg = JSON.parse(N.run("JSON.stringify(__regelsVan('odWK'))"));
    check('ander verfsysteem: de optieregel heet naar de titel', rg.length === 3 && rg[1].naam === 'Glasweefsel' && rg[1].sys === 'Behangwerk glasweefsel' && rg[1].alt === 'r8' && rg[1].actief === false && !!rg[1].optieId, J(rg[1]));
    check('ander verfsysteem: de basisregel houdt zijn naam, hoeveelheid volgt de basis', rg[0].naam === 'Wanden' && rg[0].optieId === null && rg[1].hv === 62);
    check('ander verfsysteem: zo staat het ook in de database', N.run("__db.tabellen.calc_regels.filter(function (r) { return r.alternatief_voor === 'r8'; }).map(function (r) { return r.naam + '|' + r.systeem_id; }).join()") === 'Glasweefsel|sysGlas');
    check('ander verfsysteem: titel en omschrijving staan bij de optie', J(N.run('__cfgDb()').map(o => [o.soort, o.titel, o.klanttekst])) === J([['vervang', 'Glasweefsel', 'Tekst voor de klant.']]));
    check('"Geldt voor" noemt de basisregel', N.run("_optWaar(_optBereken(data.calc).opties[0])") === 'Binnen' + PIJL + 'Woonkamer' + PIJL + 'Wanden', N.run("_optWaar(_optBereken(data.calc).opties[0])"));
    let O = await maak(padOud, 'systeem', 'sysGlas', '  Glasweefsel  ');
    check('v4.134.1 ernaast: daar hield de optieregel de naam van de basisregel', JSON.parse(O.run("JSON.stringify(__regelsVan('odWK'))"))[1].naam === 'Wanden');
    N = await maak(padNieuw, 'kopie', '', 'Extra laag');
    rg = JSON.parse(N.run("JSON.stringify(__regelsVan('odWK'))"));
    check('zelfde systeem, andere uitvoering: de optieregel heet naar de titel, zelfde systeem en bewerkingen', rg[1].naam === 'Extra laag' && rg[1].sys === rg[0].sys && J(rg[1].stappen) === J(rg[0].stappen) && rg[1].alt === 'r8');
    check('zelfde systeem, andere uitvoering: de melding', N.run('__laatsteToast()') === 'Optieregel gemaakt (zelfde systeem, andere uitvoering). Pas nu in de optieregel aan wat anders is.', N.run('__laatsteToast()'));
    N = await maak(padNieuw, 'erbij', '', 'Wanden woonkamer');
    rg = JSON.parse(N.run("JSON.stringify(__regelsVan('odWK'))"));
    O = await maak(padOud, 'erbij', '', 'Wanden woonkamer');
    check('hele regel als optie: de regel houdt zijn eigen naam, er komt geen regel bij', rg.length === 2 && rg[0].naam === 'Wanden' && !!rg[0].optieId && rg[0].actief === false);
    check('hele regel als optie: database letter voor letter gelijk aan v4.134.1', vast(N.run('__log()')) === vast(O.run('__log()')));
    // bij een bestaande optie
    N = vers(padNieuw, 'regels');
    N.run("optOpenMaak('hgI', 'odHL', 'r10'); document.getElementById('optMkOptie').value = 'oA'; __soort = 'systeem'; optSysKies('sys_Wand na stucwerk')");
    await N.run('optMaakBevestig()'); await tik(N);
    rg = JSON.parse(N.run("JSON.stringify(__regelsVan('odHL'))"));
    check('bij een bestaande optie: de optieregel heet naar de titel van die optie', rg.length === 3 && rg[1].naam === 'Wanden woonkamer na stucwerk' && rg[1].optieId === 'oA' && rg[1].alt === 'r10', J(rg[1]));
    check('bij een bestaande optie: er komt geen optie bij', N.run('__cfgDb().length') === 2);
    // het eigen systeem via een omweg
    N = vers(padNieuw, false);
    N.run("optOpenMaak('hgI', 'odWK', 'r8'); _optMaakCtx.sysId = 'sys_Wand overschilderen'");
    N.document.getElementById('optMkTitel').value = 'X';
    const voor = N.run('__log()');
    await N.run('optMaakBevestig()'); await tik(N);
    check('het eigen systeem als alternatief wordt geweigerd, met verwijzing naar de tweede soort', /systeem van de regel zelf/.test(N.run('__laatsteToast()')) && N.run('__log()') === voor);
  }

  console.log('4. "Geldt voor"');
  {
    const waar = (L, id) => L.run("(function(){ const o = _optBereken(data.calc).opties.find(x => x.id === " + J(id) + "); return o ? _optWaar(o) : null; })()");
    const N = vers(padNieuw, 'regels'), O = vers(padOud, 'regels');
    check('optieregel en basisregel heten gelijk: ongewijzigd', waar(N, 'oA') === waar(O, 'oA') && waar(N, 'oA') === 'Binnen' + PIJL + 'Woonkamer' + PIJL + 'Wanden');
    check('hele regel als optie: ongewijzigd', waar(N, 'oB') === waar(O, 'oB') && waar(N, 'oB') === 'Binnen' + PIJL + 'Slaapkamer' + PIJL + 'Plafond');
    const doc = L => L.run("(function(){ const cij = _optVoorDocument(data.calc, null); return _optDocHtml(cij) + '|||' + JSON.stringify(_optDocContent(cij)) + '|||' + JSON.stringify(Object.assign(_optTabelVoorLink(data.calc), { ms: 0 })); })()");
    check('document en tabel van de link: letter voor letter gelijk aan v4.134.1 als de namen gelijk zijn', doc(N) === doc(O));
    [N, O].forEach(L => L.run("__vind('r8').naam = 'Renovlies'; __vind('r8b').naam = 'Glasweefsel'"));
    check('alternatief met een eigen naam: "Geldt voor" noemt de basisregel (het geval van 12-12)', waar(N, 'oA') === 'Binnen' + PIJL + 'Woonkamer' + PIJL + 'Renovlies', waar(N, 'oA'));
    check('v4.134.1 ernaast: daar stond de naam van de optieregel', waar(O, 'oA') === 'Binnen' + PIJL + 'Woonkamer' + PIJL + 'Glasweefsel');
    check('document: alleen die ene regel verschilt van v4.134.1', doc(N) !== doc(O) && doc(N).split('Woonkamer' + PIJL + 'Renovlies').join('Woonkamer' + PIJL + 'Glasweefsel') === doc(O));
    check('tabel van de link draagt de nieuwe tekst in het veld waar', JSON.parse(doc(N).split('|||')[2]).opties[0].waar === 'Binnen' + PIJL + 'Woonkamer' + PIJL + 'Renovlies');
    N.run("__vind('r8').naam = ''");
    check('basisregel zonder naam: dan de naam van de optieregel', waar(N, 'oA') === 'Binnen' + PIJL + 'Woonkamer' + PIJL + 'Glasweefsel', waar(N, 'oA'));
    N.run("__vind('r8b').naam = ''");
    check('geen van beide een naam: het pad stopt bij het onderdeel', waar(N, 'oA') === 'Binnen' + PIJL + 'Woonkamer');
    N.run("__vind('r13').naam = 'Plafond slaapkamer'");
    check('hele regel als optie volgt zijn eigen naam', waar(N, 'oB') === 'Binnen' + PIJL + 'Slaapkamer' + PIJL + 'Plafond slaapkamer');
    const D = vers(padNieuw, 'delen'), DO = vers(padOud, 'delen');
    check('delen als keuze: alle acht letter voor letter gelijk aan v4.134.1', ['oA', 'oB', 'oC', 'oD', 'oE', 'oF', 'oG', 'oH'].every(id => waar(D, id) === waar(DO, id)) && doc(D) === doc(DO));
    const K = vers(padNieuw, false), KO = vers(padOud, false);
    check('calculatie zonder opties: niets', K.run("_optBereken(data.calc)") === KO.run("_optBereken(data.calc)") && K.run("_optBereken(data.calc)") === null);
  }

  console.log('5. De naam van de tweede soort op de andere plekken');
  {
    const N = vers(padNieuw, false);
    const knop = N.run("_optRegelKnopHtml('hgB', 'odVG', __vind('r1'))");
    check('ruitje bij de regel', /title="Optie voor de klant maken bij deze regel: ander verfsysteem, zelfde systeem in een andere uitvoering, of de hele regel als optie"/.test(knop) && !/extra bewerking/i.test(knop));
    N.run('renderOptiesBlok()');
    const hb = N.document.getElementById('optiesBlokBody').innerHTML;
    check('lege staat van het blok Opties', /<em>ander verfsysteem<\/em>, <em>zelfde systeem, andere uitvoering<\/em> \(een extra laag, andere percentages of een ander materiaal\) of <em>hele regel als optie<\/em>/.test(hb) && !/extra bewerking/i.test(hb), hb.slice(0, 300));
    const O = vers(padOud, false); O.run('renderOptiesBlok()');
    const ho = O.document.getElementById('optiesBlokBody').innerHTML;
    check('lege staat: verder letter voor letter gelijk aan v4.134.1', hb.replace('<em>zelfde systeem, andere uitvoering</em> (een extra laag, andere percentages of een ander materiaal)', '<em>extra bewerking</em> (dezelfde regel zonder of met een extra laag)') === ho);
    const fs = require('fs'), h = fs.readFileSync(padNieuw, 'utf8');
    const rest = h.split('\n').filter(r => /extra bewerking/i.test(r));
    check('"Extra bewerking" staat alleen nog in het versieverleden en in commentaar', rest.length === 7 && rest.every(r => /\(v4\.12[589]\.[01]\)|v: '4\.128\.1'|v: '4\.135\.0'|^\/\/ soort "Zelfde systeem|^        <p><strong>◇ Optie maken/.test(r)), String(rest.length) + ' :: ' + rest.map(r => r.slice(0, 60)).join(' || '));
  }

  console.log('6. ⧉ zonder optieregels in de bron: precies zoals v4.134.1');
  {
    const kopieer = async (pad, variant, bron, doelen, voorbereiding) => {
      const L = vers(pad, variant);
      if (voorbereiding) L.run(voorbereiding);
      L.run("openKopieerRegelsModal('hgI', " + J(bron) + "); __doelen = " + J(doelen));
      L.run("__db.log.length = 0");
      await L.run('executeKopieerRegels()'); await tik(L);
      return L;
    };
    const beeld = L => vast(L.run("__log() + '###' + __laatsteToast() + '###' + JSON.stringify(['odWK', 'odHL', 'odSK'].map(__regelsVan)) + '###' + JSON.stringify(__cfgDb())"));
    let N = await kopieer(padNieuw, false, 'odWK', ['odHL', 'odSK']), O = await kopieer(padOud, false, 'odWK', ['odHL', 'odSK']);
    check('kale calculatie: database, melding en regels letter voor letter gelijk', beeld(N) === beeld(O) && N.run('__laatsteToast()') === '4 regels gekopieerd naar 2 onderdelen', N.run('__laatsteToast()'));
    check('kale calculatie: het venster zegt niets over opties', N.document.getElementById('kopieerRegelsOpties').innerHTML === '' && N.run('__db.log.filter(function (x) { return x.tabel === "calculaties" && x.payload && "offerte_config" in x.payload; }).length') === 0);
    N = await kopieer(padNieuw, 'regels', 'odHL', ['odWK', 'odSK']); O = await kopieer(padOud, 'regels', 'odHL', ['odWK', 'odSK']);
    check('calculatie met opties, bron zonder optieregels: letter voor letter gelijk', beeld(N) === beeld(O) && N.document.getElementById('kopieerRegelsOpties').innerHTML === '');
    N = await kopieer(padNieuw, 'regels', 'odWK', ['odHL', 'odSK']); O = await kopieer(padOud, 'regels', 'odWK', ['odHL', 'odSK']);
    check('bron met optieregels, vinkje uit: letter voor letter gelijk, met "Optieregels zijn niet meegekopieerd."', beeld(N) === beeld(O) && /onderdelen Optieregels zijn niet meegekopieerd\.$/.test(N.run('__laatsteToast()')), N.run('__laatsteToast()'));
    N = await kopieer(padNieuw, 'delen', 'odWK', ['odSK']); O = await kopieer(padOud, 'delen', 'odWK', ['odSK']);
    check('calculatie met delen als keuze, vinkje uit: letter voor letter gelijk', beeld(N) === beeld(O));
    N = await kopieer(padNieuw, false, 'odWK', []); O = await kopieer(padOud, false, 'odWK', []);
    check('geen doel aangevinkt: zelfde melding, niets geschreven', beeld(N) === beeld(O) && N.run('__db.log.length') === 0 && N.run('__laatsteToast()') === 'Selecteer ten minste één onderdeel om naartoe te kopiëren.');
  }

  console.log('7. ⧉ met optieregels: per ruimte een eigen optie');
  {
    const open = (variant, bron, voorbereiding) => { const L = vers(padNieuw, variant); if (voorbereiding) L.run(voorbereiding); L.run("openKopieerRegelsModal('hgI', " + J(bron) + ")"); return L; };
    const voer = async (L, doelen, vink) => { L.document.getElementById('kopieerRegelsMetOpties').checked = vink !== false; L.run("__doelen = " + J(doelen) + "; __db.log.length = 0; __meldingen.toast.length = 0"); await L.run('executeKopieerRegels()'); await tik(L); };
    // het venster vooraf
    let N = open('regels', 'odWK', "data.calc.offerteConfig.opties[0].posten = [{ id: 'p1', naam: 'Hoogwerker', type: 'vast', bedrag: 150 }]; __db.tabellen.calculaties[0].offerte_config.opties[0].posten = [{ id: 'p1', naam: 'Hoogwerker', type: 'vast', bedrag: 150 }]");
    let info = N.document.getElementById('kopieerRegelsOpties').innerHTML;
    check('venster: zegt vooraf hoeveel optieregels meegaan, met vinkje aan', /<input type="checkbox" id="kopieerRegelsMetOpties" checked[^>]*> <strong>1 optieregel meekopiëren<\/strong>/.test(info), info);
    check('venster: zegt wat er gebeurt en hoeveel plaats er is', /Elke gekozen ruimte krijgt een eigen optie met dezelfde titel en omschrijving; de klant kiest per ruimte\. Er zijn nu 2 van de 8 opties in gebruik: er is plaats voor 6 nieuwe, dus voor 6 ruimten\. Posten bij een optie gaan niet mee\./.test(info), info);
    check('venster: div-balans', (info.match(/<div\b/g) || []).length === (info.match(/<\/div>/g) || []).length);
    const bronVoor = N.run("JSON.stringify(__regelsVan('odWK'))");
    await voer(N, ['odHL', 'odSK']);
    const hl = JSON.parse(N.run("JSON.stringify(__regelsVan('odHL'))")), sk = JSON.parse(N.run("JSON.stringify(__regelsVan('odSK'))"));
    const cfg = N.run('__cfgDb()');
    check('er zijn twee opties bijgekomen, met dezelfde titel, omschrijving en soort', cfg.length === 4 && cfg.slice(2).every(o => o.titel === 'Wanden woonkamer na stucwerk' && o.klanttekst === 'Voorstrijken en twee keer sauzen.' && o.soort === 'vervang') && cfg[2].id !== cfg[3].id && cfg[2].id !== 'oA', J(cfg));
    check('de bestaande opties zijn ongemoeid, posten staan nog bij de bron', cfg[0].id === 'oA' && cfg[1].id === 'oB' && cfg[0].posten.length === 1);
    check('posten bij de optie zijn niet meegekopieerd', cfg.slice(2).every(o => !('posten' in o)));
    check('geheugen en database hebben dezelfde opties', J(N.run('_optCfgLijst(data.calc)').map(o => o.id)) === J(cfg.map(o => o.id)));
    const nieuwHL = hl.slice(2), nieuwSK = sk.slice(2);
    check('Hal: drie regels erbij, in de volgorde van de bron', J(nieuwHL.map(r => r.naam)) === J(['Wanden', 'Wanden', 'Plafond']) && nieuwHL[0].volgorde < nieuwHL[1].volgorde && nieuwHL[1].volgorde < nieuwHL[2].volgorde, J(nieuwHL));
    check('Hal: het alternatief hangt aan de kopie van zijn basisregel en aan de optie van de Hal', nieuwHL[1].alt === nieuwHL[0].id && nieuwHL[1].optieId === cfg[2].id && nieuwHL[1].sys === 'Wand na stucwerk' && nieuwHL[1].actief === false && nieuwHL[0].optieId === null && nieuwHL[0].actief === true && nieuwHL[2].optieId === null, J(nieuwHL));
    check('Slaapkamer: zelfde, bij de optie van de Slaapkamer', nieuwSK[1].alt === nieuwSK[0].id && nieuwSK[1].optieId === cfg[3].id && nieuwSK[1].alt !== nieuwHL[0].id, J(nieuwSK));
    check('de bewerkingen van de optieregel zijn meegekomen', J(nieuwHL[1].stappen) === J(JSON.parse(bronVoor)[1].stappen) && nieuwHL[1].stappen.length === 4);
    check('in de database staat de koppeling', N.run("__db.tabellen.calc_regels.filter(function (r) { return r.optie_id && r.optie_id !== 'oA' && r.optie_id !== 'oB'; }).map(function (r) { return r.onderdeel_id + '|' + r.optie_id + '|' + r.alternatief_voor + '|' + r.actief; }).join(';')") === 'odHL|' + cfg[2].id + '|' + nieuwHL[0].id + '|false;odSK|' + cfg[3].id + '|' + nieuwSK[0].id + '|false');
    check('de bron is niet veranderd', N.run("JSON.stringify(__regelsVan('odWK'))") === bronVoor);
    check('de melding', N.run('__laatsteToast()') === '6 regels gekopieerd naar 2 onderdelen, waarvan 2 optieregels. Er zijn 2 nieuwe opties gemaakt, per ruimte een eigen optie; de meerprijs staat in het blok Opties voor de klant.', N.run('__laatsteToast()'));
    check('er wordt één keer naar de opties geschreven, vóór de regels', N.run("__db.log.filter(function (x) { return x.op !== 'select'; }).map(function (x) { return x.tabel + ':' + x.op; }).join()") === 'calculaties:update,' + Array(6).fill('calc_regels:insert,calc_regel_stappen:insert').join(',') + ',calculaties:update' && N.run("__db.log.filter(function (x) { return x.tabel === 'calculaties' && x.payload && 'offerte_config' in x.payload; }).length") === 1, N.run("__db.log.filter(function (x) { return x.op !== 'select'; }).map(function (x) { return x.tabel + ':' + x.op; }).join()"));
    const ber = JSON.parse(N.run("JSON.stringify(_optBereken(data.calc).opties.map(function (o) { return { id: o.id, nr: o.nr, mee: o.mee.length, status: o.status, waar: _optWaar(o), meer: o.meerExcl }; }))"));
    check('de nieuwe opties doen mee, staan uit, en zeggen voor welke ruimte ze gelden', ber.length === 4 && ber[2].mee === 1 && ber[2].status === 'uit' && ber[2].waar === 'Binnen' + PIJL + 'Hal' + PIJL + 'Wanden' && ber[3].waar === 'Binnen' + PIJL + 'Slaapkamer' + PIJL + 'Wanden' && ber[2].nr === 3 && ber[3].nr === 4, J(ber));
    check('de meerprijs volgt de hoeveelheid van de ruimte (zelfde bewerkingen, 62 m² in de bron en in de kopie)', ber[2].meer > 0 && Math.abs(ber[2].meer - ber[3].meer) < 0.005, J(ber.map(b => b.meer)));
    check('de calculatie is niet in orde te krijgen door de kopie: geen fouten in het optieblok', N.run("_optBereken(data.calc).fouten.length") === 0);
    check('_optBezig is weer vrij', N.run('_optBezig') === false);

    // hele regel als optie
    N = open('regels', 'odSK');
    check('venster: ook een hele regel als optie telt als optieregel', /1 optieregel meekopiëren/.test(N.document.getElementById('kopieerRegelsOpties').innerHTML));
    await voer(N, ['odHL']);
    let rg = JSON.parse(N.run("JSON.stringify(__regelsVan('odHL'))")).slice(2);
    let c2 = N.run('__cfgDb()');
    check('hele regel als optie: meegekopieerd als optieregel, uit in de basis, bij een nieuwe optie', rg.length === 2 && rg[1].naam === 'Plafond' && rg[1].optieId === c2[2].id && rg[1].alt === null && rg[1].actief === false && c2.length === 3 && c2[2].soort === 'erbij' && c2[2].titel === 'Plafond slaapkamer', J(rg) + J(c2));
    check('hele regel als optie: de gewone regel ernaast is een gewone regel', rg[0].optieId === null && rg[0].actief === true);

    // het maximum van acht
    const vol = n => "(function(){ var l = data.calc.offerteConfig.opties; for (var i = l.length; i < " + n + "; i++) l.push({ id: 'vul' + i, soort: 'erbij', titel: 'Vulling ' + i, klanttekst: '' }); __db.tabellen.calculaties[0].offerte_config.opties = JSON.parse(JSON.stringify(l)); })()";
    N = open('regels', 'odWK', vol(7));
    check('venster bij 7 van de 8: plaats voor 1 nieuwe, dus voor 1 ruimte', /Er zijn nu 7 van de 8 opties in gebruik: er is plaats voor 1 nieuwe, dus voor 1 ruimte\./.test(N.document.getElementById('kopieerRegelsOpties').innerHTML), N.document.getElementById('kopieerRegelsOpties').innerHTML);
    let voorR = N.run("JSON.stringify(['odWK', 'odHL', 'odSK'].map(__regelsVan))");
    await voer(N, ['odHL', 'odSK']);
    check('past niet: ⧉ weigert en zegt hoeveel opties er nodig zijn', N.run('__laatsteToast()') === 'Voor deze kopie zijn 2 nieuwe opties nodig (1 per ruimte, 2 ruimten). Er is plaats voor 1: op één offerte kunnen 8 opties. Er is niets gekopieerd. Kies minder ruimten of zet het vinkje bij de optieregels uit.', N.run('__laatsteToast()'));
    check('past niet: er is niets geschreven en niets veranderd, ook de gewone regels niet', N.run('__db.log.length') === 0 && N.run("JSON.stringify(['odWK', 'odHL', 'odSK'].map(__regelsVan))") === voorR && N.run('__cfgDb().length') === 7);
    await voer(N, ['odHL']);
    check('één ruimte past wel: 8 van de 8', N.run('__cfgDb().length') === 8 && JSON.parse(N.run("JSON.stringify(__regelsVan('odHL'))")).length === 5);
    N = open('regels', 'odWK', vol(7));
    await voer(N, ['odHL', 'odSK'], false);
    check('past niet, vinkje uit: de gewone regels gaan mee zoals voorheen', N.run('__cfgDb().length') === 7 && /^4 regels gekopieerd naar 2 onderdelen Optieregels zijn niet meegekopieerd\.$/.test(N.run('__laatsteToast()')), N.run('__laatsteToast()'));
    N = open('regels', 'odWK', vol(6));
    await voer(N, ['odHL', 'odSK']);
    check('precies passend (6 + 2): gaat door', N.run('__cfgDb().length') === 8 && /waarvan 2 optieregels/.test(N.run('__laatsteToast()')));

    // het doel is zelf een keuze
    N = open('regels', 'odWK', "__vind('odHL').optieId = 'oX'");
    check('venster: noemt het doel dat zelf een keuze is', /Naar Hal gaan optieregels niet mee: dat is zelf een keuze voor de klant\./.test(N.document.getElementById('kopieerRegelsOpties').innerHTML));
    await voer(N, ['odHL', 'odSK']);
    rg = JSON.parse(N.run("JSON.stringify(__regelsVan('odHL'))")).slice(2);
    check('doel is zelf een keuze: daar alleen de gewone regels, geen optie binnen een keuze', rg.length === 2 && rg.every(r => r.optieId === null && r.alt === null) && N.run('__cfgDb().length') === 3 && JSON.parse(N.run("JSON.stringify(__regelsVan('odSK'))")).length === 5, J(rg));
    check('doel is zelf een keuze: de melding noemt het', /5 regels gekopieerd naar 2 onderdelen, waarvan 1 optieregel\. Er is 1 nieuwe optie gemaakt.* Naar Hal zijn de optieregels niet meegegaan: dat is zelf een keuze voor de klant\.$/.test(N.run('__laatsteToast()')), N.run('__laatsteToast()'));
    N = open('regels', 'odWK', "__vind('odHL').optieId = 'oX'");
    await voer(N, ['odHL']);
    check('alleen naar een doel dat zelf een keuze is: geen optie erbij, melding zegt waarom', N.run('__cfgDb().length') === 2 && N.run('__laatsteToast()') === '2 regels gekopieerd naar 1 onderdeel Optieregels zijn niet meegekopieerd: het doel is zelf een keuze voor de klant.' && N.run('__db.log.filter(function (x) { return x.tabel === "calculaties" && x.payload && "offerte_config" in x.payload; }).length') === 0, N.run('__laatsteToast()'));

    // keuze vastgelegd en vergrendeld
    N = open('regels', 'odWK', "data.calc.offerteConfig.optiesKeuze = { gekozen: [] }");
    info = N.document.getElementById('kopieerRegelsOpties').innerHTML;
    check('keuze vastgelegd: het venster zegt dat de optieregel niet meegaat, zonder vinkje', /gaat niet mee: er is een keuze vastgelegd/.test(info) && !/kopieerRegelsMetOpties/.test(info), info);
    await voer(N, ['odHL']);
    check('keuze vastgelegd: ook met een vinkje gaan ze niet mee', N.run('__cfgDb().length') === 2 && N.run('__laatsteToast()') === '2 regels gekopieerd naar 1 onderdeel Optieregels zijn niet meegekopieerd: er is een keuze vastgelegd.', N.run('__laatsteToast()'));
    N = open('regels', 'odWK', "data.calc.status = 'verzonden'");
    check('vergrendeld: het venster zegt het', /gaat niet mee: de offerte is vergrendeld/.test(N.document.getElementById('kopieerRegelsOpties').innerHTML));
    await voer(N, ['odHL']);
    check('vergrendeld: optieregels gaan niet mee', N.run('__cfgDb().length') === 2 && /Optieregels zijn niet meegekopieerd: de offerte is vergrendeld\.$/.test(N.run('__laatsteToast()')));

    // de optieregel staat vóór zijn basisregel
    N = open('regels', 'odWK', "(function(){ var od = __vind('odWK'); var a = od.regels.splice(1, 1)[0]; od.regels.unshift(a); od.regels.forEach(function (r, i) { r.volgorde = i * 10; }); })()");
    await voer(N, ['odSK']);
    rg = JSON.parse(N.run("JSON.stringify(__regelsVan('odSK'))")).slice(2);
    check('alternatief vóór zijn basisregel: toch gekoppeld, volgorde van de bron blijft', rg.length === 3 && rg[0].optieId !== null && rg[0].alt === rg[1].id && rg[1].naam === 'Wanden' && rg[1].optieId === null && rg[0].volgorde < rg[1].volgorde && rg[1].volgorde < rg[2].volgorde, J(rg));

    // optieregel zonder optie of zonder basisregel in dit onderdeel
    N = open('regels', 'odWK', "__vind('r8b').optieId = 'weg'");
    check('optie bestaat niet meer: het venster zegt dat de regel niet mee kan', /kan niet mee: de optie of de basisregel ontbreekt/.test(N.document.getElementById('kopieerRegelsOpties').innerHTML) && !/kopieerRegelsMetOpties/.test(N.document.getElementById('kopieerRegelsOpties').innerHTML));
    N = open('regels', 'odWK', "__vind('r8b').alternatiefVoor = 'r10'");
    await voer(N, ['odSK']);
    check('basisregel staat in een ander onderdeel: de optieregel gaat niet mee', N.run('__cfgDb().length') === 2 && JSON.parse(N.run("JSON.stringify(__regelsVan('odSK'))")).length === 4 && /Optieregels zijn niet meegekopieerd: de optie of de basisregel ontbreekt\.$/.test(N.run('__laatsteToast()')), N.run('__laatsteToast()'));

    // twee opties in één ruimte
    N = open('regels', 'odWK', "(function(){ var r9 = __vind('r9'); r9.optieId = 'oB2'; r9.actief = false; data.calc.offerteConfig.opties.push({ id: 'oB2', soort: 'erbij', titel: 'Plafond woonkamer', klanttekst: 'Plafond sauzen.' }); __db.tabellen.calculaties[0].offerte_config.opties = JSON.parse(JSON.stringify(data.calc.offerteConfig.opties)); })()");
    check('twee opties in de bron: het venster rekent met twee per ruimte', /<strong>2 optieregels meekopiëren<\/strong>/.test(N.document.getElementById('kopieerRegelsOpties').innerHTML) && /krijgt 2 eigen opties/.test(N.document.getElementById('kopieerRegelsOpties').innerHTML) && /plaats voor 5 nieuwe, dus voor 2 ruimten/.test(N.document.getElementById('kopieerRegelsOpties').innerHTML), N.document.getElementById('kopieerRegelsOpties').innerHTML);
    await voer(N, ['odHL', 'odSK']);
    c2 = N.run('__cfgDb()');
    check('twee opties, twee ruimten: vier nieuwe opties, elk met één regel', c2.length === 7 && J(c2.slice(3).map(o => o.titel)) === J(['Wanden woonkamer na stucwerk', 'Plafond woonkamer', 'Wanden woonkamer na stucwerk', 'Plafond woonkamer']) && c2.slice(3).every(o => N.run("_optAlleRegels(data.calc).filter(function (e) { return e.r.optieId === " + J(o.id) + "; }).length") === 1), J(c2));

    // de database weigert
    N = open('regels', 'odWK');
    N.run("__db.fout.calculaties = 'stuk'");
    voorR = N.run("JSON.stringify(['odWK', 'odHL', 'odSK'].map(__regelsVan))");
    await voer(N, ['odHL']);
    check('opties opslaan mislukt: niets gekopieerd, melding, knop weer vrij', N.run("JSON.stringify(['odWK', 'odHL', 'odSK'].map(__regelsVan))") === voorR && /^Kopiëren mislukt: de nieuwe opties konden niet worden opgeslagen \(stuk\)\. Er is niets gekopieerd\.$/.test(N.run('__laatsteToast()')) && N.run('_optBezig') === false && N.run("__db.log.filter(function (x) { return x.tabel === 'calc_regels'; }).length") === 0 && N.document.getElementById('kopieerRegelsExecuteBtn').disabled === false, N.run('__laatsteToast()'));
    N = open('regels', 'odWK');
    N.run("__db.fout.calc_regels = 'stuk'");
    await voer(N, ['odHL']);
    check('regels opslaan mislukt: de nieuwe optie gaat weer weg', N.run('__cfgDb().length') === 2 && N.run('_optCfgLijst(data.calc).length') === 2 && /Kopiëren mislukt — geen regels toegevoegd\./.test(N.run('__laatsteToast()')) && N.run('_optBezig') === false, N.run('__laatsteToast()') + ' ' + N.run('__cfgDb().length'));
    N = open('regels', 'odWK');
    N.run("__db.fout.calc_regel_stappen = 'stuk'");
    await voer(N, ['odHL']);
    check('bewerkingen opslaan mislukt: geen halve regels, geen lege optie', N.run('__cfgDb().length') === 2 && JSON.parse(N.run("JSON.stringify(__regelsVan('odHL'))")).length === 2 && N.run("__db.tabellen.calc_regels.filter(function (r) { return r.onderdeel_id === 'odHL'; }).length") === 2);
    // de database geeft de koppeling niet terug
    N = open('regels', 'odWK');
    N.run("var __echtMap = _mapRegelFromDB; _mapRegelFromDB = function (row, st) { var r = __echtMap(row, st); if (row.onderdeel_id === 'odHL') { r.optieId = null; } return r; };");
    await voer(N, ['odHL']);
    check('koppeling komt niet terug uit de database: de optieregel wordt weggehaald, de optie ook', N.run('__cfgDb().length') === 2 && N.run("__db.tabellen.calc_regels.filter(function (r) { return r.onderdeel_id === 'odHL'; }).length") === 4 && JSON.parse(N.run("JSON.stringify(__regelsVan('odHL'))")).length === 4 && /sommige inserts mislukt/.test(N.run('__laatsteToast()')), N.run('__laatsteToast()') + ' db:' + N.run("__db.tabellen.calc_regels.filter(function (r) { return r.onderdeel_id === 'odHL'; }).length"));
    // twee keer snel achter elkaar
    N = open('regels', 'odWK');
    N.document.getElementById('kopieerRegelsMetOpties').checked = true;
    N.run("__doelen = ['odHL']; __db.log.length = 0");
    const p1 = N.run('executeKopieerRegels()'), p2 = N.run('executeKopieerRegels()');
    await p1; await p2; await tik(N);
    check('twee keer snel klikken: één kopie', N.run('__cfgDb().length') === 3 && JSON.parse(N.run("JSON.stringify(__regelsVan('odHL'))")).length === 5, N.run('__cfgDb().length') + ' ' + JSON.parse(N.run("JSON.stringify(__regelsVan('odHL'))")).length);
  }

  console.log('8. Wat er verder niet veranderd is');
  {
    const acorn = require('acorn'), fs = require('fs');
    const ontleed = pad => { const html = fs.readFileSync(pad, 'utf8'); const re = /<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g; let m, src = null; while ((m = re.exec(html))) { if (!src || m[1].length > src.length) src = m[1]; } const f = {}; for (const n of acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'script' }).body) { if (n.type === 'FunctionDeclaration') f[n.id.name] = src.slice(n.start, n.end); } return f; };
    const fo = ontleed(padOud), fn = ontleed(padNieuw);
    const nieuw = Object.keys(fn).filter(k => !(k in fo)).sort(), weg = Object.keys(fo).filter(k => !(k in fn)), anders = Object.keys(fn).filter(k => k in fo && fo[k] !== fn[k]).sort();
    check('nieuwe functies: precies deze acht', J(nieuw) === J(['_kopieerOptieInfoHtml', '_kopieerOptiePlan', '_optSysKeuze', '_optSysLijstHtml', '_optSysLocatie', '_optSysRegelTekst', 'optSysKies', 'optSysTeken']), J(nieuw));
    check('geen functie verdwenen', weg.length === 0, J(weg));
    check('gewijzigde functies: precies deze acht', J(anders) === J(['_optRegelKnopHtml', '_optWaar', 'executeKopieerRegels', 'openKopieerRegelsModal', 'optMaakBevestig', 'optMaakSoort', 'optOpenMaak', 'renderOptiesBlok'].sort()) , J(anders));
    check('het wisselvenster is niet aangeraakt', fo.openAddSysModal === fn.openAddSysModal && fo.renderAddSysList === fn.renderAddSysList && fo.selectAddSys === fn.selectAddSys);
    check('dupliceren van een calculatie is niet aangeraakt', fo._dupCalcUitvoeren === fn._dupCalcUitvoeren);
    check('het maximum is acht', /const OPT_MAX = 8;/.test(fs.readFileSync(padNieuw, 'utf8')));
    const N = vers(padNieuw, 'delen'), O = vers(padOud, 'delen');
    const tot = L => L.run("JSON.stringify(__totaal())");
    check('rekenen: totaal met opties gelijk aan v4.134.1', tot(N) === tot(O));
    check('rekenen: alle samenstellingen gelijk aan v4.134.1', N.run("JSON.stringify(_optBereken(data.calc, { volledig: true }).opties.map(function (o) { return [o.id, o.meerExcl, o.meerIncl]; }))") === O.run("JSON.stringify(_optBereken(data.calc, { volledig: true }).opties.map(function (o) { return [o.id, o.meerExcl, o.meerIncl]; }))"));
  }

  console.log('\n' + (goed + mis) + ' controles, ' + goed + ' goed, ' + mis + ' mis');
  if (mis) { console.log(misLijst.map(x => ' - ' + x).join('\n')); process.exit(1); }
})().catch(e => { console.log('TEST GESTOPT: ' + (e && e.stack ? e.stack : e)); process.exit(1); });
