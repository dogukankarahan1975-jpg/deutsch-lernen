"""Browser-Tests (Chrome, ohne Bildschirm) für die Deutsch-Lern-App.

Start:  python3 -m http.server 8765   (im Projektordner)
dann:   python3 tests/e2e.py [--chrome /usr/bin/google-chrome]

Sprachausgabe und Spracherkennung werden simuliert (Mock), weil Chrome ohne
Bildschirm keine echten Stimmen/Mikrofone hat. Ergebnisse: tests/results.json
"""
import asyncio, json, re, sys, os, time
from urllib.parse import urlparse
from playwright.async_api import async_playwright

BASE = os.environ.get('BASE', 'http://localhost:8765/')
CHROME = sys.argv[sys.argv.index('--chrome') + 1] if '--chrome' in sys.argv else '/usr/bin/google-chrome'
SHOTS = os.environ.get('SHOTS', '/tmp/shots')
os.makedirs(SHOTS, exist_ok=True)

MOCK_SPEECH = """
(() => {
  window.__spoken = [];
  window.__srQueue = [];
  window.__srStarts = 0;
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
  const synth = {
    speak(u) { window.__spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 5); },
    cancel() {}, getVoices() { return [{ name: 'Anna', lang: 'de-DE', localService: true }]; }, onvoiceschanged: null,
  };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  class MockSR {
    start() {
      window.__srStarts++;
      const r = window.__srQueue.shift() || { text: 'Ja', confidence: 0.9 };
      setTimeout(() => {
        if (r.error) { this.onerror && this.onerror({ error: r.error }); this.onend && this.onend(); return; }
        const res = [{ transcript: r.text, confidence: r.confidence }];
        res.isFinal = true;
        this.onresult && this.onresult({ resultIndex: 0, results: [res] });
        this.onend && this.onend();
      }, 30);
    }
    stop() {} abort() {}
  }
  window.SpeechRecognition = MockSR; window.webkitSpeechRecognition = MockSR;
})();
"""
NO_STT = "delete window.SpeechRecognition; delete window.webkitSpeechRecognition; Object.defineProperty(window,'webkitSpeechRecognition',{value:undefined}); Object.defineProperty(window,'SpeechRecognition',{value:undefined});"
NO_TTS = "Object.defineProperty(window,'speechSynthesis',{value:undefined}); delete window.SpeechSynthesisUtterance; Object.defineProperty(window,'SpeechSynthesisUtterance',{value:undefined});"

results = []
requests = set()


def rec(name, expected, ok, actual='', limit=''):
    results.append({'test': name, 'expected': expected, 'actual': actual, 'status': 'bestanden' if ok else 'FEHLGESCHLAGEN', 'limit': limit})
    print(('✔' if ok else '✘'), name, '–', actual)


async def new_page(browser, init=MOCK_SPEECH, w=390, hgt=844, extra_init=None):
    ctx = await browser.new_context(viewport={'width': w, 'height': hgt}, device_scale_factor=2, is_mobile=True, has_touch=True, accept_downloads=True)
    await ctx.add_init_script(init)
    if extra_init:
        await ctx.add_init_script(extra_init)
    page = await ctx.new_page()
    page.errors = []
    page.on('console', lambda m: page.errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: page.errors.append(str(e)))
    page.on('request', lambda r: requests.add(urlparse(r.url).netloc))
    return ctx, page


async def boot(page, path='', skip_onboarding=True):
    await page.goto(BASE + '?test=1' + ('#' + path if path else ''))
    await page.wait_for_function('window.__appReady === true', timeout=15000)
    if skip_onboarding:
        await page.evaluate("() => { window.__store.get().settings.onboarded = true; return window.__store.save(true); }")
        if path:
            await page.evaluate(f"() => {{ location.hash = '{path}'; }}")
            await page.wait_for_timeout(150)


async def click_text_button(page, scope, text):
    btns = scope.locator('button')
    n = await btns.count()
    for i in range(n):
        b = btns.nth(i)
        t = (await b.inner_text()).strip()
        if t == text and await b.is_enabled():
            await b.click()
            return True
    return False


