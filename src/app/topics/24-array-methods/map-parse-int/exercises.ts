import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'parse-int-puzzle',
    kind: 'predict',
    title: 'The famous puzzle',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log(['1', '2', '3'].map(parseInt));
console.log(['10', '10', '10'].map(parseInt));
console.log(['10', '10', '10'].map(Number));`,
    solution: `// map calls parseInt(item, index), so the index is the number base.
// '10': base 0 (means 10) is 10, base 1 doesn't exist (NaN), base 2 is 2.`,
    output: ['[1, NaN, NaN]', '[10, NaN, 2]', '[10, 10, 10]'],
    hints: [
      '`map` passes the index as the second value.',
      "What does `parseInt('10', 2)` mean? Read `10` as a binary number.",
    ],
    explanation:
      'The index becomes the number base: 0, 1, 2. Base 0 means “decide yourself”, base 1 isn’t allowed, and `10` in base 2 is two.',
  },
  {
    id: 'write-unary',
    kind: 'write',
    title: 'Write unary(fn)',
    level: 'easy',
    prompt:
      "Write `unary(fn)`. It returns a function that passes only its **first** argument on to `fn`, so that `['1', '2', '3'].map(unary(parseInt))` is `[1, 2, 3]`.",
    starter: `function unary(fn) {
  return fn;
}
`,
    solution: `function unary(fn) {
  return (first) => fn(first); // the index and the array stop here
}
`,
    tests: `test('fixes the parseInt puzzle', () => {
  expect(['1', '2', '3'].map(unary(parseInt))).toEqual([1, 2, 3]);
});
test('passes only the first argument', () => {
  const count = unary((...args) => args.length);
  expect(count('a', 'b', 'c')).toBe(1);
});
test('returns what the function returns', () => {
  expect(unary((name) => \`Hi \${name}\`)('Levi', 'Eren')).toBe('Hi Levi');
});`,
    hints: [
      'Return a new function.',
      'The new function takes one parameter and calls `fn` with only that one.',
    ],
    explanation:
      'The small wrapper drops the index and the array, so the function gets only the value it was made for. Lodash has the same helper, also called `unary`.',
  },
] satisfies Exercise[];
