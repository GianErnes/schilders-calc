// test_onderaannemers_v4.136.0.js — hoort bij index.html v4.136.0 (onderaannemers als lijst: meer bedrijven
// per vakgebied, Stukadoor erbij, eigen vakgebieden, per vakgebied bedrijven aanvinken in het venster).
// Gebruik: node test_onderaannemers_v4.136.0.js <index.html v4.136.0>
// Nodig: acorn (npm install acorn) en test_keuzes_laad.js in dezelfde map.
const { laad } = require('./test_keuzes_laad.js');
const pad = process.argv[2];
if (!pad) { console.log('Gebruik: node test_onderaannemers_v4.136.0.js <index.html v4.136.0>'); process.exit(2); }
let goed = 0, mis = 0;
function check(naam, v, detail) { if (v) goed++; else { mis++; console.log('  MIS  ' + naam + (detail !== undefined ? ' :: ' + String(typeof detail === 'string' ? detail : JSON.stringify(detail)).slice(0, 500) : '')); } }
const L = laad(pad);
const R = code => L.run(code);
const tik = () => L.run('new Promise(r => setTimeout(r, 5))');

// Opzet: instellingen, een calculatie, en de buitenwereld nagebootst.
R(String.raw`
var __opgeslagen = 0, __tick = 0, __calls = [], __antwoord = null, __gooi = null;
saveData = function () {}; _saveSettingsDB = function () { __opgeslagen++; }; showSavedTick = function () { __tick++; };
_oaThumbsLaden = function () {}; _signFotoUrls = async function () {};
_craftFotoDataUrl = async function (f) { return f.kapot ? null : 'data:image/jpeg;base64,QUJD'; };
_craftFotoBijschrift = function (f) { return f.opmerking || ''; };
_oaCall = async function (p) { __calls.push(JSON.parse(JSON.stringify(p))); if (__gooi) throw new Error(__gooi); return typeof __antwoord === 'function' ? __antwoord(p) : __antwoord; };
var __c = null, __cfg = { klanttype: 'consument', adres: { straat: 'Dorpsstraat', woonplaats: 'Heerlen' } };
_offCfg = function () { return __c ? __cfg : null; };
Object.defineProperty(data, 'calc', { get: function () { return __c; }, set: function (v) { __c = v; }, configurable: true });
function __nieuweCalc() { __c = { id: 'c1', naam: 'Jansen Voorgevel', huisnummer: '12', postcode: '6411 AA', fotos: [{ opmerking: 'kozijn links' }, { opmerking: '' }, { kapot: true }], aanvragen: [] }; return __c; }
// een venster-body met aanvinkbare bedrijven en foto's
function __body(bedrijfIds, fotoIdx, tekst) {
  var b = { innerHTML: '', _tekst: { value: tekst == null ? 'Graag een offerte.' : tekst, addEventListener: function () {} }, _knop: { disabled: false, textContent: '', addEventListener: function () {} },
    querySelector: function (s) { if (s === '#oaTekst') return b._tekst; if (s === '#oaVerstuur') return b._knop; return null; },
    querySelectorAll: function (s) {
      if (s === 'input[data-oa-bedrijf]:checked') return bedrijfIds.map(function (id) { return { getAttribute: function () { return id; } }; });
      if (s === 'input[data-oa-foto]:checked') return fotoIdx.map(function (i) { return { getAttribute: function () { return String(i); } }; });
      return [];
    } };
  document._els.oaBody = b;
  return b;
}
function __plat() { var b = { innerHTML: '', querySelector: function () { return null; }, querySelectorAll: function () { return []; } }; return b; }
`);
const OUD = "{ steigerEmail: 'plan@steiger.nl', steigerNaam: 'Steiger BV', timmerEmail: '', timmerNaam: '', km: 0.3 }";
const LIJST = `{ km: 0.3, onderaannemers: [
  { id: 'a', vak: 'timmer', naam: 'Timmer Een', email: 'een@timmer.nl' }, { id: 'b', vak: 'timmer', naam: 'Timmer <Twee>', email: 'twee@timmer.nl' },
  { id: 'c', vak: 'timmer', naam: '', email: 'drie@timmer.nl' }, { id: 'd', vak: 'timmer', naam: 'Kapot', email: 'geen-adres' },
  { id: 'e', vak: 'steiger', naam: 'Steiger BV', email: 'plan@steiger.nl' }, { id: 'g', vak: 'xdak', naam: 'Dak BV', email: 'info@dak.nl' }, null ],
  oaVakken: [{ key: 'xdak', label: 'Dakdekker', werk: 'dakwerk' }, { key: 'steiger', label: 'Nep' }, { key: 'xleeg', label: '' }] }`;