async def answer(page, correct=True):
    """Beantwortet die aktuelle Übung (nutzt die Testmarkierungen im DOM)."""
    ex = page.locator('.ex:not(.done)').last
    t = await ex.get_attribute('data-type')
    if t in ('choice', 'listen'):
        if correct:
            await ex.locator('.opt[data-correct="1"]').click()
        else:
            await ex.locator('.opt:not([data-correct])').first.click()
    elif t in ('type', 'dictation'):
        ans = await ex.get_attribute('data-answer')
        await ex.locator('input.inp').fill(ans if correct else 'xyzxyz')
        await ex.locator('.ex-body > button.btn.primary').click()
    elif t == 'order':
        ans = await ex.get_attribute('data-answer')
        for w in re.findall(r"[\wÄÖÜäöüßİıŞşĞğÇç-]+", ans):
            pool = ex.locator('.order-pool button.chip:not([disabled])')
            n = await pool.count()
            for i in range(n):
                if (await pool.nth(i).inner_text()).strip() == w:
                    await pool.nth(i).click()
                    break
        await ex.locator('.ex-body > button.btn.primary').click()
    elif t == 'match':
        cols = ex.locator('.match-col')
        left = cols.nth(0).locator('button')
        n = await left.count()
        for i in range(n):
            di = await left.nth(i).get_attribute('data-i')
            await left.nth(i).click()
            await cols.nth(1).locator(f'button[data-i="{di}"]').click()
    elif t in ('speak', 'free'):
        ans = await ex.get_attribute('data-answer') or 'Ich heiße Ayşe und ich wohne in Duisburg.'
        if not correct:
            ans = 'Gestern ich gehe Arzt.'
        kbd = ex.locator('button.kbd')
        if await kbd.count():
            await kbd.first.click()
        inp = ex.locator('.vin .inp')
        await inp.fill(ans)
        await ex.locator('.vin button.btn.primary').first.click()
        await page.wait_for_timeout(50)
        lassen = ex.locator('.fb button:has-text("So lassen")')
        if await lassen.count():
            await lassen.click()
    else:
        raise RuntimeError(f'unbekannter Übungstyp {t}')
    nxt = page.locator('.ex').last.locator('.fb button.next')
    await nxt.wait_for(timeout=3000)
    await nxt.click()


async def drive(page, until, max_steps=300):
    """Klickt sich durch: beantwortet Übungen, drückt Weiter/Los."""
    for _ in range(max_steps):
        if await until():
            return True
        if await page.locator('.sheet').count():
            await page.locator('.sheet button.btn.primary').first.click()
            continue
        if await page.locator('.ex:not(.done)').count():
            await answer(page, True)
            continue
        clicked = False
        for label in ['Weiter', 'Los', 'Los geht’s', 'Fertig']:
            loc = page.locator(f'main button.btn.primary:has-text("{label}")')
            if await loc.count():
                await loc.last.click()
                clicked = True
                break
        if not clicked:
            await page.wait_for_timeout(100)
    return await until()


