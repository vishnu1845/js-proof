# End-to-end check of the prototype: python test_proto.py  (or  python test_proto.py "?env=dom"  for the iframe path)
# Needs: pip install playwright && playwright install chromium
import sys, json, pathlib
from playwright.sync_api import sync_playwright
HERE = pathlib.Path(__file__).resolve().parent
URL = (HERE / 'dist' / 'practice-lab.html').as_uri()
env = sys.argv[1] if len(sys.argv) > 1 else ''
errors = []
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1100, 'height': 900})
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: m.type == 'error' and errors.append(m.text))
    pg.goto(URL + env)
    # 1. example run
    ex = pg.locator('#example')
    ex.get_by_role('button', name='▶ Run').click()
    pg.wait_for_selector('#example .meta:has-text("Ran in")')
    print('EXAMPLE:', ex.locator('.console').inner_text())
    # 2. example edit -> infinite loop
    ex.get_by_role('button', name='✎ Edit').click()
    ed = ex.locator('.cm-content')
    ed.click(); pg.keyboard.press('Control+a'); pg.keyboard.type('console.log("before");\nwhile (true) {}\n')
    ex.get_by_role('button', name='▶ Run').click()
    pg.wait_for_selector('#example .log-error', timeout=15000)
    print('LOOP:', ex.locator('.console').inner_text())
    # 3. predict exercise
    cards = pg.locator('.exercise')
    c0 = cards.nth(0)
    c0.locator('textarea').fill('0\n1\n2')
    c0.get_by_role('button', name='Run to check').click()
    pg.wait_for_selector('.exercise >> nth=0 >> .verdict.is-fail')
    print('PREDICT wrong:', c0.locator('.verdict').inner_text().replace('\n',' | '))
    c0.locator('textarea').fill('3 3 3')
    c0.get_by_role('button', name='Run to check').click()
    pg.wait_for_selector('.exercise >> nth=0 >> .verdict.is-pass')
    print('PREDICT right:', c0.locator('.chip').inner_text())
    # 4. write exercise: starter fails
    c1 = cards.nth(1)
    c1.get_by_role('button', name='▶ Run').click()
    pg.wait_for_selector('.exercise >> nth=1 >> .test-summary')
    print('WRITE starter:', c1.locator('.tests').inner_text().replace('\n',' | ')[:400])
    # hint
    c1.get_by_role('button', name='💡 Hint (0/3)').click()
    print('HINT:', c1.locator('.hints').inner_text())
    # type solution
    sol = '''function makeCounter(start = 0) {
let count = start;
return { increment: () => ++count, decrement: () => --count, reset: () => (count = start), value: () => count };
}
console.log(makeCounter(5).value());'''
    c1.locator('.cm-content').first.click(); pg.keyboard.press('Control+a'); pg.keyboard.press('Delete')
    c1.locator('.cm-content').first.fill(sol)
    c1.get_by_role('button', name='▶ Run').click()
    pg.wait_for_selector('.exercise >> nth=1 >> .test-summary.is-pass', timeout=10000)
    print('WRITE solved:', c1.locator('.test-summary').inner_text(), '| chip:', c1.locator('.chip').inner_text(), '| console:', c1.locator('.console').inner_text())
    # 5. fix exercise: starter fails with expected/received, then show solution + compare
    c2 = cards.nth(2)
    c2.get_by_role('button', name='▶ Run').click()
    pg.wait_for_selector('.exercise >> nth=2 >> .test-summary')
    print('FIX starter:', c2.locator('.tests').inner_text().replace('\n',' | ')[:500])
    c2.get_by_role('button', name='👁 Show solution').click()
    c2.get_by_role('button', name='⇄ Compare with mine').click()
    print('COMPARE lines changed:', c2.locator('.cm-changedLine').count(), 'chip:', c2.locator('.chip').inner_text())
    c2.get_by_role('button', name='🙈 Hide solution').click()
    print('solution hidden:', c2.locator('.solution').is_hidden())
    # 6. runtime error line
    c2.locator('.cm-content').first.click(); pg.keyboard.press('Control+a'); pg.keyboard.press('Delete')
    c2.locator('.cm-content').first.fill('const a = 1;\nconst b = a.foo.bar;\n')
    c2.get_by_role('button', name='▶ Run').click()
    pg.wait_for_selector('.exercise >> nth=2 >> .log-error')
    print('ERROR:', c2.locator('.console').inner_text(), '| error line marked:', c2.locator('.cm-error-line').count())
    pg.screenshot(path=str(HERE / ('shot-desktop' + ('-dom' if env else '') + '.png')), full_page=True)
    # persistence: reload
    pg.reload()
    print('AFTER RELOAD chips:', [cards.nth(i).locator('.chip').inner_text() for i in range(3)])
    # mobile
    m = b.new_page(viewport={'width': 360, 'height': 780}, device_scale_factor=2)
    m.goto(URL)
    sw = m.evaluate('document.documentElement.scrollWidth')
    print('MOBILE scrollWidth', sw)
    m.locator('.exercise').nth(1).scroll_into_view_if_needed()
    m.screenshot(path=str(HERE / 'shot-mobile.png'))
    b.close()
print('PAGE ERRORS:', errors)
