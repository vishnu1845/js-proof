import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'round-to',
    kind: 'write',
    title: 'roundTo that rounds 1.005 correctly',
    level: 'hard',
    interview: true,
    prompt:
      'Write `roundTo(n, digits)` that rounds a positive number to `digits` decimal places, half up, and returns a number. It must give `1.01` for `roundTo(1.005, 2)`, which `Math.round(n * 100) / 100` gets wrong.',
    starter: `function roundTo(n, digits) {
  const factor = 10 ** digits;
  return Math.round(n * factor) / factor;
}
`,
    solution: `function roundTo(n, digits) {
  // shift the decimal point inside the string: '1.005e2' is exactly 100.5
  const shifted = Math.round(Number(\`\${n}e\${digits}\`));
  return Number(\`\${shifted}e-\${digits}\`);
}
`,
    tests: `test('the classic 1.005', () => {
  expect(roundTo(1.005, 2)).toBe(1.01);
});
test('other half cases', () => {
  expect(roundTo(2.345, 2)).toBe(2.35);
  expect(roundTo(1.45, 1)).toBe(1.5);
  expect(roundTo(8.345, 2)).toBe(8.35);
});
test('normal rounding', () => {
  expect(roundTo(3.14159, 2)).toBe(3.14);
  expect(roundTo(1234.5678, 0)).toBe(1235);
});
test('whole numbers stay the same', () => {
  expect(roundTo(5, 2)).toBe(5);
});`,
    hints: [
      '`1.005 * 100` is `100.49999999999999`, so `Math.round` goes down.',
      "`Number('1.005e2')` is exactly `100.5`: the string is read as a decimal.",
      "Round that, then shift back the same way: `Number(rounded + 'e-' + digits)`.",
    ],
    explanation:
      "Multiplying by 100 adds floating-point error before rounding. Building the string `'1.005e2'` makes the engine parse the decimal digits directly, which gives exactly `100.5`, and rounding then goes the right way.",
  },
  {
    id: 'format-inr',
    kind: 'write',
    title: 'formatINR with Intl',
    level: 'medium',
    prompt:
      "Write `formatINR(amount)` that formats rupees for India: `formatINR(123456.5)` is `'₹1,23,456.50'` and `formatINR(99)` is `'₹99.00'`. Use `Intl.NumberFormat`, created once.",
    starter: `function formatINR(amount) {
  return '₹' + amount.toFixed(2);
}
`,
    solution: `const inrFormatter = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }); // create once

function formatINR(amount) {
  return inrFormatter.format(amount);
}
`,
    tests: `test('lakh grouping and two decimals', () => {
  expect(formatINR(123456.5)).toBe('₹1,23,456.50');
});
test('small amounts', () => {
  expect(formatINR(99)).toBe('₹99.00');
});
test('crores', () => {
  expect(formatINR(10000000)).toBe('₹1,00,00,000.00');
});`,
    hints: [
      "`new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`.",
      'Create it outside the function and call `.format(amount)` inside.',
    ],
    explanation:
      'The `en-IN` locale groups the last three digits, then pairs (lakhs, crores), and the currency style adds `₹` and two decimals. Making the formatter once avoids rebuilding it on every call.',
  },
] satisfies Exercise[];