async def test_onboarding_and_placement(browser):
    ctx, page = await new_page(browser)
    await page.goto(BASE + '?test=1')
    await page.wait_for_function('window.__appReady === true')
    ok = await page.locator('text=Merhaba!').count() > 0
    rec('Erster Start zeigt türkische Begrüßung', 'Begrüßung auf Türkisch', ok, 'sichtbar' if ok else 'fehlt')
    await page.screenshot(path=f'{SHOTS}/onboarding.png')
    await page.click('button.btn.primary')
    await page.click('button.btn.primary')
    await page.click('text=Einstufung starten')
    await page.wait_for_timeout(200)
    await page.click('text=Los geht')
    async def at_profile():
        return '#/profil' in page.url
    n_items = 0
    for _ in range(200):
        if await at_profile():
            break
        if await page.locator('.sheet').count():
            await page.locator('.sheet button.btn.primary').first.click()
            continue
        if await page.locator('.ex:not(.done)').count():
            n_items += 1
            await answer(page, correct=(n_items % 4 != 0))
            continue
        loc = page.locator('main button.btn.primary')
        if await loc.count():
            await loc.last.click()
        else:
            await page.wait_for_timeout(100)
    ok = await at_profile()
    rows = await page.locator('.prow').count()
    prov = await page.locator('.badge').count()
    rec('Einstufung komplett (7 Bereiche, adaptiv)', 'Profil mit 7 Bereichen', ok and rows == 7, f'{n_items} Aufgaben, {rows} Bereiche, {prov}× vorläufig')
    await page.screenshot(path=f'{SHOTS}/profil.png', full_page=True)
    p = await page.evaluate('() => window.__store.get()')
    tests = [u for u, s in p['units'].items() if s['status'] == 'test']
    rec('Einstufung bestimmt Lehrplan', 'bekannte Einheiten → Kurztest', p['placement'] is not None, f"{len(tests)} Einheiten als „Kurztest“, Lücken: {p['placement']['gaps']}")
    # Neustart: Zustand bleibt
    await page.reload()
    await page.wait_for_function('window.__appReady === true')
    p2 = await page.evaluate('() => window.__store.get()')
    rec('Speicherung nach Neustart', 'Einstufung bleibt erhalten', p2['placement'] is not None, 'vorhanden' if p2['placement'] else 'verloren')
    rec('Keine JS-Fehler in Einstufung', 'keine Konsolenfehler', not page.errors, '; '.join(page.errors[:3]) or 'keine')
    await ctx.close()


async def test_all_units(browser):
    ctx, page = await new_page(browser)
    await boot(page)
    units = await page.evaluate('() => window.__ctx.content.units.order')
    passed = []
    for uid in units:
        await page.evaluate(f"() => {{ location.hash = '#/einheit/{uid}'; }}")
        await page.wait_for_timeout(100)
        async def done():
            return await page.locator('.summary').count() > 0
        ok = await drive(page, done, 200)
        st = await page.evaluate(f"() => (window.__store.get().units['{uid}']||{{}}).status")
        if ok and st == 'beherrscht':
            passed.append(uid)
        else:
            print('   Einheit', uid, 'Status', st)
    rec('Alle Lerneinheiten durchspielbar (10 Schritte)', f'{len(units)} Einheiten beherrscht', len(passed) == len(units), f'{len(passed)}/{len(units)}')
    p = await page.evaluate('() => window.__store.get()')
    nsrs = len(p['srs'])
    rec('Wörter/Muster im Wiederholungsplan', '> 100 Einträge', nsrs > 100, f'{nsrs} Einträge')
    rec('Keine JS-Fehler in Einheiten', 'keine Konsolenfehler', not page.errors, '; '.join(page.errors[:3]) or 'keine')

    # Wörter anklickbar + Satzanalyse (im Lesetext)
    await page.evaluate("() => { location.hash = '#/lesen/sms-termin'; }")
    await page.wait_for_timeout(150)
    await page.locator('.doc .sent .ct button.w[data-w="Termin"]').first.click()
    await page.wait_for_selector('.sheet .word-tr')
    tr = await page.locator('.sheet .word-tr').inner_text()
    rec('Wort anklicken → Wörterbuch', 'Türkische Übersetzung im Fenster', bool(tr.strip()), tr.strip()[:40])
    await page.screenshot(path=f'{SHOTS}/wort.png')
    await page.click('.sheet-close')
    await page.locator('.doc .sent .tool[title="Satz erklären"]').first.click()
    await page.wait_for_selector('.sheet .segs')
    nseg = await page.locator('.sheet .seg').count()
    rec('Satzanalyse (automatisch)', 'Satzteile mit Rollen', nseg >= 2, f'{nseg} Satzteile')
    await page.screenshot(path=f'{SHOTS}/satzanalyse.png')
    await page.click('.sheet-close')
    # TR-Knopf
    await page.locator('.doc .sent .tool:has-text("TR")').first.click()
    vis = await page.locator('.sent-tr:not([hidden])').count()
    rec('Türkische Übersetzung von Sätzen', 'TR-Knopf zeigt Übersetzung', vis >= 1, f'{vis} sichtbar')
    # Handgeprüfte Satzanalyse in einer Einheit
    await page.evaluate("() => { location.hash = '#/einheit/verb-platz-2?r=2'; }")
    await page.wait_for_timeout(150)
    for _ in range(8):
        if await page.locator('.explain .sent .tool[title="Satz erklären"]').count():
            break
        sk = page.locator('main button.linkbtn:has-text("Überspringen")')
        if await sk.count():
            await sk.click()
        else:
            await page.locator('main button.btn.primary').last.click()
        await page.wait_for_timeout(80)
    await page.locator('.explain .sent .tool[title="Satz erklären"]').first.click()
    await page.wait_for_selector('.sheet .segs')
    roles = await page.locator('.sheet .seg-q').all_inner_texts()
    rec('Satzanalyse (geprüft): „Ich gehe morgen zum Arzt.“', 'Wer? / Verb / Wann? / Wohin?', roles[:4] == ['Wer?', 'Was macht er/sie?', 'Wann?', 'Wohin?'], ' | '.join(roles))
    await page.click('.sheet-close')
    # Vorlesen
    before = await page.evaluate('() => window.__spoken.length')
    await page.locator('.sent .say').first.click()
    after = await page.evaluate('() => window.__spoken.length')
    rec('Sprachausgabe (🔊)', 'Text wird vorgelesen', after > before, f'{after - before} Ausgabe(n)')

    # Wiederholen: alles fällig machen
    await page.evaluate("() => { const p = window.__store.get(); Object.values(p.srs).slice(0, 12).forEach(i => i.due = 0); return window.__store.save(true); }")
    await page.evaluate("() => { location.hash = '#/wiederholen'; }")
    await page.wait_for_timeout(150)
    why = await page.locator('.why').count()
    await page.screenshot(path=f'{SHOTS}/wiederholen.png')
    async def rdone():
        return await page.locator('.summary').count() > 0
    ok = await drive(page, rdone, 100)
    p = await page.evaluate('() => window.__store.get()')
    grown = [i for i in p['srs'].values() if i['reps'] >= 2]
    rec('Wiederholung mit Begründung „Warum heute?“', 'Begründung + neuer Termin', ok and why > 0 and len(grown) > 0, f'{len(grown)} Einträge mit größerem Abstand')
    # Wissenstest
    await page.evaluate("() => { location.hash = '#/wissenstest'; }")
    await page.wait_for_timeout(150)
    ok = await drive(page, rdone, 60)
    rec('Wissenstest ohne Hilfe', 'Test läuft bis Ergebnis', ok, 'Ergebnis angezeigt' if ok else 'hängt')
    # Fortschritt
    await page.evaluate("() => { location.hash = '#/fortschritt'; }")
    await page.wait_for_timeout(200)
    n = await page.locator('.card.skill').count()
    rec('Fortschritts-Dashboard', '7 Fähigkeiten getrennt', n == 7, f'{n} Fähigkeiten')
    await page.screenshot(path=f'{SHOTS}/fortschritt.png', full_page=True)
    await ctx.close()


