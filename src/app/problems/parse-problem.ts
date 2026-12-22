import type { Approach, FollowUp, Problem, ProblemExample } from './problem.model';

const CODE = /^```js(?: partial)?\n([\s\S]*?)^```$/m;

/** Reads content/<slug>.md. Every "## " heading is one part of the page (docs/CONTENT-GUIDE.md). */
export function parseProblem(markdown: string): Problem {
  const sections = markdown
    .replace(/\r\n/g, '\n')
    .split(/^## /m)
    .slice(1)
    .map((chunk) => {
      const newline = chunk.indexOf('\n');
      return { title: chunk.slice(0, newline).trim(), body: chunk.slice(newline + 1).trim() };
    });
  const read = (title: string) => sections.find((section) => section.title === title)?.body ?? '';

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

/** "### question" and its answer. */
function readFollowUps(body: string): FollowUp[] {
  return body
    .split(/^### /m)
    .slice(1)
    .map((chunk) => {
      const newline = chunk.indexOf('\n');
      return { question: chunk.slice(0, newline).trim(), answer: chunk.slice(newline).trim() };
    });
}

/** The first ```js block. */
function codeOf(body: string): string {
  return CODE.exec(body)?.[1].trimEnd() ?? '';
}

/** "1. first\n2. second" → ['first', 'second'] */
function listItems(body: string): string[] {
  return body
    .split(/^\d+\. /m)
    .slice(1)
    .map((item) => item.trim());
}
