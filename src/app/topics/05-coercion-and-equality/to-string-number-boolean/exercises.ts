import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'to-number-table',
    kind: 'predict',
    title: 'Number() of eight values',
    level: 'medium',
    interview: true,
    prompt: 'What does `Number()` return for each value?',
    starter: `const values = ['', ' 7 ', '7px', null, undefined, true, [], [3]];

console.log(values.map((value) => Number(value)));`,
    solution: `// '' → 0, ' 7 ' → 7 (spaces ignored), '7px' → NaN (not all digits),
// null → 0, undefined → NaN, true → 1,
// [] → '' → 0, [3] → '3' → 3`,
    output: ['[0, 7, NaN, 0, NaN, 1, 0, 3]'],
    hints: [
      'An empty string is `0`. `null` is `0`, but `undefined` is `NaN`.',
      "Arrays turn into strings first: `[]` is `''`, `[3]` is `'3'`.",
    ],
    explanation:
      "`Number()` needs the whole string to be numeric (spaces aside), treats `''` and `null` as 0, gives `NaN` for `undefined`, and converts arrays through their string form.",
  },
  {
    id: 'read-price',
    kind: 'write',
    title: 'Read a price tag',
    level: 'medium',
    prompt:
      'Write `readPrice(tag)` that reads the number at the start of a price tag like `"250 INR"` or `"19.99$"`, and returns it as a number. If the tag doesn\u2019t start with a number, return `null`.',
    starter: `function readPrice(tag) {
  return Number(tag);
}
`,
    solution: `function readPrice(tag) {
  const price = parseFloat(tag); // reads the leading number, ignores the rest
  return Number.isNaN(price) ? null : price;
}
`,
    tests: `test('reads a whole number', () => {
  expect(readPrice('250 INR')).toBe(250);
});
test('reads a decimal', () => {
  expect(readPrice('19.99$')).toBe(19.99);
});
test('leading spaces are fine', () => {
  expect(readPrice('  5 coins')).toBe(5);
});
test('no number at the start gives null', () => {
  expect(readPrice('free')).toBeNull();
  expect(readPrice('INR 250')).toBeNull();
});`,
    hints: [
      "`Number('250 INR')` is `NaN`: the whole string has to be a number.",
      '`parseFloat` reads a number from the start of a string and ignores what follows.',
      'Check the result with `Number.isNaN` before returning it.',
    ],
    explanation:
      '`Number()` is strict, so it rejects `"250 INR"`. `parseFloat` is lenient: it reads the leading number and stops at the first character it can\u2019t use, and gives `NaN` when there is no number at the start.',
  },
] satisfies Exercise[];
