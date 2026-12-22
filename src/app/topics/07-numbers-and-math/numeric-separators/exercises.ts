import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'separator-puzzle',
    kind: 'predict',
    title: 'Separators in code vs in strings',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const a = 1_000;
const b = 0.1_5;
const c = 10_00_000n;

console.log([a, b, c, a === 1000]);
console.log([Number('1_000'), parseInt('2_000', 10), +'3_000']);
console.log(String(1_000_000));`,
    solution: `// In literals the underscores are ignored: 1000, 0.15, 1000000n.
// String conversions don't understand them: NaN, 2 (stops at _), NaN.
// The value prints without separators.`,
    output: ['[1000, 0.15, 1000000n, true]', '[NaN, 2, NaN]', '1000000'],
    hints: [
      'Separators are part of the literal syntax only.',
      '`parseInt` reads digits until the first character it can\u2019t use.',
    ],
    explanation:
      'The parser drops underscores from numeric literals, so the values are plain numbers. `Number()` and unary `+` need the whole string to be numeric, and `parseInt` stops at the underscore.',
  },
  {
    id: 'group-digits',
    kind: 'write',
    title: 'Write numbers the readable way',
    level: 'medium',
    prompt:
      "Write `withSeparators(n)` that returns a whole, non-negative number as a string with an underscore every three digits from the right, the way you\u2019d write the literal: `withSeparators(1234567)` is `'1_234_567'`.",
    starter: `function withSeparators(n) {
  return String(n);
}
`,
    solution: `function withSeparators(n) {
  const digits = String(n);
  let result = '';
  for (let i = 0; i < digits.length; i++) {
    const fromRight = digits.length - i;
    result += digits[i];
    if (fromRight > 1 && (fromRight - 1) % 3 === 0) result += '_'; // after every group of three
  }
  return result;
}
`,
    tests: `test('millions', () => {
  expect(withSeparators(1234567)).toBe('1_234_567');
});
test('exact groups', () => {
  expect(withSeparators(1000)).toBe('1_000');
  expect(withSeparators(100000)).toBe('100_000');
});
test('short numbers have no separators', () => {
  expect(withSeparators(0)).toBe('0');
  expect(withSeparators(999)).toBe('999');
});
test('the result is a valid literal of the same value', () => {
  expect(Number(withSeparators(9876543).replaceAll('_', ''))).toBe(9876543);
});`,
    hints: [
      'Work with `String(n)` and count digits from the right.',
      'Add `_` after a digit when the number of digits left after it is a non-zero multiple of 3.',
      "A regular expression also works: `String(n).replace(/\\\\B(?=(\\\\d{3})+(?!\\\\d))/g, '_')`.",
    ],
    explanation:
      'Groups are counted from the right, so the first group may be shorter. The loop adds an underscore whenever the digits remaining form whole groups of three.',
  },
] satisfies Exercise[];
