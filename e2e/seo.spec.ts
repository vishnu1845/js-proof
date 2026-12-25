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

  const playground = await head(request, '/playground');
  expect(playground.title).toBe('JavaScript Playground | JSProof');
  expect(playground.description).toMatch(/^Write and run JavaScript in a sandbox/);

  const lesson = await head(request, '/closures/what-is-a-closure');
  expect(lesson.title).toBe('What a closure is | Scope Chain &amp; Closures | JSProof'); // raw HTML
  expect(lesson.canonical).toBe(`${SITE}/closures/what-is-a-closure`);

  const question = await head(request, '/interview/closures');
  expect(question.title).toBe('What is a closure? | JSProof');
  expect(question.description).toMatch(/^A closure is a function that remembers/);

  const problem = await head(request, '/problems/two-sum');
  expect(problem.title).toBe('Two Sum in JavaScript | JSProof');
  expect(problem.canonical).toBe(`${SITE}/problems/two-sum`);
});

test('a shared link shows the preview image', async ({ request }) => {
  const html = await (await request.get('/closures/what-is-a-closure')).text();
  expect(html).toContain(`<meta property="og:image" content="${SITE}/share.png">`);
  expect((await request.get('/share.png')).status()).toBe(200);
});

test('a lesson is readable without JavaScript: notes, code and recorded output', async ({
  request,
}) => {
  const html = await (await request.get('/closures/what-is-a-closure')).text();
  expect(html).toContain('A <strong>closure</strong> is a function');
  expect(html).toContain('makeGreeter');
  expect(html).toContain('class="shiki'); // colored at build time, so phones don't load Shiki
  expect(html).toContain('Hello, Naruto!'); // the ```output block, prerendered as "Expected output"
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
  expect(urls).toEqual(
    expect.arrayContaining([
      `${SITE}/`,
      `${SITE}/about`,
      `${SITE}/glossary`,
      `${SITE}/playground`,
      `${SITE}/closures/what-is-a-closure`,
      `${SITE}/interview/closures`,
      `${SITE}/problems/two-sum`,
    ]),
  );
  expect(urls).not.toContain(`${SITE}/404`);
});

test('llms.txt points AI assistants to the pages', async ({ request }) => {
  const text = await (await request.get('/llms.txt')).text();
  expect(text).toContain(`(${SITE}/interview/closures)`);
  expect(text).toContain(`(${SITE}/problems/two-sum)`);
  expect(text).toContain(`(${SITE}/closures/what-is-a-closure)`);
});
