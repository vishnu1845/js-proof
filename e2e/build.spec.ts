import { readdirSync, readFileSync } from 'node:fs';
import { expect, Locator, Page, test } from '@playwright/test';

// THE UI BUILDS: every solution in every engine, and the live preview the way a reader uses it

const CONTENT = 'src/app/builds/content';
const slugs = readdirSync(CONTENT).map((name) => name.replace('.md', ''));

function solutionOf(slug: string): string {
  const markdown = readFileSync(`${CONTENT}/${slug}.md`, 'utf8').replaceAll('\r\n', '\n');
  return /^## Solution\n\n```js\n([\s\S]*?)^```$/m.exec(markdown)![1];
}

async function openLab(page: Page, slug: string) {
  await page.goto(`/build/${slug}`);
  // The editor loads when it scrolls into view: it is right above "Compare"
  await page.locator('#solution').scrollIntoViewIfNeeded();
  const lab = page.locator('app-code-lab');
  await expect(lab.locator('.cm-content')).toBeVisible({ timeout: 30_000 });
  return lab;
}

/** Replaces the code in the editor and runs it with the keyboard. */
async function run(page: Page, code: string) {
  await page.locator('app-code-lab .cm-content').first().click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.press('Delete');
  await page.keyboard.insertText(code);
  await page.keyboard.press('ControlOrMeta+Enter');
}

/** All tests pass. If not, the report names the ones that don't. */
async function expectSolved(lab: Locator) {
  await expect(lab.locator('.summary')).toBeVisible({ timeout: 30_000 });
  await expect(lab.locator('.test.fail')).toHaveText([]);
  await expect(lab.locator('.summary')).toContainText('Nice work');
}

for (const slug of slugs) {
  test(`${slug}: the solution passes its tests`, async ({ page }) => {
    const lab = await openLab(page, slug);
    await run(page, solutionOf(slug));
    await expectSolved(lab);
  });
}

test('the finished one can be used, and the list remembers what was built', async ({ page }) => {
  const lab = await openLab(page, 'counter');
  const demo = page.locator('app-live-preview').first();
  await demo.scrollIntoViewIfNeeded();
  const finished = demo.frameLocator('iframe');
  await finished.locator('.more').click();
  await finished.locator('.more').click();
  await expect(finished.locator('output')).toHaveText('2');
  await demo.getByRole('button', { name: 'Start again' }).click();
  await expect(finished.locator('output')).toHaveText('0');

  await run(page, solutionOf('counter'));
  await expectSolved(lab);
  await page.goto('/build');
  await expect(page.locator('.today')).toContainText('1 of 12 built');
});

test('the preview shows my code, with its logs and errors', async ({ page }) => {
  const lab = await openLab(page, 'counter');
  await run(
    page,
    `document.querySelector('.more').addEventListener('click', () => {
  for (const word of ['old', 'loops']) console.log(word, 'still run');
});
document.querySelector('.less').addEventListener('click', () => {
  while (true);
});`,
  );
  const preview = lab.locator('app-live-preview');
  const frame = preview.frameLocator('iframe');
  await expect(lab.locator('.summary')).toBeVisible({ timeout: 30_000 });
  // Long after the start: a loop in a click handler must have its own time limit
  await page.waitForTimeout(1500);
  await frame.locator('.more').click();
  await expect(preview.locator('.log')).toHaveText(['old still run', 'loops still run']);
  // An endless loop stops itself, and the page goes on
  await frame.locator('.less').click();
  await expect(preview.locator('.log-error')).toContainText('is it infinite?');
  await frame.locator('.more').click();
  await expect(preview.locator('.log')).toHaveCount(5);
});

test('code that moves the focus gives it back to the editor', async ({ page }) => {
  const lab = await openLab(page, 'otp-input');
  await run(page, solutionOf('otp-input'));
  await expectSolved(lab);
  await expect(lab.locator('.cm-content').first()).toBeFocused();
});

test('the search finds questions, problems and builds', async ({ page }) => {
  await page.goto('/');
  for (const [text, label, url] of [
    ['csrf', 'What is CSRF', /\/interview\/csrf$/],
    ['two sum', 'Two Sum', /\/problems\/two-sum$/],
    ['autocomplete', 'Autocomplete', /\/build\/autocomplete$/],
  ] as const) {
    await page.getByRole('button', { name: 'Search' }).click();
    await page.getByRole('combobox').fill(text);
    await page.getByRole('option', { name: label }).click();
    await expect(page).toHaveURL(url);
  }
});