async def test_dialogues(browser):
    ctx, page = await new_page(browser)
    await boot(page)
    ids = await page.evaluate('() => window.__ctx.content.dialogues.dialogues.map(d => d.id)')
    okc = 0
    for did in ids:
        await page.evaluate(f"() => {{ location.hash = '#/gespraech/{did}'; }}")
        await page.wait_for_timeout(100)
        await page.click('text=Gespräch starten')
        for _ in range(30):
            if await page.locator('.summary').count():
                break
            hb = page.locator('.hint-btn')
            if await hb.count() and await hb.is_visible():
                await hb.click()
                await page.locator('.help-area .chip').first.click()
            else:
                # Transfer: ohne Hilfe – erst falsch, dann kommt Hilfe
                await page.click('button.kbd')
                await page.fill('.vin .inp', 'äh')
                await page.locator('.vin button.btn.primary').first.click()
            await page.wait_for_timeout(60)
        if await page.locator('.summary').count():
            okc += 1
        else:
            print('   Gespräch hängt:', did)
    rec('Alle Gespräche bis zum Ende spielbar', f'{len(ids)} Gespräche', okc == len(ids), f'{okc}/{len(ids)}')

    # Fehlerkorrektur im Gespräch (ORANGE-Tipp)
    await page.evaluate("() => { location.hash = '#/gespraech/smalltalk'; }")
    await page.wait_for_timeout(100)
    await page.click('text=Gespräch starten')
    async def say_typed(t):
        await page.click('button.kbd')
        await page.fill('.vin .inp', t)
        await page.locator('.vin button.btn.primary').first.click()
        await page.wait_for_timeout(80)
    await say_typed('Ich heiße Ayşe.')
    await say_typed('Ich komme aus der Türkei.')
    await say_typed('Ich wohne seit 2000 in Deutschland.')
    await say_typed('Ich koche gern.')
    await say_typed('Gestern ich gehe Arzt.')
    tip = await page.locator('.bubble.info .errcard.sev-orange').count()
    corr = await page.locator('.bubble.info .sent-text').last.inner_text() if tip else ''
    rec('Fehlerkorrektur (ORANGE) im Gespräch', '„Gestern ich gehe Arzt“ → Korrektur', tip > 0 and 'Gestern bin ich zum Arzt gegangen' in corr, corr.strip())
    await page.screenshot(path=f'{SHOTS}/gespraech.png', full_page=True)
    # Türkisch-Befehl
    await page.click('button.cmd:has-text("Türkçe anlat")')
    trb = await page.locator('.bubble.info .tr').count()
    rec('Türkische Hilfe im Gespräch („Türkçe anlat“)', 'türkische Erklärung erscheint', trb > 0, f'{trb} türkische Hinweise')
    before = await page.evaluate('() => window.__spoken.length')
    await page.click('button.cmd:has-text("Tekrar")')
    after = await page.evaluate('() => window.__spoken.length')
    rec('„Tekrar“ wiederholt den Satz', 'erneut vorgelesen', after > before, f'{after - before}×')
    # ROT: Missverständnis
    await page.evaluate("() => { location.hash = '#/gespraech/arzt-termin'; }")
    await page.wait_for_timeout(100)
    await page.click('text=Gespräch starten')
    await say_typed('Blumen Wetter schön')
    bub = await page.locator('.bubble.tutor').last.inner_text()
    rec('ROT: Missverständnis wird geklärt', 'Nachfrage statt Grammatikbewertung', 'nicht ganz verstanden' in bub and await page.locator('.errcard.sev-orange').count() == 0, bub.strip()[:60])
    # Spracherkennung mit unsicherer Erkennung
    await page.evaluate("() => { window.__srQueue.push({ text: 'Ich möchte ein Termin', confidence: 0.3 }); }")
    await page.click('button.mic')
    await page.wait_for_timeout(100)
    if await page.locator('.sheet').count():
        await page.click('text=Verstanden – Mikrofon benutzen')
        await page.wait_for_timeout(100)
        if not await page.locator('.vin-heard').count():
            await page.click('button.mic')
    await page.wait_for_selector('.vin-heard')
    unsure = await page.locator('.vin .bi.warn').count()
    graded_before = await page.locator('.errcard').count()
    rec('Unsichere Spracherkennung → Nachfrage', 'Hinweis „nicht sicher“ + Bestätigung, keine Bewertung', unsure > 0, f'Hinweis sichtbar: {unsure > 0}, Bewertungen vor Bestätigung: {graded_before}')
    await page.screenshot(path=f'{SHOTS}/unsicher.png')
    await page.click('text=Ja, das habe ich gesagt')
    await page.wait_for_timeout(100)
    rec('Keine JS-Fehler in Gesprächen', 'keine Konsolenfehler', not page.errors, '; '.join(page.errors[:3]) or 'keine')
    await ctx.close()


