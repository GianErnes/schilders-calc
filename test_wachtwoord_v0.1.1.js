// Proef in een nabootsing voor wachtwoord.html v0.1.1.
// Draaien: node test_wachtwoord_v0.1.1.js   (voor de schermproef: npm install jsdom)
// De inlogdienst is nagemaakt; er gaat geen enkele aanroep naar buiten.
'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, 'wachtwoord.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const kern = script.split('/*KERN-BEGIN*/')[1].split('/*KERN-EINDE*/')[0];

let goed = 0, fout = 0;
function check(naam, voorwaarde, extra) {
  if (voorwaarde) { goed++; } else { fout++; console.log('  MISLUKT: ' + naam + (extra ? ' -> ' + extra : '')); }
}

// ---- de nagemaakte inlogdienst ---------------------------------------------------------
const SUITE = 'https://gjcjpigirqbpkjkymbio.supabase.co';
const VOORRAAD = 'https://rcwlbcfuvfprnnkypbba.supabase.co';
function b64u(o) { return Buffer.from(JSON.stringify(o)).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function maakDienst(opties) {
  const o = Object.assign({ eisHuidig: true, herstelVrijVanHuidig: true, uitloggenKapot: false, onbereikbaar: false, zwak: [] }, opties || {});
  const staat = { aanroepen: [], projecten: {} };
  for (const basis of [SUITE, VOORRAAD]) staat.projecten[basis] = { gebruikers: {}, sessies: [], herstelcodes: {} };
  let teller = 0;
  function nieuweSessie(basis, email, herstel) {
    const id = 's' + (++teller);
    const token = 'x.' + b64u({ iss: basis + '/auth/v1', sub: email, session_id: id, herstel: !!herstel }) + '.y';
    staat.projecten[basis].sessies.push({ id, email, token, herstel: !!herstel });
    return token;
  }
  function antwoord(status, body) { return { ok: status >= 200 && status < 300, status, json: async () => { if (body === undefined) throw new Error('leeg'); return body; } }; }
  async function fetchFn(adres, init) {
    const u = new URL(adres);
    const basis = u.origin;
    const kop = init.headers || {};
    const body = init.body ? JSON.parse(init.body) : undefined;
    staat.aanroepen.push({ methode: init.method, basis, pad: u.pathname, zoek: u.search, kop, body });
    if (o.onbereikbaar) throw new TypeError('Failed to fetch');
    const p = staat.projecten[basis];
    if (!p) return antwoord(404, { error_code: 'not_found', msg: 'onbekend project' });
    if (!kop.apikey) return antwoord(401, { error_code: 'no_api_key', msg: 'geen sleutel' });
    const sessieVan = () => { const t = String(kop.Authorization || '').replace(/^Bearer /, ''); return p.sessies.find((s) => s.token === t); };
    if (u.pathname === '/auth/v1/token' && u.searchParams.get('grant_type') === 'password') {
      const g = p.gebruikers[body.email];
      if (!g || g.wachtwoord !== body.password) return antwoord(400, { error_code: 'invalid_credentials', msg: 'Invalid login credentials' });
      return antwoord(200, { access_token: nieuweSessie(basis, body.email, false), refresh_token: 'r', user: { email: body.email } });
    }
    if (u.pathname === '/auth/v1/user' && init.method === 'PUT') {
      const s = sessieVan(); if (!s) return antwoord(401, { error_code: 'bad_jwt', msg: 'ongeldig' });
      const g = p.gebruikers[s.email];
      const vrij = s.herstel && o.herstelVrijVanHuidig;
      if (o.eisHuidig && !vrij) {
        if (body.current_password === undefined) return antwoord(400, { error_code: 'current_password_required', msg: 'Current password required' });
        if (body.current_password !== g.wachtwoord) return antwoord(400, { error_code: 'current_password_invalid', msg: 'Current password invalid' });
      }
      if (body.password === g.wachtwoord) return antwoord(422, { error_code: 'same_password', msg: 'same' });
      if (o.zwak.indexOf(body.password) >= 0 || body.password.length < 10) return antwoord(422, { error_code: 'weak_password', msg: 'weak' });
      g.wachtwoord = body.password;
      return antwoord(200, { email: s.email });
    }
    if (u.pathname === '/auth/v1/logout' && init.method === 'POST') {
      const s = sessieVan(); if (!s) return antwoord(401, { error_code: 'session_not_found', msg: 'geen sessie' });
      if (o.uitloggenKapot) return antwoord(500, { error_code: 'unexpected_failure', msg: 'kapot' });
      const bereik = u.searchParams.get('scope') || 'global';
      p.sessies = (bereik === 'global') ? p.sessies.filter((x) => x.email !== s.email) : p.sessies.filter((x) => x.id !== s.id);
      return antwoord(204, undefined);
    }
    if (u.pathname === '/auth/v1/recover' && init.method === 'POST') { return antwoord(200, {}); }
    if (u.pathname === '/auth/v1/verify' && init.method === 'POST') {
      const email = p.herstelcodes[body.token_hash];
      if (body.type !== 'recovery' || !email) return antwoord(403, { error_code: 'otp_expired', msg: 'Email link is invalid or has expired' });
      delete p.herstelcodes[body.token_hash];
      return antwoord(200, { access_token: nieuweSessie(basis, email, true) });
    }
    return antwoord(404, { error_code: 'not_found', msg: 'onbekende route' });
  }
  return { fetchFn, staat, nieuweSessie };
}
function vul(d) {
  d.staat.projecten[SUITE].gebruikers['gian@voorbeeld.test'] = { wachtwoord: 'OudWachtwoord1suite' };
  d.staat.projecten[VOORRAAD].gebruikers['adm@voorbeeld.test'] = { wachtwoord: 'OudWachtwoord1voorraad' };
  for (let i = 0; i < 3; i++) d.nieuweSessie(VOORRAAD, 'adm@voorbeeld.test', false);
  d.nieuweSessie(SUITE, 'gian@voorbeeld.test', false);
  d.staat.aanroepen.length = 0;
}
function laadKern() {
  const ctx = { URL, URLSearchParams, Buffer, AbortController, setTimeout, clearTimeout, console };
  vm.createContext(ctx);
  vm.runInContext(kern + '\nthis.K = { PROJECTEN, valideerNieuw, vertaal, leesTerugkeer, projectUitToken, stroomWijzigen, stroomHerstel, stroomHerstelmail, verzilverHash };', ctx);
  return ctx.K;
}

(async function main() {
  const K = laadKern();
  const PV = K.PROJECTEN.voorraad, PS = K.PROJECTEN.suite;
  check('de pagina kent precies twee projecten met de juiste adressen', Object.keys(K.PROJECTEN).length === 2 && PS.url === SUITE && PV.url === VOORRAAD);
  check('de sleutels zijn openbare sleutels', /^sb_publishable_/.test(PS.sleutel) && /^sb_publishable_/.test(PV.sleutel) && PS.sleutel !== PV.sleutel);
  check('geen geheime sleutel in het bestand', !/sb_secret_|service_role|eyJ[A-Za-z0-9_-]{20,}\./.test(html));
  check('geen script of opmaak van buiten', !/(src|href)=["']https?:/.test(html));

  console.log('1. wijzigen met het juiste huidige wachtwoord');
  let d = maakDienst(); vul(d);
  let uit = await K.stroomWijzigen(d.fetchFn, PV, 'adm@voorbeeld.test', 'OudWachtwoord1voorraad', 'NieuwWachtwoord2voorraad', 'NieuwWachtwoord2voorraad');
  check('gewijzigd en uitgelogd', uit.gewijzigd === true && uit.uitgelogd === true, JSON.stringify(uit.stappen));
  check('drie stappen, alle goed', uit.stappen.length === 3 && uit.stappen.every((s) => s.ok));
  check('het wachtwoord in de dienst is het nieuwe', d.staat.projecten[VOORRAAD].gebruikers['adm@voorbeeld.test'].wachtwoord === 'NieuwWachtwoord2voorraad');
  check('alle sessies van het account zijn weg (3 oude en die van de pagina)', d.staat.projecten[VOORRAAD].sessies.length === 0);
  check('volgorde: inloggen, wijzigen, overal uitloggen', d.staat.aanroepen.map((a) => a.pad + a.zoek).join(' | ') === '/auth/v1/token?grant_type=password | /auth/v1/user | /auth/v1/logout?scope=global');
  check('het huidige wachtwoord gaat mee bij het wijzigen', d.staat.aanroepen[1].body.current_password === 'OudWachtwoord1voorraad');
  check('geen aanroep naar het andere project', d.staat.aanroepen.every((a) => a.basis === VOORRAAD));
  check('het andere project is ongemoeid', d.staat.projecten[SUITE].sessies.length === 1 && d.staat.projecten[SUITE].gebruikers['gian@voorbeeld.test'].wachtwoord === 'OudWachtwoord1suite');
  check('geen wachtwoord in een adres', d.staat.aanroepen.every((a) => !/Wachtwoord/.test(a.pad + a.zoek)));
  check('elke aanroep draagt de openbare sleutel van voorraad', d.staat.aanroepen.every((a) => a.kop.apikey === PV.sleutel));

  console.log('2. fout huidig wachtwoord');
  d = maakDienst(); vul(d);
  uit = await K.stroomWijzigen(d.fetchFn, PV, 'adm@voorbeeld.test', 'FoutWachtwoord9', 'NieuwWachtwoord2voorraad', 'NieuwWachtwoord2voorraad');
  check('niet gewijzigd', uit.gewijzigd === false && /klopt niet/.test(uit.stappen[0].tekst) && /niets gewijzigd/.test(uit.stappen[0].tekst));
  check('alleen de inlogpoging is verstuurd', d.staat.aanroepen.length === 1);
  check('wachtwoord en sessies ongemoeid', d.staat.projecten[VOORRAAD].gebruikers['adm@voorbeeld.test'].wachtwoord === 'OudWachtwoord1voorraad' && d.staat.projecten[VOORRAAD].sessies.length === 3);

  console.log('3. controles in de browser, zonder aanroep');
  const gevallen = [
    ['te kort', 'Kort1', 'Kort1', /10 tekens/], ['ongelijk', 'NieuwWachtwoord2a', 'NieuwWachtwoord2b', /niet gelijk/],
    ['zonder cijfer', 'AlleenLettersHier', 'AlleenLettersHier', /cijfer/], ['zonder letter', '12345678901234', '12345678901234', /letter/],
    ['gelijk aan huidig', 'OudWachtwoord1voorraad', 'OudWachtwoord1voorraad', /anders zijn dan het huidige/], ['leeg', '', '', /twee keer/]
  ];
  for (const g of gevallen) {
    d = maakDienst(); vul(d);
    uit = await K.stroomWijzigen(d.fetchFn, PV, 'adm@voorbeeld.test', 'OudWachtwoord1voorraad', g[1], g[2]);
    check(g[0] + ': geweigerd zonder aanroep', uit.gewijzigd === false && g[3].test(uit.stappen[0].tekst) && d.staat.aanroepen.length === 0, uit.stappen[0].tekst);
  }
  d = maakDienst(); vul(d);
  uit = await K.stroomWijzigen(d.fetchFn, PV, '', '', 'NieuwWachtwoord2voorraad', 'NieuwWachtwoord2voorraad');
  check('zonder e-mailadres of huidig wachtwoord: geen aanroep', uit.gewijzigd === false && d.staat.aanroepen.length === 0);

  console.log('4. inlogdienst onbereikbaar');
  d = maakDienst({ onbereikbaar: true }); vul(d);
  uit = await K.stroomWijzigen(d.fetchFn, PV, 'adm@voorbeeld.test', 'OudWachtwoord1voorraad', 'NieuwWachtwoord2voorraad', 'NieuwWachtwoord2voorraad');
  check('nette melding, niets gewijzigd', uit.gewijzigd === false && /Geen verbinding/.test(uit.stappen[0].tekst));

  console.log('5. de server weigert het nieuwe wachtwoord');
  d = maakDienst({ zwak: ['GelektWachtwoord1'] }); vul(d);
  uit = await K.stroomWijzigen(d.fetchFn, PV, 'adm@voorbeeld.test', 'OudWachtwoord1voorraad', 'GelektWachtwoord1', 'GelektWachtwoord1');
  check('niet gewijzigd, met uitleg', uit.gewijzigd === false && /te zwak|gelekte/.test(uit.stappen[1].tekst));
  check('de toestellen blijven ingelogd (alleen de paginasessie weg)', d.staat.projecten[VOORRAAD].sessies.length === 3);
  check('er is alleen plaatselijk uitgelogd', d.staat.aanroepen[2].zoek === '?scope=local');

  console.log('6. wijzigen lukt, overal uitloggen niet');
  d = maakDienst({ uitloggenKapot: true }); vul(d);
  uit = await K.stroomWijzigen(d.fetchFn, PV, 'adm@voorbeeld.test', 'OudWachtwoord1voorraad', 'NieuwWachtwoord2voorraad', 'NieuwWachtwoord2voorraad');
  check('eerlijk gemeld: gewijzigd maar niet uitgelogd', uit.gewijzigd === true && uit.uitgelogd === false && /uitloggen is niet gelukt/.test(uit.stappen[2].tekst));

  console.log('7. terugkeer uit de herstelmail, toegangsbewijs in het adres');
  d = maakDienst(); vul(d);
  let tok = d.nieuweSessie(VOORRAAD, 'adm@voorbeeld.test', true);
  let t = K.leesTerugkeer('https://voorbeeld.test/wachtwoord.html#access_token=' + tok + '&refresh_token=r&type=recovery');
  check('herkend als herstel voor voorraad', t.soort === 'token' && t.project === 'voorraad' && t.token === tok);
  uit = await K.stroomHerstel(d.fetchFn, PV, tok, 'NieuwWachtwoord3voorraad', 'NieuwWachtwoord3voorraad');
  check('nieuw wachtwoord gezet en overal uitgelogd', uit.gewijzigd && uit.uitgelogd && d.staat.projecten[VOORRAAD].gebruikers['adm@voorbeeld.test'].wachtwoord === 'NieuwWachtwoord3voorraad' && d.staat.projecten[VOORRAAD].sessies.length === 0);
  check('bij herstel gaat er geen huidig wachtwoord mee', d.staat.aanroepen[0].body.current_password === undefined);

  console.log('8. de server eist ook bij herstel het huidige wachtwoord (open vraag 1 uit het ontwerp)');
  d = maakDienst({ herstelVrijVanHuidig: false }); vul(d);
  tok = d.nieuweSessie(SUITE, 'gian@voorbeeld.test', true);
  uit = await K.stroomHerstel(d.fetchFn, PS, tok, 'NieuwWachtwoord3suite', 'NieuwWachtwoord3suite');
  check('niet gewijzigd, met de uitleg wat er dan moet gebeuren', uit.gewijzigd === false && uit.code === 'current_password_required' && /tijdelijk uit/.test(uit.stappen[0].tekst));
  check('wachtwoord ongemoeid', d.staat.projecten[SUITE].gebruikers['gian@voorbeeld.test'].wachtwoord === 'OudWachtwoord1suite');

  console.log('9. terugkeer met een nog te verzilveren code');
  d = maakDienst(); vul(d);
  d.staat.projecten[VOORRAAD].herstelcodes['hashvoorraad123'] = 'adm@voorbeeld.test';
  t = K.leesTerugkeer('https://voorbeeld.test/wachtwoord.html?token_hash=hashvoorraad123&type=recovery');
  check('herkend als code', t.soort === 'hash' && t.hash === 'hashvoorraad123');
  let v = await K.verzilverHash(d.fetchFn, t.hash);
  check('het juiste project gevonden', v.ok && v.project === 'voorraad');
  v = await K.verzilverHash(d.fetchFn, 'bestaatniet');
  check('onbekende code: geweigerd', v.ok === false && /verlopen/.test(K.vertaal(v.fout)));

  console.log('10. andere vormen van terugkeer');
  t = K.leesTerugkeer('https://voorbeeld.test/wachtwoord.html#error=access_denied&error_code=otp_expired&error_description=Email+link+is+invalid');
  check('verlopen link: fout met nette melding', t.soort === 'fout' && /verlopen/.test(K.vertaal({ code: t.code, status: 0 })));
  t = K.leesTerugkeer('https://voorbeeld.test/wachtwoord.html#access_token=' + d.nieuweSessie(SUITE, 'gian@voorbeeld.test', false) + '&type=magiclink');
  check('een gewone inloglink telt niet als herstel', t.soort === 'geen');
  t = K.leesTerugkeer('https://voorbeeld.test/wachtwoord.html');
  check('gewoon openen: niets', t.soort === 'geen');
  t = K.leesTerugkeer('https://voorbeeld.test/wachtwoord.html?code=abc');
  check('codevorm die de pagina niet afhandelt: herkend', t.soort === 'code');
  check('toegangsbewijs van een vreemd project: geen project', K.projectUitToken('x.' + b64u({ iss: 'https://kwaad.voorbeeld.test/auth/v1' }) + '.y') === null);
  check('adres dat op het echte lijkt: geen project', K.projectUitToken('x.' + b64u({ iss: SUITE + '.kwaad.test/auth/v1' }) + '.y') === null);
  check('onleesbaar toegangsbewijs: geen project', K.projectUitToken('rommel') === null);

  console.log('11. herstelmail aanvragen');
  d = maakDienst(); vul(d);
  uit = await K.stroomHerstelmail(d.fetchFn, PS, 'gian@voorbeeld.test', 'https://voorbeeld.test/wachtwoord.html');
  check('verstuurd naar de suite, met het terugadres en zonder toegangsbewijs', uit.verstuurd && d.staat.aanroepen.length === 1 && d.staat.aanroepen[0].basis === SUITE && d.staat.aanroepen[0].zoek === '?redirect_to=' + encodeURIComponent('https://voorbeeld.test/wachtwoord.html') && !d.staat.aanroepen[0].kop.Authorization);
  check('de melding verraadt niet of het adres bestaat', /Als dit adres bij een account hoort/.test(uit.stappen[0].tekst));
  uit = await K.stroomHerstelmail(d.fetchFn, PS, '', 'https://voorbeeld.test/wachtwoord.html');
  check('zonder adres: geen aanroep', uit.verstuurd === false && d.staat.aanroepen.length === 1);

  // ---- schermproef met jsdom (wordt overgeslagen als jsdom ontbreekt) -------------------
  let JSDOM = null;
  try { JSDOM = require('jsdom').JSDOM; } catch (_) { console.log('12-14. schermproef OVERGESLAGEN: jsdom is niet geinstalleerd'); }
  if (JSDOM) {
    const wacht = (ms) => new Promise((r) => setTimeout(r, ms));
    function open(adres, dienst) {
      const dom = new JSDOM(html, { url: adres, runScripts: 'dangerously', beforeParse(w) { w.fetch = (a, i) => dienst.fetchFn(a, i); } });
      return dom.window;
    }
    const zichtbaar = (w, id) => !w.document.getElementById(id).classList.contains('verborgen');
    const stuur = (w, id) => w.document.getElementById(id).dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
    const regels = (w, id) => Array.from(w.document.querySelectorAll('#' + id + ' li')).map((li) => li.className + ':' + li.textContent);

    console.log('12. scherm: wijzigen');
    d = maakDienst(); vul(d);
    let w = open('https://voorbeeld.test/wachtwoord.html', d);
    check('bij openen staat alleen de projectkeuze', !zichtbaar(w, 'kaartWijzigen') && !zichtbaar(w, 'kaartVergeten') && !zichtbaar(w, 'kaartHerstel'));
    check('het versienummer staat op het scherm', w.document.getElementById('versie').textContent === 'v0.1.1');
    const radio = w.document.querySelector('input[name=project][value=voorraad]');
    radio.checked = true; radio.dispatchEvent(new w.Event('change', { bubbles: true }));
    check('na kiezen: banner en formulier', /Voorraad/.test(w.document.getElementById('banner').textContent) && zichtbaar(w, 'kaartWijzigen'));
    w.document.getElementById('wEmail').value = ' adm@voorbeeld.test ';
    w.document.getElementById('wHuidig').value = 'OudWachtwoord1voorraad';
    w.document.getElementById('wNieuw1').value = 'NieuwWachtwoord2voorraad';
    w.document.getElementById('wNieuw2').value = 'NieuwWachtwoord2voorraad';
    stuur(w, 'formWijzigen'); await wacht(60);
    let r = regels(w, 'wStappen');
    check('drie groene regels', r.length === 3 && r.every((x) => x.indexOf('ok:') === 0), r.join(' / '));
    check('de wachtwoordvelden zijn leeggemaakt', ['wHuidig', 'wNieuw1', 'wNieuw2'].every((id) => w.document.getElementById(id).value === ''));
    check('het wachtwoord is gewijzigd in de dienst', d.staat.projecten[VOORRAAD].gebruikers['adm@voorbeeld.test'].wachtwoord === 'NieuwWachtwoord2voorraad');
    check('de pagina bewaart niets in de browser', w.localStorage.length === 0 && w.sessionStorage.length === 0);
    // v0.1.1: de teksten zeggen welk account wijzigt en wat 'overal uitgelogd' betekent
    check('v0.1.1: regel 1 en 2 noemen het adres van het account', /adm@voorbeeld\.test/.test(r[0]) && /ingesteld voor adm@voorbeeld\.test/.test(r[1]), r.join(' / '));
    check('v0.1.1: regel 3 zegt dat een open toestel nog korte tijd kan werken', /korte tijd/.test(r[2]) && /opnieuw in te loggen/.test(r[2]), r[2]);
    check('v0.1.1: bij Voorraad geen uitleg over meerdere accounts', !/meerdere accounts/.test(w.document.getElementById('bannerUitleg').textContent));
    {
      const w2 = open('https://voorbeeld.test/wachtwoord.html', maakDienst());
      const rs = w2.document.querySelector('input[name=project][value=suite]');
      rs.checked = true; rs.dispatchEvent(new w2.Event('change', { bubbles: true }));
      const t = w2.document.getElementById('bannerUitleg').textContent;
      check('v0.1.1: bij Suite staat dat er meerdere accounts zijn en dat het adres bepaalt', /meerdere accounts/.test(t) && /e-mailadres dat je invult/.test(t), t);
      check('v0.1.1: de uitleg onder het formulier noemt het open toestel', /korte tijd/.test(w2.document.getElementById('formWijzigen').textContent) && /korte tijd/.test(w2.document.getElementById('formHerstel').textContent));
    }
    w.close();

    console.log('13. scherm: terugkeer uit de herstelmail');
    d = maakDienst(); vul(d);
    tok = d.nieuweSessie(SUITE, 'gian@voorbeeld.test', true);
    w = open('https://voorbeeld.test/wachtwoord.html#access_token=' + tok + '&refresh_token=r&type=recovery', d);
    await wacht(30);
    check('de gegevens uit de link staan niet meer in de adresbalk', w.location.hash === '' && w.location.search === '');
    check('alleen het herstelformulier is zichtbaar, voor de suite', zichtbaar(w, 'kaartHerstel') && !zichtbaar(w, 'kaartWijzigen') && /Suite/.test(w.document.getElementById('banner').textContent));
    check('de projectkeuze staat vast', Array.from(w.document.querySelectorAll('input[name=project]')).every((x) => x.disabled));
    w.document.getElementById('hNieuw1').value = 'NieuwWachtwoord3suite';
    w.document.getElementById('hNieuw2').value = 'NieuwWachtwoord3suite';
    stuur(w, 'formHerstel'); await wacht(60);
    r = regels(w, 'hStappen');
    check('twee groene regels en de knop staat op Klaar', r.length === 2 && r.every((x) => x.indexOf('ok:') === 0) && w.document.getElementById('hKnop').disabled, r.join(' / '));
    check('het wachtwoord van de suite is gewijzigd, voorraad niet', d.staat.projecten[SUITE].gebruikers['gian@voorbeeld.test'].wachtwoord === 'NieuwWachtwoord3suite' && d.staat.projecten[VOORRAAD].gebruikers['adm@voorbeeld.test'].wachtwoord === 'OudWachtwoord1voorraad');
    stuur(w, 'formHerstel'); await wacht(30);
    check('een tweede keer versturen doet niets', d.staat.aanroepen.filter((a) => a.pad === '/auth/v1/user').length === 1);
    w.close();

    console.log('14. scherm: verlopen link en herstelmail');
    d = maakDienst(); vul(d);
    w = open('https://voorbeeld.test/wachtwoord.html#error=access_denied&error_code=otp_expired', d);
    await wacht(30);
    r = regels(w, 'hStappen');
    check('verlopen link: rode melding, knop uit', r.length === 1 && r[0].indexOf('fout:') === 0 && /verlopen/.test(r[0]) && w.document.getElementById('hKnop').disabled);
    w.close();
    w = open('https://voorbeeld.test/wachtwoord.html', d);
    const rs = w.document.querySelector('input[name=project][value=suite]');
    rs.checked = true; rs.dispatchEvent(new w.Event('change', { bubbles: true }));
    w.document.getElementById('wEmail').value = 'gian@voorbeeld.test';
    w.document.getElementById('naarVergeten').click();
    check('het adres gaat mee naar het vergeten-scherm', zichtbaar(w, 'kaartVergeten') && w.document.getElementById('vEmail').value === 'gian@voorbeeld.test');
    stuur(w, 'formVergeten'); await wacht(60);
    const laatste = d.staat.aanroepen[d.staat.aanroepen.length - 1];
    check('herstelmail aangevraagd met het adres van deze pagina als terugadres', laatste.pad === '/auth/v1/recover' && laatste.zoek === '?redirect_to=' + encodeURIComponent('https://voorbeeld.test/wachtwoord.html'));
    w.close();
  }

  console.log('\nUitkomst: ' + goed + ' goed, ' + fout + ' mislukt');
  process.exit(fout ? 1 : 0);
})().catch((e) => { console.error('Proef afgebroken:', e); process.exit(2); });
