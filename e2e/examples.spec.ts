import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

// EVERY RUNNABLE EXAMPLE, PROVEN: on every lesson page, each ```js run block is run in the real
// engine (through the same sandbox readers use) and must print its ```output block, or the
// engine's own ```output firefox / webkit block. The page itself compares and says
// "Same as expected", so this checks the comparison readers see, too.

const { routes } = JSON.parse(readFileSync('dist/js-proof/prerendered-routes.json', 'utf8'));
const lessonUrls = Object.keys(routes as Record<string, unknown>).filter(
  (url) => url.split('/').length === 3 && !url.startsWith('/glossary/'),
);

test('there are lessons to check', () => {
  expect(lessonUrls.length).toBeGreaterThan(0);
});

for (const url of lessonUrls) {
  test(`${url}: every example prints its recorded output`, async ({ page }) => {
    await page.goto(url);
    const examples = page.locator('app-run-example');
    const count = await examples.count();
    expect(count, 'runnable examples on the page').toBeGreaterThan(0);
    // Each run takes well under a second on its own, but with three browsers testing in parallel,
    // Firefox on Windows sometimes stalls for 15 s or more. Give every example its own budget.
    test.setTimeout(30_000 + count * 30_000);

    const problems: string[] = [];
    for (let i = 0; i < count; i++) {
      const example = examples.nth(i);
      const expected = await example.locator('.expected').innerText();
      await example.locator('.btn-run').click();
      await expect(example.locator('.foot')).toContainText('Ran in', { timeout: 30_000 });

      const verdict = await example.locator('.verdict').innerText();
      if (!verdict.includes('Same as expected')) {
        const printed = await example.locator('app-console-view').innerText();
        problems.push(`example ${i + 1}:\n  expected: ${expected}\n  printed:  ${printed}`);
      }
    }
    expect(problems.join('\n\n'), 'examples whose output differs in this engine').toBe('');
  });
}
