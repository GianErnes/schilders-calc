# test_klanttekst_v4.138.0.py — Werkzaamheden in de offerte uit de calculatie (klantzin per bewerking)
# Opvolger van test_klanttekst_v4.134.1.py: sinds v4.138.0 staat de inleidende zin vanzelf boven het
# blok "Uit de calculatie". De test van v4.134.1 verwacht het document zonder die zin en hoort dus
# niet meer bij de live versie. De oude versie die ernaast draait is hier v4.137.0.
#
# Draait de ECHTE index.html in Chrome/Chromium (Playwright). Niets gaat naar buiten: de pagina,
# de bibliotheken en elke aanroep van Supabase worden hier onderschept en beantwoord.
# De vorige versie (v4.134.0) draait ernaast om te bewijzen dat een offerte zonder het blok
# "Uit de calculatie" letter voor letter gelijk blijft, en dat mét het blok alleen het kopje verschilt.
#
# Gebruik: python3 test_klanttekst_v4.138.0.py <nieuw index.html v4.138.0> <oud index.html v4.137.0> <map met bibliotheken>
#   (eenmalig in die map: npm install @supabase/supabase-js@2 pdfmake@0.2.20 pdf-lib@1.17.1; pdftotext voor de PDF)
import sys, json, base64, re, subprocess, tempfile, datetime, os
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright

NIEUW, OUD, LIBS = sys.argv[1], sys.argv[2], sys.argv[3]
ROOT = 'https://gianernes.github.io/schilders-calc/'
SB = 'https://gjcjpigirqbpkjkymbio.supabase.co'
CALC = '__uit_calculatie__'
ZIN = 'Hieronder leest u per onderdeel welke werkzaamheden in onze prijs zijn opgenomen.'
ZIN_DIV = '<div class="off-tekst">' + ZIN + '</div>'

uitslag = []
def check(naam, ok, detail=''):
    uitslag.append((naam, bool(ok), detail))
    print(('GOED  ' if ok else 'FOUT  ') + naam + ((' — ' + str(detail)[:900]) if (detail != '' and not ok) else ''))

def lees(p, mode='r'):
    with open(p, mode, **({} if 'b' in mode else {'encoding': 'utf-8'})) as f:
        return f.read()

LIBMAP = {
    'supabase-js': os.path.join(LIBS, 'node_modules/@supabase/supabase-js/dist/umd/supabase.js'),
    'pdfmake.min.js': os.path.join(LIBS, 'node_modules/pdfmake/build/pdfmake.min.js'),
    'vfs_fonts.js': os.path.join(LIBS, 'node_modules/pdfmake/build/vfs_fonts.js'),
    'pdf-lib': os.path.join(LIBS, 'node_modules/pdf-lib/dist/pdf-lib.min.js'),
}

class Nep:
    """Antwoordt op alles wat de app aan Supabase vraagt en schrijft op wat er geschreven wordt."""
    def __init__(self):
        self.schrijf = []        # (methode, tabel, query, body)
        self.lees = []
        self.buiten = []         # alles wat niet onderschept hoorde te worden
        self.bewerkingen = []    # rijen voor GET bewerkingen
        self.fout_kolom = False  # de klantzin-kolommen ontbreken in de database
        self.uploads = []        # (pad, bytes)
        self.cfg = None          # offerte_config zoals die in de database staat
    def handel(self, route):
        req = route.request
        u = urlparse(req.url)
        pad, m = u.path, req.method
        def js(body, status=200):
            route.fulfill(status=status, content_type='application/json', body=json.dumps(body),
                          headers={'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*'})
        if m == 'OPTIONS': return js({})
        if pad.startswith('/auth/'): return js({}, 200)
        if pad.startswith('/storage/'):
            if m in ('POST', 'PUT'): self.uploads.append((pad, req.post_data_buffer or b''))
            return js({'Key': pad})
        if pad.startswith('/functions/'): return js({'ok': True})
        if pad.startswith('/rest/v1/'):
            tabel = pad[len('/rest/v1/'):]
            if m == 'GET':
                self.lees.append((tabel, u.query))
                if tabel == 'bewerkingen': return js(self.bewerkingen)
                if tabel == 'calculaties' and self.cfg is not None:
                    rij = {'offerte_config': self.cfg}
                    return js(rij if 'vnd.pgrst.object' in (req.headers.get('accept') or '') else [rij])
                return js([])
            self.schrijf.append((m, tabel, u.query, req.post_data))
            if tabel == 'bewerkingen' and self.fout_kolom and 'klantzin' in (req.post_data or ''):
                return js({'message': 'column "klantzin" of relation "bewerkingen" does not exist', 'code': '42703'}, 400)
            if tabel == 'bewerkingen' and m == 'POST':
                rij = json.loads(req.post_data); rij = rij[0] if isinstance(rij, list) else rij
                rij = dict(rij); rij['id'] = 'nieuw-%d' % len(self.schrijf)
                return js([rij], 201)
            return js([], 201 if m == 'POST' else 200)
        return js({})

def start(browser, html_pad, nu='2026-12-11T12:00:00'):
    ctx = browser.new_context(timezone_id='Europe/Amsterdam', locale='nl-NL')
    page = ctx.new_page()
    nep = Nep()
    html = lees(html_pad)
    def cdn(route):
        url = route.request.url
        for sleutel, pad in LIBMAP.items():
            if sleutel in url:
                return route.fulfill(status=200, content_type='application/javascript', body=lees(pad))
        return route.fulfill(status=200, content_type='application/javascript', body='/* niet nodig in de test */')
    def rest(route):
        url = route.request.url
        if url.startswith(ROOT):
            if url.split('?')[0] in (ROOT, ROOT + 'index.html'):
                return route.fulfill(status=200, content_type='text/html; charset=utf-8', body=html)
            return route.fulfill(status=404, body='')
        if url.startswith('https://cdn.jsdelivr.net/'): return cdn(route)
        if url.startswith(SB): return nep.handel(route)
        nep.buiten.append(url)
        return route.fulfill(status=204, body='')
    page.route('**/*', rest)
    fouten = []
    page.on('pageerror', lambda e: fouten.append(str(e)))
    page.clock.set_fixed_time(datetime.datetime.fromisoformat(nu))
    page.goto(ROOT)
    page.wait_for_function('typeof _offCfg === "function" && typeof pdfMake !== "undefined"')
    return ctx, page, nep, fouten

# ---- De proefbibliotheek en een proefcalculatie. Werkt ook in de oude versie (die kent de klantvelden niet). ----
BIB = """
  const B = (id, naam, vol, wn, dekt, ond) => ({ id: id, naam: naam, eenheid: 'm²', minuten: 6, ondergrondId: ond || 'ond1', materiaalId: '', verbruik: 0, volgorde: 0, bron: 'eigen', klantVol: vol || '', klantWn: wn || '', klantDekt: dekt || '' });
  data.ondergronden = [{ id: 'ond0', naam: 'Algemeen', volgorde: 0, locatie: 'beide' }, { id: 'ond1', naam: 'Hout binnen', volgorde: 1, locatie: 'binnen' }];
  data.bewerkingen = [
    B('rein', 'Reinigen', 'Wij reinigen de ondergrond.', 'reinigen wij de ondergrond', '', 'ond0'),
    B('msch', 'Machinaal schuren', 'Wij schuren het houtwerk machinaal.', 'schuren wij het houtwerk machinaal'),
    B('schu', 'Schuren', 'Wij schuren het houtwerk.', 'schuren wij het houtwerk'),
    B('plam', 'Plaatselijk plamuren', 'Wij plamuren beschadigingen en schuren deze glad.', 'plamuren wij beschadigingen en schuren wij deze glad', 'spla'),
    B('spla', 'Schuren plamuur', '', ''),
    B('gron', 'Gronden incl. licht schuren', 'Wij brengen een grondlaag aan.', 'brengen wij een grondlaag aan'),
    B('afla', 'Aflakken incl licht schuren', 'Wij lakken het houtwerk af.', 'lakken wij het houtwerk af'),
    B('muur', 'Muurverf aanbrengen gladde ondergrond', 'Wij brengen een laag muurverf aan.', 'brengen wij een laag muurverf aan'),
    B('roes', 'Schrapen, ontroesten', 'Wij verwijderen loszittende verf en roest.', 'verwijderen wij loszittende verf en roest'),
    B('smet', 'Schuren metaal', 'Wij schuren het metaal.', 'schuren wij het metaal'),
    B('geen', 'INTERNE NAAM ZONDER ZIN', '', ''),
    B('half', 'Alleen de volledige zin', 'Wij doen iets bijzonders.', ''),
    B('pass', 'Lijdende vorm', 'De ondergrond wordt ontvet.', 'ontvetten wij de ondergrond'),
    B('stuc', 'Repareren stucwerk', 'Wij herstellen beschadigingen in het stucwerk.', 'herstellen wij beschadigingen in het stucwerk'),
    B('kit', 'Kitvoeg vernieuwen', 'Wij vernieuwen de kitvoegen.', 'vernieuwen wij de kitvoegen')
  ];
  const S = (id, pct) => { const b = data.bewerkingen.find(x => x.id === id); return { bewerkingId: id, bewerkingNaam: b ? b.naam : id, bewerkingEenheid: 'm²', minuten: 6, percentage: pct }; };
  const R = (id, naam, stappen, extra) => Object.assign({ id: id, naam: naam, actief: true, hoeveelheid: 10, toeslag: 0, systeemNaam: 'Proefsysteem', systeemEenheid: 'm²', stappen: stappen.map(x => S(x[0], x[1])) }, extra || {});
"""
PLINT = "[['rein',100],['msch',100],['plam',25],['spla',25],['gron',25],['afla',100]]"
PLINT_TEKST = 'Wij reinigen de ondergrond en schuren het houtwerk machinaal. Waar nodig plamuren wij beschadigingen, schuren wij deze glad en brengen wij een grondlaag aan. Wij lakken het houtwerk af.'
MUUR2 = "[['rein',100],['stuc',10],['muur',100],['muur',100]]"
MUUR2_TEKST = 'Wij reinigen de ondergrond. Waar nodig herstellen wij beschadigingen in het stucwerk. Wij brengen twee lagen muurverf aan.'

