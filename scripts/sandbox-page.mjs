// SANDBOX PAGE: shared by the check-* scripts. A real browser page with the site's sandbox runtime
// in a worker, and a bundled entry script that uses the site's own TypeScript.
import { build } from 'esbuild';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chromium, firefox, webkit } from 'playwright';

const ROOT = process.cwd();
const ENGINES = { chromium, firefox, webkit };

/** node scripts/check-x.mjs [filter] [--browser=chromium|firefox|webkit|all] */
export function readArgs() {
  const args = process.argv.slice(2);
  const filter = args.find((arg) => !arg.startsWith('--')) ?? '';
  const browser = args.find((arg) => arg.startsWith('--browser='))?.split('=')[1] ?? 'chromium';
  return { filter, browsers: browser === 'all' ? Object.keys(ENGINES) : [browser] };
}

/** Opens a page where `window.sandbox` is a SandboxFactory and `entry` (TypeScript) has run. */
export async function openSandboxPage(engine, entry) {
  const bundle = await build({
    stdin: { contents: entry, resolveDir: ROOT, loader: 'ts' },
    alias: { '@core': join(ROOT, 'src/app/core'), '@practice': join(ROOT, 'src/app/practice') },
    bundle: true,
    write: false,
    format: 'iife',
    target: 'es2022',
    logLevel: 'error',
  });
  const runtime = readFileSync(join(ROOT, 'public/sandbox/runtime.js'), 'utf8');

  const executablePath = engine === 'chromium' ? process.env.CHROMIUM_PATH : undefined;
  const browser = await ENGINES[engine].launch({ executablePath });
  const page = await browser.newPage();
  await page.setContent('<!doctype html><title>JSProof checks</title>');
  await page.evaluate((text) => {
    const onRun = "self.onmessage = (e) => { if (e.data?.type === 'run') __jspStart(e.data); };";
    const url = URL.createObjectURL(new Blob([`${text}\n${onRun}`], { type: 'text/javascript' }));
    window.sandbox = {
      worker: () => new Worker(url),
      frame: () => Promise.reject(new Error('DOM code runs in the site e2e tests')),
    };
  }, runtime);
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  return { page, close: () => browser.close() };
}
