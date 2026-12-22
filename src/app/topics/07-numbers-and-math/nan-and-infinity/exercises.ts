import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'nan-checks',
    kind: 'predict',
    title: 'isNaN vs Number.isNaN',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const values = ['', 'Naruto', '42', NaN, undefined, null];

console.log(values.map((v) => isNaN(v)));
console.log(values.map((v) => Number.isNaN(v)));
console.log([isFinite('42'), Number.isFinite('42'), Number.isFinite(42)]);`,
    solution: `// isNaN converts first: '' → 0, 'Naruto' → NaN, '42' → 42, NaN, undefined → NaN, null → 0.
// Number.isNaN is true only for the NaN value itself.
// isFinite converts '42' to 42; Number.isFinite doesn't convert strings.`,
    output: [
      '[false, true, false, true, true, false]',
      '[false, false, false, true, false, false]',
      '[true, false, true]',
    ],
    hints: [
      'The global `isNaN` runs `Number(value)` first.',
      '`Number(undefined)` is `NaN`, `Number(null)` is `0`.',
    ],
    explanation:
      'Global `isNaN` and `isFinite` convert their argument, so strings and `undefined` give surprising answers. The `Number.` versions check the value as it is, which is almost always what you want.',
  },
  {
    id: 'average-of-valid',
    kind: 'write',
    title: 'Average the valid numbers',
    level: 'medium',
    prompt:
      'Write `averageValid(values)` that averages only the real, finite numbers in the array (skipping `NaN`, `Infinity`, strings, `null` and so on). Return `null` if there are none.',
    starter: `function averageValid(values) {
  let sum = 0;
  for (const v of values) sum += v;
  return sum / values.length;
}
`,
    solution: `function averageValid(values) {
  let sum = 0;
  let count = 0;
  for (const v of values) {
    if (!Number.isFinite(v)) continue; // skips NaN, ±Infinity and non-numbers
    sum += v;
    count++;
  }
  return count === 0 ? null : sum / count;
}
`,
    tests: `test('averages normal numbers', () => {
  expect(averageValid([10, 20, 30])).toBe(20);
});
test('skips invalid values', () => {
  expect(averageValid([10, NaN, '20', Infinity, null, 30, undefined])).toBe(20);
});
test('no valid numbers gives null', () => {
  expect(averageValid([NaN, 'x'])).toBeNull();
  expect(averageValid([])).toBeNull();
});`,
    hints: [
      '`Number.isFinite(v)` is `true` only for real, finite numbers, and never converts strings.',
      'Count the valid values separately from `values.length`.',
    ],
    explanation:
      "One `NaN` would turn the whole sum into `NaN`, and the string `'20'` would turn it into a string. `Number.isFinite` filters out every bad case in one check.",
  },
] satisfies Exercise[];