OPZET = """(o) => {
  o = o || {};
""" + BIB + """
  const c = _newCalcObj('Proef | Binnenwerk');
  c.__loaded = true; c.klant = 'Jansen'; c.status = 'concept';
  const hg = c.hoofdgroepen[0]; hg.naam = 'Binnen';
  const od1 = hg.onderdelen[0]; od1.naam = 'Woonkamer';
  od1.regels.push(R('r1', 'Plinten', """ + PLINT + """));
  if (o.tweede !== false) {
    const od2 = JSON.parse(JSON.stringify(od1)); od2.id = 'od2'; od2.naam = 'Hal '; od2.regels = [R('r2', 'Plinten ', """ + PLINT + """)];
    hg.onderdelen.push(od2);
  }
  if (o.optie) {
    od1.regels.push(R('r9', 'Plafond', """ + MUUR2 + """, { actief: (o.optie === 'aan'), optieId: 'o1' }));
  }
  data.offerteTeksten = [
    { id: 'w1', sectie: 'werkzaamheden', naam: 'Houtwerk dekkend', inhoud: '- Houtwerk dekkend; reinigen, schuren en aflakken.', volgorde: 10, std_consument: true },
    { id: 'w2', sectie: 'werkzaamheden', naam: 'Houtrotreparatie', inhoud: '- Houtrotreparatie volgens het Repair Care systeem.', volgorde: 20 },
    { id: 'o1', sectie: 'onderdelen', naam: 'Binnen', inhoud: 'Binnen:\\n- Plinten', volgorde: 10, std_consument: true }
  ];
  data.calculaties = [c]; data.activeCalcId = c.id;
  const cfg = _offCfg();
  cfg.offertedatum = '2026-12-11'; cfg.geldigTot = '2027-01-01'; cfg.offerteNummerVrij = '260999'; cfg.email = 'klant@voorbeeld.nl';
  if (o.optie) cfg.opties = [{ id: 'o1', soort: 'erbij', titel: 'Plafond', klanttekst: 'Het plafond erbij' }];
  if (o.calc) cfg.secties.werkzaamheden = { aan: true, blokken: [{ variantId: '""" + CALC + """', tekst: null }] };
  return c.id;
}"""

def pdftekst(b):
    with tempfile.NamedTemporaryFile(suffix='.pdf', delete=False) as f:
        f.write(b); p = f.name
    t = subprocess.run(['pdftotext', '-layout', p, '-'], capture_output=True, text=True).stdout
    return re.sub(r'\s+', ' ', t)

DOC = """async () => {
  const html = _bouwOfferteDocHtml();
  const dd = _bouwOfferteDocDef();
  const pdf = await new Promise((ok, nee) => { try { pdfMake.createPdf(dd).getBase64(b => ok(b)); } catch (e) { nee(e); } });
  return { html: html, dd: JSON.stringify(dd.content), pdf: pdf };
}"""
# De samensteller op losse stappen, met de proefbibliotheek
ALINEA = """(stappen) => {
""" + BIB + """
  const perId = new Map(), gedekt = new Set();
  data.bewerkingen.forEach(b => { perId.set(b.id, { id: b.id, naam: b.naam, vol: b.klantVol, wn: b.klantWn, dekt: b.klantDekt }); if (b.klantDekt) gedekt.add(b.klantDekt); });
  const res = _wkcRegel({ stappen: stappen.map(x => x[0] === null ? { bewerkingNaam: 'WEG UIT DE BIBLIOTHEEK', percentage: x[1] } : S(x[0], x[1])) }, { perId: perId, gedekt: gedekt });
  return res;
}"""
def alinea(pg, stappen): return pg.evaluate(ALINEA, stappen)
WERK = "() => { const b = document.getElementById('offerteBlokBody'); const d = [...b.querySelectorAll('details')].find(x => x.querySelector('summary strong').textContent === 'Werkzaamheden'); return d; }"
WERKSTAND = """() => {
  const d = (""" + WERK + """)();
  const ta = [...d.querySelectorAll('textarea')];
  return { n: ta.length, tekst: ta.map(t => t.value), rows: ta.map(t => t.rows), aangepast: d.innerText.includes('aangepast'), knop: [...d.querySelectorAll('button')].map(b => b.textContent.trim()),
           opties: [...d.querySelectorAll('select')].map(s => [...s.options].map(o => [o.value, o.selected, o.disabled])), verouderd: !!d.querySelector('.wkc-verouderd'), meld: d.querySelector('.wkc-meldingen') ? d.querySelector('.wkc-meldingen').innerText : '',
           info: d.innerText, toast: (document.getElementById('_toast') && document.getElementById('_toast').style.opacity === '1') ? document.getElementById('_toast').textContent : '' };
}"""
TYP = """(a) => { const d = (""" + WERK + """)(); const t = d.querySelectorAll('textarea')[a.i]; t.value = a.v; t.dispatchEvent(new Event('change', { bubbles: true })); }"""
KIES = """(a) => { const d = (""" + WERK + """)(); const s = d.querySelectorAll('select')[a.i]; s.value = a.v; s.dispatchEvent(new Event('change', { bubbles: true })); }"""
CTL = "() => _controleerVerzamel().filter(x => /Werkzaamheden|uit de calculatie/.test(x.t))"

