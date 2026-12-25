import { expect, Locator, Page, test } from '@playwright/test';

// THE PRACTICE LAB: the exercise cards of the reference lesson, the way a reader uses them.

const LESSON = '/closures/what-is-a-closure';

async function openPractice(page: Page): Promise<Locator> {
  await page.goto(LESSON);
  await page.locator('#practice').scrollIntoViewIfNeeded(); // exercises load on scroll
  const cards = page.locator('app-code-lab');
  await expect(cards).toHaveCount(3);
  return cards;
}

/** Replaces the code in a card's editor, the way a reader would type it. */
async function typeCode(page: Page, editor: Locator, code: string): Promise<void> {
  await editor.locator('.cm-content').click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.press('Delete');
  await page.keyboard.insertText(code);
}

const status = (card: Locator) => card.locator('[class^="status"]');

test('predict: a wrong guess is compared line by line, the right one solves it', async ({
  page,
}) => {
  const card = (await openPractice(page)).nth(0);
  await expect(status(card)).toHaveText('Not started');
  // Read first: the code can't be edited before the reveal
  await expect(card.locator('.cm-content')).toHaveAttribute('contenteditable', 'false');

  await card.getByLabel('Your prediction').fill('0\n1\n2');
  await card.getByRole('button', { name: /Run to check/ }).click();
  await expect(card.locator('.verdict')).toContainText('Not quite');
  await expect(card.locator('.compare tbody tr')).toHaveCount(3);

  await card.getByLabel('Your prediction').fill('3, 3, 3');
  await card.getByRole('button', { name: /Run to check/ }).click();
  await expect(card.locator('.verdict')).toContainText('Correct!');
  await expect(status(card)).toHaveText('Solved');
  // After the reveal the code is a playground
  await expect(card.locator('.cm-content')).toHaveAttribute('contenteditable', 'true');
});

test('hints unlock one at a time, up to the last', async ({ page }) => {
  const card = (await openPractice(page)).nth(1);
  const hint = card.getByRole('button', { name: /Hint|No more hints/ });
  await expect(hint).toHaveText(/Hint \(0\/3\)/);

  await hint.click();
  await expect(card.locator('.hints li')).toHaveCount(1);
  await hint.click();
  await hint.click();
  await expect(card.locator('.hints li')).toHaveCount(3);
  await expect(hint).toHaveText(/No more hints/);
  await expect(hint).toBeDisabled();
});

test('the solution shows and hides, compares with my code, and is honest about help', async ({
  page,
}) => {
  const card = (await openPractice(page)).nth(1);
  await card.getByRole('button', { name: /Show solution/ }).click();
  await expect(card.locator('.solution')).toContainText('let count = start');

  await card.getByRole('button', { name: /Compare with mine/ }).click();
  await expect(card.locator('.solution .cm-changedLine').first()).toBeVisible();
  await card.getByRole('button', { name: /Solution only/ }).click();
  await expect(card.locator('.solution .cm-changedLine')).toHaveCount(0);

  await card.getByRole('button', { name: /Hide solution/ }).click();
  await expect(card.locator('.solution')).toHaveCount(0);

  await typeCode(
    page,
    card,
    `function makeCounter(start = 0) {
let count = start;
return { increment: () => ++count, decrement: () => --count, reset: () => (count = start), value: () => count };
}`,
  );
  await page.keyboard.press('ControlOrMeta+Enter');
  await expect(card.locator('.summary')).toHaveText(/All 6 tests pass/);
  await expect(status(card)).toHaveText('Solved with help');
});

test('write: the starter fails, my answer passes, and it all survives a reload', async ({
  page,
}) => {
  let card = (await openPractice(page)).nth(1);
  await card.getByRole('button', { name: /^Run/ }).click();
  await expect(card.locator('.summary')).toHaveText('0 of 6 tests pass');
  await expect(card.getByRole('tab', { name: /Tests/ })).toHaveAttribute('aria-selected', 'true');
  await expect(status(card)).toHaveText('In progress');

  const answer = `function makeCounter(start = 0) {
let count = start;
return { increment: () => ++count, decrement: () => --count, reset: () => (count = start), value: () => count };
}`;
  await typeCode(page, card, answer);
  await page.keyboard.press('ControlOrMeta+Enter');
  await expect(card.locator('.summary')).toHaveText(/All 6 tests pass/);
  await expect(status(card)).toHaveText('Solved');
  await card.getByRole('button', { name: /Hint/ }).click();
  await page.waitForTimeout(700); // the draft autosaves 400 ms after typing stops

  await page.reload();
  card = (await openPractice(page)).nth(1);
  await expect(status(card)).toHaveText('Solved');
  await expect(card.locator('.cm-content')).toContainText('let count = start;');
  await expect(card.locator('.hints li')).toHaveCount(1);

  // Reset goes back to the starter
  await card.getByRole('button', { name: /Reset/ }).click();
  await expect(card.locator('.cm-content')).toContainText('// return an object with');
});

test('fix: a failing test shows what it expected and what it got', async ({ page }) => {
  const card = (await openPractice(page)).nth(2);
  await card.getByRole('button', { name: /^Run/ }).click();
  await expect(card.locator('.summary')).toHaveText('1 of 3 tests pass');
  const detail = card.locator('.test.fail .test-detail').first();
  await expect(detail).toContainText('Expected 1');
  await expect(detail).toContainText('Received 3');
});

test('an example can be edited, run, reset and opened in the Playground', async ({ page }) => {
  await page.goto(LESSON);
  const example = page.locator('app-run-example').first();
  await example.getByRole('button', { name: /Edit/ }).click();
  await typeCode(page, example, "console.log(['Zoro', 'Luffy'].length);");
  await page.keyboard.press('ControlOrMeta+Enter');
  await expect(example.locator('app-console-view')).toHaveText('2');
  await expect(example.locator('.output-head')).toContainText('Your version printed');

  await example.getByRole('button', { name: /Reset/ }).click();
  await expect(example.locator('.cm-content')).toContainText('makeGreeter');
  await expect(example.locator('.expected')).toContainText('Hello, Naruto!');

  await typeCode(page, example, "console.log(['Zoro', 'Luffy'].length);");
  await example.getByRole('button', { name: /Open in Playground/ }).click();
  await expect(page).toHaveURL(/\/playground#code=/);
  await expect(page.locator('app-playground .cm-content')).toContainText("['Zoro', 'Luffy']");
});

test('code keeps its colors: from the page itself, after an edit, and in the next lesson', async ({
  page,
}) => {
  await page.goto(LESSON);
  const example = page.locator('app-run-example').first();
  const original = await example.locator('.shiki').innerText();

  await example.getByRole('button', { name: 'Edit' }).click();
  await typeCode(page, example, 'console.log("Kakashi");');
  await example.getByRole('button', { name: 'Done' }).click();
  await expect(example.locator('.shiki')).toHaveText('console.log("Kakashi");');
  await example.getByRole('button', { name: 'Reset' }).click();
  await expect(example.locator('.shiki')).toHaveText(original);

  // The same component now shows other code
  await page.locator('.pager-link.is-next').click();
  await expect(page.locator('#lesson-title')).toHaveText('Private state with closures');
  await expect(example.locator('.shiki')).toBeVisible();
  await expect(example.locator('.shiki')).not.toHaveText(original);
});
