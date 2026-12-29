import { CODE, codeOf, listItems, readFollowUps, readSections } from './markdown-parts';
import type { Approach, Problem, ProblemExample } from './problem.model';

/** Reads content/<slug>.md. Every "## " heading is one part of the page (docs/CONTENT-GUIDE.md). */
export function parseProblem(markdown: string): Problem {
  const { sections, read } = readSections(markdown);

  return {
    statement: read('Problem'),
    examples: readExamples(read('Examples')),
    usage: codeOf(read('Usage')),
    askFirst: read('Ask first'),
    hints: listItems(read('Hints')),
    starter: codeOf(read('Starter')) + '\n',
    // In a block, so the reader can use names like `wait` or `numbers` for their own variables
    tests: `{\n${codeOf(read('Tests'))}\n}`,
    approaches: sections
      .filter(({ title }) => title.startsWith('Approach: '))
      .map(({ title, body }) => readApproach(title.slice('Approach: '.length), body)),
    watch: codeOf(read('Watch')),
    remember: read('Remember'),
    mistakes: read('Mistakes'),
    followUps: readFollowUps(read('Follow-ups')),
  };
}

/** - `twoSum([2, 7], 9)` → `[0, 1]`: 2 + 7 is 9 */
function readExamples(body: string): ProblemExample[] {
  return [...body.matchAll(/^- `(.+?)` → `(.+?)`(?:: (.+))?$/gm)].map(([, call, returns, why]) => ({
    call,
    returns,
    why,
  }));
}

/** First line "Time O(n), space O(1)", then the idea, then the code. */
function readApproach(name: string, body: string): Approach {
  const cost = /^Time (O\(.*\)), space (O\(.*\))$/m.exec(body);
  return {
    name,
    time: cost?.[1] ?? '',
    space: cost?.[2] ?? '',
    idea: body
      .replace(cost?.[0] ?? '', '')
      .replace(CODE, '')
      .trim(),
    code: codeOf(body),
    partial: /^```js partial$/m.test(body),
  };
}
