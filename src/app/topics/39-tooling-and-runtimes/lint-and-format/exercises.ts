import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'mini-linter',
    kind: 'write',
    title: 'A small linter',
    level: 'medium',
    prompt:
      'Write `lint(code, rules)`. `rules` is a list of `{ name, pattern, message }`. Go through the lines (starting at 1) and return a list of `{ line, name, message }`. A line that comes directly after `// lint-disable-next-line` is skipped. With `// lint-disable-next-line no-var`, only that rule is skipped. The comment lines themselves are never reported.',
    starter: `function lint(code, rules) {
  return rules
    .filter((rule) => rule.pattern.test(code))
    .map(({ name, message }) => ({ line: 1, name, message }));
}
`,
    solution: `const DISABLE = /^\\s*\\/\\/ lint-disable-next-line(?: (\\S+))?\\s*$/;

function lint(code, rules) {
  const lines = code.split('\\n');

  return lines.flatMap((text, i) => {
    if (DISABLE.test(text)) return [];
    const comment = DISABLE.exec(lines[i - 1] ?? '');
    const skipped = (name) => comment !== null && (comment[1] === undefined || comment[1] === name);

    return rules
      .filter(({ name, pattern }) => pattern.test(text) && !skipped(name))
      .map(({ name, message }) => ({ line: i + 1, name, message }));
  });
}
`,
    tests: `const rules = [
  { name: 'no-var', pattern: /\\bvar\\b/, message: 'Use let' },
  { name: 'eqeqeq', pattern: /[^=!]==[^=]/, message: 'Use ===' },
];
test('finds the lines', () => {
  expect(lint('let a = 1;\\nvar b = 2;\\nif (a == b) {}', rules)).toEqual([
    { line: 2, name: 'no-var', message: 'Use let' },
    { line: 3, name: 'eqeqeq', message: 'Use ===' },
  ]);
});
test('disable everything for one line', () => {
  expect(lint('// lint-disable-next-line\\nvar c = a == b;\\nvar d;', rules).map((p) => p.line)).toEqual([3]);
});
test('disable one rule', () => {
  expect(lint('// lint-disable-next-line no-var\\nvar c = a == b;', rules).map((p) => p.name)).toEqual(['eqeqeq']);
});`,
    hints: [
      "`code.split('\\n')`, and look at the line before each line.",
      'A group in the pattern can catch the optional name of the rule.',
    ],
    explanation:
      "Real linters work with a tree instead of text, so they don't find `var` inside a string. But the idea is the same: rules, places, messages.",
  },
] satisfies Exercise[];
