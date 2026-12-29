// CHECK BUILDS
// Proves every UI build of src/app/builds in a real browser engine:
//   the solution passes every test, and logs no error
//   the starter runs, and fails
//   no part of the page is missing
//
// Usage:  node scripts/check-builds.mjs [filter] [--browser=chromium|firefox|webkit|all]
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { openSandboxPage, readArgs } from './sandbox-page.mjs';

const { filter, browsers } = readArgs();
const CONTENT = join(process.cwd(), 'src/app/builds/content');

const files = Object.fromEntries(
  readdirSync(CONTENT).map((name) => [
    name.replace(/\.md$/, ''),
    readFileSync(join(CONTENT, name), 'utf8'),
  ]),
);

const entry = `
import { runCode } from './src/app/practice/runner/run-code';
import { protectLoops } from './src/app/practice/runner/loop-protect';
import { withPage } from './src/app/practice/runner/with-page';
import { BUILDS } from './src/app/builds/build-list';
import { parseBuild } from './src/app/builds/parse-build';
Object.assign(window, { runCode, protectLoops, withPage, BUILDS, parseBuild });
`;

async function check({ files, filter }) {
  const { runCode, protectLoops, withPage, BUILDS, parseBuild, sandbox } = window;
  const problems = [];

  for (const slug of Object.keys(files)) {
    if (!BUILDS.some((info) => info.slug === slug)) problems.push(`${slug}: not in build-list`);
  }

  const list = BUILDS.filter(({ slug }) => slug.includes(filter));
  for (const { slug } of list) {
    const report = (text) => problems.push(`${slug}: ${text}`);
    if (!files[slug]) {
      report('content file is missing');
      continue;
    }
    const build = parseBuild(files[slug]);
    const run = (code) =>
      runCode(
        { ...sandbox, protectLoops },
        {
          code: withPage(`__jspRememberFocus();${code}`, build.page),
          tests: build.tests,
          env: 'dom',
          settleMs: 100,
        },
      );

    // PARTS
    for (const part of ['task', 'rules', 'askFirst', 'why', 'remember', 'mistakes']) {
      if (!build[part]) report(`"${part}" is empty`);
    }
    if (!build.page.html || !build.page.css) report('needs HTML and CSS');
    if (build.hints.length < 2) report('needs at least 2 hints');
    if (build.followUps.length < 2) report('needs at least 2 follow-ups');

    // SOLUTION
    const solution = await run(build.solution);
    if (!solution.ok || !solution.tests.length) {
      const failed = solution.tests.filter((one) => !one.pass);
      const why = failed.map((one) => `\n      ${one.name}: ${one.message}`).join('');
      const logs = solution.logs.map((line) => `\n      ${line.text}`).join('');
      report(`the solution fails: ${solution.error?.text ?? ''}${why}${logs}`);
    }

    // STARTER
    const starter = await run(build.starter);
    if (starter.ok) report('the starter already passes');
    if (starter.stopped) report('the starter never finishes');
    if (starter.error) report(`the starter throws: ${starter.error.text}`);
  }
  return { count: list.length, problems };
}

let failed = false;
for (const name of browsers) {
  const { page, close } = await openSandboxPage(name, entry);
  const { count, problems } = await page.evaluate(check, { files, filter });
  await close();
  console.log(
    problems.length
      ? `✗ ${name}: ${problems.length} thing(s) to fix in ${count} builds`
      : `✓ ${name}: ${count} builds proven`,
  );
  for (const line of problems) console.log(`  - ${line}`);
  failed ||= problems.length > 0;
}
process.exit(failed ? 1 : 0);
