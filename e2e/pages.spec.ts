import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

// EVERY PAGE THE BUILD PRERENDERED: home, about, glossary, lessons, 404
const { routes } = JSON.parse(readFileSync('dist/js-proof/prerendered-routes.json', 'utf8'));
const urls = Object.keys(routes as Record<string, unknown>);

test('the build prerendered the site pages', () => {
  expect(urls).toEqual(expect.arrayContaining(['/', '/about', '/glossary', '/404']));
});

for (const url of urls) {
  test(`${url} opens with no errors and fits a 360px phone`, async ({ page }) => {
    const problems: string[] = [];
    page.on('console', (message) => {
      if (message.type() === 'error') problems.push(message.text());
    });
    page.on('pageerror', (error) => problems.push(error.message));

    const response = await page.goto(url);
    expect(response?.status()).toBe(200);
    await page.waitForLoadState('networkidle');

    const sideways = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(sideways, 'pixels of sideways scroll').toBeLessThanOrEqual(0);
    expect(problems, 'console errors').toEqual([]);
  });
}

test('the sidebar lists all 10 parts and 52 topics, unbuilt ones as "Soon"', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const sidebar = page.locator('app-sidebar');
  await expect(sidebar.locator('.part')).toHaveCount(10);
  await expect(sidebar.locator('.topic-link')).toHaveCount(52);
  // No topic has lessons yet, so none is a link
  await expect(sidebar.locator('a.topic-link')).toHaveCount(0);
  await expect(sidebar.locator('.topic-link.is-soon').first()).toContainText('Soon');
});

test('a topic with no lessons has no page', async ({ page }) => {
  const response = await page.goto('/closures');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: "This page doesn't exist" })).toBeVisible();
});