async def test_read_write(browser):
    ctx, page = await new_page(browser)
    await boot(page)
    texts = await page.evaluate('() => window.__ctx.content.texts.texts.map(t => t.id)')
    okr = 0
    for tid in texts:
        await page.evaluate(f"() => {{ location.hash = '#/lesen/{tid}'; }}")
        await page.wait_for_timeout(80)
        await page.click('text=Fragen zum Text')
        async def done():
            return await page.locator('.summary').count() > 0
        if await drive(page, done, 40):
            okr += 1
    rec('Alle Lesetexte mit Fragen', f'{len(texts)} Texte', okr == len(texts), f'{okr}/{len(texts)}')
    tasks = await page.evaluate('() => window.__ctx.content.writing.tasks.map(t => t.id)')
    okw = 0
    for wid in tasks:
        await page.evaluate(f"() => {{ location.hash = '#/schreiben/{wid}'; }}")
        await page.wait_for_timeout(80)
        async def done():
            return await page.locator('.summary').count() > 0
        if await drive(page, done, 40):
            okw += 1
    rec('Alle Schreibaufgaben', f'{len(tasks)} Aufgaben', okw == len(tasks), f'{okw}/{len(tasks)}')
    # Schreibfehler erkennen
    await page.evaluate("() => { location.hash = '#/schreiben/w-krank'; }")
    await page.wait_for_timeout(100)
    await page.fill('.vin .inp', 'hallo frau schmidt, ich bin krank. ich komme nicht, weil ich habe fieber. ich gehe arzt. viele grüße')
    await page.locator('.vin button.btn.primary').first.click()
    await page.wait_for_timeout(100)
    corr = await page.locator('.corr .sent-text').first.inner_text()
    rec('Schreibkorrektur (Groß/klein, weil, zum Arzt)', 'verbesserter Text', 'Arzt' in corr and 'weil ich Fieber habe' in corr, corr.strip()[:120])
    await page.screenshot(path=f'{SHOTS}/schreiben.png', full_page=True)
    # Formular-Übung wird NICHT gespeichert
    await page.evaluate("() => { location.hash = '#/schreiben/w-formular'; }")
    await page.wait_for_timeout(100)
    before = await page.evaluate('() => JSON.stringify(window.__store.get().errors)')
    await page.fill('.vin .inp', 'vorname: test, nachname: geheim, straße: geheimweg 1')
    await page.locator('.vin button.btn.primary').first.click()
    await page.wait_for_timeout(100)
    after = await page.evaluate('() => JSON.stringify(window.__store.get().errors)')
    rec('Datenschutz: Formular-Übung speichert nichts', 'Fehlerdatenbank unverändert', before == after and 'geheim' not in after, 'unverändert' if before == after else 'verändert')
    rec('Keine JS-Fehler Lesen/Schreiben', 'keine Konsolenfehler', not page.errors, '; '.join(page.errors[:3]) or 'keine')
    await ctx.close()


