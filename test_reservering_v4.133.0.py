# test_reservering_v4.133.0.py — periodereservering bij een offerte, stap 1 (calculatie)
#
# Draait de ECHTE index.html in Chromium (Playwright). Niets gaat naar buiten: de pagina,
# de bibliotheken en elke aanroep van Supabase worden hier onderschept en beantwoord.
# De oude versie (v4.132.2) draait ernaast om te bewijzen dat een offerte zonder
# reservering letter voor letter gelijk blijft.
#
# Gebruik: python3 test_reservering_v4.133.0.py <nieuw index.html> <oud index.html> <map met bibliotheken>
import sys, json, base64, re, subprocess, tempfile, datetime, os
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright

NIEUW, OUD, LIBS = sys.argv[1], sys.argv[2], sys.argv[3]
ROOT = 'https://gianernes.github.io/schilders-calc/'
SB = 'https://gjcjpigirqbpkjkymbio.supabase.co'
ZIN_MAART = 'Wij reserveren maart 2027 voor u tot en met 20 december 2026. Daarna kunnen wij deze periode niet meer toezeggen.'
PLANTEKST = 'We plannen de werkzaamheden in overleg met u in. Dat kan vanaf maart 2027. De uitvoering duurt circa {werkdagen} werkdagen.'

uitslag = []
def check(naam, ok, detail=''):
    uitslag.append((naam, bool(ok), detail))
    print(('GOED  ' if ok else 'FOUT  ') + naam + ((' — ' + str(detail)) if (detail and not ok) else ''))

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
        self.rij = []            # plan_reserveringen van deze calculatie
        self.links = []          # accordeerlinks met een reservering
        self.fout_plan = False   # plan_reserveringen geeft een fout
        self.fout_kolom = False  # kolom reservering ontbreekt
        self.schrijf = []        # (methode, pad, body)
        self.uploads = []        # (pad, bytes)
        self.lees = []
        self.buiten = []         # alles wat niet onderschept hoorde te worden
        self.cfg = None          # offerte_config zoals die in de database staat
    def handel(self, route):
        req = route.request
        u = urlparse(req.url)
        pad, q, m = u.path, parse_qs(u.query), req.method
        def js(body, status=200):
            route.fulfill(status=status, content_type='application/json', body=json.dumps(body),
                          headers={'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*'})
        if m == 'OPTIONS': return js({})
        if pad.startswith('/auth/'): return js({}, 200)
        if pad.startswith('/storage/'):
            if m in ('POST', 'PUT'):
                self.uploads.append((pad, req.post_data_buffer or b''))
                return js({'Key': pad})
            return js({})
        if pad.startswith('/functions/'):
            self.schrijf.append((m, pad, req.post_data))
            return js({'ok': True, 'naar': 'klant@voorbeeld.nl', 'stempel': True, 'soort': 'offerte'})
        if pad.startswith('/rest/v1/'):
            tabel = pad[len('/rest/v1/'):]
            if m == 'GET':
                self.lees.append((tabel, u.query))
                if tabel == 'calculaties' and self.cfg is not None:
                    rij = {'offerte_config': self.cfg}
                    return js(rij if 'vnd.pgrst.object' in (req.headers.get('accept') or '') else [rij])
                if tabel == 'plan_reserveringen':
                    if self.fout_plan: return js({'message': 'proeffout: tabel onbereikbaar', 'code': 'XX000'}, 500)
                    return js(self.rij)
                if tabel == 'offerte_accorderingen' and 'reservering' in q:
                    if self.fout_kolom: return js({'message': 'column offerte_accorderingen.reservering does not exist', 'code': '42703'}, 400)
                    return js(self.links)
                return js([])
            self.schrijf.append((m, tabel, req.post_data))
            return js([], 201 if m == 'POST' else 200)
        return js({})

def start(browser, html_pad, tz='Europe/Amsterdam', nu='2026-12-06T12:00:00'):
    ctx = browser.new_context(timezone_id=tz, locale='nl-NL')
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

