// CHECK EXERCISES
// Proves every exercise in a real browser engine, without starting the site:
//   write / fix / polyfill: the solution passes every test, and the starter fails at least one
//   predict: the code logs exactly `output`
//   every solution runs with no uncaught error
//
// Usage:  node scripts/check-exercises.mjs [glob-ish filter] [--browser=chromium|firefox|webkit|all]
//         node scripts/check-exercises.mjs 11-closures --browser=all
// Finds every src/app/topics/**/exercises.ts (matching the filter), bundles them with esbuild,
// and runs them through the same sandbox runtime and runner the site uses.
import { build } from 'esbuild';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { chromium, firefox, webkit } from 'playwright';

const ROOT = process.cwd();
const args = process.argv.slice(2);
const filter = args.find((a) => !a.startsWith('--')) ?? '';
const browserArg = (args.find((a) => a.startsWith('--browser=')) ?? '--browser=chromium').split(
  '=',
)[1];
const ENGINES = { chromium, firefox, webkit };
const browsers = browserArg === 'all' ? Object.keys(ENGINES) : [browserArg];
// After setup the engine lives in src/app and public/; before setup in scaffold/.
const BASE = existsSync(join(ROOT, 'src/app/practice')) ? ROOT : join(ROOT, 'scaffold');
const RUNTIME_PATH = join(BASE, 'public/sandbox/runtime.js');
const RUNNER_PATH = join(BASE, 'src/app/practice/runner/run-code.ts');
const PREDICT_PATH = join(BASE, 'src/app/practice/check-prediction.ts');

// FIND FILES
function findExercises(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) findExercises(p, out);
    else if (/(^|[-.])exercises\.ts$/.test(name)) out.push(p);
  }
  return out;
}
const files = findExercises(join(BASE, 'src/app/topics')).filter((f) =>
  relative(ROOT, f).replace(/\\/g, '/').includes(filter),
);
if (!files.length) {
  console.log('No exercises.ts files match.');
  process.exit(0);
}

// BUNDLE: exercises + runner as one browser script
const entry = `
import { runCode } from ${JSON.stringify(resolve(RUNNER_PATH))};
import { checkPrediction } from ${JSON.stringify(resolve(PREDICT_PATH))};
${files.map((f, i) => `import ex${i} from ${JSON.stringify(resolve(f))};`).join('\n')}
window.__files = [${files.map((f, i) => `[${JSON.stringify(relative(ROOT, f).replace(/\\/g, '/'))}, ex${i}]`).join(', ')}];
window.__run = runCode;
window.__checkPrediction = checkPrediction;
`;
const bundle = await build({
  stdin: { contents: entry, resolveDir: ROOT, loader: 'ts' },
  bundle: true,
  write: false,
  format: 'iife',
  target: 'es2022',
  logLevel: 'error',
});
const runtime = readFileSync(RUNTIME_PATH, 'utf8');

// RUN IN THE BROWSER
async function checkIn(name) {
  const browser = await ENGINES[name].launch(
    process.env.CHROMIUM_PATH && name === 'chromium'
      ? { executablePath: process.env.CHROMIUM_PATH }
      : {},
  );
  const page = await browser.newPage();
  await page.setContent('<!doctype html><title>exercise check</title>');
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  const problems = await page.evaluate(async (runtimeText) => {
    const workerUrl = URL.createObjectURL(
      new Blob(
        [
          runtimeText +
            "\nself.onmessage = (e) => { if (e.data && e.data.type === 'run') __jspStart(e.data); };",
        ],
        { type: 'text/javascript' },
      ),
    );
    const factory = {
      worker: () => new Worker(workerUrl),
      frame: () => Promise.reject(new Error('dom exercises: run them through the site e2e')),
    };
    const out = [];
    let count = 0;
    for (const [file, list] of window.__files) {
      const ids = new Set();
      for (const ex of list) {
        count++;
        const where = `${file} › ${ex.id}`;
        if (ids.has(ex.id)) out.push(`${where}: duplicate id`);
        ids.add(ex.id);
        if (!ex.hints?.length && ex.kind !== 'predict')
          out.push(`${where}: needs at least one hint`);
        if ((ex.hints?.length ?? 0) > 3) out.push(`${where}: at most 3 hints`);
        if (ex.env === 'dom') continue;
        const base = { mode: ex.mode ?? 'module', settleMs: 1500 };
        if (ex.kind === 'predict') {
          if (!ex.output) {
            out.push(`${where}: predict needs output`);
            continue;
          }
          const r = await window.__run(factory, { ...base, code: ex.starter });
          const logged = r.logs
            .filter((l) => l.level === 'log' || l.level === 'info')
            .map((l) => l.text);
          if (JSON.stringify(logged) !== JSON.stringify(ex.output))
            out.push(
              `${where}: output is ${JSON.stringify(logged)}, the exercise says ${JSON.stringify(ex.output)}`,
            );
          if (!window.__checkPrediction(ex.output.join('\n'), ex.output).correct)
            out.push(`${where}: typing the exact output is not accepted by checkPrediction`);
          continue;
        }
        if (!ex.tests) {
          out.push(`${where}: ${ex.kind} needs tests`);
          continue;
        }
        const good = await window.__run(factory, { ...base, code: ex.solution, tests: ex.tests });
        if (!good.ok) {
          const failed = good.tests.filter((t) => !t.pass).map((t) => `"${t.name}": ${t.message}`);
          out.push(
            `${where}: the solution fails: ${good.error?.text ?? ''} ${failed.join('; ')}`.trim(),
          );
        }
        if (!good.tests.length) out.push(`${where}: no tests ran`);
        const bad = await window.__run(factory, { ...base, code: ex.starter, tests: ex.tests });
        if (bad.ok) out.push(`${where}: the starter already passes every test`);
        if (bad.stopped) out.push(`${where}: the starter never finishes`);
      }
    }
    return { out, count };
  }, runtime);
  await browser.close();
  return problems;
}

let failed = false;
for (const name of browsers) {
  const { out, count } = await checkIn(name);
  if (out.length) {
    failed = true;
    console.log(`✗ ${name}: ${out.length} problem(s) in ${count} exercises`);
    for (const line of out) console.log('  - ' + line);
  } else {
    console.log(`✓ ${name}: ${count} exercises in ${files.length} file(s) proven`);
  }
}
process.exit(failed ? 1 : 0);
