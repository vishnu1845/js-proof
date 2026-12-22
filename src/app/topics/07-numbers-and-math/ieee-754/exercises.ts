import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'float-facts',
    kind: 'predict',
    title: 'One number type',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log([1 === 1.0, Number.isInteger(7.0), Number.isInteger('7')]);
console.log([0 / -5, -0 === 0, Object.is(-0, 0)]);
console.log([1 / 0, -1 / 0, typeof Infinity]);`,
    solution: `// 1 and 1.0 are the same number. isInteger checks the value and doesn't convert strings.
// 0 / -5 is -0, which equals 0 with === but not with Object.is.
// Dividing by zero gives Infinity; it's still a number.`,
    output: ['[true, true, false]', '[-0, true, false]', "[Infinity, -Infinity, 'number']"],
    hints: [
      'There\u2019s no separate integer type.',
      'Zero divided by a negative number keeps the sign.',
    ],
    explanation:
      'Integers and decimals share one type, so `1 === 1.0`. `Number.isInteger` never converts, so a string is `false`. IEEE 754 has a signed zero and infinities, all of type `number`.',
  },
  {
    id: 'is-negative-zero',
    kind: 'write',
    title: 'Detect negative zero',
    level: 'easy',
    prompt: 'Write `isNegativeZero(x)` that returns `true` only for `-0`.',
    starter: `function isNegativeZero(x) {
  return x === -0;
}
`,
    solution: `function isNegativeZero(x) {
  return Object.is(x, -0); // === can't tell -0 from 0
}
`,
    tests: `test('-0 is negative zero', () => {
  expect(isNegativeZero(-0)).toBe(true);
  expect(isNegativeZero(0 * -1)).toBe(true);
});
test('0 is not', () => {
  expect(isNegativeZero(0)).toBe(false);
});
test('other values are not', () => {
  expect(isNegativeZero(-1)).toBe(false);
  expect(isNegativeZero('-0')).toBe(false);
  expect(isNegativeZero(NaN)).toBe(false);
});`,
    hints: [
      '`0 === -0` is `true`, so `===` can\u2019t do it. Which comparison treats them as different?',
    ],
    explanation:
      '`Object.is` compares like `===` except for two cases: `NaN` equals `NaN`, and `0` differs from `-0`. (`1 / x === -Infinity` works too, for numbers.)',
  },
] satisfies Exercise[];
