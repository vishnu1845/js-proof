import { expect, Page, test } from '@playwright/test';

// THE SANDBOX, through the Playground: console formatting, isolation, limits and share links.

async function run(page: Page, code: string, sandbox: 'Worker' | 'DOM' = 'Worker') {
  await page.goto('/playground');
  await page.getByRole('radio', { name: sandbox }).click();
  await page.locator('.cm-content').click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.insertText(code);
  await page.keyboard.press('ControlOrMeta+Enter');
  return page.locator('app-console-view .log .text');
}

test('the console prints values the way DevTools does', async ({ page }) => {
  const lines = await run(
    page,
    `console.log([1, , 3]);
console.log(new Map([['a', 1]]), new Set([1, 2]));
console.log(-0, 10n, 'text', ['text'], null, undefined, NaN);
console.log({ hero: 'Goku', power: 9001, moves: ['Kamehameha'] });
class Ninja {
  constructor() {
    this.name = 'Naruto';
  }
}
console.log(new Ninja());
const loop = { name: 'loop' };
loop.self = loop;
console.log(loop);
console.group('Team 7');
console.log('Sasuke');
console.groupEnd();
console.warn('careful');
setTimeout(() => console.log('later'), 50);`,
  );
  await expect(lines).toHaveText([
    '[1, empty, 3]',
    "Map(1) {'a' => 1} Set(2) {1, 2}",
    "-0 10n text ['text'] null undefined NaN",
    "{hero: 'Goku', power: 9001, moves: ['Kamehameha']}",
    "Ninja {name: 'Naruto'}",
    "{name: 'loop', self: [Circular]}",
    'Team 7',
    'Sasuke',
    'careful',
    'later', // timers finish before the run ends
  ]);
  // console.group indents what's inside it
  const indent = (i: number) =>
    page
      .locator('app-console-view .log')
      .nth(i)
      .evaluate((el) => parseFloat(getComputedStyle(el).paddingLeft));
  expect(await indent(7)).toBeGreaterThan(await indent(6));
  await expect(page.locator('app-console-view .log-warn')).toHaveCount(1);
});

test('wrapper objects print the primitive inside, like DevTools', async ({ page }) => {
  const lines = await run(
    page,
    "console.log(new String('Goku'), new Number(5), new Boolean(false), Object(10n));",
  );
  await expect(lines).toHaveText(["String {'Goku'} Number {5} Boolean {false} BigInt {10n}"]);
});

test('a timer callback gets the global object as this, like the real setTimeout', async ({
  page,
}) => {
  const lines = await run(
    page,
    'setTimeout(function () { console.log(this === globalThis); }, 0);\nsetTimeout((a, b) => console.log(a + b), 0, 2, 3);',
  );
  await expect(lines).toHaveText(['true', '5']);
});

test('a worker has no document, and an endless loop is stopped', async ({ page }) => {
  const lines = await run(page, 'console.log(typeof document);\nwhile (true) {}');
  await expect(lines).toHaveText(['undefined', /infinite loop/], { timeout: 15_000 });
  // the page itself never froze
  await expect(page.getByRole('button', { name: /^▶ Run/ })).toBeEnabled();
});

test('the DOM sandbox has a document but cannot touch the site', async ({ page }) => {
  const lines = await run(
    page,
    `document.body.innerHTML = '<b>hi</b>';
console.log(document.querySelector('b').textContent);
try {
  parent.document.title;
  console.log('reached the site');
} catch (error) {
  console.log(error.name);
}
localStorage.setItem('hero', 'Zoro');
console.log(localStorage.getItem('hero'));
while (true) {}`,
    'DOM',
  );
  await expect(lines).toHaveText(['hi', 'SecurityError', 'Zoro', /infinite\?.*\(line 11\)/], {
    timeout: 15_000,
  });
  // the site's own storage was not touched by the sandbox
  expect(await page.evaluate(() => localStorage.getItem('hero'))).toBeNull();
});

test('Share puts the code in the link, and the link brings it back', async ({ page, browser }) => {
  await run(page, "console.log('shared by Itachi');", 'DOM');
  await page.getByRole('button', { name: 'Share' }).click();
  await expect(page).toHaveURL(/#code=.+&env=dom/);
  const link = page.url();

  const other = await browser.newPage();
  await other.goto(link);
  await expect(other.locator('.cm-content')).toContainText("console.log('shared by Itachi');");
  await expect(other.getByRole('radio', { name: 'DOM' })).toHaveAttribute('aria-checked', 'true');
  await other.close();
});
