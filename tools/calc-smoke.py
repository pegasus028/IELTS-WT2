#!/usr/bin/env python3
"""Headless smoke test for the Calculating Engine (Scriptorium mode, calc.js), offline/demo mode.
Usage: python3 tools/calc-smoke.py [--phone]   (Playwright + Chromium). Screenshots in tools/shots/calc-*.png.
Runs: landing → High (p-cars-city, Band 7, the D3 direction, every right option) → finish → "Now write it yourself"
(plan filled) · Medium (typed program values; AI off, so the rules decide) · Low (all slots, one run) · Exam (one run)
· a High run that chooses the second direction (D1) · a 390 px phone run. Fails on any console error."""
import os, sys, http.server, threading, socketserver, functools
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SHOTS = os.path.join(ROOT, 'tools', 'shots'); os.makedirs(SHOTS, exist_ok=True)
PORT = 8771
BASE = os.environ.get('BASE')
if not BASE:
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(('127.0.0.1', PORT), functools.partial(Quiet, directory=ROOT))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    BASE = 'http://127.0.0.1:%d/' % PORT
errors = []
def shot(page, name): page.screenshot(path=os.path.join(SHOTS, 'calc-' + name + '.png'), full_page=True)
def say(m): print('·', m)

def login(page, sid):
    page.goto(BASE + 'index.html'); page.wait_for_timeout(500)
    page.evaluate("localStorage.setItem('pc.apiUrl','off')"); page.reload(); page.wait_for_timeout(500)
    page.click('#tab-new'); page.fill('#f-id', sid); page.fill('#f-name', 'Ploy'); page.fill('#f-pw', 'test1234'); page.click('#btn-go')
    page.wait_for_selector('#screen-app:not(.hidden)', timeout=8000)
    page.evaluate("window.Story.unlockAll(window.PCHost.p); window.PCHost.paintHeader()")

def open_engine(page):
    page.evaluate("location.hash='writer'"); page.evaluate("window.PCHost.show('writer')"); page.wait_for_timeout(300)
    page.click('[data-scrmode=calc]'); page.wait_for_selector('#cv-start', timeout=8000)
    if page.query_selector('#cv-story-ok'): page.click('#cv-story-ok'); page.wait_for_selector('#cv-start')

def pick(page, pid, band, level):
    page.click('.cv-pr[data-pid="%s"]' % pid)
    page.check('input[name=cv-band][value="%d"]' % band); page.check('input[name=cv-level][value="%s"]' % level)
    page.click('#cv-start'); page.wait_for_timeout(300)