(async () => {
  check('laden zonder fouten in het blok', !L.fouten.some(f => /_oa|VAKGEBIEDEN|OA_/.test(f)), L.fouten.filter(f => /_oa|VAKGEBIEDEN|OA_/.test(f)));
  check('versie', R('APP_VERSION') === 'v4.136.0');

  // ---- Deel 1: vakgebieden en de lijst
  R('data.settings = ' + OUD);
  check('vijf vaste vakgebieden, stuc erbij', R('_oaVakken().map(v => v.key).join()') === 'steiger,timmer,glas,installatie,stuc');
  check('stukadoor: label en werk', R('_oaVakInfo("stuc").label') === 'Stukadoor' && R('_oaVakInfo("stuc").werk') === 'stucwerk');
  check('zonder lijst: afgeleid uit de oude velden', R('JSON.stringify(_oaLijst())') === '[{"id":"oud-steiger","vak":"steiger","naam":"Steiger BV","email":"plan@steiger.nl"}]', R('JSON.stringify(_oaLijst())'));
  check('afleiden slaat niets op', R('data.settings.onderaannemers') === undefined && R('__opgeslagen') === 0);
  check('bedrijven van steiger', R('_oaBedrijvenVan("steiger").length') === 1 && R('_oaBedrijvenVan("timmer").length') === 0);
  R('data.settings = ' + LIJST);
  check('eigen vakgebied erbij, vast niet overschreven, leeg niet', R('_oaVakken().map(v => v.key + ":" + v.label).join()') === 'steiger:Steigerbouwer,timmer:Timmerman,glas:Glaszetter,installatie:Installateur / elektricien,stuc:Stukadoor,xdak:Dakdekker', R('_oaVakken().map(v => v.key + ":" + v.label).join()'));
  check('eigen vakgebied: werk en algemene fotozin', R('_oaVakInfo("xdak").werk') === 'dakwerk' && R('_oaVakInfo("xdak").eigen') === true && /situatie/.test(R('_oaVakInfo("xdak").fotoZin')));
  check('onbekende sleutel: algemene omschrijving, geen steiger', R('_oaVakInfo("weg").label') === 'weg' && R('_oaVakInfo("weg").onbekend') === true);
  check('lijst: rommel eruit', R('_oaLijst().length') === 6);
  check('bedrijven van timmer: alleen met geldig adres', R('_oaBedrijvenVan("timmer").map(o => o.id).join()') === 'a,b,c');
  check('emailOk', R('_oaEmailOk("a@b.nl") && !_oaEmailOk("a@b") && !_oaEmailOk("") && !_oaEmailOk(null)') === true);
  check('aanhef', R('_oaAanhef("Jansen BV")') === 'Beste Jansen BV,' && R('_oaAanhef(" ")') === 'Beste,');
  check('namenrij', R('_oaNamenRij(["a","b","c"])') === 'a, b en c' && R('_oaNamenRij(["a"])') === 'a' && R('_oaNamenRij(["a","b"])') === 'a en b');

  // ---- Deel 2: standaardtekst, stand per bedrijf, voorkeuze
  R('__nieuweCalc()');
  const st = R('_oaStandaardtekst(__c, __cfg, "Dorpsstraat 12, 6411 AA Heerlen", _oaVakInfo("stuc"))');
  check('standaardtekst zonder aanhef', !/Beste/.test(st) && st.startsWith('Graag ontvangen wij een offerte voor stucwerk op onderstaand adres.') && /Project: Jansen Voorgevel\nWerkadres: Dorpsstraat 12, 6411 AA Heerlen/.test(st) && /wanden en plafonds/.test(st), st);
  check('standaardtekst eigen vak', /offerte voor dakwerk/.test(R('_oaStandaardtekst(__c, __cfg, "x", _oaVakInfo("xdak"))')));
  R('__c.aanvragen = [{ id: 1, vakgebied: "timmer", naar: "EEN@timmer.nl", naarNaam: "Timmer Een", verstuurdOp: "2026-12-10T10:00:00Z" }, { id: 2, vakgebied: "steiger", naar: "een@timmer.nl", verstuurdOp: "2026-12-11T10:00:00Z" }]');
  check('laatste aan één bedrijf: op adres, binnen het vak', R('_oaLaatsteNaar(__c, "timmer", "een@timmer.nl").id') === 1 && R('_oaLaatsteNaar(__c, "timmer", "twee@timmer.nl")') === null && R('_oaLaatsteNaar(__c, "glas", "een@timmer.nl")') === null && R('_oaLaatsteNaar(__c, "timmer", "")') === null);
  check('voorkeuze: meer bedrijven, niets aan', R('_oaVoorkeuze(__c, "timmer", _oaBedrijvenVan("timmer")).length') === 0);
  check('voorkeuze: één bedrijf, al aangevraagd: uit', R('__c.aanvragen.push({ vakgebied: "xdak", naar: "info@dak.nl", verstuurdOp: "2026-12-11T10:00:00Z" }); _oaVoorkeuze(__c, "xdak", _oaBedrijvenVan("xdak")).length') === 0);
  check('voorkeuze: één bedrijf, nog niets: aan', R('__c.aanvragen = []; _oaVoorkeuze(__c, "xdak", _oaBedrijvenVan("xdak")).join()') === 'g');
  check('knoptekst', R('_oaVerstuurTekst(0)') === '📧 Vink eerst een bedrijf aan' && R('_oaVerstuurTekst(1)') === '📧 Versturen naar 1 bedrijf' && R('_oaVerstuurTekst(3)') === '📧 Versturen naar 3 bedrijven');

  // ---- Deel 3: het venster
  R('__c.aanvragen = [{ id: 1, vakgebied: "timmer", naar: "een@timmer.nl", naarNaam: "Timmer Een", verstuurdOp: "2026-12-10T10:00:00Z" }]');
  R('_oaVak = "timmer"; var __b = __plat(); _oaRender(__b, __c, __cfg, _oaWerkadres(__c, __cfg), null, [0], null);');
  let h = R('__b.innerHTML');
  check('venster: zes vakknoppen', (h.match(/data-oa-vak="/g) || []).length === 6);
  check('venster: vak zonder bedrijf uit', /data-oa-vak="glas"[^>]*disabled/.test(h) && /data-oa-vak="stuc"[^>]*disabled/.test(h) && !/data-oa-vak="timmer"[^>]*disabled/.test(h) && /geen bedrijf ingesteld/.test(h));
  check('venster: aantal bedrijven op de vakknop', /✅ 10-12 · 3 bedrijven/.test(h), h.slice(0, 900));
  check('venster: drie bedrijven, ongeldig adres niet', (h.match(/data-oa-bedrijf="/g) || []).length === 3 && !/data-oa-bedrijf="d"/.test(h) && !/data-oa-bedrijf="e"/.test(h));
  check('venster: niets vooraf aangevinkt bij drie', !/data-oa-bedrijf="[abc]" checked/.test(h));
  check('venster: stand per bedrijf', /Timmer Een<\/strong>[\s\S]{0,200}al aangevraagd op/.test(h) && (h.match(/nog niet aangevraagd<\/span>/g) || []).length === 2);
  check('venster: naam veilig, zonder naam benoemd', /Timmer &lt;Twee&gt;/.test(h) && !/Timmer <Twee>/.test(h) && /\(zonder naam\)/.test(h));
  check('venster: uitleg eigen mail en aanhef', /eigen mail met de aanhef/.test(h) && /ze zien elkaar niet/.test(h));
  check('venster: tekst zonder aanhef, foto 0 aan', /<textarea id="oaTekst"[^>]*>Graag ontvangen wij een offerte voor timmerwerk/.test(h) && /data-oa-foto="0" checked/.test(h) && !/data-oa-foto="1" checked/.test(h));
  check('venster: verstuurknop vraagt om een vinkje', /id="oaVerstuur">📧 Vink eerst een bedrijf aan</.test(h));
  R('_oaRender(__b, __c, __cfg, _oaWerkadres(__c, __cfg), "eigen <tekst>", [], ["b", "c"]);'); h = R('__b.innerHTML');
  check('venster: opgegeven vinkjes en eigen tekst', /data-oa-bedrijf="b" checked/.test(h) && /data-oa-bedrijf="c" checked/.test(h) && !/data-oa-bedrijf="a" checked/.test(h) && /eigen &lt;tekst&gt;<\/textarea>/.test(h) && /Versturen naar 2 bedrijven/.test(h));
  R('_oaVak = "xdak"; _oaRender(__b, __c, __cfg, _oaWerkadres(__c, __cfg), null, [], null);'); h = R('__b.innerHTML');
  check('venster: één bedrijf zonder aanvraag staat aan', /data-oa-bedrijf="g" checked/.test(h) && /Versturen naar 1 bedrijf</.test(h) && /Naar welke dakdekker/.test(h));

  // ---- Deel 4: openen
  R('data.settings = { km: 1 }; __meldingen.toast.length = 0; var __t = []; var __toastEcht = _toast; _toast = function (m, k) { __t.push([m, k || "err"]); };');
  R('document._els.oaBody = __plat(); onderaannemerAanvragen();');
  check('openen zonder bedrijven: melding', /Nog geen onderaannemer met een e-mailadres/.test(R('__t[__t.length-1][0]')) && R('document._els.oaBody.innerHTML') === '');
  R('data.settings = ' + OUD + '; _oaVak = "timmer"; __t = []; onderaannemerAanvragen();');
  check('openen met alleen de oude steigervelden: venster op steiger', R('_oaVak') === 'steiger' && /data-oa-bedrijf="oud-steiger" checked/.test(R('document._els.oaBody.innerHTML')) && R('__t.length') === 0, R('__t'));
  R('data.settings = ' + LIJST + '; __c.postcode = ""; __t = []; document._els.oaBody = __plat(); onderaannemerAanvragen();');
  check('openen met onvolledig werkadres: melding', /werkadres is onvolledig: postcode/.test(R('__t[0][0]')));
  R('__c.postcode = "6411 AA"');

  // ---- Deel 5: versturen
  R('__nieuweCalc(); _oaVak = "timmer"; _oaTekstAangepast = false; __t = []; __calls = []; __gooi = null;');
  R(`__antwoord = function (p) { return { ok: true, aangevraagd_op: '2026-12-12T20:00:00.000Z', taak: true, log: true, fotos: 1,
      resultaten: p.ontvanger_ids.map(function (id, i) { var o = _oaLijst().find(function (x) { return x.id === id; }); return { id: id, naar: o.email, naar_naam: o.naam, ok: true, aanvraag_id: 'r' + i }; }) }; };`);
  R('var __vb = __body(["a", "c", "d", "e"], [0, 2], "Graag."); var __p = _oaVerstuur(__vb, __c);'); await R('__p');
  let call = JSON.parse(R('JSON.stringify(__calls[0])'));
  check('versturen: alleen geldige bedrijven van dit vak mee', call.ontvanger_ids.join() === 'a,c' && call.vakgebied === 'timmer' && call.calculatie_id === 'c1' && call.tekst === 'Graag.', call);
  check('versturen: geen adressen in de aanroep', !/timmer\.nl/.test(JSON.stringify(call)));
  check('versturen: één aanroep voor alle bedrijven', R('__calls.length') === 1);
  check('versturen: kapotte foto eruit, bijschrift mee', call.fotos.length === 1 && call.fotos[0].naam === 'foto-1.jpg' && call.fotos[0].bijschrift === 'kozijn links' && call.fotos[0].base64 === 'QUJD');
  check('versturen: twee aanvragen in het geheugen', R('__c.aanvragen.length') === 2 && R('__c.aanvragen.map(a => a.naar).sort().join()') === 'drie@timmer.nl,een@timmer.nl' && R('__c.aanvragen.every(a => a.vakgebied === "timmer" && a.taakGemaakt && a.verstuurdOp === "2026-12-12T20:00:00.000Z")'));
  check('versturen: melding noemt beide, groen', /Aanvraag timmerwerk gemaild naar Timmer Een \(een@timmer\.nl\) en drie@timmer\.nl, opvolgtaak staat klaar\./.test(R('__t[__t.length-1][0]')) && R('__t[__t.length-1][1]') === 'ok', R('__t'));
  h = R('__vb.innerHTML');
  check('versturen: venster blijft open en is opnieuw getekend', /data-oa-bedrijf="a"/.test(h) && (h.match(/al aangevraagd op/g) || []).length === 2 && !/data-oa-bedrijf="[abc]" checked/.test(h));
  check('versturen: foto-vinkjes blijven staan', /data-oa-foto="0" checked/.test(h) && /data-oa-foto="2" checked/.test(h));
  check('versturen: geen steigerstempel bij timmer', R('__c.steigerAangevraagdOp') === undefined);
  // bevestiging bij opnieuw sturen
  R('__calls = []; __confirmAntwoord = false; __meldingen.confirm.length = 0; __vb = __body(["a", "b"], [], "Graag."); __p = _oaVerstuur(__vb, __c);'); await R('__p');
  check('opnieuw naar een bedrijf: vraag met de naam, nee = niets', R('__calls.length') === 0 && /Aan Timmer Een is voor deze calculatie al eerder/.test(R('__meldingen.confirm[0]')) && !/Twee/.test(R('__meldingen.confirm[0]')), R('__meldingen.confirm'));
  R('__confirmAntwoord = true; __p = _oaVerstuur(__vb, __c);'); await R('__p');
  check('opnieuw, ja: verstuurd', R('__calls.length') === 1 && R('__c.aanvragen.length') === 4);
  // niets aangevinkt, lege tekst
  R('__calls = []; __t = []; __p = _oaVerstuur(__body([], [], "Graag."), __c);'); await R('__p');
  check('niets aangevinkt: melding, geen aanroep', R('__calls.length') === 0 && /minstens één bedrijf/.test(R('__t[0][0]')));
  R('__t = []; __p = _oaVerstuur(__body(["b"], [], "  "), __c);'); await R('__p');
  check('lege tekst: melding, geen aanroep', R('__calls.length') === 0 && /tekst is leeg/.test(R('__t[0][0]')));
  // deels mislukt
  R('__nieuweCalc(); __calls = []; __t = [];');
  R(`__antwoord = { ok: true, aangevraagd_op: '2026-12-12T20:00:00.000Z', taak: true, log: true, resultaten: [
      { id: 'a', naar: 'een@timmer.nl', naar_naam: 'Timmer Een', ok: true, aanvraag_id: 'r1' }, { id: 'b', naar: 'twee@timmer.nl', naar_naam: 'Timmer <Twee>', ok: false, fout: 'Resend 422', aanvraag_id: null }] };`);
  R('__vb = __body(["a", "b"], [], "Graag."); __p = _oaVerstuur(__vb, __c);'); await R('__p');
  check('deels mislukt: alleen het gelukte in het geheugen', R('__c.aanvragen.length') === 1 && R('__c.aanvragen[0].naar') === 'een@timmer.nl');
  check('deels mislukt: rode melding met wie niet', /NIET gelukt: Timmer <Twee> \(Resend 422\)/.test(R('__t[0][0]')) && R('__t[0][1]') === 'err', R('__t'));
  check('deels mislukt: het mislukte bedrijf blijft aangevinkt', /data-oa-bedrijf="b" checked/.test(R('__vb.innerHTML')) && !/data-oa-bedrijf="a" checked/.test(R('__vb.innerHTML')));
  // taak of log mislukt
  R('__nieuweCalc(); __t = []; __antwoord = { ok: true, taak: false, log: false, resultaten: [{ id: "a", naar: "een@timmer.nl", naar_naam: "Timmer Een", ok: true }] }; __p = _oaVerstuur(__body(["a"], [], "Graag."), __c);'); await R('__p');
  check('taak en log mislukt: rood, beide genoemd', /opvolgtaak kon niet worden aangemaakt/.test(R('__t[0][0]')) && /logboek/.test(R('__t[0][0]')) && R('__t[0][1]') === 'err' && R('__c.aanvragen[0].taakGemaakt') === false);
  // server gooit
  R('__nieuweCalc(); __t = []; __gooi = "Versturen via Resend mislukt"; __vb = __body(["a"], [], "Graag."); __p = _oaVerstuur(__vb, __c);'); await R('__p');
  check('server weigert: melding, niets in het geheugen, knop weer bruikbaar', /Aanvraag mislukt: Versturen via Resend mislukt/.test(R('__t[0][0]')) && R('__c.aanvragen.length') === 0 && R('__vb._knop.disabled') === false && R('_oaBezig') === false, R('__vb._knop'));
  R('__gooi = null');
  // terugval: oude server (geen resultaten)
  R('__nieuweCalc(); __t = []; __antwoord = { ok: true, naar: "plan@steiger.nl", naar_naam: "Steiger BV", aanvraag_id: "x1", taak: true, log: true, aangevraagd_op: "2026-12-12T20:00:00.000Z" }; _oaVak = "steiger"; __p = _oaVerstuur(__body(["e"], [], "Graag."), __c);'); await R('__p');
  check('oude server: één aanvraag, waarschuwing, steigerstempel', R('__c.aanvragen.length') === 1 && /server draait nog de oude versie/.test(R('__t[0][0]')) && R('__t[0][1]') === 'err' && R('__c.steigerAangevraagdOp') === '2026-12-12T20:00:00.000Z');
  // eigen tekst blijft na versturen
  R(`__nieuweCalc(); _oaVak = "timmer"; _oaTekstAangepast = true; __antwoord = { ok: true, taak: true, log: true, resultaten: [{ id: 'b', naar: 'twee@timmer.nl', naar_naam: 'T', ok: true }] }; __vb = __body(["b"], [], "Mijn eigen tekst"); __p = _oaVerstuur(__vb, __c);`); await R('__p');
  check('eigen tekst blijft staan na versturen', /Mijn eigen tekst<\/textarea>/.test(R('__vb.innerHTML')));
  R('_oaTekstAangepast = false');

  // ---- Deel 6: de knop bovenaan
  R('__c.aanvragen = [{ vakgebied: "xweg", naar: "x@y.nl", naarNaam: "", verstuurdOp: "2026-12-09T10:00:00Z" }, { vakgebied: "timmer", naar: "een@timmer.nl", naarNaam: "Timmer Een", verstuurdOp: "2026-12-10T10:00:00Z" }, { vakgebied: "timmer", naar: "twee@timmer.nl", naarNaam: "", verstuurdOp: "2026-12-08T10:00:00Z" }, { vakgebied: "stuc", naar: "j@s.nl", naarNaam: "Jan", verstuurdOp: "2026-12-11T10:00:00Z" }]; _oaKnopBijwerken();');
  check('knop: per vak de laatste datum, vaste volgorde, onbekend achteraan', R('document._els.oaKnop.textContent') === '✅ Aanvragen: 🪚 10-12 · 🪣 11-12 · 🔧 09-12', R('document._els.oaKnop.textContent'));
  check('knop: uitleg noemt bedrijf en adres', /Timmerman aangevraagd op [^\n]*\(Timmer Een, een@timmer\.nl\)/.test(R('document._els.oaKnop.title')) && /\(twee@timmer\.nl\)/.test(R('document._els.oaKnop.title')), R('document._els.oaKnop.title'));
  R('__c.aanvragen = []; _oaKnopBijwerken();');
  check('knop: leeg', R('document._els.oaKnop.textContent') === '📨 Aanvraag onderaannemer' && /stucwerk/.test(R('document._els.oaKnop.title')));

  // ---- Deel 7: instellingen
  R('data.settings = ' + OUD + '; __opgeslagen = 0; _oaInstRender();');
  h = R('document._els.oaInstellingen.innerHTML');
  check('instellingen: vijf vakblokken en het toevoegblok', (h.match(/data-oa-inst-vak="/g) || []).length === 5 && /Vakgebied toevoegen/.test(h) && /id="oaInstVakLabel"/.test(h));
  check('instellingen: de steigerbouwer staat er al', /data-oa-inst-naam="oud-steiger" value="Steiger BV"/.test(h) && /data-oa-inst-email="oud-steiger" value="plan@steiger\.nl"/.test(h));
  check('instellingen: tonen slaat niets op', R('__opgeslagen') === 0 && R('data.settings.onderaannemers') === undefined);
  R('oaInstBedrijfErbij("timmer")');
  check('bedrijf erbij: lijst definitief, steiger behouden, opgeslagen', R('data.settings.onderaannemers.length') === 2 && R('data.settings.onderaannemers[0].id') === 'oud-steiger' && R('data.settings.onderaannemers[0].email') === 'plan@steiger.nl' && R('data.settings.onderaannemers[1].vak') === 'timmer' && R('__opgeslagen') === 1);
  check('bedrijf erbij: oude velden ongemoeid', R('data.settings.steigerEmail') === 'plan@steiger.nl' && R('data.settings.km') === 0.3);
  R('var __id = data.settings.onderaannemers[1].id; var __el = { value: "  Timmerbedrijf Jansen ", style: {} }; oaInstBedrijfWijzig(__id, "naam", __el); __el = { value: "info@jansen.nl ", style: {} }; oaInstBedrijfWijzig(__id, "email", __el);');
  check('wijzigen: naam en adres bijgesneden opgeslagen', R('data.settings.onderaannemers[1].naam') === 'Timmerbedrijf Jansen' && R('data.settings.onderaannemers[1].email') === 'info@jansen.nl' && R('__opgeslagen') === 3 && R('__tick') === 2);
  check('wijzigen: nu te kiezen in het venster', R('_oaBedrijvenVan("timmer").length') === 1);
  R('__t = []; __el = { value: "fout-adres", style: {} }; oaInstBedrijfWijzig(__id, "email", __el);');
  check('ongeldig adres: opgeslagen, rood, melding, niet te kiezen', R('data.settings.onderaannemers[1].email') === 'fout-adres' && R('__el.style.borderColor') === '#dc2626' && /geen geldig e-mailadres/.test(R('__t[0][0]')) && R('_oaBedrijvenVan("timmer").length') === 0);
  R('oaInstBedrijfWijzig(__id, "vak", { value: "glas", style: {} }); oaInstBedrijfWijzig("bestaat-niet", "naam", { value: "x", style: {} });');
  check('wijzigen: alleen naam en adres, onbekend id doet niets', R('data.settings.onderaannemers[1].vak') === 'timmer' && R('data.settings.onderaannemers.length') === 2);
  R('oaInstBedrijfErbij("timmer"); oaInstBedrijfErbij("timmer");');
  check('twee erbij: unieke ids', R('new Set(data.settings.onderaannemers.map(o => o.id)).size') === 4);
  R('__confirmAntwoord = false; __meldingen.confirm.length = 0; oaInstBedrijfWeg(__id);');
  check('weghalen met naam: vraagt eerst, nee = blijft', R('data.settings.onderaannemers.length') === 4 && /Timmerbedrijf Jansen/.test(R('__meldingen.confirm[0]')));
  R('__confirmAntwoord = true; oaInstBedrijfWeg(__id); __meldingen.confirm.length = 0; oaInstBedrijfWeg(data.settings.onderaannemers[1].id);');
  check('weghalen: weg; lege rij zonder vraag', R('data.settings.onderaannemers.length') === 2 && R('__meldingen.confirm.length') === 0 && R('data.settings.onderaannemers[0].id') === 'oud-steiger');
  // eigen vakgebied
  R('__t = []; document._els.oaInstVakLabel = { value: "" }; document._els.oaInstVakWerk = { value: "dakwerk" }; oaInstVakErbij();');
  check('vak erbij zonder naam: melding', /Vul in wie het is/.test(R('__t[0][0]')) && R('data.settings.oaVakken') === undefined);
  R('__t = []; document._els.oaInstVakLabel = { value: "Dakdekker" }; document._els.oaInstVakWerk = { value: "" }; oaInstVakErbij();');
  check('vak erbij zonder werk: melding', /waarvoor je een offerte vraagt/.test(R('__t[0][0]')) && R('data.settings.oaVakken') === undefined);
  R('__t = []; document._els.oaInstVakLabel = { value: "stukadoor" }; document._els.oaInstVakWerk = { value: "stuc" }; oaInstVakErbij();');
  check('vak dat al bestaat: melding', /bestaat al/.test(R('__t[0][0]')) && R('data.settings.oaVakken') === undefined);
  R('__t = []; document._els.oaInstVakLabel = { value: " Dakdekker " }; document._els.oaInstVakWerk = { value: "dakwerk" }; oaInstVakErbij();');
  check('vak erbij', R('data.settings.oaVakken.length') === 1 && R('data.settings.oaVakken[0].label') === 'Dakdekker' && R('data.settings.oaVakken[0].werk') === 'dakwerk' && /^x[a-z0-9]+$/.test(R('data.settings.oaVakken[0].key')) && R('_oaVakken().length') === 6 && R('__t.length') === 0);
  h = R('document._els.oaInstellingen.innerHTML');
  check('instellingen: eigen vak getoond met weg-knop', /Dakdekker/.test(h) && /offerte voor dakwerk/.test(h) && (h.match(/Vakgebied weg/g) || []).length === 1);
  R('var __vk = data.settings.oaVakken[0].key; oaInstBedrijfErbij(__vk); __t = []; oaInstVakWeg(__vk);');
  check('vak weg met bedrijf eronder: geweigerd', R('data.settings.oaVakken.length') === 1 && /Haal eerst de bedrijven/.test(R('__t[0][0]')));
  R('oaInstBedrijfWeg(data.settings.onderaannemers[data.settings.onderaannemers.length - 1].id); oaInstVakWeg(__vk); oaInstVakWeg("steiger");');
  check('vak weg zonder bedrijven: weg; vast vak kan niet weg', R('data.settings.oaVakken.length') === 0 && R('_oaVakken().length') === 5);
  R('data.settings = { km: 1 }; document._els.oaInstVakLabel = { value: "Dakdekker" }; document._els.oaInstVakWerk = { value: "dakwerk" }; oaInstVakErbij();');
  check('vak erbij op lege instellingen: lijst wordt ook opgeslagen (leeg)', Array.isArray(R('data.settings.onderaannemers')) && R('data.settings.onderaannemers.length') === 0);

  console.log(goed + ' goed, ' + mis + ' mis');
  process.exit(mis ? 1 : 0);
})();