async def test_fallbacks(browser):
    # ohne Spracherkennung
    ctx, page = await new_page(browser, extra_init=NO_STT)
    await boot(page, '#/gespraech/baeckerei')
    await page.click('text=Gespräch starten')
    mic = await page.locator('button.mic').count()
    kb = await page.locator('.vin .inp').count()
    rec('Ohne Spracherkennung: Tastatur statt Mikrofon', 'kein Mikrofonknopf, Eingabefeld sichtbar', mic == 0 and kb == 1, f'Mikro: {mic}, Eingabe: {kb}')
    await page.screenshot(path=f'{SHOTS}/ohne-mikro.png')
    await page.evaluate("() => { window.__store.get().placementRun = null; window.__store.get().placement = null; location.hash = '#/einstufung'; }")
    await page.wait_for_timeout(150)
    await page.click('text=Los geht')
    await page.click('main button.btn.primary')
    cando = await page.locator('.cando').count()
    rec('Ohne Mikrofon: Selbsteinschätzung Sprechen', '5 Kann-Fragen (vorläufig)', cando == 5, f'{cando} Fragen')
    await ctx.close()
    # ohne Sprachausgabe
    ctx, page = await new_page(browser, extra_init=NO_TTS)
    await boot(page, '#/einheit/laute')
    for _ in range(15):
        if await page.locator('.ex').count():
            break
        await page.locator('main button.btn.primary').last.click()
        await page.wait_for_timeout(60)
    say = await page.locator('button.say').count()
    listen = await page.locator('.listen .sent-text').count()
    rec('Ohne Sprachausgabe: keine toten 🔊-Knöpfe, Hörübung als Text', 'kein 🔊, Text statt Audio', say == 0 and listen == 1, f'🔊: {say}, Text-Ersatz: {listen}')
    await page.screenshot(path=f'{SHOTS}/ohne-tts.png')
    await page.evaluate("() => { window.__store.get().placementRun = null; window.__store.get().placement = null; location.hash = '#/einstufung'; }")
    await page.wait_for_timeout(150)
    await page.click('text=Los geht')
    for _ in range(80):
        if '#/profil' in page.url:
            break
        if await page.locator('.sheet').count():
            await page.locator('.sheet button.btn.primary').first.click()
            continue
        if await page.locator('.cando').count():
            for c in range(5):
                await page.locator('.cando').nth(c).locator('button').first.click()
            await page.click('text=Fertig')
            continue
        if await page.locator('.ex:not(.done)').count():
            await answer(page, True)
            continue
        await page.locator('main button.btn.primary').last.click()
    p = await page.evaluate('() => window.__store.get().placement')
    h = p and p['areas']['hoeren']
    rec('Ohne Sprachausgabe: Hören als „nicht geprüft“ markiert', 'Hören vorläufig/nicht geprüft', bool(h) and h['level'] is None and h['provisional'], json.dumps(h, ensure_ascii=False)[:90] if h else 'kein Ergebnis')
    rec('Keine JS-Fehler bei Fallbacks', 'keine Konsolenfehler', not page.errors, '; '.join(page.errors[:3]) or 'keine')
    await ctx.close()


