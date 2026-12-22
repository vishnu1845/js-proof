import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'parse-puzzle',
    kind: 'predict',
    title: 'parseInt puzzles',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log([parseInt('08'), parseInt('08', 8), parseInt(0.0000005), parseInt('1e3'), Number('1e3')]);
console.log([parseInt('  12 apples'), Number('  12 apples'), parseFloat('.5'), parseFloat('1.2.3')]);
console.log(['10', '10', '10'].map(parseInt));`,
    solution: `// '08' in base 10 is 8; in base 8, '8' isn't a digit, so it reads '0'. 0.0000005 → '5e-7' → 5.
// parseInt stops at 'e'; Number understands exponents.
// parseInt skips spaces and stops at the letter; Number needs the whole string.
// map passes (value, index): parseInt('10', 0) → 10, ('10', 1) → NaN, ('10', 2) → 2.`,
    output: ['[8, 0, 5, 1, 1000]', '[12, NaN, 0.5, 1.2]', '[10, NaN, 2]'],
    hints: [
      '`parseInt` stops at the first character that isn\u2019t a digit in that radix.',
      'Small numbers are written in exponent form when turned into strings.',
      '`map` calls `parseInt(value, index)`. A radix of 0 means "default"; 1 is invalid.',
    ],
    explanation:
      "`parseInt` converts to a string, then reads digits valid for the radix until it can\u2019t. In the `map` call, the index becomes the radix: 0 falls back to 10, 1 is invalid (NaN), and 2 reads `'10'` as binary.",
  },
  {
    id: 'parse-price',
    kind: 'write',
    title: 'Parse a price label',
    level: 'medium',
    prompt:
      "Write `parsePrice(label)` that turns labels like `'₹1,299.50'`, `'Rs. 45'` or `' ₹ 10,00,000 '` into numbers (1299.5, 45, 1000000). Return `NaN` if there are no digits.",
    starter: `function parsePrice(label) {
  return parseFloat(label);
}
`,
    solution: `function parsePrice(label) {
  const match = label.replaceAll(',', '').match(/\\d+(\\.\\d+)?/); // first number, separators removed
  return match ? Number(match[0]) : NaN;
}
`,
    tests: `test('rupee symbol and commas', () => {
  expect(parsePrice('₹1,299.50')).toBe(1299.5);
});
test('Rs. prefix', () => {
  expect(parsePrice('Rs. 45')).toBe(45);
});
test('Indian grouping and spaces', () => {
  expect(parsePrice(' ₹ 10,00,000 ')).toBe(1000000);
});
test('no digits gives NaN', () => {
  expect(parsePrice('free')).toBeNaN();
});`,
    hints: [
      '`parseFloat` stops at the `₹` or the comma.',
      "Remove the commas with `replaceAll(',', '')`, then find the first number with a regular expression like `/\\d+(\\.\\d+)?/`.",
    ],
    explanation:
      'None of the built-in parsers understand currency symbols or thousands separators. Removing the commas and matching the first number skips any prefix, like `₹` or `Rs.`, and `Number` converts the match strictly.',
  },
] satisfies Exercise[];