OPZET = """(o) => {
  const c = _newCalcObj('Proef | Buitenwerk');
  c.__loaded = true; c.klant = 'Jansen'; c.status = 'concept';
  const od = c.hoofdgroepen[0].onderdelen[0];
  od.regels.push({ id: 'r1', naam: 'Kozijnen', actief: true, hoeveelheid: 100, toeslag: 0, systeemNaam: 'Proefsysteem', systeemEenheid: 'm²', stappen: [{ minuten: 36, percentage: 100 }] });
  if (o.optie) {
    od.regels.push({ id: 'r2', naam: 'Schuur', actief: (o.optie === 'aan'), optieId: 'o1', hoeveelheid: 50, toeslag: 0, systeemNaam: 'Proefsysteem', systeemEenheid: 'm²', stappen: [{ minuten: 36, percentage: 100 }] });
  }
  data.offerteTeksten = [{ id: 'v1', sectie: 'planning', naam: 'Met duurindicatie', inhoud: 'We plannen de werkzaamheden in overleg met u in. Dat kan vanaf  . De uitvoering duurt circa {werkdagen} werkdagen.', volgorde: 20 }];
  data.calculaties = [c]; data.activeCalcId = c.id;
  const cfg = _offCfg();
  cfg.offertedatum = '2026-12-06'; cfg.geldigTot = '2026-12-27'; cfg.offerteNummerVrij = '260999'; cfg.email = 'klant@voorbeeld.nl';
  cfg.secties.planning = { aan: true, blokken: [{ variantId: 'v1', tekst: o.plantekst }] };
  if (o.optie) cfg.opties = [{ id: 'o1', soort: 'erbij', titel: 'Schuur', klanttekst: 'De schuur erbij' }];
  if (o.resv) cfg.reservering = o.resv;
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

with sync_playwright() as p:
    b = p.chromium.launch()

    # ============ A. Zonder reservering blijft alles gelijk aan v4.132.2 ============
    print('\n— A. Zonder reservering: gelijk aan de oude versie —')
    ctxN, pN, nepN, foutN = start(b, NIEUW)
    ctxO, pO, nepO, foutO = start(b, OUD)
    check('A1 nieuwe versie laadt zonder scriptfout', not foutN, foutN)
    check('A2 versie is v4.133.0', pN.evaluate('APP_VERSION') == 'v4.133.0')
    for naam, optie in (('zonder opties', None), ('met een optie', 'uit')):
        pN.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': optie}); pO.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': optie})
        dN = pN.evaluate(DOC); dO = pO.evaluate(DOC)
        # het enige verschil mag het versienummer in de voet zijn; dat staat niet in deze documenten
        check('A3 HTML-document gelijk aan oud (' + naam + ')', dN['html'] == dO['html'])
        check('A4 PDF-opbouw gelijk aan oud (' + naam + ')', dN['dd'] == dO['dd'])
        check('A5 PDF-tekst gelijk aan oud (' + naam + ')', pdftekst(base64.b64decode(dN['pdf'])) == pdftekst(base64.b64decode(dO['pdf'])))
        check('A6 geen zin over reserveren (' + naam + ')', 'Wij reserveren' not in dN['html'])
    # reservering: null gedraagt zich als geen
    pN.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': None, 'resv': None})
    check('A7 reservering leeg: geen zin', 'Wij reserveren' not in pN.evaluate(DOC)['html'])
    ctxO.close()

    # ============ B. Rekenhulpjes, in drie tijdzones ============
    print('\n— B. Datums en weeknummers —')
    for tz in ('Europe/Amsterdam', 'America/Los_Angeles', 'Pacific/Auckland'):
        ctx, pg, nep, fout = start(b, NIEUW, tz=tz)
        rijen = pg.evaluate("""() => { const uit = []; let d = new Date(2024, 0, 1);
          for (let i = 0; i < 2600; i++) { const iso = _resvIso(d); const w = _resvWeekNr(iso); uit.push([iso, w.jaar, w.week, _resvMaandag(iso)]); d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); }
          return uit; }""")
        mis = []
        for iso, jaar, week, ma in rijen:
            dt = datetime.date.fromisoformat(iso); ic = dt.isocalendar()
            if (ic[0], ic[1]) != (jaar, week) or ma != (dt - datetime.timedelta(days=dt.weekday())).isoformat(): mis.append(iso)
        check('B1 weeknummer en maandag kloppen met de kalender, 2600 dagen (' + tz + ')', not mis and len(rijen) == 2600, mis[:5])
        r = pg.evaluate("""() => ({
          w1: _resvPeriode('week', '2027-02-03'), m1: _resvPeriode('maand', '2028-02-17'), m2: _resvPeriode('maand', '2027-12-31'),
          rommel: [_resvPeriode('week', '2027-02-31'), _resvPeriode('maand', 'maart'), _resvPeriode('kwartaal', '2027-01-01'), _resvPeriode('week', null)],
          t1: _resvPeriodeTekst('week', '2027-02-01'), t2: _resvPeriodeTekst('maand', '2027-03-15'), t3: _resvPeriodeTekst('week', '2026-12-28'), t4: _resvPeriodeTekst('week', '2027-01-04'),
          k1: _resvPeriodeKort('week', '2027-02-01'), k2: _resvPeriodeKort('week', '2027-03-29'), k3: _resvPeriodeKort('maand', '2027-06-01'),
          wo: _resvWeekOpties('2026-12-06', 78), mo: _resvMaandOpties('2026-12-06', 24), wmee: _resvWeekOpties('2026-12-06', 4, '2025-03-05').map(o => o.van),
          plus: _offIsoPlusDagen('2026-12-06', 14), plus2: _offIsoPlusDagen('2027-03-20', 14)
        })""")
        check('B2 week uit een woensdag wordt maandag t/m zondag (' + tz + ')', r['w1'] == {'soort': 'week', 'van': '2027-02-01', 'tot': '2027-02-07'}, r['w1'])
        check('B3 maand: schrikkelfebruari en december (' + tz + ')', r['m1'] == {'soort': 'maand', 'van': '2028-02-01', 'tot': '2028-02-29'} and r['m2'] == {'soort': 'maand', 'van': '2027-12-01', 'tot': '2027-12-31'}, (r['m1'], r['m2']))
        check('B4 rommel geeft geen periode (' + tz + ')', r['rommel'] == [None, None, None, None], r['rommel'])
        check('B5 tekst voor de klant (' + tz + ')', (r['t1'], r['t2'], r['t3'], r['t4']) == ('week 5 van 2027', 'maart 2027', 'week 53 van 2026', 'week 1 van 2027'), (r['t1'], r['t2'], r['t3'], r['t4']))
        check('B6 tekst op het scherm (' + tz + ')', (r['k1'], r['k2'], r['k3']) == ('week 5 2027 (1 t/m 7 feb)', 'week 13 2027 (29 mrt t/m 4 apr)', 'juni 2027'), (r['k1'], r['k2'], r['k3']))
        wo = [o['van'] for o in r['wo']]
        check('B7 78 weken, aaneengesloten vanaf deze week (' + tz + ')', len(wo) == 78 and wo[0] == '2026-11-30' and all((datetime.date.fromisoformat(wo[i + 1]) - datetime.date.fromisoformat(wo[i])).days == 7 for i in range(77)), wo[:3])
        mo = [o['van'] for o in r['mo']]
        check('B8 24 maanden vanaf deze maand (' + tz + ')', len(mo) == 24 and mo[0] == '2026-12-01' and mo[1] == '2027-01-01' and mo[23] == '2028-11-01' and len(set(mo)) == 24, mo[:3])
        check('B9 een oude keuze blijft in de lijst staan (' + tz + ')', r['wmee'][0] == '2025-03-03' and len(r['wmee']) == 5, r['wmee'])
        check('B10 offertedatum plus 14 dagen, ook over de zomertijd (' + tz + ')', r['plus'] == '2026-12-20' and r['plus2'] == '2027-04-03', (r['plus'], r['plus2']))
        ctx.close()

    # ============ C. De zin in het document ============
    print('\n— C. De zin in de offerte —')
    cid = pN.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': None, 'resv': {'soort': 'maand', 'van': '2027-03-01', 'uren': None}})
    pN.evaluate('(id) => _resvLaden(id, true)', cid)
    d = pN.evaluate(DOC)
    check('C1 zin staat in het HTML-document', ZIN_MAART in d['html'])
    i_kop = d['html'].find('Wanneer kunt u ons verwachten?'); i_txt = d['html'].find('Dat kan vanaf maart 2027'); i_zin = d['html'].find(ZIN_MAART); i_volg = d['html'].find('<h2>', i_zin)
    check('C2 zin staat onder de planningtekst en vóór de volgende kop', 0 < i_kop < i_txt < i_zin and (i_volg == -1 or i_zin < i_volg), (i_kop, i_txt, i_zin, i_volg))
    tekst = pdftekst(base64.b64decode(d['pdf']))
    check('C3 zin staat precies één keer in het document en één keer in de PDF', d['html'].count('Wij reserveren') == 1 and tekst.count('Wij reserveren') == 1, (d['html'].count('Wij reserveren'), tekst.count('Wij reserveren')))
    check('C4 zin staat in de echte PDF', ZIN_MAART in tekst, tekst[-600:])
    check('C5 in de PDF na de planningtekst', 0 < tekst.find('Dat kan vanaf maart 2027') < tekst.find('Wij reserveren maart 2027'))
    check('C6 eigen planningtekst staat er nog, met werkdagen ingevuld', 'De uitvoering duurt circa 4 werkdagen' in d['html'], re.findall(r'circa [^<]{0,20}', d['html']))
    pN.evaluate("() => { _offCfg().reservering = { soort: 'week', van: '2027-02-03', uren: null }; }")
    d = pN.evaluate(DOC)
    check('C7 week: "week 5 van 2027"', 'Wij reserveren week 5 van 2027 voor u tot en met 20 december 2026. Daarna kunnen wij deze periode niet meer toezeggen.' in d['html'])
    pN.evaluate("() => { _offCfg().reservering = { soort: 'maand', van: '2027-03-01', uren: null }; _offCfg().offertedatum = '2026-12-10'; }")
    check('C8 datum volgt de offertedatum (10 dec → 24 dec)', 'tot en met 24 december 2026' in pN.evaluate(DOC)['html'])
    pN.evaluate("() => { _offCfg().offertedatum = '2026-12-06'; _offCfg().secties.planning.aan = false; }")
    check('C9 blok Planning uit: geen zin', 'Wij reserveren' not in pN.evaluate(DOC)['html'])
    pN.evaluate("() => { _offCfg().secties.planning = { aan: true, blokken: [{ variantId: null, tekst: null }] }; }")
    d = pN.evaluate(DOC)
    check('C10 blok Planning aan zonder eigen tekst: zin staat er toch, onder de kop', ZIN_MAART in d['html'] and d['html'].find('Wanneer kunt u ons verwachten?') < d['html'].find(ZIN_MAART))
    pN.evaluate("(t) => { _offCfg().secties.planning = { aan: true, blokken: [{ variantId: 'v1', tekst: t }] }; }", PLANTEKST)
    pN.evaluate("() => openOffertePreview()")
    check('C11 zin staat in het voorbeeld', ZIN_MAART in pN.evaluate("document.getElementById('offPreviewBody').innerText"))
    lc = pN.evaluate("() => { try { return JSON.stringify(_leescontroleVerzamel()); } catch (e) { return 'FOUT ' + e.message; } }")
    check('C12 zin gaat mee naar de leescontrole', ZIN_MAART in lc, lc[:200])

    # ============ D. Uren ============
    print('\n— D. Uren —')
    u = pN.evaluate("() => ({ basis: _resvBasisUren(data.calc), dagen: _calcDays(), s: data.calc.schilders, ud: data.calc.uurDag })")
    check('D1 uren = werkdagen werkelijk × schilders × uur per dag (4 × 2 × 7,5 = 60)', u['basis'] == 60 and abs(u['dagen'] * u['s'] * u['ud'] - 60) < 1e-9, u)
    pN.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': 'uit', 'resv': {'soort': 'maand', 'van': '2027-03-01', 'uren': None}})
    u = pN.evaluate("() => ({ basis: _resvBasisUren(data.calc), dagen: _calcDays() })")
    check('D2 optie niet gekozen: uren van de basis (60)', u['basis'] == 60 and u['dagen'] == 4, u)
    pN.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': 'aan', 'resv': {'soort': 'maand', 'van': '2027-03-01', 'uren': None}})
    u = pN.evaluate("() => { const voor = data.calc.hoofdgroepen[0].onderdelen[0].regels[1].actief; const b = _resvBasisUren(data.calc); return { basis: b, dagen: _calcDays(), voor: voor, na: data.calc.hoofdgroepen[0].onderdelen[0].regels[1].actief }; }")
    check('D3 optie aangevinkt in de calculatie: nog steeds de basis (60), terwijl de calculatie op 6 dagen staat', u['basis'] == 60 and u['dagen'] == 6, u)
    check('D4 het vinkje van de optie staat na het rekenen weer zoals het stond', u['voor'] is True and u['na'] is True, u)
    u = pN.evaluate("() => { data.calc.schilders = 2; data.calc.uurDag = 3; return _resvBasisUren(data.calc); }")
    check('D5 korte dagen (3 uur per dag): uren blijven de uren van het werk', u == 60, u)
    u = pN.evaluate("() => { data.calc.hoofdgroepen[0].onderdelen[0].regels = []; return _resvBasisUren(data.calc); }")
    check('D6 lege calculatie: geen uren (null)', u is None, u)

    # ============ E. Het vak in Offerte-instellingen ============
    print('\n— E. Het vak Periode reserveren —')
    cid = pN.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': None})
    nepN.schrijf.clear()
    pN.evaluate('(id) => _resvLaden(id, true)', cid)
    pN.evaluate('() => renderOfferteBlok()')
    VAK = "(() => { const b = document.getElementById('offerteInstellingenBlok'); const s = [...b.querySelectorAll('select')].filter(x => (x.getAttribute('onchange') || '').includes('_resv')); const i = [...b.querySelectorAll('input')].filter(x => (x.getAttribute('onchange') || '').includes('_resv')); return { n: s.length, soort: s[0] ? s[0].value : null, van: s[1] ? s[1].value : null, opties: s[1] ? s[1].options.length : 0, uren: i[0] ? i[0].value : null, dicht: s[0] ? s[0].disabled : null, tekst: b.innerText }; })()"
    v = pN.evaluate(VAK)
    check('E1 vak staat er, op Geen, met uitleg', v['n'] == 1 and v['soort'] == '' and 'Geen: er komt geen zin in de offerte en geen strook in de planning.' in v['tekst'], v)
    check('E2 de bestaande velden staan er nog (Offertedatum, Geldig tot, Bijlagen in PDF)', all(x in v['tekst'] for x in ('Offertedatum', 'Geldig tot', 'Bijlagen in PDF')))
    KIES = "(a) => { const b = document.getElementById('offerteInstellingenBlok'); const s = [...b.querySelectorAll(a.wat)].filter(x => (x.getAttribute('onchange') || '').includes('_resv'))[a.i]; s.value = a.v; s.dispatchEvent(new Event('change', { bubbles: true })); }"
    pN.evaluate(KIES, {'wat': 'select', 'i': 0, 'v': 'maand'})
    v = pN.evaluate(VAK)
    check('E3 Een maand gekozen: lijst met 24 maanden, nog niets gekozen', v['n'] == 2 and v['soort'] == 'maand' and v['van'] == '' and v['opties'] == 25 and 'Kies nog de maand.' in v['tekst'], v)
    check('E4 zolang de maand niet gekozen is: geen zin in het document', 'Wij reserveren' not in pN.evaluate(DOC)['html'])
    pN.evaluate(KIES, {'wat': 'select', 'i': 1, 'v': '2027-03-01'})
    v = pN.evaluate(VAK)
    check('E5 maart 2027 gekozen: de zin staat in het vak, uren voorgevuld met 60', v['van'] == '2027-03-01' and ZIN_MAART in v['tekst'] and v['uren'] == '60' and 'uit de calculatie, basis zonder opties' in v['tekst'], v)
    pN.wait_for_timeout(900)
    patches = [json.loads(x[2]) for x in nepN.schrijf if x[0] == 'PATCH' and x[1] == 'calculaties' and x[2] and 'offerte_config' in x[2]]
    check('E6 de keuze is opgeslagen in de calculatie', patches and patches[-1]['offerte_config'].get('reservering') == {'soort': 'maand', 'van': '2027-03-01', 'uren': None}, patches[-1]['offerte_config'].get('reservering') if patches else 'geen opslag')
    check('E7 er is niets naar plan_reserveringen geschreven', not [x for x in nepN.schrijf if 'plan_reserveringen' in x[1]])
    pN.evaluate(KIES, {'wat': 'input', 'i': 0, 'v': '80.5'})
    v = pN.evaluate(VAK)
    check('E8 uren overschreven naar 80,5', v['uren'] == '80.5' and 'zelf ingevuld; calculatie: 60' in v['tekst'] and pN.evaluate("_offCfg().reservering.uren") == 80.5, v['uren'])
    pN.evaluate(KIES, {'wat': 'input', 'i': 0, 'v': ''})
    check('E9 uren leeggemaakt: weer uit de calculatie', pN.evaluate(VAK)['uren'] == '60' and pN.evaluate("_offCfg().reservering.uren") is None)
    pN.evaluate(KIES, {'wat': 'select', 'i': 0, 'v': 'week'})
    v = pN.evaluate(VAK)
    check('E10 wisselen naar week: de week waarin de maand begon (week 9, 1 t/m 7 mrt)', v['soort'] == 'week' and v['van'] == '2027-03-01' and v['opties'] == 79 and 'week 9 van 2027' in v['tekst'], (v['van'], v['opties']))
    sam = pN.evaluate("() => { _kblokSamenvattingen(); const el = document.getElementById('kwsum_offerte'); return el ? el.textContent : 'element ontbreekt'; }")
    check('E11 de kop van het blok noemt de reservering', 'reservering week 9 van 2027' in sam and 'geldig tot' in sam, sam)
    pN.evaluate(KIES, {'wat': 'select', 'i': 0, 'v': ''})
    v = pN.evaluate(VAK)
    check('E12 terug naar Geen: keuze weg, geen zin', v['n'] == 1 and pN.evaluate("_offCfg().reservering") is None and 'Wij reserveren' not in pN.evaluate(DOC)['html'])
    dup = pN.evaluate("() => { const cfg = JSON.parse(JSON.stringify(_offCfg())); cfg.reservering = { soort: 'maand', van: '2027-03-01', uren: 12 }; return _dupCfgWitteLijst(cfg, true); }")
    check('E13 dupliceren neemt de reservering niet mee', 'reservering' not in dup and 'secties' in dup, list(dup.keys()))

    # ============ F. Vastleggen na de eerste mail, verlopen, weggehaald ============
    print('\n— F. Vast na verzending —')
    cid = pN.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': None, 'resv': {'soort': 'maand', 'van': '2027-03-01', 'uren': None}})
    RIJ = {'id': 'x1', 'soort': 'maand', 'van': '2027-03-01', 'tot': '2027-03-31', 'uren': 91.2, 'verzonden_op': '2026-12-04', 'vervalt_op': '2026-12-18', 'weggehaald_op': None, 'weggehaald_reden': None, 'aangemaakt_door': 'administratie@ernes.nl', 'created_at': '2026-12-04T10:00:00+00:00'}
    nepN.rij = [RIJ]; nepN.links = [{'id': 'l1', 'token': 't1', 'status': 'open', 'reservering': {'soort': 'maand'}, 'eerst_gemaild_op': '2026-12-04T10:00:00+00:00'}]
    pN.evaluate('(id) => _resvLaden(id, true)', cid); pN.evaluate('() => renderOfferteBlok()')
    ZIN18 = 'Wij reserveren maart 2027 voor u tot en met 18 december 2026.'
    check('F1 er staat een rij in de planning: het document toont háár datum (18 dec), niet offertedatum + 14', ZIN18 in pN.evaluate(DOC)['html'])
    v = pN.evaluate(VAK)
    check('F2 velden dicht, uren van de rij (91,2), tekst "Staat in de planning"', v['dicht'] is True and v['uren'] == '91.2' and 'Staat in de planning' in v['tekst'] and 'Dit ligt vast' in v['tekst'], v)
    pN.evaluate("() => { _resvCfgSoort(''); _resvCfgVan('2027-06-01'); _resvCfgUren('5'); _offCfg().offertedatum = '2026-12-12'; }")
    check('F3 wijzigen lukt niet meer; een nieuwe offertedatum (V2) verandert de zin niet', pN.evaluate("JSON.stringify(_offCfg().reservering)") == json.dumps({'soort': 'maand', 'van': '2027-03-01', 'uren': None}, separators=(',', ':')) and ZIN18 in pN.evaluate(DOC)['html'])
    st = pN.evaluate("() => { const s = _resvStandNu(data.calc, true); return { link: _resvVoorLink(s, 'gian'), stop: _resvLinkStop(s, _resvCache, true) }; }")
    check('F4 een V2-link binnen de termijn draagt de vaste gegevens', st['stop'] == '' and st['link'] == {'v': 1, 'soort': 'maand', 'van': '2027-03-01', 'tot': '2027-03-31', 'uren': 91.2, 'vervalt_op': '2026-12-18', 'door': 'gian'}, st)
    # de datum is voorbij
    pN.clock.set_fixed_time(datetime.datetime.fromisoformat('2026-12-19T09:00:00'))
    st = pN.evaluate("() => { const s = _resvStandNu(data.calc, true); return { zin: _resvZin(data.calc), link: _resvVoorLink(s, 'gian'), stop: _resvLinkStop(s, _resvCache, true), html: _bouwOfferteDocHtml().includes('Wij reserveren') }; }")
    check('F5 dag na de datum: geen zin meer in een nieuw document, link belooft niets, geen blokkade', st == {'zin': '', 'link': None, 'stop': '', 'html': False}, st)
    pN.clock.set_fixed_time(datetime.datetime.fromisoformat('2026-12-18T23:30:00'))
    check('F6 op de laatste dag zelf staat de zin er nog', ZIN18 in pN.evaluate("_bouwOfferteDocHtml()"))
    pN.clock.set_fixed_time(datetime.datetime.fromisoformat('2027-01-15T09:00:00'))
    pN.evaluate("() => { data.calc.status = 'geaccepteerd'; }")
    check('F7 geaccepteerd, maar niet op een link met de zin: geen zin', 'Wij reserveren' not in pN.evaluate("_bouwOfferteDocHtml()"))
    nepN.links[0]['status'] = 'akkoord'; pN.evaluate('(id) => _resvLaden(id, true)', cid)
    check('F8 geaccepteerd op een link met de zin: het document blijft gelijk aan wat getekend is', ZIN18 in pN.evaluate("_bouwOfferteDocHtml()"))
    # weggehaald in de planning
    pN.clock.set_fixed_time(datetime.datetime.fromisoformat('2026-12-10T09:00:00'))
    pN.evaluate("() => { data.calc.status = 'verzonden'; }")
    nepN.links[0]['status'] = 'open'; nepN.rij = [dict(RIJ, weggehaald_op='2026-12-09T08:00:00+00:00', weggehaald_reden='klant ziet af')]
    pN.evaluate('(id) => _resvLaden(id, true)', cid); pN.evaluate('() => renderOfferteBlok()')
    v = pN.evaluate(VAK)
    check('F9 in de planning weggehaald: geen zin meer, velden blijven dicht, reden staat erbij', 'Wij reserveren' not in pN.evaluate("_bouwOfferteDocHtml()") and v['dicht'] is True and 'In de planning weggehaald (klant ziet af)' in v['tekst'], v['tekst'][-300:])
    # proefrij: wel een rij, geen keuze in de calculatie
    pN.clock.set_fixed_time(datetime.datetime.fromisoformat('2026-12-06T12:00:00'))
    cid = pN.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': None})
    nepN.rij = [dict(RIJ, aangemaakt_door='claude-proef 06-12-2026')]; nepN.links = []
    pN.evaluate('(id) => _resvLaden(id, true)', cid); pN.evaluate('() => renderOfferteBlok()')
    v = pN.evaluate(VAK)
    check('F10 proefrij zonder keuze in de calculatie: geen zin, vak dicht met uitleg', 'Wij reserveren' not in pN.evaluate("_bouwOfferteDocHtml()") and v['dicht'] is True and 'gezet door claude-proef 06-12-2026' in v['tekst'] and 'Ze is niet hier gekozen' in v['tekst'], v['tekst'][-300:])

    # ============ G. Redenen om geen link te maken ============
    print('\n— G. Stoppen vóór de link —')
    def stand(resv, **kw):
        cid = pN.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': None, 'resv': resv})
        nepN.rij = kw.get('rij', []); nepN.links = []; nepN.fout_plan = kw.get('fout_plan', False); nepN.fout_kolom = kw.get('fout_kolom', False)
        if kw.get('js'): pN.evaluate(kw['js'])
        pN.evaluate('(id) => _resvLaden(id, true)', cid)
        r = pN.evaluate("() => { const s = _resvStandNu(data.calc, true); return { vroeg: _resvLinkStop(s, _resvCache, false), laat: _resvLinkStop(s, _resvCache, true), link: _resvVoorLink(s, 'gian'), ctl: _controleerVerzamel().filter(m => /reserver|Planning staat uit|gereserveerd/i.test(m.t)) }; }")
        nepN.fout_plan = False; nepN.fout_kolom = False
        return r
    M = {'soort': 'maand', 'van': '2027-03-01', 'uren': None}
    r = stand(M)
    check('G1 alles in orde: geen stop, link draagt periode, uren 60 en 20 dec', r['vroeg'] == '' and r['laat'] == '' and r['link'] == {'v': 1, 'soort': 'maand', 'van': '2027-03-01', 'tot': '2027-03-31', 'uren': 60, 'vervalt_op': '2026-12-20', 'door': 'gian'} and r['ctl'] == [], r)
    r = stand(None)
    check('G2 geen reservering: geen stop, niets op de link', r['vroeg'] == '' and r['laat'] == '' and r['link'] is None)
    r = stand(M, js="() => { _offCfg().secties.planning.aan = false; }")
    check('G3 blok Planning uit: stop, ook in de controle als blokkade', 'blok Planning staat uit' in r['vroeg'] and r['link'] is None and r['ctl'] and r['ctl'][0]['n'] == 0, r)
    r = stand(M, js="() => { data.calc.hoofdgroepen[0].onderdelen[0].regels = []; }")
    check('G4 geen uren: stop', 'staan geen uren' in r['vroeg'] and r['link'] is None, r)
    r = stand({'soort': 'maand', 'van': '2027-03-01', 'uren': 40}, js="() => { data.calc.hoofdgroepen[0].onderdelen[0].regels = []; }")
    check('G5 geen uren in de calculatie maar zelf ingevuld (40): geen stop', r['vroeg'] == '' and r['link'] and r['link']['uren'] == 40, r)
    r = stand({'soort': 'week', 'van': '2026-11-23', 'uren': None})
    check('G6 periode in het verleden: stop', 'ligt in het verleden' in r['vroeg'], r)
    r = stand(M, js="() => { _offCfg().offertedatum = '2026-11-20'; }")
    check('G7 oude offertedatum (datum al voorbij): vroeg nog geen stop (datum kan nog op vandaag), laat wel', r['vroeg'] == '' and 'die datum is al voorbij' in r['laat'], r)
    r = stand(M, fout_plan=True)
    check('G8 planning niet leesbaar: stop met de reden, in de controle als aandachtspunt', 'kon niet gelezen worden' in r['vroeg'] and 'proeffout' in r['vroeg'] and r['ctl'] and r['ctl'][0]['n'] == 1, r)
    check('G9 planning niet leesbaar: het document wordt nog wel gebouwd, met de zin', ZIN_MAART in pN.evaluate("_bouwOfferteDocHtml()"))
    r = stand(M, fout_kolom=True)
    check('G10 kolom reservering ontbreekt in de database: stop vóór de link', 'kon niet gelezen worden' in r['vroeg'] and 'does not exist' in r['vroeg'], r)
    r = stand(None, fout_plan=True)
    check('G11 planning niet leesbaar maar geen reservering gekozen: geen stop', r['vroeg'] == '' and r['laat'] == '')

    # ============ H. Een link maken, van begin tot eind ============
    print('\n— H. Link maken —')
    pN.on('dialog', lambda dlg: dlg.accept())
    cid = pN.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': None, 'resv': {'soort': 'maand', 'van': '2027-03-01', 'uren': None}})
    nepN.rij = []; nepN.links = []; nepN.schrijf.clear(); nepN.uploads.clear()
    nepN.cfg = pN.evaluate('JSON.parse(JSON.stringify(_offCfg()))')
    res = pN.evaluate("""async () => { const body = document.createElement('div'); body.id = 'proefBody'; document.body.appendChild(body);
      try { await _accordNieuweLink(data.calc, body, false); } catch (e) { return 'FOUT ' + (e && e.message); }
      return body.innerText.slice(0, 300); }""")
    post = [json.loads(x[2]) for x in nepN.schrijf if x[0] == 'POST' and x[1] == 'offerte_accorderingen']
    check('H1 link gemaakt: één nieuwe rij in offerte_accorderingen', len(post) == 1, res)
    rv = post[0].get('reservering') if post else None
    check('H2 op de link staat de reservering (maart 2027, 60 uur, t/m 20 dec)', rv is not None and {k: rv[k] for k in ('v', 'soort', 'van', 'tot', 'uren', 'vervalt_op')} == {'v': 1, 'soort': 'maand', 'van': '2027-03-01', 'tot': '2027-03-31', 'uren': 60, 'vervalt_op': '2026-12-20'}, rv)
    check('H3 de uren staan niet in de momentopname die naar de klantpagina gaat', post and 'reservering' not in json.dumps(post[0].get('snapshot')) and '"uren"' not in json.dumps(post[0].get('snapshot')))
    pdfs = [u for u in nepN.uploads if u[0].endswith('.pdf')]
    ptxt = pdftekst(pdfs[-1][1][pdfs[-1][1].find(b'%PDF'):]) if pdfs else ''
    check('H4 de PDF die voor de klant is opgeslagen bevat dezelfde zin en datum', ZIN_MAART in ptxt, ptxt[-400:])
    check('H5 de app schrijft zelf niets naar plan_reserveringen', not [x for x in nepN.schrijf if 'plan_reserveringen' in x[1]])
    # zelfde, maar het blok Planning staat uit: geen link, niets geschreven
    cid = pN.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': None, 'resv': {'soort': 'maand', 'van': '2027-03-01', 'uren': None}})
    pN.evaluate("() => { _offCfg().secties.planning.aan = false; }")
    nepN.cfg = pN.evaluate('JSON.parse(JSON.stringify(_offCfg()))')
    nepN.schrijf.clear(); nepN.uploads.clear()
    res = pN.evaluate("""async () => { const body = document.getElementById('proefBody'); await _accordNieuweLink(data.calc, body, false); return body.innerText; }""")
    check('H6 blok Planning uit: geen link, geen PDF, niets gewijzigd, reden in het venster', 'blok Planning staat uit' in res and 'Er is geen link gemaakt' in res and not nepN.uploads and not [x for x in nepN.schrijf if x[1] == 'offerte_accorderingen'], res[:200])
    # zonder reservering: de nieuwe rij heeft geen veld reservering
    cid = pN.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': None})
    nepN.cfg = pN.evaluate('JSON.parse(JSON.stringify(_offCfg()))')
    nepN.schrijf.clear(); nepN.uploads.clear()
    pN.evaluate("""async () => { await _accordNieuweLink(data.calc, document.getElementById('proefBody'), false); }""")
    post = [json.loads(x[2]) for x in nepN.schrijf if x[0] == 'POST' and x[1] == 'offerte_accorderingen']
    check('H7 offerte zonder reservering: link gemaakt zoals voorheen, zonder veld reservering', len(post) == 1 and 'reservering' not in post[0], post[0].keys() if post else res)

    # ============ I. Mailen ============
    print('\n— I. Waarschuwing bij mailen —')
    cid = pN.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': None, 'resv': {'soort': 'maand', 'van': '2027-03-01', 'uren': None}})
    nepN.rij = []; pN.evaluate('(id) => _resvLaden(id, true)', cid)
    w = pN.evaluate("""(id) => { const r = (v, extra) => Object.assign({ calculatie_id: id, status: 'open', reservering: { soort: 'maand', van: '2027-03-01', uren: 60, vervalt_op: v } }, extra || {});
      return [ _resvMailWaarschuwing(r('2026-12-20'), '2026-12-06'), _resvMailWaarschuwing(r('2026-12-06'), '2026-12-06'), _resvMailWaarschuwing(r('2026-12-05'), '2026-12-06'),
               _resvMailWaarschuwing(r('2026-12-05', { eerst_gemaild_op: '2026-12-01T10:00:00Z' }), '2026-12-06'), _resvMailWaarschuwing({ calculatie_id: id, status: 'open' }, '2026-12-06'),
               _resvMailWaarschuwing(r('2026-12-20'), '2026-12-21') ]; }""", cid)
    check('I1 waarschuwing alleen als de datum op de verzenddag voorbij is en de link nog niet gemaild was', w[0] == '' and w[1] == '' and 'al voorbij' in w[2] and w[3] == '' and w[4] == '' and 'al voorbij' in w[5], w)
    # echte klik in het mailvenster: annuleren = geen mail, OK = mail
    keuze = {'ok': False, 'tekst': ''}
    def dlg(d):
        keuze['tekst'] = d.message
        d.accept() if keuze['ok'] else d.dismiss()
    ctxI, pI, nepI, foutI = start(b, NIEUW)
    pI.on('dialog', dlg)
    cid = pI.evaluate(OPZET, {'plantekst': PLANTEKST, 'optie': None, 'resv': {'soort': 'maand', 'van': '2027-03-01', 'uren': None}})
    pI.evaluate('(id) => _resvLaden(id, true)', cid)
    KLIK = """async (a) => { const body = document.createElement('div'); document.body.appendChild(body);
      const rij = { id: 'l9', calculatie_id: a.id, token: 'tok9', status: 'open', snapshot: { klantEmail: 'klant@voorbeeld.nl', aanhef: 'heer Jansen' }, reservering: { soort: 'maand', van: '2027-03-01', tot: '2027-03-31', uren: 60, vervalt_op: a.v } };
      _offerteMailen(data.calc, rij, body); body.querySelector('#acbMailVerstuur').click(); await new Promise(r => setTimeout(r, 700)); body.remove(); }"""
    pI.evaluate(KLIK, {'id': cid, 'v': '2026-12-01'})
    check('I2 datum voorbij en Annuleren: er gaat geen mail uit', not [x for x in nepI.schrijf if 'offerte-verzenden' in x[1]] and 'tot en met 1 december 2026' in keuze['tekst'], keuze['tekst'])
    keuze['ok'] = True
    pI.evaluate(KLIK, {'id': cid, 'v': '2026-12-01'})
    check('I3 datum voorbij en OK: de mail gaat uit', len([x for x in nepI.schrijf if 'offerte-verzenden' in x[1]]) == 1)
    nepI.schrijf.clear(); keuze['tekst'] = ''
    pI.evaluate(KLIK, {'id': cid, 'v': '2026-12-20'})
    check('I4 datum niet voorbij: geen vraag, de mail gaat uit', len([x for x in nepI.schrijf if 'offerte-verzenden' in x[1]]) == 1 and keuze['tekst'] == '', keuze['tekst'])
    blok = pI.evaluate("""(id) => { const r = { calculatie_id: id, reservering: { soort: 'week', van: '2027-02-01', uren: 18.9, vervalt_op: '2026-12-17' } };
      const a = _resvLinkBlokHtml(r); _resvCache.rij = { weggehaald_op: null }; const b = _resvLinkBlokHtml(r); _resvCache.rij = null;
      const c = _resvLinkBlokHtml(Object.assign({ eerst_gemaild_op: '2026-12-18T09:00:00Z' }, r)); return [a, b, c, _resvLinkBlokHtml({ calculatie_id: id })]; }""", cid)
    check('I5 regel in het linkvenster: komt in de planning / staat in de planning / niet gezet / niets', 'week 5 2027 (1 t/m 7 feb), 18,9 uur, tot en met 17 dec 2026' in blok[0] and 'Komt in de planning zodra deze link gemaild is.' in blok[0] and 'Staat in de planning.' in blok[1] and 'niet in de planning gezet' in blok[2] and blok[3] == '', blok)
    check('I6 geen scriptfouten tijdens de hele test', not foutN and not foutI, (foutN, foutI))
    ander = [u for u in (nepN.buiten + nepI.buiten) if not u.startswith('https://fonts.googleapis.com/') and not u.startswith('https://fonts.gstatic.com/')]
    check('I7 niets is naar buiten gegaan: alles onderschept, buiten Supabase en de bibliotheken vroeg de pagina alleen lettertypen', not ander, ander[:3])
    b.close()

goed = sum(1 for _, ok, _ in uitslag if ok)
print('\nUITSLAG: %d van %d GOED' % (goed, len(uitslag)))
for naam, ok, detail in uitslag:
    if not ok: print('  FOUT:', naam, '|', str(detail)[:500])
sys.exit(0 if goed == len(uitslag) else 1)
