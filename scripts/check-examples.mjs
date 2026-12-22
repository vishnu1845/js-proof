// CHECK EXAMPLES
// Runs every ```js run example of the site (lessons and interview questions) in a real browser:
//   it prints what its ```output block says
//   "Step" runs an instrumented copy of the code (practice/steps/instrument.ts). The copy must
//   print exactly the same.
// Examples that need a page (```js run dom) are covered by the e2e "examples" spec.
//
// Usage:  node scripts/check-examples.mjs [filter] [--browser=chromium|firefox|webkit|all]
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { openSandboxPage, readArgs } from './sandbox-page.mjs';

const { filter, browsers } = readArgs();
const APP = join(process.cwd(), 'src/app');

function markdownFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return name.endsWith('.md') ? [path] : [];
  });
}

const files = markdownFiles(APP)
  .map((path) => ({
    name: relative(APP, path).replace(/\\/g, '/'),
    markdown: readFileSync(path, 'utf8').replace(/\r\n/g, '\n'),
  }))
  .filter(({ name }) => name.includes(filter));

const entry = `
import { splitBlocks } from './src/app/core/content/notes';
import { expectedOutput, printedLines, sameOutput } from './src/app/practice/printed-output';
import { runCode } from './src/app/practice/runner/run-code';
import { instrument } from './src/app/practice/steps/instrument';
Object.assign(window, { splitBlocks, expectedOutput, printedLines, sameOutput, runCode, instrument });
`;

async function check({ files, engine }) {
  const { splitBlocks, expectedOutput, printedLines, sameOutput, runCode, instrument } = window;
  const problems = [];
  let count = 0;

  for (const { name, markdown } of files) {
    const examples = splitBlocks(markdown).filter((block) => block.kind === 'run');
    for (const [i, { example }] of examples.entries()) {
      const { code, mode, env, outputs } = example;
      if (env === 'dom') continue;
      count++;
      const where = `${name} #${i + 1}`;
      const plain = printedLines((await runCode(window.sandbox, { code, mode })).logs);
      const expected = expectedOutput(outputs, engine);
      if (!expected) problems.push({ where, text: 'has no output block', got: plain });
      else if (!sameOutput(expected, plain)) {
        problems.push({ where, text: 'prints something else than its output block', got: plain });
      }

      const copy = instrument(code, mode);
      if (!copy) continue; // a syntax error on purpose, or a Proxy
      const run = await runCode(window.sandbox, { code: copy.code, mode, steps: true });
      const stepped = printedLines(run.logs);
      if (!sameOutput(plain, stepped)) {
        problems.push({ where, text: 'prints something else while stepping', got: stepped });
      }
    }
  }
  return { count, problems };
}

let failed = false;
for (const engine of browsers) {
  const { page, close } = await openSandboxPage(engine, entry);
  const { count, problems } = await page.evaluate(check, { files, engine });
  await close();
  console.log(
    problems.length
      ? `✗ ${engine}: ${problems.length} thing(s) to fix in ${count} examples`
      : `✓ ${engine}: ${count} examples print what the notes say, also while stepping`,
  );
  for (const { where, text, got } of problems) {
    console.log(
      `  - ${where} ${text}. It printed:\n${got.map((line) => `      ${line}`).join('\n')}`,
    );
  }
  failed ||= problems.length > 0;
}
process.exit(failed ? 1 : 0);
