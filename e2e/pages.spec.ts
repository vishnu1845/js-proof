import { expect, test } from '@playwright/test';
import { inCollection, lessonUrls, urls } from './site-urls';

// EVERY PAGE THE BUILD PRERENDERED: home, about, glossary, lessons, interview, problems, build, 404

test('the build prerendered the site pages', () => {
  expect(urls).toEqual(
    expect.arrayContaining([
      '/',
      '/about',
      '/glossary',
      '/playground',
      '/interview',
      '/interview/closures',
      '/problems',
      '/problems/two-sum',
      '/build',
      '/build/counter',
      '/404',
      '/closures/what-is-a-closure',
    ]),
  );
});

for (const url of urls) {
  test(`${url} opens with no errors and fits a 360px phone`, async ({ page }, info) => {
    // Glossary, interview, problem and build pages share one template each: one engine is enough
    test.skip(inCollection(url) && info.project.name !== 'chromium', 'checked in Chromium');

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

test('the sidebar links all 52 topics in 10 parts', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const sidebar = page.locator('app-sidebar');
  await expect(sidebar.locator('.part')).toHaveCount(10);
  // Every topic has lessons, so every topic is a link: one per topic folder in the prerendered URLs
  expect(new Set(lessonUrls.map((url) => url.split('/')[1])).size, 'live topics').toBe(52);
  await expect(sidebar.locator('a.topic-link')).toHaveCount(52);
  await expect(sidebar.locator('.topic-link.is-soon')).toHaveCount(0);
});

test('a topic URL opens its first lesson', async ({ page }) => {
  await page.goto('/closures');
  await expect(page).toHaveURL(/\/closures\/lexical-scope$/);
  await expect(page.getByRole('heading', { level: 2, name: 'Lexical scope' })).toBeVisible();
  // all 8 lessons of the topic are listed
  await expect(page.locator('.lesson-link')).toHaveCount(8);
});

test('an unknown topic has no page', async ({ page }) => {
  const response = await page.goto('/no-such-topic');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: "This page doesn't exist" })).toBeVisible();
});
