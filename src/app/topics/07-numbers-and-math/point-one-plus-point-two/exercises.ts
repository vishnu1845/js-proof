import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'nearly-equal',
    kind: 'write',
    title: 'Compare decimals safely',
    level: 'medium',
    interview: true,
    prompt:
      'Write `nearlyEqual(a, b)` that returns `true` when two numbers are equal up to floating-point error. Use `Number.EPSILON`, scaled by the size of the numbers, so it works for large values too.',
    starter: `function nearlyEqual(a, b) {
  return a === b;
}
`,
    solution: `function nearlyEqual(a, b) {
  const scale = Math.max(1, Math.abs(a), Math.abs(b)); // bigger numbers have bigger gaps
  return Math.abs(a - b) <= Number.EPSILON * scale;
}
`,
    tests: `test('0.1 + 0.2 is nearly 0.3', () => {
  expect(nearlyEqual(0.1 + 0.2, 0.3)).toBe(true);
});
test('works for large values', () => {
  expect(nearlyEqual(1e6 + 0.1 + 0.2, 1e6 + 0.3)).toBe(true);
});
test('really different numbers are not equal', () => {
  expect(nearlyEqual(0.3, 0.31)).toBe(false);
  expect(nearlyEqual(1, 1.0000001)).toBe(false);
});
test('equal numbers are equal', () => {
  expect(nearlyEqual(5, 5)).toBe(true);
});`,
    hints: [
      '`Math.abs(a - b)` is the difference.',
      'Compare it with `Number.EPSILON * Math.max(1, Math.abs(a), Math.abs(b))`.',
    ],
    explanation:
      'Floating-point error grows with the size of the numbers, so the tolerance must grow too. Scaling `Number.EPSILON` by the larger magnitude keeps it meaningful for both small and large values.',
  },
  {
    id: 'fix-cart-total',
    kind: 'fix',
    title: 'Fix the cart total',
    level: 'easy',
    prompt:
      '`cartTotal(prices)` adds rupee prices like `[0.1, 0.2, 0.3]` and should return `0.6`, but returns `0.6000000000000001`. Fix it by adding whole paise (×100, rounded) and converting back at the end.',
    starter: `function cartTotal(prices) {
  let total = 0;
  for (const price of prices) total += price;
  return total;
}
`,
    solution: `function cartTotal(prices) {
  let paise = 0;
  for (const price of prices) paise += Math.round(price * 100); // whole paise add exactly
  return paise / 100;
}
`,
    tests: `test('0.1 + 0.2 + 0.3 is 0.6', () => {
  expect(cartTotal([0.1, 0.2, 0.3])).toBe(0.6);
});
test('real prices', () => {
  expect(cartTotal([199.99, 0.01, 49.5])).toBe(249.5);
});
test('an empty cart is 0', () => {
  expect(cartTotal([])).toBe(0);
});`,
    hints: [
      'Convert each price to whole paise with `Math.round(price * 100)`, add those integers, then divide by 100 once.',
    ],
    explanation:
      'Integers below 2⁵³ add exactly, so summing paise avoids the drift. `Math.round` fixes values like `0.1 * 100` that come out as `10.000000000000002`.',
  },
] satisfies Exercise[];