async def test_export_import_offline_pwa(browser):
    ctx, page = await new_page(browser)
    await boot(page, '#/einheit/verbformen')
    await page.wait_for_timeout(200)
    await page.evaluate("() => { location.hash = '#/einstellungen'; }")
    await page.wait_for_timeout(150)
    async with page.expect_download() as dl:
        await page.click('text=Sicherung speichern')
    d = await dl.value
    path = await d.path()
    data = json.load(open(path))
    ok = data.get('app') == 'deutsch-lernen' and 'profile' in data and data['profile']['units'].get('verbformen')
    rec('Export der Lerndaten', 'JSON-Datei mit Profil', bool(ok), os.path.basename(d.suggested_filename))
    # verändern, dann importieren
    await page.evaluate("() => { window.__store.get().units = {}; return window.__store.save(true); }")
    await page.click('text=Sicherung laden')
    await page.wait_for_timeout(100)
    inp = page.locator('input[type=file]')
    await inp.set_input_files(path)
    await page.wait_for_selector('.sheet')
    await page.click('.sheet button.primary')
    await page.wait_for_timeout(300)
    st = await page.evaluate("() => (window.__store.get().units.verbformen||{}).status")
    rec('Import der Lerndaten (Wiederherstellung)', 'Einheit wieder vorhanden', st is not None, f'Status: {st}')
    # kaputte Datei
    bad = '/tmp/kaputt.json'
    open(bad, 'w').write('{kaputt')
    await page.evaluate("() => { location.hash = '#/einstellungen?x=1'; }")
    await page.wait_for_timeout(100)
    await page.click('text=Sicherung laden')
    await page.locator('input[type=file]').set_input_files(bad)
    await page.wait_for_timeout(300)
    toast = await page.locator('.toast').count()
    rec('Fehlerbehandlung: ungültige Sicherung', 'verständliche Meldung, nichts kaputt', toast > 0, 'Meldung angezeigt' if toast else 'keine Meldung')
    # Service Worker + offline
    await page.reload()
    await page.wait_for_function('window.__appReady === true')
    await page.wait_for_function('navigator.serviceWorker && navigator.serviceWorker.controller !== null', timeout=15000)
    await ctx.set_offline(True)
    await page.reload()
    ok = True
    try:
        await page.wait_for_function('window.__appReady === true', timeout=10000)
    except Exception:
        ok = False
    rec('Offline-Start (Service Worker)', 'App startet ohne Internet', ok, 'startet offline' if ok else 'startet nicht')
    await page.evaluate("() => { location.hash = '#/einheit/arzt'; }")
    await page.wait_for_timeout(200)
    t = await page.locator('main').inner_text()
    rec('Offline: Lerneinheit nutzbar', 'Einheit lädt offline', 'Beim Arzt' in t or 'Lernziel' in t, 'ok' if 'Lernziel' in t else t[:50])
    await ctx.set_offline(False)
    # Installierbarkeit (braucht ein normales, nicht-privates Profil)
    import tempfile
    pw_ctx = await PW.chromium.launch_persistent_context(tempfile.mkdtemp(), executable_path=CHROME, args=['--no-sandbox'], viewport={'width': 390, 'height': 844})
    ppage = pw_ctx.pages[0] if pw_ctx.pages else await pw_ctx.new_page()
    await ppage.goto(BASE)
    await ppage.wait_for_function('window.__appReady === true')
    await ppage.wait_for_function('navigator.serviceWorker && navigator.serviceWorker.controller !== null', timeout=15000)
    cdp = await pw_ctx.new_cdp_session(ppage)
    try:
        r = await cdp.send('Page.getInstallabilityErrors')
        errs = r.get('installabilityErrors', [])
        rec('PWA installierbar (Chrome-Prüfung)', 'keine Installations-Fehler', not errs, json.dumps(errs) if errs else 'keine Fehler')
    except Exception as e:
        rec('PWA installierbar (Chrome-Prüfung)', 'keine Installations-Fehler', False, f'nicht prüfbar: {e}')
    await pw_ctx.close()
    man = await page.evaluate("() => fetch('manifest.webmanifest').then(r => r.json())")
    rec('Manifest gültig', 'Name, Icons 192/512, standalone', man['display'] == 'standalone' and len(man['icons']) >= 2, man['name'])
    await ctx.close()


