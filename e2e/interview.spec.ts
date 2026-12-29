import { expect, test } from '@playwright/test';

// THE INTERVIEW PAGES AND PROBLEMS, the way a reader uses them

test('a question hides its answer, and rating it moves the progress', async ({ page }) => {
  await page.goto('/interview/closures');
  const answer = page.locator('app-answer');
  await expect(answer).toBeHidden();

  await page.getByText('Show the answer').click();
  await expect(answer.getByRole('heading', { name: 'Say it like this' })).toBeVisible();
  await page.getByRole('button', { name: 'Knew it' }).click();
  await expect(page.locator('app-rating')).toContainText('again in 1 day');

  await page.goto('/interview'); // a full load: it was saved
  await expect(page.locator('.progress')).toContainText('1 of 55 ready');
});

test('a question I did not know comes back in the review', async ({ page }) => {
  await page.goto('/interview/this');
  await page.getByText('Show the answer').click();
  await page.getByRole('button', { name: 'Not yet' }).click();
  await page.goto('/interview');
  await page.getByRole('link', { name: 'Review 1 due today' }).click();
  await expect(page).toHaveURL(/\/interview\/this$/);
});

test('the mock round asks five questions and ends with a problem', async ({ page }) => {
  await page.goto('/interview/mock');
  await page.getByRole('button', { name: 'Start the round' }).click();
  for (let i = 1; i <= 5; i++) {
    await expect(page.locator('.status')).toContainText(`Question ${i} of 5`);
    await page.getByRole('button', { name: 'Show the answer' }).click();
    await page.getByRole('button', { name: 'Knew it' }).click();
    await page.getByRole('button', { name: i < 5 ? 'Next question' : 'Finish' }).click();
  }
  await expect(page.getByRole('heading', { name: 'You knew 5 of 5' })).toBeVisible();
  await page.getByRole('link', { name: 'Open the problem' }).click();
  await expect(page).toHaveURL(/\/problems\//);
});

test('every interview answer runs in this engine', async ({ page }) => {
  // The two that need a page: scripts/check-examples.mjs proves the others
  for (const slug of ['event-delegation', 'xss']) {
    await page.goto(`/interview/${slug}`);
    await page.getByText('Show the answer').click();
    await page.locator('app-run-example .btn-run').click();
    await expect(page.locator('app-run-example .verdict')).toContainText('Same as expected', {
      timeout: 30_000,
    });
  }
});

test('a problem can be solved, and the list remembers it', async ({ page }) => {
  await page.goto('/problems/missing-number');
  await page.locator('#try').scrollIntoViewIfNeeded();
  const lab = page.locator('app-code-lab');
  await lab.locator('.cm-content').click();
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.press('Delete');
  await page.keyboard.insertText(
    'const missingNumber = (list) => list.reduce((sum, n, i) => sum + i + 1 - n, 0);',
  );
  await lab.locator('.btn-run').click();
  await expect(lab.locator('.summary')).toContainText('tests pass. Nice work');
  await page.goto('/problems');
  await expect(page.locator('.today')).toContainText('1 of 40 solved');
});

test('a solution can be watched step by step, with another input', async ({ page }) => {
  await page.goto('/problems/two-sum');
  const approach = page.locator('details.approach').last();
  await approach.locator('summary').click();
  await approach.getByRole('button', { name: 'Watch it run' }).click();

  const player = approach.locator('app-step-through');
  await expect(player.locator('.count')).toHaveText(/^1 \/ \d+$/, { timeout: 30_000 });
  const next = player.getByRole('button', { name: 'Next', exact: true });
  await next.click();
  await expect(player.locator('.vars')).toContainText('target');
  await next.press('ArrowRight');
  await expect(player.locator('.count')).toHaveText(/^3 /);

  await player.getByLabel('Watch this call').fill('twoSum([5, 5], 10)');
  await player.getByRole('button', { name: 'Watch', exact: true }).click();
  await expect(player.locator('.cells .cell').first()).toHaveCount(0);
  await player.locator('.slider').press('End');
  await expect(player.locator('app-console-view')).toContainText('[0, 1]');
});

test('an example of a lesson can be stepped through', async ({ page }) => {
  await page.goto('/closures/what-is-a-closure');
  const example = page.locator('app-run-example').first();
  await example.getByRole('button', { name: 'Step', exact: true }).click();
  await expect(example.locator('app-step-through .count')).toHaveText(/^1 \/ \d+$/, {
    timeout: 30_000,
  });
  await example.locator('.btn-run').first().click(); // Run closes the player
  await expect(example.locator('.verdict')).toContainText('Same as expected', { timeout: 30_000 });
});

test('an unknown question or problem says so', async ({ page }) => {
  for (const path of ['/interview/nothing', '/problems/nothing', '/build/nothing']) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
  }
});
