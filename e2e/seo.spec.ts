import { expect, test } from '@playwright/test';

// SEARCH ENGINES AND SHARE CARDS: what a crawler reads in the prerendered HTML

const SITE = 'https://js-proof.pages.dev';

/** The raw HTML the server sends, before any JavaScript runs. */
async function head(request: import('@playwright/test').APIRequestContext, path: string) {
  const html = await (await request.get(path)).text();
  const attr = (pattern: RegExp) => pattern.exec(html)?.[1];
  return {
    title: attr(/<title>([^<]*)<\/title>/),
    description: attr(/<meta name="description" content="([^"]*)"/),
    canonical: attr(/<link rel="canonical" href="([^"]*)"/),
    ogUrl: attr(/<meta property="og:url" content="([^"]*)"/),
  };
}

test('every page carries its own title, description and canonical URL', async ({ request }) => {
  const home = await head(request, '/');
  expect(home.title).toBe('JavaScript, proven in your browser | JSProof');
  expect(home.description).toMatch(/^Learn JavaScript topic by topic/);
  expect(home.canonical).toBe(`${SITE}/`);

  const about = await head(request, '/about');
  expect(about.description).toMatch(/^How JSProof is built/);
  expect(about.canonical).toBe(`${SITE}/about`);
  expect(about.ogUrl).toBe(`${SITE}/about`);

  const glossary = await head(request, '/glossary');
  expect(glossary.description).toMatch(/^Every JavaScript word the lessons use/);
});

test('the tags follow in-app navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await page.locator('app-sidebar').getByRole('link', { name: 'Glossary' }).click();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/glossary`);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
});

test('robots.txt and the sitemap list the pages', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);

  const sitemap = await (await request.get('/sitemap.xml')).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  expect(urls).toEqual(expect.arrayContaining([`${SITE}/`, `${SITE}/about`, `${SITE}/glossary`]));
  expect(urls).not.toContain(`${SITE}/404`);
});