async def test_buttons_and_layout(browser):
    routes = ['#/home', '#/lernen', '#/sprechen', '#/alltag', '#/lesen', '#/schreiben', '#/wiederholen', '#/fortschritt', '#/einstellungen', '#/datenschutz', '#/einheit/verb-platz-2', '#/lesen/rechnung-strom', '#/gespraech/kasse-kunde', '#/wissenstest', '#/einstufung', '#/nachsprechen']
    for (w, hgt) in [(320, 568), (390, 844)]:
        ctx, page = await new_page(browser, w=w, hgt=hgt)
        await boot(page)
        dead = []
        overflow = []
        for r in routes:
            await page.evaluate(f"() => {{ location.hash = '{r}'; }}")
            await page.wait_for_timeout(150)
            d = await page.evaluate("() => Array.from(document.querySelectorAll('button')).filter(b => !b.dataset.h && b.offsetParent).map(b => b.textContent.trim().slice(0,30))")
            if d:
                dead.append((r, d))
            ov = await page.evaluate('() => document.documentElement.scrollWidth - window.innerWidth')
            if ov > 1:
                overflow.append((r, ov))
            if w == 320:
                await page.screenshot(path=f"{SHOTS}/320{r.replace('#/', '-').replace('/', '-')}.png")
        rec(f'Keine toten Schaltflächen ({w}px)', 'jeder Knopf hat eine Funktion', not dead, json.dumps(dead, ensure_ascii=False)[:200] or 'alle aktiv')
        rec(f'Kein seitliches Scrollen ({w}×{hgt})', 'Inhalt passt in die Breite', not overflow, json.dumps(overflow) if overflow else 'passt')
        await ctx.close()


async def main():
    global PW
    async with async_playwright() as p:
        PW = p
        browser = await p.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
        t0 = time.time()
        for t in [test_onboarding_and_placement, test_all_units, test_dialogues, test_read_write, test_fallbacks, test_export_import_offline_pwa, test_buttons_and_layout]:
            try:
                await t(browser)
            except Exception as e:
                rec(t.__name__, 'läuft ohne Absturz', False, f'Ausnahme: {e}'[:300])
        ext = sorted(h for h in requests if not h.startswith('localhost'))
        rec('Keine externen Aufrufe (keine kostenpflichtigen APIs)', 'nur eigene Dateien', not ext, ', '.join(ext) or 'nur localhost')
        await browser.close()
        print(f'\nDauer: {time.time() - t0:.0f}s')
    json.dump(results, open(os.path.join(os.path.dirname(__file__), 'results.json'), 'w'), ensure_ascii=False, indent=1)
    bad = [r for r in results if r['status'] != 'bestanden']
    print(f"\n{len(results) - len(bad)}/{len(results)} bestanden")
    sys.exit(1 if bad else 0)

asyncio.run(main())
