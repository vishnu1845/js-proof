// SERVE THE STATIC BUILD: what Cloudflare Pages does, for e2e tests and a local look.
//   /about           → about/index.html
//   /unknown/page    → 404.html with status 404
// Usage: node scripts/serve-static.mjs [port]   (default 4000; PORT also works)
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const ROOT = 'dist/js-proof/browser';
const PORT = Number(process.argv[2] ?? process.env.PORT ?? 4000);
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.woff2': 'font/woff2',
};

// FILE LOOKUP: the exact file, or the folder's index.html (a prerendered route)
async function findFile(urlPath) {
  const path = normalize(join(ROOT, decodeURIComponent(urlPath)));
  if (!path.startsWith(normalize(ROOT))) return null;
  for (const candidate of [path, join(path, 'index.html')]) {
    try {
      if ((await stat(candidate)).isFile()) return candidate;
    } catch {
      // not there: try the next candidate
    }
  }
  return null;
}

createServer(async (request, response) => {
  const urlPath = new URL(request.url ?? '/', 'http://localhost').pathname;
  const found = await findFile(urlPath);
  const file = found ?? join(ROOT, '404.html');
  response.writeHead(found ? 200 : 404, {
    'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
  });
  response.end(await readFile(file));
}).listen(PORT, () => console.log(`Static build on http://localhost:${PORT}`));
