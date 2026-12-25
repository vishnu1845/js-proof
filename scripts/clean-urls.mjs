// CLEAN URLS FOR STATIC HOSTS: written after every build (npm "postbuild"), always the last step.
// about/index.html → about.html. Cloudflare redirects /about to /about/ when the page is a folder,
// which slows down every shared link and disagrees with our canonical URLs. about.html is served at /about.
// It also puts the 404 page at 404.html, where hosts look for it. Without one, Cloudflare treats
// the site as a single-page app and serves index.html for every unknown URL.
import { existsSync, readFileSync, renameSync, rmdirSync } from 'node:fs';

const DIST = 'dist/js-proof';
const { routes } = JSON.parse(readFileSync(`${DIST}/prerendered-routes.json`, 'utf8'));
const pages = Object.keys(routes)
  .filter((path) => path !== '/')
  .sort((a, b) => b.length - a.length); // lessons before their topic, so the empty folders can go

for (const path of pages) {
  const folder = `${DIST}/browser${path}`;
  renameSync(`${folder}/index.html`, `${folder}.html`);
  try {
    rmdirSync(folder);
  } catch {
    // a topic folder that still holds its lessons
  }
}
// Cloudflare Pages doesn't upload a folder with this name: it is reserved for its own server code
if (existsSync(`${DIST}/browser/functions`)) {
  throw new Error(
    'No page may start with /functions/: Cloudflare Pages would answer it with a 404',
  );
}
console.log(`clean URLs: ${pages.length} pages moved to <path>.html`);
