// Test bij index.html v4.139.0 en oplevering.html v0.4.1.
// Draaien: node test_accordeerlink_v4.139.0.js index.html oplevering.html
// Leest de functies uit de bestanden zelf en draait ze met nagebootste browseronderdelen.
const fs = require('fs');
const vm = require('vm');
const idx = fs.readFileSync(process.argv[2], 'utf8');
const opl = fs.readFileSync(process.argv[3], 'utf8');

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
function cst(src, naam) { const m = src.match(new RegExp('\\nconst ' + naam + ' = [^\\n]*')); if (!m) throw new Error('ontbreekt: ' + naam); return m[0].replace('const ', 'var '); }

// ---------- 1. Beide bestanden zijn geldige JavaScript ----------
console.log('\n1. Parse-test');
function parse(src, naam) {
  const re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g; let m, n = 0, ok = true, wat = '';
  while ((m = re.exec(src))) { n++; try { new vm.Script(m[1]); } catch (e) { ok = false; wat = e.message; } }
  t(naam + ': ' + n + ' scriptblokken zonder syntaxfout', ok && n > 0, wat);
}
parse(idx, 'index.html'); parse(opl, 'oplevering.html');

// ---------- 2. Versienummers ----------
console.log('\n2. Versie');
t("index.html: APP_VERSION is v4.139.0", idx.includes("const APP_VERSION = 'v4.139.0';"));
t('index.html: welkomsttekst noemt v4.139.0', idx.includes('Welkom bij v4.139.0</h2>') && idx.includes('(v4.139.0).</strong>'));
t("index.html: versielijst heeft 4.139.0 bovenaan", idx.indexOf("{ v: '4.139.0'") > 0 && idx.indexOf("{ v: '4.139.0'") < idx.indexOf("{ v: '4.138.0'"));
t("oplevering.html: APP_VERSION is v0.4.1", opl.includes("const APP_VERSION = 'v0.4.1';"));

// ---------- 3. Token: alleen een sterke bron ----------
console.log('\n3. Token van een accordeerlink');
const ZWAK = 'Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)';
t('index.html: de zwakke terugval staat er niet meer in', !idx.includes(ZWAK));
t('oplevering.html: de zwakke terugval staat er niet meer in', !opl.includes(ZWAK));
t('index.html: offertelink en planlink gebruiken dezelfde functie', idx.split('let token = _accordNieuwToken();').length === 3);

function tokenTest(label, bron, naam, gooitBijGeen) {
  const VORM = /^[0-9a-f]{32}[0-9a-z]{6,}$/;
  const draai = (crypto) => {
    const ctx = { window: { crypto }, Uint8Array, Array, Date, Math: Object.assign(Object.create(Math), { random() { throw new Error('Math.random gebruikt'); } }) };
    vm.createContext(ctx);
    return vm.runInContext(fn(bron, naam) + '\n' + naam + '();', ctx);
  };
  const a = draai({ randomUUID: () => '12345678-9abc-4def-8123-456789abcdef' });
  t(label + ': met randomUUID een token in de bekende vorm', VORM.test(a) && a.startsWith('123456789abc4def8123456789abcdef'), a);
  let n = 0;
  const b = draai({ getRandomValues: (arr) => { n++; for (let i = 0; i < arr.length; i++) arr[i] = (i * 37 + 5) % 256; return arr; } });
  t(label + ': zonder randomUUID een token uit getRandomValues, zelfde vorm', VORM.test(b) && n === 1, b);
  if (gooitBijGeen) {
    let fouttekst = ''; try { draai(undefined); } catch (e) { fouttekst = e.message; }
    t(label + ': zonder sterke bron een fout, geen token', /geen veilige link/.test(fouttekst), fouttekst);
  } else {
    t(label + ': zonder sterke bron null, geen token', draai(undefined) === null && draai({}) === null);
  }
}
tokenTest('index.html', idx, '_accordNieuwToken', false);
tokenTest('oplevering.html', opl, 'maakToken', true);

