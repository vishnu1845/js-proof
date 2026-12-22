// CHECK PROBLEMS
// Proves every problem of src/app/problems in a real browser engine:
//   every approach passes every test, and gives the result each example promises
//   (a "partial" approach must fail at least one test)
//   the starter fails, and finishes
//   "Watch" can be stepped through and ends by itself
//   no part of the page is missing
//
// Usage:  node scripts/check-problems.mjs [filter] [--browser=chromium|firefox|webkit|all]
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { openSandboxPage, readArgs } from './sandbox-page.mjs';

const { filter, browsers } = readArgs();
const CONTENT = join(process.cwd(), 'src/app/problems/content');

const files = Object.fromEntries(
  readdirSync(CONTENT).map((name) => [
    name.replace(/\.md$/, ''),
    readFileSync(join(CONTENT, name), 'utf8'),
  ]),
);

const entry = `
import { runCode } from './src/app/practice/runner/run-code';
import { instrument } from './src/app/practice/steps/instrument';
import { PROBLEMS } from './src/app/problems/problem-list';
import { parseProblem } from './src/app/problems/parse-problem';
import { watchProgram } from './src/app/problems/watch-program';
Object.assign(window, { runCode, instrument, PROBLEMS, parseProblem, watchProgram });
`;

async function check({ files, filter }) {
  const { runCode, instrument, PROBLEMS, parseProblem, watchProgram, sandbox } = window;
  const problems = [];
  const run = (code, tests, steps = false) =>
    runCode(sandbox, { code, tests, steps, settleMs: 1500 });

  for (const slug of Object.keys(files)) {
    if (!PROBLEMS.some((info) => info.slug === slug)) problems.push(`${slug}: not in problem-list`);
  }

  const list = PROBLEMS.filter(({ slug }) => slug.includes(filter));
  for (const { slug, track } of list) {
    const report = (text) => problems.push(`${slug}: ${text}`);
    if (!files[slug]) {
      report('content file is missing');
      continue;
    }
    const problem = parseProblem(files[slug]);

    // PARTS
    for (const part of ['statement', 'askFirst', 'tests', 'watch', 'remember', 'mistakes']) {
      if (!problem[part]) report(`"${part}" is empty`);
    }
    if (!problem.examples.length && !problem.usage) report('no examples and no usage');
    if (track === 'logic' && !problem.examples.length) report('no examples');
    if (problem.hints.length < 2 || problem.hints.length > 3) report('needs 2 or 3 hints');
    if (problem.followUps.length < 2) report('needs at least 2 follow-ups');
    if (!problem.approaches.length) report('no approach');
    if (problem.approaches.at(-1)?.partial) report('the last approach must be complete');

    // APPROACHES
    const examples = problem.examples
      .map(({ call, returns }) => {
        const name = JSON.stringify('example: ' + call);
        return `test(${name}, () => expect(${call}).toEqual(${returns}));`;
      })
      .join('\n');
    for (const approach of problem.approaches) {
      if (!approach.code || !approach.idea || !approach.time || !approach.space) {
        report(`approach "${approach.name}" misses its idea, cost or code`);
      }
      const result = await run(approach.code, `${problem.tests}\n${examples}`);
      const failed = result.tests.filter((one) => !one.pass);
      if (approach.partial) {
        if (result.ok) report(`"${approach.name}" is marked partial but passes everything`);
      } else if (!result.ok || !result.tests.length) {
        const why = failed.map((one) => `${one.name}: ${one.message}`).join('; ');
        report(`"${approach.name}" fails: ${result.error?.text ?? ''} ${why}`);
      }
    }

    // STARTER
    const starter = await run(problem.starter, problem.tests);
    if (starter.ok) report('the starter already passes');
    if (starter.stopped) report('the starter never finishes');
    if (starter.error) report(`the starter throws: ${starter.error.text}`);

    // WATCH
    for (const approach of problem.approaches.filter((one) => !one.partial)) {
      const copy = instrument(watchProgram(approach.code, problem.watch, track));
      if (!copy) {
        report(`"${approach.name}" can't be stepped through`);
        continue;
      }
      const result = await run(copy.code, '', true);
      if (result.error) report(`watch "${approach.name}": ${result.error.text}`);
      if (result.stepsTruncated) report(`watch "${approach.name}": more than 400 steps`);
      if ((result.steps?.length ?? 0) < 5) report(`watch "${approach.name}": too few steps`);
    }
  }
  return { count: list.length, problems };
}

if (!existsSync(CONTENT)) throw new Error(`No ${CONTENT}`);
let failed = false;
for (const name of browsers) {
  const { page, close } = await openSandboxPage(name, entry);
  const { count, problems } = await page.evaluate(check, { files, filter });
  await close();
  console.log(
    problems.length
      ? `✗ ${name}: ${problems.length} thing(s) to fix in ${count} problems`
      : `✓ ${name}: ${count} problems proven`,
  );
  for (const line of problems) console.log(`  - ${line}`);
  failed ||= problems.length > 0;
}
process.exit(failed ? 1 : 0);
