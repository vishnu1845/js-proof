import { expect, Page, test } from '@playwright/test';

// SNOW AND CONFETTI: fun, but never in the way of reading

const snowButton = (page: Page) => page.getByRole('button', { name: 'Let it snow' });
const canvas = (page: Page) => page.locator('app-effects canvas');

/** Does the canvas show anything right now? */
const isDrawing = (page: Page) =>
  canvas(page).evaluate((element: HTMLCanvasElement) => {
    if (element.hidden) return false;
    const { data } = element.getContext('2d')!.getImageData(0, 0, element.width, element.height);
    return data.some((value) => value > 0);
  });

test('snow falls by itself only on the home page, only in the season', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-24T12:00:00'));
  await page.goto('/');
  await expect(snowButton(page)).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(() => isDrawing(page)).toBe(true);

  await page.goto('/closures/what-is-a-closure');
  await expect(snowButton(page)).toHaveAttribute('aria-pressed', 'false');

  await page.clock.setFixedTime(new Date('2027-06-10T12:00:00'));
  await page.goto('/');
  await expect(canvas(page)).toBeAttached();
  await expect(snowButton(page)).toHaveAttribute('aria-pressed', 'false');
});

test('the button works everywhere, and the choice stays after a reload', async ({ page }) => {
  await page.goto('/closures/what-is-a-closure');
  await expect(canvas(page)).toBeAttached();
  await snowButton(page).click();
  await expect.poll(() => isDrawing(page)).toBe(true);

  await page.reload();
  await expect(snowButton(page)).toHaveAttribute('aria-pressed', 'true');

  // The canvas lies over the page, but clicks go through it
  await snowButton(page).click();
  await expect(snowButton(page)).toHaveAttribute('aria-pressed', 'false');
  await expect(canvas(page)).toBeHidden({ timeout: 15_000 });
});

test('readers who want less motion get no snow and no confetti by themselves', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.clock.setFixedTime(new Date('2026-12-24T12:00:00'));
  await page.goto('/');
  await expect(canvas(page)).toBeAttached();
  await expect(snowButton(page)).toHaveAttribute('aria-pressed', 'false');
});

test('solving an exercise throws confetti once', async ({ page }) => {
  await page.goto('/closures/what-is-a-closure');
  await page.locator('#practice').scrollIntoViewIfNeeded();
  const card = page.locator('app-code-lab').first();
  await card.getByLabel('Your prediction').fill('3, 3, 3');
  await card.getByRole('button', { name: /Run to check/ }).click();
  await expect(canvas(page)).toBeVisible();
  await expect(canvas(page)).toBeHidden();

  await card.getByRole('button', { name: /Run to check/ }).click();
  await expect(card.locator('.verdict')).toContainText('Correct!');
  await expect(canvas(page)).toBeHidden();
});