// ---------- 4. Zelf bekijken: de eigen inlog lezen ----------
console.log('\n4. Zelf bekijken: inlog lezen');
async function sessieTest(supabase) {
  const ctx = { window: { supabase }, SUPABASE_URL: 'https://nep.test', SUPABASE_KEY: 'sb_publishable_nep', uit: null };
  vm.createContext(ctx);
  return await vm.runInContext(fn(idx, '_accordInternSessie') + '\n_accordInternSessie();', ctx);
}
const lib = (session, opties) => ({ createClient: (u, k, o) => { if (opties) opties.push(o); return { auth: { getSession: async () => ({ data: { session } }) } }; } });

// ---------- 5. Het ophalen op de klantpagina ----------
// De vier regels uit _accordPaginaTonen, tussen de twee vaste ankers.
const a1 = idx.indexOf('    const _accUrl = ACCORD_FN_URL');
const a2 = idx.indexOf('\n', idx.indexOf("if (_internTk && r.status === 401)", a1));
const stuk = idx.slice(a1, a2);
async function haalTest({ intern, sessie, eersteStatus }) {
  const aanroepen = [];
  const ctx = {
    ACCORD_FN_URL: 'https://nep.test/functions/v1/offerte-accord', encodeURIComponent, Object,
    _accordHeaders: () => ({ apikey: 'PUB', Authorization: 'Bearer PUB', 'Content-Type': 'application/json' }),
    _accordInternSessie: async () => sessie,
    fetch: async (url, o) => { aanroepen.push({ url, auth: o.headers.Authorization, apikey: o.headers.apikey }); return { status: aanroepen.length === 1 ? eersteStatus : 200 }; },
  };
  vm.createContext(ctx);
  const r = await vm.runInContext('(async function(token, _internOpen){\n' + stuk + '\nreturn r; })', ctx)('tok/1', intern);
  return { aanroepen, status: r.status };
}

// ---------- 6. Grenzen op de klantpagina ----------
function verstuurTest(mode, naam, notitie) {
  const meldingen = []; let verstuurd = 0;
  const veld = (v) => ({ value: v, checked: true });
  const form = { querySelector: (s) => s === '#acNaam' ? veld(naam) : s === '#acNotitie' ? veld(notitie) : s === '#acAkkVink' ? veld('') : null };
  const ctx = {
    alert: (m) => meldingen.push(m), _accordOpt: null, _accordOptCombi: () => true, _accordEffectieveKeuze: () => null,
    ACCORD_FN_URL: 'x', _accordHeaders: () => ({}), JSON,
    fetch: async () => { verstuurd++; throw new Error('NETWERK-NAGEBOOTST'); },
  };
  vm.createContext(ctx);
  const code = cst(idx, 'ACCORD_MAX_NAAM') + '\n' + cst(idx, 'ACCORD_MAX_NOTITIE') + '\n' + fn(idx, '_accordVerstuur') + '\n_accordVerstuur';
  return vm.runInContext(code, ctx)({}, 'tok1', mode, form, {}, { disabled: false, textContent: '' }, {}).then(() => ({ meldingen, verstuurd }));
}
const lang = (n) => 'a'.repeat(n);

