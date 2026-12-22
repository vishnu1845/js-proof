import { expect, test } from '@playwright/test';
import { inCollection, lessonUrls, urls } from './site-urls';

// EVERY PAGE THE BUILD PRERENDERED: home, about, glossary, lessons, interview, problems, 404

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
      '/404',
      '/closures/what-is-a-closure',
    ]),
  );
});

for (const url of urls) {
  test(`${url} opens with no errors and fits a 360px phone`, async ({ page }, info) => {
    // Glossary, interview and problem pages share one template each: one engine is enough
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

test('the sidebar lists all 10 parts and 52 topics, unbuilt ones as "Soon"', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const sidebar = page.locator('app-sidebar');
  await expect(sidebar.locator('.part')).toHaveCount(10);
  await expect(sidebar.locator('.topic-link')).toHaveCount(52);
  // Only topics with finished lessons are links: one per topic folder in the prerendered lesson URLs
  const liveTopics = new Set(lessonUrls.map((url) => url.split('/')[1]));
  expect(liveTopics.size, 'live topics').toBeGreaterThan(0);
  await expect(sidebar.locator('a.topic-link')).toHaveCount(liveTopics.size);
  await expect(sidebar.locator('.topic-link.is-soon')).toHaveCount(52 - liveTopics.size);
  await expect(sidebar.locator('.topic-link.is-soon').first()).toContainText('Soon');
});

test('a topic URL opens its first lesson', async ({ page }) => {
  await page.goto('/closures');
  await expect(page).toHaveURL(/\/closures\/lexical-scope$/);
  await expect(page.getByRole('heading', { level: 2, name: 'Lexical scope' })).toBeVisible();
  // all 8 lessons of the topic are listed
  await expect(page.locator('.lesson-link')).toHaveCount(8);
});

test('a topic with no lessons has no page', async ({ page }) => {
  // Topic 50 is built last; move this to another empty topic if it ever gets lessons first
  const response = await page.goto('/polyfills');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: "This page doesn't exist" })).toBeVisible();
});