def run_high(page, want_dir=None, shots=None):
    n = 0
    while page.query_selector('#cv-q') and not page.query_selector('.cv-res'):
        q = page.query_selector('#cv-q')
        if not q: break
        if page.query_selector('.cv-dir'):
            target = page.query_selector('.cv-dir:not([disabled])') if not want_dir else None
            if want_dir:
                names = page.evaluate("Array.from(document.querySelectorAll('.cv-dir')).map(b=>b.innerText)")
                for i, nm in enumerate(names):
                    if want_dir in nm: target = page.query_selector_all('.cv-dir')[i]
            target.click(); page.wait_for_timeout(1000); n += 1; continue
        ok = page.evaluate("(function(){var R=null;return null})()")
        # the right option: ask the engine for the current step's ok text
        txt = page.evaluate("""(function(){var h=document.querySelector('#cv-q .gd-ask');var opts=Array.from(document.querySelectorAll('#cv-q .gd-opt'));
          var p=window.CalcRoomDebug&&window.CalcRoomDebug();return p?p.ok:null})()""")
        btns = page.query_selector_all('#cv-q .gd-opt')
        hit = None
        for b in btns:
            if txt and b.inner_text().strip() == txt.strip(): hit = b
        if not hit: raise SystemExit('no right option found for: %r' % txt)
        if shots and n in shots: shot(page, shots[n])
        hit.click(); page.wait_for_timeout(750); n += 1
        if n > 40: raise SystemExit('too many steps')
    return n

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/opt/pw-browsers/chromium/chrome' if os.path.exists('/opt/pw-browsers/chromium/chrome') else None)
    ctx = b.new_context(viewport={'width': 1200, 'height': 900})
    page = ctx.new_page()
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.add_init_script("window.__calcDebug=1")

    say('landing'); login(page, 'calc-01'); open_engine(page); shot(page, '01-landing')
    assert page.evaluate("document.querySelectorAll('.cv-pr').length") >= 6
    say('High · p-cars-city · Band 7'); pick(page, 'p-cars-city', 7, 'high')
    n = run_high(page, want_dir='Combine', shots={0: '02-high-type', 4: '03-high-direction-done', 5: '04-high-position', 12: '05-high-mech'})
    page.wait_for_selector('.cv-res'); shot(page, '06-finish')
    assert '100%' in page.inner_text('.cv-res'), page.inner_text('.cv-res')
    xp = page.evaluate("window.PCHost.p.xp")
    say('  %d steps, merits now %s' % (n, xp))
    page.click('.cv-bands [data-b="8"]'); page.wait_for_timeout(200); shot(page, '07-finish-band8')
    page.click('#cv-write'); page.wait_for_timeout(800)
    assert page.is_visible('#wr-fromcast'), 'plan not filled in the Scriptorium'
    assert 'Calculating Engine' in page.inner_text('#wr-fromcast')
    shot(page, '08-write-it-yourself')

    say('High · p-cars-city · Band 7 · direction D1 (favour view A)')
    open_engine(page); pick(page, 'p-cars-city', 7, 'high')
    run_high(page, want_dir='Favour view A'); page.wait_for_selector('.cv-res')
    assert 'close the busiest' in page.inner_text('.cv-tab').lower() or 'busiest' in page.inner_text('.cv-tab').lower()

    say('Medium · p-fast-food-tax · Band 6')
    open_engine(page); pick(page, 'p-fast-food-tax', 6, 'medium')
    steps = 0
    while not page.query_selector('.cv-res'):
        if page.query_selector('#cv-in'):
            txt = page.evaluate("window.CalcRoomDebug().ok")
            if steps == 0: page.fill('#cv-in', 'by cutting sugar'); page.click('#cv-commit'); page.wait_for_timeout(300); shot(page, '09-medium-nearly')
            page.fill('#cv-in', txt); page.click('#cv-commit'); page.wait_for_timeout(1000); steps += 1
        elif page.query_selector('.cv-dir'):
            page.query_selector('.cv-dir:not([disabled])').click(); page.wait_for_timeout(1000)
        else:
            txt = page.evaluate("window.CalcRoomDebug().ok")
            for bt in page.query_selector_all('#cv-q .gd-opt'):
                if bt.inner_text().strip() == txt.strip(): bt.click(); break
            page.wait_for_timeout(750)
    shot(page, '10-medium-finish')

    say('Low · p-youth-unemployment · Band 8')
    open_engine(page); pick(page, 'p-youth-unemployment', 8, 'low'); shot(page, '11-low-sheet')
    page.evaluate("""(function(){var D=window.Calc.derive('p-youth-unemployment',8,'P1');Object.keys(D.vars).forEach(function(k){var i=document.getElementById('cv-in-'+k);if(i)i.value=D.vars[k];});document.getElementById('cv-in-mechA').value='by '+D.vars.mechA;})()""")
    page.click('#cv-run'); page.wait_for_timeout(300); shot(page, '12-low-run')
    assert '13 of 14' in page.inner_text('.cv-sheet'), page.inner_text('.cv-sheet')[:300]
    page.evaluate("document.getElementById('cv-in-mechA').value=window.Calc.derive('p-youth-unemployment',8,'P1').vars.mechA")
    page.click('#cv-run'); page.wait_for_timeout(200); page.click('#cv-fin'); page.wait_for_selector('.cv-res'); shot(page, '13-low-finish')

    say('Exam · p-rural-youth · Band 6')
    open_engine(page); pick(page, 'p-rural-youth', 6, 'exam'); shot(page, '14-exam')
    page.click('#cv-run'); page.wait_for_selector('.cv-res')

    say('phone 390 px · p-cctv-everywhere · Band 8 · High')
    ph = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
    ph.add_init_script("window.__calcDebug=1"); pp = ph.new_page(); pp.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None); pp.on('pageerror', lambda e: errors.append(str(e)))
    login(pp, 'calc-02'); open_engine(pp); shot(pp, '15-phone-landing')
    pick(pp, 'p-cctv-everywhere', 8, 'high')
    run_high(pp, shots={6: '16-phone-step'}); pp.wait_for_selector('.cv-res'); shot(pp, '17-phone-finish')
    wide = pp.evaluate("document.documentElement.scrollWidth")
    assert wide <= 392, 'phone page is %d px wide' % wide

    b.close()
print('console errors:', len(errors))
for e in errors[:10]: print('  ', e)
print('calc-smoke: ' + ('OK' if not errors else 'FAILED'))
sys.exit(1 if errors else 0)