(async () => {
  t('geen bibliotheek geladen: geen inlog, geen fout', (await sessieTest(undefined)) === null);
  const opt = [];
  t('ingelogd in deze browser: de sessie komt terug', (await sessieTest(lib({ access_token: 'SESSIE-1' }, opt))) === 'SESSIE-1');
  t('de leesclient ververst niet zelf op de achtergrond en leest geen sessie uit het webadres', opt[0] && opt[0].auth.autoRefreshToken === false && opt[0].auth.detectSessionInUrl === false && opt[0].auth.persistSession === true);
  t('niet ingelogd: geen inlog', (await sessieTest(lib(null))) === null);
  t('bibliotheek geeft een fout: geen inlog, geen fout naar de pagina', (await sessieTest({ createClient: () => { throw new Error('stuk'); } })) === null);

  console.log('\n5. Ophalen op de klantpagina');
  let h = await haalTest({ intern: false, sessie: 'SESSIE-1', eersteStatus: 200 });
  t('klant opent de link: één aanroep, openbare sleutel, geen intern=1, inlog niet gelezen', h.aanroepen.length === 1 && h.aanroepen[0].auth === 'Bearer PUB' && !h.aanroepen[0].url.includes('intern') && h.aanroepen[0].url.endsWith('?token=tok%2F1'));
  h = await haalTest({ intern: true, sessie: 'SESSIE-1', eersteStatus: 200 });
  t('Zelf bekijken, ingelogd: één aanroep met intern=1 en de eigen inlog', h.aanroepen.length === 1 && h.aanroepen[0].auth === 'Bearer SESSIE-1' && h.aanroepen[0].apikey === 'PUB' && h.aanroepen[0].url.endsWith('&intern=1'));
  h = await haalTest({ intern: true, sessie: null, eersteStatus: 200 });
  t('Zelf bekijken, niet ingelogd: één aanroep met de openbare sleutel', h.aanroepen.length === 1 && h.aanroepen[0].auth === 'Bearer PUB' && h.aanroepen[0].url.endsWith('&intern=1'));
  h = await haalTest({ intern: true, sessie: 'VERLOPEN', eersteStatus: 401 });
  t('Zelf bekijken, inlog geweigerd (401): tweede aanroep als gewone bezoeker, pagina opent', h.aanroepen.length === 2 && h.aanroepen[1].auth === 'Bearer PUB' && h.status === 200);
  h = await haalTest({ intern: false, sessie: null, eersteStatus: 401 });
  t('klant krijgt 401: geen tweede aanroep (gedrag als voorheen)', h.aanroepen.length === 1 && h.status === 401);
  h = await haalTest({ intern: true, sessie: 'SESSIE-1', eersteStatus: 404 });
  t('Zelf bekijken, onbekende link (404): geen tweede aanroep', h.aanroepen.length === 1 && h.status === 404);

  console.log('\n6. Grenzen op de klantpagina');
  let v = await verstuurTest('akkoord', lang(201), '');
  t('naam van 201 tekens: melding vooraf, niets verstuurd', v.verstuurd === 0 && v.meldingen[0] === 'Uw naam is te lang (maximaal 200 tekens).', v.meldingen[0]);
  v = await verstuurTest('akkoord', lang(200), '');
  t('naam van precies 200 tekens: wordt verstuurd', v.verstuurd === 1);
  v = await verstuurTest('akkoord', '  ' + lang(200) + '  ', '');
  t('200 tekens met spaties eromheen: wordt verstuurd', v.verstuurd === 1);
  v = await verstuurTest('vraag', '', lang(5001));
  t('vraag van 5001 tekens: melding vooraf, niets verstuurd', v.verstuurd === 0 && /^Uw bericht is te lang \(maximaal 5000 tekens\)\./.test(v.meldingen[0] || ''), v.meldingen[0]);
  v = await verstuurTest('vraag', '', lang(5000));
  t('vraag van precies 5000 tekens: wordt verstuurd', v.verstuurd === 1);
  v = await verstuurTest('afkeuren', 'Jan', lang(5001));
  t('afwijzing met 5001 tekens: melding vooraf, niets verstuurd', v.verstuurd === 0);
  v = await verstuurTest('akkoord', '', '');
  t('akkoord zonder naam: de bestaande melding blijft', v.verstuurd === 0 && v.meldingen[0] === 'Vul uw naam in.');
  v = await verstuurTest('vraag', '', '');
  t('vraag zonder tekst: de bestaande melding blijft', v.verstuurd === 0 && v.meldingen[0] === 'Typ uw vraag.');
  v = await verstuurTest('akkoord', 'Jan Proef', 'Graag in mei');
  t('gewoon akkoord: wordt verstuurd', v.verstuurd === 1);

  console.log('\nUITKOMST: ' + goed + ' controles goed, ' + fout + ' fout');
  process.exit(fout ? 1 : 0);
})();