with sync_playwright() as p:
    try: b = p.chromium.launch()
    except Exception: b = p.chromium.launch(channel='chrome')

    # ============ A. Zonder het blok blijft alles gelijk aan v4.134.0 ============
    print('\n— A. Zonder het blok: gelijk aan de oude versie —')
    ctxN, pN, nepN, foutN = start(b, NIEUW)
    ctxO, pO, nepO, foutO = start(b, OUD)
    check('A1 nieuwe versie laadt zonder scriptfout', not foutN, foutN)
    check('A2 versie is v4.138.0, de oude v4.137.0', pN.evaluate('APP_VERSION') == 'v4.138.0' and pO.evaluate('APP_VERSION') == 'v4.137.0')
    for naam, optie in (('zonder opties', None), ('met een optie', 'uit')):
        pN.evaluate(OPZET, {'optie': optie}); pO.evaluate(OPZET, {'optie': optie})
        dN = pN.evaluate(DOC); dO = pO.evaluate(DOC)
        check('A3 HTML-document gelijk aan oud (' + naam + ')', dN['html'] == dO['html'] and len(dN['html']) > 2000)
        check('A4 PDF-opbouw gelijk aan oud (' + naam + ')', dN['dd'] == dO['dd'])
        check('A5 PDF-tekst gelijk aan oud (' + naam + ')', pdftekst(base64.b64decode(dN['pdf'])) == pdftekst(base64.b64decode(dO['pdf'])))
        check('A6 de bibliotheektekst staat erin, geen samengestelde zin (' + naam + ')', 'Houtwerk dekkend; reinigen, schuren en aflakken.' in dN['html'] and 'Wij reinigen' not in dN['html'])
        pN.evaluate('() => renderOfferteBlok()'); pO.evaluate('() => renderOfferteBlok()')
        hN = pN.evaluate("document.getElementById('offerteBlokBody').innerHTML"); hO = pO.evaluate("document.getElementById('offerteBlokBody').innerHTML")
        optie_html = '<option value="' + CALC + '">⚙ Uit de calculatie (samengesteld)</option>'
        check('A7 Offerte-blok gelijk aan oud; de keuze Uit de calculatie staat één keer in de lijst van Werkzaamheden (' + naam + ')', hN == hO and hN.count(optie_html) == 1, (hN.count(optie_html), len(hN), len(hO)))
        pN.evaluate('() => openOffertePreview()'); pO.evaluate('() => openOffertePreview()')
        check('A8 voorbeeld gelijk aan oud (' + naam + ')', pN.evaluate("document.getElementById('offPreviewBody').innerHTML") == pO.evaluate("document.getElementById('offPreviewBody').innerHTML"))
        check('A9 controle gelijk aan oud (' + naam + ')', pN.evaluate('() => JSON.stringify(_controleerVerzamel())') == pO.evaluate('() => JSON.stringify(_controleerVerzamel())'))
        check('A10 leescontrole en Craft-tekst gelijk aan oud (' + naam + ')', pN.evaluate("() => JSON.stringify(_leescontroleVerzamel()) + _craftSectieTekst(_offCfg(), 'werkzaamheden')") == pO.evaluate("() => JSON.stringify(_leescontroleVerzamel()) + _craftSectieTekst(_offCfg(), 'werkzaamheden')"))
    check('A11 een nieuwe offerte heeft het blok niet (standaard uit)', pN.evaluate("() => _offCfg().secties.werkzaamheden.blokken.map(b => b.variantId).join()") == 'w1')
    # met het blok aan: tegenover v4.134.0 verschilt alleen het kopje
    pN.evaluate(OPZET, {'calc': True}); pO.evaluate(OPZET, {'calc': True})
    dN = pN.evaluate(DOC); dO = pO.evaluate(DOC)
    KOP_N = '<strong>Woonkamer en Hal: Plinten</strong>'
    check('A12 met het blok aan: het document verschilt van v4.137.0 alleen in de inleidende zin, direct boven het eerste kopje', dN['html'] != dO['html'] and dO['html'].count(ZIN) == 0 and dN['html'].count(ZIN) == 1 and dN['html'].count(ZIN_DIV + '<div class="off-tekst">' + KOP_N) == 1 and dN['html'].replace(ZIN_DIV, '', 1) == dO['html'] and not foutO, (dO['html'].count(ZIN), dN['html'].count(ZIN), foutO))
    tN = pdftekst(base64.b64decode(dN['pdf'])); tO = pdftekst(base64.b64decode(dO['pdf']))
    plat = lambda t: re.sub(r'\s+', ' ', t).strip()
    pZ = plat(tN).find(ZIN); pK = plat(tN).find('Welke werkzaamheden voeren wij uit?'); pP = plat(tN).find('Woonkamer en Hal: Plinten')
    check('A12b de PDF ook: de zin staat er één keer, tussen de kop en het eerste kopje, en verder is de tekst gelijk', plat(tN).count(ZIN) == 1 and plat(tO).count(ZIN) == 0 and 0 < pK < pZ < pP and plat(plat(tN).replace(ZIN, '', 1)) == plat(tO), (plat(tN).count(ZIN), pK, pZ, pP, len(plat(tN)), len(plat(tO))))
    EIGEN_A = "() => { _offCfg().secties.werkzaamheden.blokken[0].tekst = 'Eigen tekst van Gian.'; }"
    pN.evaluate(EIGEN_A); pO.evaluate(EIGEN_A)
    hN = pN.evaluate(DOC)['html']; hO = pO.evaluate(DOC)['html']
    check('A13 een met de hand aangepaste tekst: de zin staat erboven, verder letter voor letter gelijk aan v4.137.0', hN.count(ZIN_DIV + '<div class="off-tekst">Eigen tekst van Gian.') == 1 and hN.replace(ZIN_DIV, '', 1) == hO and 'Eigen tekst van Gian.' in hN and not foutO, foutO)
    ctxO.close()

    # ============ B. De samensteller, zin voor zin ============
    print('\n— B. De samensteller —')
    r = pN.evaluate("""() => ({
      rijg: [_wkcRijg([]), _wkcRijg(['a']), _wkcRijg(['a','b']), _wkcRijg(['a','b','c']), _wkcRijg(['a','b','c','d'])],
      verdeel: [1,2,3,4,5,6,7,8,9,10].map(n => _wkcVerdeel(Array.from({length:n}, (x,i) => i), 3).map(g => g.length).join('+')),
      heel: [4,7].map(n => _wkcVerdeel(Array.from({length:n}, (x,i) => i), 3).flat().join('')),
      lagen: [_wkcLagen('brengen een laag muurverf aan', 2), _wkcLagen('brengen een grondlaag aan', 2), _wkcLagen('brengen een voorlaklaag aan', 3), _wkcLagen('brengen een laag roestwerende grondverf aan', 4),
              _wkcLagen('schuren het houtwerk', 2), _wkcLagen('brengen een laag muurverf aan', 1), _wkcLagen('brengen een impregneerlaag aan', 7), _wkcLagen('brengen wij een laag coating aan', 3)],
      romp: [_wkcRomp('Wij schuren het houtwerk.'), _wkcRomp('wij  schuren het houtwerk'), _wkcRomp('De ondergrond wordt ontvet.'), _wkcRomp('Wijzer worden.')],
      deel: [_wkcDeel('schuren wij het houtwerk.'), _wkcDeel('Waar nodig schuren wij het houtwerk'), _wkcDeel('Schuren wij het houtwerk  ')]
    })""")
    check('B1 opsommen: a, a en b, a, b en c', r['rijg'] == ['', 'a', 'a en b', 'a, b en c', 'a, b, c en d'], r['rijg'])
    check('B2 hooguit drie per zin, zo gelijk mogelijk verdeeld', r['verdeel'] == ['1', '2', '3', '2+2', '3+2', '3+3', '3+2+2', '3+3+2', '3+3+3', '3+3+2+2'], r['verdeel'])
    check('B3 bij het verdelen blijft de volgorde en gaat niets verloren', r['heel'] == ['0123', '0123456'], r['heel'])
    check('B4 lagen: een laag wordt twee lagen, een grondlaag twee grondlagen', r['lagen'] == ['brengen twee lagen muurverf aan', 'brengen twee grondlagen aan', 'brengen drie voorlaklagen aan', 'brengen vier lagen roestwerende grondverf aan',
          'schuren het houtwerk (twee keer)', 'brengen een laag muurverf aan', 'brengen 7 impregneerlagen aan', 'brengen wij drie lagen coating aan'], r['lagen'])
    check('B5 romp van een zin: alleen als hij met Wij begint', r['romp'] == ['schuren het houtwerk', 'schuren het houtwerk', None, None], r['romp'])
    check('B6 waar-nodig-deel: zonder punt, zonder voorgezet Waar nodig, kleine letter', r['deel'] == ['schuren wij het houtwerk'] * 3, r['deel'])

    a = alinea(pN, json.loads(PLINT.replace("'", '"')))
    check('B7 het voorbeeld uit het ontwerp (Plint hoog)', a['tekst'] == PLINT_TEKST and not a['zonderZin'] and not a['hulpLos'], a)
    check('B8 geen percentage, geen procentteken, geen interne naam in de tekst', not re.search(r'\d|%|Plaatselijk|incl', a['tekst']), a['tekst'])
    a = alinea(pN, [['rein', 100], ['msch', 100], ['plam', 0], ['spla', 0], ['gron', 0], ['afla', 100]])
    check('B9 op 0 vervalt de zin', a['tekst'] == 'Wij reinigen de ondergrond, schuren het houtwerk machinaal en lakken het houtwerk af.' and not a['zonderZin'] and not a['hulpLos'], a)
    a = alinea(pN, [['rein', 110], ['schu', 120], ['afla', 100]])
    check('B10 110 en 120 zijn de volledige vorm', a['tekst'] == 'Wij reinigen de ondergrond, schuren het houtwerk en lakken het houtwerk af.', a)
    a = alinea(pN, [['rein', 99.9], ['schu', 0.5], ['afla', None]])
    check('B11 99,9 en 0,5 zijn waar nodig; een leeg percentage telt als 100', a['tekst'] == 'Waar nodig reinigen wij de ondergrond en schuren wij het houtwerk. Wij lakken het houtwerk af.', a)
    a = alinea(pN, [['rein', 100], ['gron', 100], ['gron', 100], ['afla', 100]])
    check('B12 twee keer gronden direct na elkaar: twee grondlagen', a['tekst'] == 'Wij reinigen de ondergrond, brengen twee grondlagen aan en lakken het houtwerk af.', a)
    a = alinea(pN, [['gron', 100], ['kit', 100], ['gron', 100], ['afla', 100]])
    check('B13 gronden, kitten, weer gronden: de volgorde blijft staan', a['tekst'] == 'Wij brengen een grondlaag aan en vernieuwen de kitvoegen. Wij brengen een grondlaag aan en lakken het houtwerk af.', a)
    a = alinea(pN, [['muur', 100], ['muur', 100], ['muur', 100]])
    check('B14 drie lagen', a['tekst'] == 'Wij brengen drie lagen muurverf aan.', a)
    a = alinea(pN, [['muur', 25], ['muur', 25]])
    check('B15 twee keer dezelfde laag op 25: waar nodig twee lagen', a['tekst'] == 'Waar nodig brengen wij twee lagen muurverf aan.', a)
    a = alinea(pN, [['stuc', 10], ['muur', 10], ['muur', 100]])
    check('B16 dezelfde laag op 10 en daarna op 100 blijft twee zinnen', a['tekst'] == 'Waar nodig herstellen wij beschadigingen in het stucwerk en brengen wij een laag muurverf aan. Wij brengen een laag muurverf aan.', a)
    a = alinea(pN, [['roes', 50], ['smet', 50], ['gron', 50]])
    check('B17 waar nodig: "verf en roest" blijft één deel, elk deel houdt zijn eigen wij', a['tekst'] == 'Waar nodig verwijderen wij loszittende verf en roest, schuren wij het metaal en brengen wij een grondlaag aan.', a)
    a = alinea(pN, [['rein', 100], ['schu', 100], ['gron', 100], ['afla', 100]])
    check('B18 vier volledige zinnen: twee en twee', a['tekst'] == 'Wij reinigen de ondergrond en schuren het houtwerk. Wij brengen een grondlaag aan en lakken het houtwerk af.', a)
    a = alinea(pN, [['rein', 100], ['schu', 100], ['plam', 100], ['spla', 100], ['gron', 100], ['afla', 100]])
    check('B19 een zin waar al "en" in staat blijft een eigen zin', a['tekst'] == 'Wij reinigen de ondergrond en schuren het houtwerk. Wij plamuren beschadigingen en schuren deze glad. Wij brengen een grondlaag aan en lakken het houtwerk af.', a)
    a = alinea(pN, [['rein', 100], ['pass', 100], ['afla', 100]])
    check('B20 een zin die niet met Wij begint blijft een eigen zin', a['tekst'] == 'Wij reinigen de ondergrond. De ondergrond wordt ontvet. Wij lakken het houtwerk af.', a)
    a = alinea(pN, [['rein', 100], ['geen', 100], ['afla', 100]])
    check('B21 zonder klantzin: nooit de interne naam, wel gemeld', a['tekst'] == 'Wij reinigen de ondergrond en lakken het houtwerk af.' and 'INTERNE' not in a['tekst'] and [x['naam'] for x in a['zonderZin']] == ['INTERNE NAAM ZONDER ZIN'] and not a['zonderZin'][0]['alleenVorm'], a)
    a = alinea(pN, [['rein', 100], ['half', 50], ['afla', 100]])
    check('B22 alleen de vorm waar nodig ontbreekt: niet genoemd, gemeld met die vorm', a['tekst'] == 'Wij reinigen de ondergrond en lakken het houtwerk af.' and a['zonderZin'] == [{'naam': 'Alleen de volledige zin', 'vorm': 'wn', 'alleenVorm': True, 'weg': False}], a)
    a = alinea(pN, [['rein', 100], [None, 100]])
    check('B23 bewerking weg uit de bibliotheek: niet genoemd, gemeld als weg', a['tekst'] == 'Wij reinigen de ondergrond.' and a['zonderZin'] == [{'naam': 'WEG UIT DE BIBLIOTHEEK', 'vorm': 'vol', 'alleenVorm': False, 'weg': True}], a)
    a = alinea(pN, [['rein', 100], ['plam', 0], ['spla', 25], ['afla', 100]])
    check('B24 hoofdbewerking op 0, hulpbewerking aan: gemeld', a['hulpLos'] == ['Schuren plamuur'] and not a['zonderZin'] and 'glad' not in a['tekst'], a)
    a = alinea(pN, [['rein', 100], ['plam', 25], ['spla', 100], ['afla', 100]])
    check('B25 hulpbewerking aan met haar hoofdbewerking: geen melding', not a['hulpLos'] and not a['zonderZin'], a)
    a = alinea(pN, [['rein', 100], ['spla', 100]])
    check('B26 hulpbewerking zonder hoofdbewerking in de regel: gemeld', a['hulpLos'] == ['Schuren plamuur'], a)
    a = alinea(pN, [['rein', 0], ['geen', 0], ['spla', 0]])
    check('B27 alles op 0: geen tekst en geen meldingen', a['tekst'] == '' and not a['zonderZin'] and not a['hulpLos'], a)
    a = alinea(pN, [['msch', 100], ['rein', 100], ['schu', 100], ['gron', 100], ['plam', 100], ['spla', 100], ['gron', 100], ['afla', 100]])
    check('B28 acht stappen op 100 blijven leesbaar', a['tekst'] == 'Wij schuren het houtwerk machinaal en reinigen de ondergrond. Wij schuren het houtwerk en brengen een grondlaag aan. Wij plamuren beschadigingen en schuren deze glad. Wij brengen een grondlaag aan en lakken het houtwerk af.', a)

    a = alinea(pN, [['rein', 25], ['schu', 25], ['gron', 25], ['kit', 25], ['afla', 100]])
    check('B29 vier delen waar nodig passen in één zin', a['tekst'] == 'Waar nodig reinigen wij de ondergrond, schuren wij het houtwerk, brengen wij een grondlaag aan en vernieuwen wij de kitvoegen. Wij lakken het houtwerk af.', a)
    a = alinea(pN, [['msch', 25], ['rein', 75], ['plam', 25], ['spla', 25], ['schu', 25], ['gron', 25], ['kit', 25], ['gron', 25], ['afla', 100]])
    check('B30 een lange reeks waar nodig (zoals in echte calculaties): hooguit vier delen per zin, gelijk verdeeld, niets valt weg',
          a['tekst'] == 'Waar nodig schuren wij het houtwerk machinaal, reinigen wij de ondergrond, plamuren wij beschadigingen en schuren wij deze glad. Waar nodig schuren wij het houtwerk, brengen wij een grondlaag aan, vernieuwen wij de kitvoegen en brengen wij een grondlaag aan. Wij lakken het houtwerk af.', a)
    a = alinea(pN, [['msch', 50], ['rein', 50], ['schu', 50], ['plam', 50], ['spla', 50], ['gron', 50], ['afla', 100]])
    check('B30b de twee delen van één bewerking blijven in dezelfde zin ("deze" houdt zijn verwijzing)', a['tekst'] == 'Waar nodig schuren wij het houtwerk machinaal, reinigen wij de ondergrond en schuren wij het houtwerk. Waar nodig plamuren wij beschadigingen, schuren wij deze glad en brengen wij een grondlaag aan. Wij lakken het houtwerk af.', a)
    a = alinea(pN, [['msch', 50], ['rein', 50], ['schu', 50], ['plam', 50], ['spla', 50], ['gron', 50], ['kit', 50], ['afla', 100]])
    check('B30c zeven delen: drie en vier, de bewerking met twee delen gaat in haar geheel naar de tweede zin', a['tekst'] == 'Waar nodig schuren wij het houtwerk machinaal, reinigen wij de ondergrond en schuren wij het houtwerk. Waar nodig plamuren wij beschadigingen, schuren wij deze glad, brengen wij een grondlaag aan en vernieuwen wij de kitvoegen. Wij lakken het houtwerk af.', a)
    a = alinea(pN, [['rein', 50], ['schu', 50], ['gron', 50], ['kit', 50], ['afla', 50]])
    check('B31 vijf delen: drie en twee', a['tekst'] == 'Waar nodig reinigen wij de ondergrond, schuren wij het houtwerk en brengen wij een grondlaag aan. Waar nodig vernieuwen wij de kitvoegen en lakken wij het houtwerk af.', a)

    # ============ C. Kopjes en groepen ============
    print('\n— C. Kopjes: onderdeel, regelnaam, hoofdgroep —')
    pN.evaluate(OPZET, {})
    s = pN.evaluate('() => _wkcSamenstellen(data.calc)')
    check('C1 twee onderdelen met dezelfde tekst en dezelfde regelnaam: één kopje met de naam erachter, één tekst', s['tekst'] == 'Woonkamer en Hal: Plinten\n' + PLINT_TEKST and len(s['groepen']) == 1, s['tekst'])
    VERB = """(f) => { const hg = data.calc.hoofdgroepen[0]; const od1 = hg.onderdelen[0], od2 = hg.onderdelen[1]; """ + BIB + """ eval(f); return _wkcSamenstellen(data.calc); }"""
    s = pN.evaluate(VERB, "od2.regels[0].stappen[2].percentage = 0; od2.regels[0].stappen[3].percentage = 0; od2.regels[0].stappen[4].percentage = 0;")
    check('C2 plamuren op 0 in één onderdeel: eigen kopje zonder de plamuurzinnen', s['tekst'] == 'Woonkamer: Plinten\n' + PLINT_TEKST + '\n\nHal: Plinten\nWij reinigen de ondergrond, schuren het houtwerk machinaal en lakken het houtwerk af.', s['tekst'])
    pN.evaluate(OPZET, {})
    s = pN.evaluate(VERB, "od1.regels.push(R('r3', 'Plafond', " + MUUR2 + ")); od2.regels.push(R('r4', 'Plafond', " + MUUR2 + "));")
    check('C3 regels in een onderdeel verschillen: elk een eigen kopje met zijn regelnaam', s['tekst'] == 'Woonkamer en Hal: Plinten\n' + PLINT_TEKST + '\n\nWoonkamer en Hal: Plafond\n' + MUUR2_TEKST, s['tekst'])
    pN.evaluate(OPZET, {})
    s = pN.evaluate(VERB, "od1.regels.push(R('r3', 'Plafond', " + MUUR2 + "));")
    check('C4 een regel die maar in één onderdeel voorkomt staat alleen onder dat onderdeel', s['tekst'] == 'Woonkamer en Hal: Plinten\n' + PLINT_TEKST + '\n\nWoonkamer: Plafond\n' + MUUR2_TEKST, s['tekst'])
    pN.evaluate(OPZET, {})
    s = pN.evaluate(VERB, "od1.regels.push(R('r3', 'Plafond', " + MUUR2 + ")); od2.regels[0].naam = 'Plinten en kozijnen';")
    check('C4b de regels heten niet overal hetzelfde: per onderdeel, elk met zijn eigen naam', s['groepen'][0]['kop'] == 'Woonkamer: Plinten; Hal: Plinten en kozijnen', s['groepen'][0]['kop'])
    pN.evaluate(OPZET, {})
    s = pN.evaluate(VERB, "od1.regels.push(R('r3', 'Plafond', " + MUUR2 + ")); od1.regels.push(R('r5', ' Wanden ', " + MUUR2 + ")); od1.regels.push(R('r6', '', " + MUUR2 + "));")
    check('C5 twee regels met dezelfde tekst in één onderdeel; een lege regelnaam geeft geen leeg kopje', s['tekst'].split('\n\n')[1] == 'Woonkamer: Plafond en Wanden\n' + MUUR2_TEKST, s['tekst'])
    pN.evaluate(OPZET, {})
    s = pN.evaluate(VERB, "od1.regels[0].naam = ''; od1.regels.push(R('r3', '', " + MUUR2 + "));")
    koppen = [g['kop'] for g in s['groepen']]
    check('C6 regels zonder naam: het onderdeel alleen, nooit een leeg kopje of een losse dubbele punt', koppen == ['Woonkamer; Hal: Plinten', 'Woonkamer'] and all(k.strip() and not k.strip().endswith(':') for k in koppen), koppen)
    pN.evaluate(OPZET, {})
    s = pN.evaluate(VERB, "const hg2 = JSON.parse(JSON.stringify(hg)); hg2.id = 'hg2'; hg2.naam = 'Bijgebouw'; hg2.onderdelen = [hg2.onderdelen[0]]; hg2.onderdelen[0].id = 'od9'; hg2.onderdelen[0].regels = [R('r7', 'Plinten', " + MUUR2 + ")]; data.calc.hoofdgroepen.push(hg2);")
    check('C7 dezelfde onderdeelnaam onder twee hoofdgroepen: de hoofdgroep komt ervoor', [g['kop'] for g in s['groepen']] == ['Binnen › Woonkamer en Hal: Plinten', 'Bijgebouw › Woonkamer: Plinten'], [g['kop'] for g in s['groepen']])
    pN.evaluate(OPZET, {})
    s = pN.evaluate(VERB, "od1.naam = ''; od2.regels[0].naam = 'Hal';")
    check('C8 onderdeel zonder naam: de hoofdgroep; regelnaam gelijk aan het onderdeel wordt niet herhaald', s['groepen'][0]['kop'] == 'Binnen: Plinten; Hal', s['groepen'][0]['kop'])
    pN.evaluate(OPZET, {})
    s = pN.evaluate(VERB, "od1.regels.push(R('r3', 'Uit', " + MUUR2 + ", { actief: false })); od1.regels.push(R('r4', 'Nul', " + MUUR2 + ", { hoeveelheid: 0 })); od1.regels.push(R('r5', 'Leeg', [])); od2.actief = false;")
    check('C9 uitgezette regel, hoeveelheid 0, regel zonder stappen en uitgezet onderdeel doen niet mee', s['tekst'] == 'Woonkamer: Plinten\n' + PLINT_TEKST and s['regels'] == 1, s)
    pN.evaluate(OPZET, {})
    s = pN.evaluate(VERB, "hg.actief = false;")
    check('C10 uitgezette hoofdgroep: geen tekst', s['tekst'] == '' and s['regels'] == 0, s)
    pN.evaluate(OPZET, {})
    s = pN.evaluate(VERB, "od1.regels.push(R('r3', 'Kozijn', [['geen',100]])); od2.regels.push(R('r4', 'Kozijn', [['rein',100],['geen',50],['plam',0],['spla',100]]));")
    check('C11 een regel zonder één klantzin levert geen stuk tekst; de meldingen tellen de regels', len(s['groepen']) == 2 and s['regels'] == 4 and s['metTekst'] == 3 and s['zonderZin'] == [{'n': 1, 'naam': 'INTERNE NAAM ZONDER ZIN', 'vorm': 'vol', 'alleenVorm': False, 'weg': False}, {'n': 1, 'naam': 'INTERNE NAAM ZONDER ZIN', 'vorm': 'wn', 'alleenVorm': False, 'weg': False}] and s['hulpLos'] == [{'naam': 'Schuren plamuur', 'waar': 'Binnen › Hal › Kozijn'}], s)
    check('C12 in geen enkele tekst een percentage of een interne naam', not re.search(r'%|INTERNE|\b(10|25|50|100)\b', s['tekst']), s['tekst'])

    # Opties: de tekst beschrijft de basis
    pN.evaluate(OPZET, {'optie': 'uit', 'tweede': False})
    s = pN.evaluate('() => _wkcSamenstellen(data.calc)')
    check('C13 een optieregel die niet gekozen is doet niet mee', s['tekst'] == 'Woonkamer: Plinten\n' + PLINT_TEKST, s['tekst'])
    pN.evaluate(OPZET, {'optie': 'aan', 'tweede': False})
    s = pN.evaluate("() => { const voor = data.calc.hoofdgroepen[0].onderdelen[0].regels[1].actief; const r = _wkcSamenstellen(data.calc); return { tekst: r.tekst, voor: voor, na: data.calc.hoofdgroepen[0].onderdelen[0].regels[1].actief }; }")
    check('C14 een gekozen optie "erbij" staat ook niet in de tekst (de basis), en het vinkje staat daarna zoals het stond', s['tekst'] == 'Woonkamer: Plinten\n' + PLINT_TEKST and s['voor'] is True and s['na'] is True, s)
    s = pN.evaluate(VERB.replace('od2 = hg.onderdelen[1]', 'od2 = null'), "data.calc.offerteConfig.opties = [{ id: 'o1', soort: 'vervang', titel: 'Ander systeem', klanttekst: 'x' }]; od1.regels = [R('r1', 'Plinten', " + PLINT + ", { actief: false }), R('r9', 'Plinten luxe', " + MUUR2 + ", { optieId: 'o1', alternatiefVoor: 'r1', actief: true })];")
    check('C15 "ander verfsysteem" gekozen: de tekst beschrijft de basisregel, niet de optieregel', s['tekst'] == 'Woonkamer: Plinten\n' + PLINT_TEKST, s['tekst'])
    pN.evaluate(OPZET, {})
    s = pN.evaluate(VERB, "data.calc.offerteConfig.opties = [{ id: 'o2', soort: 'erbij', titel: 'Hal', klanttekst: 'De hal erbij' }]; od2.optieId = 'o2'; od2.actief = false;")
    check('C16 een onderdeel dat als optie wordt aangeboden doet niet mee', s['tekst'] == 'Woonkamer: Plinten\n' + PLINT_TEKST, s['tekst'])
    s = pN.evaluate(VERB, "od2.actief = true;")
    check('C17 ook niet als die optie gekozen is', s['tekst'] == 'Woonkamer: Plinten\n' + PLINT_TEKST, s['tekst'])
    d = pN.evaluate(DOC)
    check('C18 het kostenoverzicht van datzelfde document toont dezelfde basis (Hal staat alleen bij de opties)', d['html'].count('Binnen | Hal') == 0 or 'basisuitvoering' in d['html'], d['html'][-1500:])

    # v4.134.1 — de naam van de regel staat altijd in het kopje
    pN.evaluate(OPZET, {'tweede': False})
    s = pN.evaluate(VERB, "od1.naam = 'Voorgevel'; od1.regels[0].naam = 'Gevelvlakken';")
    check('C19 één onderdeel met één regel (de proef van Gian op 11-12): onderdeel en regelnaam', s['tekst'] == 'Voorgevel: Gevelvlakken\n' + PLINT_TEKST and len(s['groepen']) == 1, s['tekst'])
    pN.evaluate(OPZET, {})
    KAMER = "[R('{0}1', 'Plafond', " + MUUR2 + "), R('{0}2', 'Wanden', " + MUUR2 + ")]"
    s = pN.evaluate(VERB, "od1.naam = 'Slaapkamer'; od1.regels = " + KAMER.format('a') + "; od2.naam = 'Gang'; od2.regels = " + KAMER.format('b') + "; const od3 = JSON.parse(JSON.stringify(od2)); od3.id = 'od3'; od3.naam = 'Keuken'; od3.regels = " + KAMER.format('c') + "; hg.onderdelen.push(od3);")
    check('C20 drie ruimtes met plafond en wanden, overal dezelfde tekst: één kopje, de onderdelen voor en de regelnamen achter de dubbele punt', s['tekst'] == 'Slaapkamer, Gang en Keuken: Plafond en Wanden\n' + MUUR2_TEKST and len(s['groepen']) == 1, s['tekst'])
    pN.evaluate(OPZET, {})
    s = pN.evaluate(VERB, "od1.regels = " + KAMER.format('a') + "; od2.regels = [R('b2', 'Wanden', " + MUUR2 + "), R('b1', 'plafond', " + MUUR2 + ")];")
    check('C21 dezelfde regelnamen in een andere volgorde of met een andere hoofdletter: toch één keer achter de onderdelen', s['groepen'][0]['kop'] == 'Woonkamer en Hal: Plafond en Wanden' and len(s['groepen']) == 1, s['groepen'][0]['kop'])
    pN.evaluate(OPZET, {'tweede': False})
    s = pN.evaluate(VERB, "od1.naam = 'Daklijst'; od1.regels[0].naam = ' daklijst ';")
    check('C22 de regel heet hetzelfde als het onderdeel: de naam staat één keer', s['tekst'] == 'Daklijst\n' + PLINT_TEKST, s['tekst'])
    pN.evaluate(OPZET, {'tweede': False})
    s = pN.evaluate(VERB, "od1.regels[0].naam = '   ';")
    check('C23 een regel zonder naam: alleen het onderdeel, zonder dubbele punt', s['tekst'] == 'Woonkamer\n' + PLINT_TEKST, s['tekst'])
    pN.evaluate(OPZET, {'tweede': False})
    s = pN.evaluate(VERB, "od1.regels.push(R('r3', 'Kozijnen', " + PLINT + ")); od1.regels.push(R('r4', 'Deuren', " + PLINT + ")); od1.regels.push(R('r5', 'Plafond', " + MUUR2 + "));")
    check('C24 vier regels in één onderdeel, drie met dezelfde tekst: hun namen samen, de vierde apart', [g['kop'] for g in s['groepen']] == ['Woonkamer: Plinten, Kozijnen en Deuren', 'Woonkamer: Plafond'], [g['kop'] for g in s['groepen']])

    # ============ D. Het blok in het Offerte-blok ============
    print('\n— D. Het blok kiezen, volgen, aanpassen, terugzetten —')
    cid = pN.evaluate(OPZET, {})
    pN.evaluate('() => renderOfferteBlok()')
    st = pN.evaluate(WERKSTAND)
    check('D1 de lijst van Werkzaamheden heeft de keuze Uit de calculatie, niet gekozen', st['n'] == 1 and st['opties'][0][1] == [CALC, False, False] and st['tekst'] == ['- Houtwerk dekkend; reinigen, schuren en aflakken.'], st['opties'])
    andere = pN.evaluate("() => [...document.getElementById('offerteBlokBody').querySelectorAll('option')].filter(o => o.value === '" + CALC + "').length")
    check('D2 de keuze staat alleen bij Werkzaamheden (één keer in het hele blok)', andere == 1, andere)
    nepN.schrijf.clear()
    pN.evaluate(KIES, {'i': 0, 'v': CALC})
    st = pN.evaluate(WERKSTAND)
    check('D3 gekozen: de samengestelde tekst staat in het vak, niet aangepast', st['tekst'] == ['Woonkamer en Hal: Plinten\n' + PLINT_TEKST] and not st['aangepast'] and st['opties'][0][1] == [CALC, True, False] and 'De app stelt deze tekst samen' in st['info'], st)
    pN.wait_for_timeout(900)
    w = [x for x in nepN.schrijf if x[1] == 'calculaties' and x[0] == 'PATCH']
    blok0 = json.loads(w[-1][3])['offerte_config']['secties']['werkzaamheden']['blokken'][0] if w else None
    check('D4 opgeslagen: alleen de keuze, geen tekst (de tekst wordt niet vastgelegd)', blok0 == {'variantId': CALC, 'tekst': None}, blok0)
    kop = pN.evaluate("() => { const d = (" + WERK + ")(); return d.querySelector('summary').innerText; }")
    check('D5 de sectieregel telt het blok als één tekst', '1 tekst' in kop, kop)
    # percentages wijzigen: de tekst loopt mee
    pN.evaluate("() => { const hg = data.calc.hoofdgroepen[0]; updRegelStap(hg.id, hg.onderdelen[1].id, 'r2', 2, 'percentage', 0); updRegelStap(hg.id, hg.onderdelen[1].id, 'r2', 3, 'percentage', 0); updRegelStap(hg.id, hg.onderdelen[1].id, 'r2', 4, 'percentage', 0); }")
    st = pN.evaluate(WERKSTAND)
    VOLG = 'Woonkamer: Plinten\n' + PLINT_TEKST + '\n\nHal: Plinten\nWij reinigen de ondergrond, schuren het houtwerk machinaal en lakken het houtwerk af.'
    check('D6 percentage gewijzigd in de calculatie (echte handler): de tekst in het blok loopt mee', st['tekst'] == [VOLG] and not st['aangepast'] and not st['verouderd'] and st['toast'] == '', st)
    d = pN.evaluate(DOC)
    check('D7 en het document ook', 'Wij reinigen de ondergrond, schuren het houtwerk machinaal en lakken het houtwerk af.' in d['html'] and '<strong>Hal: Plinten</strong>' in d['html'])
    # met de hand aanpassen
    nepN.schrijf.clear()
    EIGEN = 'Woonkamer en hal\nWij schuren en lakken alle plinten; waar nodig plamuren wij ze eerst.'
    pN.evaluate(TYP, {'i': 0, 'v': EIGEN})
    st = pN.evaluate(WERKSTAND)
    check('D8 met de hand aangepast: label aangepast en de knop Samengesteld', st['tekst'] == [EIGEN] and st['aangepast'] and '↺ Samengesteld' in st['knop'] and '↺ Bibliotheek' not in st['knop'] and not st['verouderd'], st)
    pN.wait_for_timeout(900)
    w = [x for x in nepN.schrijf if x[1] == 'calculaties' and x[0] == 'PATCH']
    blok0 = json.loads(w[-1][3])['offerte_config']['secties']['werkzaamheden']['blokken'][0] if w else None
    check('D9 opgeslagen: de eigen tekst en de samengestelde tekst van dat moment', blok0 == {'variantId': CALC, 'tekst': EIGEN, 'basis': VOLG}, blok0)
    d = pN.evaluate(DOC)
    check('D10 het document toont de eigen tekst, met het kopje vet', '<strong>Woonkamer en hal</strong><br>Wij schuren en lakken alle plinten; waar nodig plamuren wij ze eerst.' in d['html'] and 'Wij reinigen de ondergrond' not in d['html'], re.findall(r'<h2>Welke werkzaamheden.*?</div></div>', d['html'], re.S))
    c0 = pN.evaluate(CTL)
    check('D11 controle: ter overweging dat de tekst is aangepast', [x['n'] for x in c0] == [2] and 'met de hand aangepast en volgt de percentages niet meer' in c0[0]['t'], c0)
    # daarna een percentage wijzigen: waarschuwen, niets overschrijven
    pN.evaluate("() => { const hg = data.calc.hoofdgroepen[0]; updRegelStap(hg.id, hg.onderdelen[0].id, 'r1', 2, 'percentage', 100); }")
    st = pN.evaluate(WERKSTAND)
    check('D12 percentage gewijzigd na het aanpassen: de eigen tekst blijft staan', st['tekst'] == [EIGEN] and st['aangepast'], st['tekst'])
    check('D13 de app waarschuwt: melding en rood vak met de tekst van nu', 'met de hand aangepast en volgt deze wijziging' in st['toast'] and st['verouderd'] and 'Wij plamuren beschadigingen en schuren deze glad.' in st['info'], (st['toast'], st['verouderd']))
    d = pN.evaluate(DOC)
    check('D14 het document toont nog steeds de eigen tekst', 'Wij schuren en lakken alle plinten' in d['html'] and 'Wij plamuren beschadigingen' not in d['html'])
    c0 = pN.evaluate(CTL)
    check('D15 controle: controleer dat de calculatie daarna is gewijzigd', [x['n'] for x in c0] == [1] and 'de calculatie is daarna gewijzigd' in c0[0]['t'], c0)
    pN.evaluate("() => { document.getElementById('_toast').style.opacity = '0'; const hg = data.calc.hoofdgroepen[0]; updRegelStap(hg.id, hg.onderdelen[0].id, 'r1', 4, 'percentage', 100); }")
    st = pN.evaluate(WERKSTAND)
    check('D16 bij een volgende wijziging geen tweede melding, het rode vak blijft', st['toast'] == '' and st['verouderd'] and st['tekst'] == [EIGEN], (st['toast'], st['verouderd']))
    # de eigen tekst bijwerken: het verschil is gezien
    pN.evaluate(TYP, {'i': 0, 'v': EIGEN + ' Bijgewerkt.'})
    st = pN.evaluate(WERKSTAND)
    check('D17 eigen tekst opnieuw aangepast: het rode vak is weg, de tekst blijft eigen', not st['verouderd'] and st['aangepast'] and st['tekst'] == [EIGEN + ' Bijgewerkt.'], st)
    # terug naar samengesteld
    nepN.schrijf.clear()
    pN.evaluate("() => { const d = (" + WERK + ")(); [...d.querySelectorAll('button')].find(b => b.textContent.includes('Samengesteld')).click(); }")
    st = pN.evaluate(WERKSTAND)
    NU = pN.evaluate('() => _wkcSamenstellen(data.calc).tekst')
    check('D18 knop Samengesteld: terug naar de tekst van nu, label weg', st['tekst'] == [NU] and not st['aangepast'] and 'Wij plamuren beschadigingen en schuren deze glad.' in NU and '↺ Samengesteld' not in st['knop'], st)
    pN.wait_for_timeout(900)
    w = [x for x in nepN.schrijf if x[1] == 'calculaties' and x[0] == 'PATCH']
    blok0 = json.loads(w[-1][3])['offerte_config']['secties']['werkzaamheden']['blokken'][0] if w else None
    check('D19 opgeslagen: weer alleen de keuze', blok0 == {'variantId': CALC, 'tekst': None}, blok0)
    pN.evaluate(TYP, {'i': 0, 'v': NU})
    st = pN.evaluate(WERKSTAND)
    check('D20 dezelfde tekst intypen als de samengestelde: blijft volgen', not st['aangepast'] and pN.evaluate("() => _offCfg().secties.werkzaamheden.blokken[0].tekst") is None, st['aangepast'])
    # tweede blok
    pN.evaluate("() => { const d = (" + WERK + ")(); [...d.querySelectorAll('button')].find(b => b.textContent.trim() === '+ Blok').click(); }")
    st = pN.evaluate(WERKSTAND)
    check('D21 tweede blok: de keuze Uit de calculatie is daar uitgeschakeld', st['n'] == 2 and st['opties'][1][1] == [CALC, False, True], st['opties'])
    pN.evaluate("() => { document.getElementById('_toast').style.opacity = '0'; _offCfgVariant('werkzaamheden', 1, '" + CALC + "'); }")
    check('D22 ook buiten de lijst om kan het geen tweede keer', pN.evaluate("() => _offCfg().secties.werkzaamheden.blokken.map(b => b.variantId)") == [CALC, None] and 'maar in één blok' in pN.evaluate(WERKSTAND)['toast'])
    pN.evaluate("() => { document.getElementById('_toast').style.opacity = '0'; _offCfgVariant('onderdelen', 0, '" + CALC + "'); }")
    check('D23 en niet in een andere sectie', pN.evaluate("() => _offCfg().secties.onderdelen.blokken[0].variantId") != CALC)
    pN.evaluate(KIES, {'i': 1, 'v': 'w2'})
    d = pN.evaluate(DOC)
    i1 = d['html'].find('Wij reinigen de ondergrond'); i2 = d['html'].find('Houtrotreparatie volgens het Repair Care systeem.')
    check('D24 een bibliotheektekst erbij (houtrot): beide in het document, in de volgorde van de blokken', 0 < i1 < i2, (i1, i2))
    c0 = pN.evaluate(CTL)
    check('D25 controle: ter overweging dat er nog een andere tekst in de sectie staat', len(c0) == 1 and c0[0]['n'] == 2 and 'nog één andere tekst' in c0[0]['t'], c0)
    # terug naar een bibliotheektekst
    pN.evaluate(TYP, {'i': 0, 'v': 'eigen'})
    pN.evaluate(KIES, {'i': 0, 'v': 'w1'})
    check('D26 een bibliotheektekst kiezen in het blok: de keuze en de bewaarde basis zijn weg', pN.evaluate("() => JSON.stringify(_offCfg().secties.werkzaamheden.blokken[0])") == '{"variantId":"w1","tekst":null}', pN.evaluate("() => JSON.stringify(_offCfg().secties.werkzaamheden.blokken[0])"))
    # een calculatie waarvan de regels nog niet geladen zijn (zo opent de app elke calculatie)
    pN.evaluate(OPZET, {'calc': True})
    pN.evaluate("(t) => { const b = _offCfg().secties.werkzaamheden.blokken[0]; b.tekst = t; b.basis = _wkcTekst(); document.getElementById('_toast').style.opacity = '0'; data.calc.__bewaar = data.calc.hoofdgroepen; data.calc.hoofdgroepen = []; data.calc.__loaded = false; renderOfferteBlok(); }", 'Eigen tekst.')
    st = pN.evaluate(WERKSTAND)
    check('D28 regels nog niet geladen: de eigen tekst staat er, geen valse waarschuwing en geen melding', st['tekst'] == ['Eigen tekst.'] and not st['verouderd'] and st['toast'] == '' and st['meld'] == '', st)
    pN.evaluate("() => { data.calc.hoofdgroepen = data.calc.__bewaar; data.calc.__loaded = true; renderOfferteBlok(); }")
    st = pN.evaluate(WERKSTAND)
    check('D29 daarna geladen en niets gewijzigd: nog steeds geen waarschuwing', st['tekst'] == ['Eigen tekst.'] and not st['verouderd'] and st['toast'] == '', st)
    pN.evaluate("() => { data.calc.hoofdgroepen[0].onderdelen[0].regels[0].stappen[5].percentage = 0; renderOfferteBlok(); }")
    st = pN.evaluate(WERKSTAND)
    check('D30 en na een echte wijziging wel', st['verouderd'] and 'volgt deze wijziging' in st['toast'], st['toast'])
    check('D27 geen scriptfouten tot hier', not foutN, foutN)

    # ============ E. De documenten ============
    print('\n— E. Document, PDF, voorbeeld, leescontrole, Craft —')
    pN.evaluate(OPZET, {'calc': True})
    pN.evaluate(VERB, "od1.regels.push(R('r3', 'Plafond & wanden <b>', " + MUUR2 + "));")
    d = pN.evaluate(DOC)
    sectie = re.search(r'<h2>Welke werkzaamheden voeren wij uit\?</h2>(.*?)</div></div>', d['html'], re.S)
    verwacht = (ZIN_DIV + '<div class="off-tekst"><strong>Woonkamer en Hal: Plinten</strong><br>' + PLINT_TEKST + '</div>'
                '<div class="off-tekst"><strong>Woonkamer: Plafond &amp; wanden &lt;b&gt;</strong><br>' + MUUR2_TEKST)
    check('E1 HTML-document: onder de kop de inleidende zin, dan per stuk een alinea, kopje vet, namen veilig weergegeven', bool(sectie) and sectie.group(1) == verwacht, sectie.group(1) if sectie else d['html'][:300])
    check('E2 de bibliotheektekst staat er niet meer', 'Houtwerk dekkend' not in d['html'])
    tekst = pdftekst(base64.b64decode(d['pdf']))
    i0 = tekst.find('Welke werkzaamheden voeren wij uit?'); i1 = tekst.find('Woonkamer en Hal: Plinten'); i2 = tekst.find('Wij reinigen de ondergrond en schuren het houtwerk machinaal.'); i3 = tekst.find('Woonkamer: Plafond & wanden <b>'); i4 = tekst.find('Wij brengen twee lagen muurverf aan.'); i5 = tekst.find('Wat zijn de kosten?')
    check('E3 echte PDF: kop, kopje, tekst, kopje, tekst, daarna de kosten', 0 < i0 < i1 < i2 < i3 < i4 < i5, (i0, i1, i2, i3, i4, i5))
    check('E4 echte PDF: de hele tekst staat er, één keer', tekst.count('Waar nodig plamuren wij beschadigingen, schuren wij deze glad en brengen wij een grondlaag aan.') == 1 and tekst.count('Waar nodig herstellen wij beschadigingen in het stucwerk.') == 1)
    dd = json.loads(d['dd'])
    koppen = [x for x in dd if isinstance(x, dict) and x.get('text') in ('Woonkamer en Hal: Plinten', 'Woonkamer: Plafond & wanden <b>')]
    check('E5 PDF-opbouw: de kopjes zijn vet en blijven niet alleen onder aan een pagina staan', len(koppen) == 2 and all(k.get('bold') is True and k.get('headlineLevel') == 1 for k in koppen), koppen)
    stuk = tekst[i0:i5]
    check('E6 in het stuk Werkzaamheden van de PDF geen percentage en geen interne naam', not re.search(r'%|incl\.|Plaatselijk|\b(10|25|100)\b', stuk), stuk)
    pN.evaluate('() => openOffertePreview()')
    vb = pN.evaluate("() => ({ t: document.getElementById('offPreviewBody').innerText, h: document.getElementById('offPreviewBody').innerHTML })")
    check('E7 voorbeeld: de zin één keer boven de tekst, dezelfde tekst, kopjes vet', vb['t'].count(ZIN) == 1 and vb['t'].find(ZIN) < vb['t'].find('Woonkamer en Hal: Plinten') and '<strong>' + ZIN not in vb['h'] and PLINT_TEKST in vb['t'] and MUUR2_TEKST in vb['t'] and '<strong>Woonkamer en Hal: Plinten</strong>' in vb['h'], vb['t'][:400])
    lc = pN.evaluate("() => _leescontroleVerzamel().offerteteksten.filter(x => x.sectie === 'Werkzaamheden')")
    check('E8 leescontrole krijgt de tekst zoals de klant hem leest, met de zin', len(lc) == 2 and lc[0]['tekst'] == ZIN and lc[1]['tekst'] == 'Woonkamer en Hal: Plinten\n' + PLINT_TEKST + '\n\nWoonkamer: Plafond & wanden <b>\n' + MUUR2_TEKST, lc)
    cr = pN.evaluate("() => _craftSectieTekst(_offCfg(), 'werkzaamheden')")
    check('E9 Craft krijgt dezelfde platte tekst', len(lc) == 2 and cr == ZIN + '\n\n' + lc[1]['tekst'], cr)
    # eigen tekst met opsomming en zonder kopje
    pN.evaluate("(t) => { const b = _offCfg().secties.werkzaamheden.blokken[0]; b.tekst = t; b.basis = _wkcTekst(); }", 'Alles in één keer.\n\nBuiten\n- kozijnen schuren\n- kozijnen lakken\n\n- alleen een lijst\n- zonder kopje')
    d = pN.evaluate(DOC)
    sectie = re.search(r'<h2>Welke werkzaamheden voeren wij uit\?</h2>(.*?)</div></div>', d['html'], re.S)
    check('E10 eigen tekst: één regel is gewone tekst, een stuk met meer regels krijgt een kopje, een lijst blijft een lijst',
          bool(sectie) and sectie.group(1) == ZIN_DIV + '<div class="off-tekst">Alles in één keer.</div><div class="off-tekst"><strong>Buiten</strong><br><ul class="off-bullets"><li>kozijnen schuren</li><li>kozijnen lakken</li></ul></div><div class="off-tekst"><ul class="off-bullets"><li>alleen een lijst</li><li>zonder kopje</li></ul>', sectie.group(1) if sectie else '')
    tekst = pdftekst(base64.b64decode(d['pdf']))
    check('E11 en zo ook in de echte PDF', 'Alles in één keer.' in tekst and 'kozijnen schuren' in tekst and 'zonder kopje' in tekst)
    # sectie uit
    pN.evaluate("() => { const s = _offCfg().secties.werkzaamheden; s.blokken[0].tekst = null; delete s.blokken[0].basis; s.aan = false; }")
    d = pN.evaluate(DOC)
    check('E12 sectie Werkzaamheden uit: geen kop en geen tekst, en de controle zwijgt erover', 'Welke werkzaamheden' not in d['html'] and 'Wij reinigen' not in d['html'] and pN.evaluate(CTL) == [])
    # lege tekst
    pN.evaluate(OPZET, {'calc': True})
    pN.evaluate("() => { data.bewerkingen.forEach(b => { b.klantVol = ''; b.klantWn = ''; }); }")
    d = pN.evaluate(DOC)
    c0 = pN.evaluate(CTL)
    check('E13 geen enkele klantzin: het document heeft geen sectie Werkzaamheden en de controle zegt waarom', 'Welke werkzaamheden' not in d['html'] and any('levert geen tekst op' in x['t'] for x in c0) and any('geen klantzin' in x['t'] and '"Reinigen"' in x['t'] for x in c0), c0)
    pN.evaluate('() => renderOfferteBlok()')
    st = pN.evaluate(WERKSTAND)
    check('E14 het blok zegt het ook, bij het vak', st['tekst'] == [''] and 'levert geen tekst op' in st['meld'] and 'geen klantzin' in st['meld'], st['meld'])
    # met opties in het document
    pN.evaluate(OPZET, {'calc': True, 'optie': 'uit', 'tweede': False})
    d = pN.evaluate(DOC)
    check('E15 offerte met een optie: de tekst beschrijft de basis, de optie houdt haar eigen omschrijving', '<strong>Woonkamer: Plinten</strong><br>' + PLINT_TEKST in d['html'] and 'twee lagen muurverf' not in d['html'] and 'Het plafond erbij' in d['html'])
    check('E16 geen scriptfouten tot hier', not foutN, foutN)

    # ============ F. Controleer ============
    print('\n— F. De knop Controleer —')
    pN.evaluate(OPZET, {'calc': True})
    check('F1 alles in orde: geen melding over Werkzaamheden', pN.evaluate(CTL) == [], pN.evaluate(CTL))
    pN.evaluate(VERB, "od1.regels.push(R('r3', 'Kozijn', [['rein',100],['geen',100],['half',50],['plam',0],['spla',100]]));")
    c0 = pN.evaluate(CTL)
    check('F2 bewerkingen zonder klantzin worden bij naam genoemd, met de vorm die ontbreekt', len(c0) == 2 and c0[0]['n'] == 1 and '2 bewerkingen die aan staan hebben geen klantzin' in c0[0]['t'] and '"INTERNE NAAM ZONDER ZIN"' in c0[0]['t'] and '"Alleen de volledige zin" (de vorm "waar nodig" ontbreekt)' in c0[0]['t'], c0)
    check('F3 hulpbewerking aan terwijl de hoofdbewerking op 0 staat: gemeld met de plek', c0[1]['n'] == 1 and '"Schuren plamuur" staat aan bij Binnen › Woonkamer › Kozijn' in c0[1]['t'] and 'wel gerekend' in c0[1]['t'], c0)
    pN.evaluate("() => controleerCalc()")
    paneel = pN.evaluate("document.getElementById('controleBody').innerText")
    check('F4 de meldingen staan in het echte controlepaneel', 'geen klantzin' in paneel and 'Schuren plamuur' in paneel, paneel[:500])
    pN.evaluate("() => closeControlePaneel()")
    pN.evaluate("() => { _offCfg().secties.werkzaamheden.blokken = [{ variantId: 'w1', tekst: null }]; }")
    check('F5 zonder het blok geen meldingen over klantzinnen, ook al ontbreken ze', pN.evaluate(CTL) == [])

    # ============ G. Klantzinnen bij Bewerkingen ============
    print('\n— G. Klantzinnen beheren bij Bewerkingen —')
    nepN.bewerkingen = [
        {'id': 'b1', 'ondergrond_id': 'ond1', 'naam': 'Schuren', 'eenheid': 'm²', 'minuten': 6, 'materiaal_id': None, 'verbruik': 0, 'volgorde': 1, 'bron': 'eigen', 'klantzin': 'Wij schuren het houtwerk.', 'klantzin_waar_nodig': 'schuren wij het houtwerk', 'klantzin_dekt': None},
        {'id': 'b2', 'ondergrond_id': 'ond1', 'naam': 'Plaatselijk plamuren', 'eenheid': 'm²', 'minuten': 6, 'materiaal_id': None, 'verbruik': 0, 'volgorde': 2, 'bron': 'eigen', 'klantzin': 'Wij plamuren beschadigingen en schuren deze glad.', 'klantzin_waar_nodig': 'plamuren wij beschadigingen en schuren wij deze glad', 'klantzin_dekt': 'b3'},
        {'id': 'b3', 'ondergrond_id': 'ond1', 'naam': 'Schuren plamuur', 'eenheid': 'm²', 'minuten': 6, 'materiaal_id': None, 'verbruik': 0, 'volgorde': 3, 'bron': 'eigen', 'klantzin': None, 'klantzin_waar_nodig': None, 'klantzin_dekt': None},
        {'id': 'b4', 'ondergrond_id': 'ond1', 'naam': 'Oude rij zonder de kolommen', 'eenheid': 'm²', 'minuten': 6, 'materiaal_id': None, 'verbruik': 0, 'volgorde': 4, 'bron': 'normenboek'},
    ]
    g = pN.evaluate("async () => { const l = await _fetchBewerkingenFromDB(); data.bewerkingen = l; return l.map(b => [b.id, b.klantVol, b.klantWn, b.klantDekt]); }")
    check('G1 de klantzinnen komen uit de database in de bewerking (ook als de kolommen ontbreken)', g == [['b1', 'Wij schuren het houtwerk.', 'schuren wij het houtwerk', ''], ['b2', 'Wij plamuren beschadigingen en schuren deze glad.', 'plamuren wij beschadigingen en schuren wij deze glad', 'b3'], ['b3', '', '', ''], ['b4', '', '', '']], g)
    pN.evaluate("() => { _bewOpenOnd.add('ond1'); renderBewerkingen(); }")
    BEW = "() => { const l = document.getElementById('bewerkingenLijst'); return { vink: !!l.querySelector('.bew-klant-balk input[type=checkbox]'), aan: l.querySelector('.bew-klant-balk input[type=checkbox]').checked, rijen: l.querySelectorAll('tr.bew-klant-rij').length, gewoon: l.querySelectorAll('tbody tr:not(.bew-klant-rij)').length, tekst: l.innerText, inputs: [...l.querySelectorAll('tr.bew-klant-rij input')].map(i => i.value) }; }"
    st = pN.evaluate(BEW)
    check('G2 het vinkje Klantzinnen tonen staat er, uit; de lijst is verder zoals hij was', st['vink'] and not st['aan'] and st['rijen'] == 0 and st['gewoon'] == 4 and '2 van de 4 bewerkingen hebben een klantzin' in st['tekst'], st)
    pN.evaluate("() => { const v = document.querySelector('#bewerkingenLijst .bew-klant-balk input[type=checkbox]'); v.checked = true; v.dispatchEvent(new Event('change', { bubbles: true })); }")
    st = pN.evaluate(BEW)
    check('G3 aangevinkt: onder elke bewerking de twee zinnen', st['aan'] and st['rijen'] == 4 and st['inputs'][:4] == ['Wij schuren het houtwerk.', 'schuren wij het houtwerk', 'Wij plamuren beschadigingen en schuren deze glad.', 'plamuren wij beschadigingen en schuren wij deze glad'], st['inputs'])
    check('G4 bij Plaatselijk plamuren staat welke hulpbewerking de zin noemt, en bij die hulpbewerking dat ze geen eigen zin nodig heeft', 'Schuren plamuur (Hout binnen · m²)' in st['tekst'] and 'Geen eigen zin nodig: het werk staat in de zin van Plaatselijk plamuren (Hout binnen · m²).' in st['tekst'], st['tekst'][-900:])
    nepN.schrijf.clear()
    pN.evaluate("() => { const i = document.querySelectorAll('#bewerkingenLijst tr.bew-klant-rij input')[0]; i.value = '  Wij schuren   het houtwerk glad. '; i.dispatchEvent(new Event('change', { bubbles: true })); }")
    pN.wait_for_timeout(300)
    w = [x for x in nepN.schrijf if x[1] == 'bewerkingen']
    check('G5 een zin wijzigen: één schrijfopdracht, alleen de kolom klantzin, voor die ene bewerking', len(w) == 1 and w[0][0] == 'PATCH' and w[0][2] == 'id=eq.b1' and json.loads(w[0][3]) == {'klantzin': 'Wij schuren het houtwerk glad.'}, w)
    check('G6 de zin staat in het geheugen en in het scherm', pN.evaluate("() => data.bewerkingen[0].klantVol") == 'Wij schuren het houtwerk glad.' and pN.evaluate(BEW)['inputs'][0] == 'Wij schuren het houtwerk glad.')
    nepN.schrijf.clear()
    pN.evaluate("() => { const i = document.querySelectorAll('#bewerkingenLijst tr.bew-klant-rij input')[1]; i.value = ''; i.dispatchEvent(new Event('change', { bubbles: true })); }")
    pN.wait_for_timeout(300)
    w = [x for x in nepN.schrijf if x[1] == 'bewerkingen']
    st = pN.evaluate(BEW)
    check('G7 een zin leegmaken schrijft leeg (null) en het scherm waarschuwt dat de vorm waar nodig ontbreekt', len(w) == 1 and json.loads(w[0][3]) == {'klantzin_waar_nodig': None} and 'De vorm "waar nodig" ontbreekt' in st['tekst'], (w, st['tekst'][-400:]))
    nepN.schrijf.clear()
    pN.evaluate("() => updBew('b1', 'minuten', 7)")
    pN.wait_for_timeout(300)
    w = [x for x in nepN.schrijf if x[1] == 'bewerkingen']
    check('G8 de gewone opslag van een bewerking (minuten) noemt de klantzin-kolommen niet', len(w) == 1 and sorted(json.loads(w[0][3]).keys()) == ['bron', 'eenheid', 'materiaal_id', 'minuten', 'naam', 'ondergrond_id', 'verbruik', 'volgorde'], w)
    # noemt ook het werk van
    nepN.schrijf.clear()
    pN.evaluate("() => { [...document.querySelectorAll('#bewerkingenLijst tr.bew-klant-rij')][0].querySelector('button').click(); }")
    opts = pN.evaluate("() => { const s = document.querySelector('#bewerkingenLijst tr.bew-klant-rij select'); return s ? [...s.options].map(o => o.value) : null; }")
    check('G9 kies bij "noemt ook": lijst met alle andere bewerkingen, niet zichzelf', opts == ['', 'b2', 'b3', 'b4'], opts)
    pN.evaluate("() => { const s = document.querySelector('#bewerkingenLijst tr.bew-klant-rij select'); s.value = 'b3'; s.dispatchEvent(new Event('change', { bubbles: true })); }")
    pN.wait_for_timeout(300)
    w = [x for x in nepN.schrijf if x[1] == 'bewerkingen']
    check('G10 gekozen: alleen de kolom klantzin_dekt geschreven', len(w) == 1 and w[0][2] == 'id=eq.b1' and json.loads(w[0][3]) == {'klantzin_dekt': 'b3'} and pN.evaluate("() => data.bewerkingen[0].klantDekt") == 'b3', w)
    # de database weigert (kolommen ontbreken): terugzetten en melden
    nepN.schrijf.clear(); nepN.fout_kolom = True
    pN.evaluate("() => { document.getElementById('_toast').style.opacity = '0'; const i = document.querySelectorAll('#bewerkingenLijst tr.bew-klant-rij input')[0]; i.value = 'Wij doen iets anders.'; i.dispatchEvent(new Event('change', { bubbles: true })); }")
    pN.wait_for_timeout(400)
    t = pN.evaluate("() => document.getElementById('_toast').textContent")
    check('G11 opslaan mislukt (kolom ontbreekt): de oude zin staat terug en de app zegt het', pN.evaluate("() => data.bewerkingen[0].klantVol") == 'Wij schuren het houtwerk glad.' and 'Klantzin opslaan mislukt' in t and pN.evaluate(BEW)['inputs'][0] == 'Wij schuren het houtwerk glad.', t)
    nepN.schrijf.clear()
    pN.evaluate("() => updBew('b1', 'minuten', 8)")
    pN.wait_for_timeout(300)
    w = [x for x in nepN.schrijf if x[1] == 'bewerkingen']
    check('G12 zonder de kolommen blijft de gewone opslag van een bewerking werken', len(w) == 1 and 'klantzin' not in w[0][3] and pN.evaluate("() => data.bewerkingen[0].minuten") == 8, w)
    nepN.fout_kolom = False
    # dupliceren en verwijderen
    nepN.schrijf.clear()
    pN.evaluate("async () => { await dupBew('b2'); }")
    w = [x for x in nepN.schrijf if x[1] == 'bewerkingen']
    kopie = pN.evaluate("() => { const k = data.bewerkingen.find(b => b.naam === 'Plaatselijk plamuren (kopie)'); return k ? [k.klantVol, k.klantWn, k.klantDekt] : null; }")
    check('G13 dupliceren neemt de klantzinnen mee (invoegen zonder de kolommen, daarna gericht bijschrijven)', len(w) == 2 and w[0][0] == 'POST' and 'klantzin' not in w[0][3] and w[1][0] == 'PATCH' and json.loads(w[1][3]) == {'klantzin': 'Wij plamuren beschadigingen en schuren deze glad.', 'klantzin_waar_nodig': 'plamuren wij beschadigingen en schuren wij deze glad', 'klantzin_dekt': 'b3'} and kopie == ['Wij plamuren beschadigingen en schuren deze glad.', 'plamuren wij beschadigingen en schuren wij deze glad', 'b3'], (w, kopie))
    pN.evaluate("async () => { window.confirm = () => true; await delBew('b3'); }")
    check('G14 een hulpbewerking verwijderen maakt de verwijzingen ernaar leeg', pN.evaluate("() => data.bewerkingen.filter(b => b.klantDekt === 'b3').length") == 0 and pN.evaluate("() => data.bewerkingen.length") == 4)
    check('G15 geen scriptfouten tot hier', not foutN, foutN)
    # een klantzin wijzigen werkt door in een open offerte
    pN.evaluate(OPZET, {'calc': True})
    pN.evaluate('() => renderOfferteBlok()')
    pN.evaluate("async () => { await updBewKlant('afla', 'klantVol', 'Wij lakken de plinten af in zijdeglans.'); }")
    st = pN.evaluate(WERKSTAND)
    check('G16 een klantzin wijzigen bij Bewerkingen: de open offerte volgt meteen (besluit 11-12: volgen tot de link is gemaakt)', 'Wij lakken de plinten af in zijdeglans.' in st['tekst'][0] and 'Wij lakken de plinten af in zijdeglans.' in pN.evaluate(DOC)['html'], st['tekst'])

    # ============ I. Een link maken, van begin tot eind ============
    print('\n— I. Link maken: de tekst ligt vast in de PDF —')
    pN.on('dialog', lambda dlg: dlg.accept())
    pN.evaluate(OPZET, {'calc': True})
    nepN.schrijf.clear(); nepN.uploads.clear()
    nepN.cfg = pN.evaluate('JSON.parse(JSON.stringify(_offCfg()))')
    res = pN.evaluate("""async () => { const body = document.createElement('div'); body.id = 'proefBody'; document.body.appendChild(body);
      try { await _accordNieuweLink(data.calc, body, false); } catch (e) { return 'FOUT ' + (e && e.message); }
      return body.innerText.slice(0, 300); }""")
    post = [json.loads(x[3]) for x in nepN.schrijf if x[0] == 'POST' and x[1] == 'offerte_accorderingen']
    check('I1 link gemaakt met de echte _accordNieuweLink: één nieuwe rij', len(post) == 1, res)
    pdfs = [u for u in nepN.uploads if u[0].endswith('.pdf')]
    ptxt = pdftekst(pdfs[-1][1][pdfs[-1][1].find(b'%PDF'):]) if pdfs else ''
    check('I2 de PDF die voor de klant is opgeslagen bevat het kopje en de samengestelde tekst', 'Woonkamer en Hal: Plinten' in ptxt and 'Waar nodig plamuren wij beschadigingen, schuren wij deze glad en brengen wij een grondlaag aan.' in ptxt and 'Wij lakken het houtwerk af.' in ptxt, ptxt[:600])
    cfgs = [json.loads(x[3]) for x in nepN.schrijf if x[1] == 'calculaties' and x[0] == 'PATCH' and 'offerte_config' in (x[3] or '')]
    vast = [c['offerte_config']['secties']['werkzaamheden']['blokken'][0] for c in cfgs if 'secties' in c['offerte_config']]
    check('I3 bij het maken van de link wordt de tekst niet in de calculatie vastgelegd (het blok blijft volgen)', all(b0.get('tekst') is None and 'basis' not in b0 for b0 in vast) and pN.evaluate("() => _offCfg().secties.werkzaamheden.blokken[0].tekst") is None, vast)
    pN.evaluate("() => { data.bewerkingen.find(b => b.id === 'afla').klantVol = 'Wij lakken alles af in hoogglans.'; }")
    check('I4 een klantzin die daarna wijzigt komt in een nieuw document, de opgeslagen PDF blijft wat hij was', 'Wij lakken alles af in hoogglans.' in pN.evaluate(DOC)['html'] and 'hoogglans' not in ptxt)

    # ============ H. Snelheid ============
    print('\n— H. Snelheid —')
    t = pN.evaluate("""() => {
      """ + BIB + """
      const hg = data.calc.hoofdgroepen[0]; const basis = JSON.stringify(hg.onderdelen[0]);
      hg.onderdelen = [];
      for (let i = 0; i < 40; i++) { const od = JSON.parse(basis); od.id = 'od' + i; od.naam = 'Ruimte ' + i; od.regels = []; for (let j = 0; j < 8; j++) od.regels.push(R('r' + i + '_' + j, 'Regel ' + j, [['rein',100],['msch',100],['plam',(i + j) % 3 ? 25 : 0],['spla',25],['gron',j % 2 ? 100 : 25],['gron',100],['afla',100],['kit', i % 5 ? 0 : 100]])); hg.onderdelen.push(od); }
      const t0 = performance.now(); let s = null; for (let k = 0; k < 10; k++) s = _wkcSamenstellen(data.calc); const ms = (performance.now() - t0) / 10;
      const t1 = performance.now(); renderOfferteBlok(); const ms2 = performance.now() - t1;
      return { ms: ms, ms2: ms2, regels: s.regels, groepen: s.groepen.length, lengte: s.tekst.length };
    }""")
    check('H1 320 regels met 8 stappen: samenstellen binnen 100 ms, het Offerte-blok tekenen binnen 500 ms', t['regels'] == 320 and t['ms'] < 100 and t['ms2'] < 500, t)
    print('      gemeten: samenstellen %.1f ms, Offerte-blok tekenen %.1f ms, %d groepen, %d tekens' % (t['ms'], t['ms2'], t['groepen'], t['lengte']))

    # ============ I. De inleidende zin (v4.138.0) ============
    print('\n— I. De inleidende zin boven het blok —')
    SEC = r'<h2>Welke werkzaamheden voeren wij uit\?</h2>(.*?)</div></div>'
    def werk_html():
        m = re.search(SEC, pN.evaluate(DOC)['html'], re.S); return m.group(1) if m else ''
    pN.evaluate(OPZET, {'calc': True})
    h = werk_html()
    check('I1 zonder bibliotheektekst met die naam: de vaste zin, één keer, als eerste alinea', h.startswith(ZIN_DIV + '<div class="off-tekst"><strong>') and h.count(ZIN) == 1, h[:300])
    check('I2 de opgeslagen blokken zijn niet veranderd: nog steeds één blok, het blok uit de calculatie', pN.evaluate("() => JSON.stringify(_offCfg().secties.werkzaamheden.blokken.map(b => [b.variantId, b.tekst == null]))") == json.dumps([[CALC, True]], separators=(',', ':')))
    pN.evaluate("() => { data.offerteTeksten.push({ id: 'inl', sectie: 'werkzaamheden', naam: 'Inleiding bij Uit de calculatie', inhoud: 'Dit doen wij voor <u> & {klant}.', volgorde: 5 }); }")
    h = werk_html()
    check('I3 de bibliotheektekst met die naam wordt gevolgd, veilig weergegeven, en de vaste zin is weg', h.startswith('<div class="off-tekst">Dit doen wij voor &lt;u&gt; &amp; ') and ZIN not in h, h[:300])
    pN.evaluate("() => { data.offerteTeksten.find(t => t.id === 'inl').inhoud = '   '; }")
    h = werk_html()
    check('I4 bibliotheektekst leeg gemaakt: geen zin, het blok begint met het kopje', h.startswith('<div class="off-tekst"><strong>Woonkamer en Hal: Plinten</strong>') and ZIN not in h, h[:300])
    pN.evaluate("() => { data.offerteTeksten.find(t => t.id === 'inl').inhoud = '" + ZIN + "'; _offCfg().secties.werkzaamheden.blokken.unshift({ variantId: 'inl', tekst: null }); }")
    d = pN.evaluate(DOC); m = re.search(SEC, d['html'], re.S); h = m.group(1) if m else ''
    check('I5 de zin staat al als eigen blok erboven (zoals in offertes van vóór v4.138.0): niet dubbel', h.count(ZIN) == 1 and h.startswith(ZIN_DIV), h[:300])
    check('I6 en ook in de echte PDF één keer', re.sub(r'\s+', ' ', pdftekst(base64.b64decode(d['pdf']))).count(ZIN) == 1)
    c0 = pN.evaluate(CTL)
    check('I7 de controle noemt dat blok met de zin geen andere tekst naast de tekst uit de calculatie', not any('andere tekst' in x['t'] for x in c0), c0)
    pN.evaluate("() => { _offCfg().secties.werkzaamheden.blokken[0] = { variantId: 'w1', tekst: null }; }")
    h = werk_html(); c0 = pN.evaluate(CTL)
    check('I8 een andere bibliotheektekst erboven: die blijft, de zin staat direct boven het blok, en de controle vraagt of ze niet hetzelfde beschrijven', h.startswith('<div class="off-tekst"><ul') and h.count(ZIN_DIV + '<div class="off-tekst"><strong>Woonkamer en Hal: Plinten') == 1 and any('andere tekst' in x['t'] for x in c0), (h[:200], c0))
    pN.evaluate("() => { _offCfg().secties.werkzaamheden.blokken = [{ variantId: 'w1', tekst: null }]; }")
    h = werk_html()
    check('I9 zonder het blok uit de calculatie: geen zin', ZIN not in h and 'Houtwerk dekkend' in h, h[:200])
    pN.evaluate(OPZET, {'calc': True})
    pN.evaluate("() => { data.bewerkingen.forEach(b => { b.klantVol = ''; b.klantWn = ''; }); }")
    d = pN.evaluate(DOC)
    check('I10 het blok levert geen tekst op: ook geen losse zin en geen kop', ZIN not in d['html'] and 'Welke werkzaamheden' not in d['html'])
    pN.evaluate(OPZET, {'calc': True})
    pN.evaluate("() => { window.__vv = _offVulVelden; _offVulVelden = function (t, a, c) { if (t === '" + ZIN + "') throw new Error('proef'); return window.__vv(t, a, c); }; }")
    h = werk_html()
    check('I11 gaat het zoeken van de zin fout, dan komt het document er gewoon, zonder zin', '<strong>Woonkamer en Hal: Plinten</strong>' in h and ZIN not in h, h[:300])
    check('I12 en de controle loopt dan ook gewoon door', isinstance(pN.evaluate(CTL), list))
    pN.evaluate("() => { _offVulVelden = window.__vv; }")
    foutN[:] = [f for f in foutN if 'proef' not in str(f)]

    rest = [u for u in nepN.buiten if not u.startswith('https://fonts.googleapis.com/') and not u.startswith('https://fonts.gstatic.com/')]
    check('Z1 buiten Supabase en de bibliotheken vroeg de pagina alleen het lettertype, en ook dat is hier beantwoord', not rest, rest[:5])
    check('Z2 geen scriptfouten in de hele run', not foutN, foutN)
    b.close()

goed = sum(1 for x in uitslag if x[1]); fout = [x for x in uitslag if not x[1]]
print('\n%d controles, %d goed, %d fout' % (len(uitslag), goed, len(fout)))
for x in fout: print('  FOUT: ' + x[0])
sys.exit(1 if fout else 0)
