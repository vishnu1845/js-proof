import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'first-own-line',
    kind: 'write',
    title: 'Find my line',
    level: 'medium',
    prompt:
      'Write `firstOwnLine(stack)` for Chrome-style stack traces. Return the first line that starts with `at` and doesn’t contain `node_modules` or `<anonymous>`, without spaces around it. Return `null` if there is none.',
    starter: `function firstOwnLine(stack) {
  return stack.split('\\n')[1];
}
`,
    solution: `function firstOwnLine(stack) {
  const line = stack
    .split('\\n')
    .map((text) => text.trim())
    .find((text) => text.startsWith('at ') && !/node_modules|<anonymous>/.test(text));
  return line ?? null;
}
`,
    tests: `const stack = [
  'TypeError: x is undefined',
  '    at Array.map (<anonymous>)',
  '    at render (/app/node_modules/lib/index.js:1:20)',
  '    at showList (/app/src/list.js:9:25)',
  '    at main (/app/src/main.js:3:1)',
].join('\\n');
test('finds my first line', () => {
  expect(firstOwnLine(stack)).toBe('at showList (/app/src/list.js:9:25)');
});
test('nothing of mine', () => {
  expect(firstOwnLine('Error: x\\n    at Array.map (<anonymous>)')).toBe(null);
  expect(firstOwnLine('Error: x')).toBe(null);
});`,
    hints: [
      'Split into lines and `trim` each one.',
      '`find` gives the first match, or `undefined`. You need `null`.',
    ],
    explanation:
      'This is how you should read a stack trace with your eyes, too: skip the built-in and library lines, and stop at your own file.',
  },
] satisfies Exercise[];
