import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'shipping-guards',
    kind: 'write',
    title: 'Shipping cost with guard clauses',
    level: 'medium',
    prompt:
      'Write `shippingCost(order)` with guard clauses: throw a `TypeError` if `order` is missing; return 0 if `order.items` is empty; return 0 if `order.total` is 500 or more (free shipping); return 120 if `order.express` is true; otherwise return 60.',
    starter: `function shippingCost(order) {
  return 60;
}
`,
    solution: `function shippingCost(order) {
  if (!order) throw new TypeError('order is required');
  if (order.items.length === 0) return 0;
  if (order.total >= 500) return 0;
  if (order.express) return 120;
  return 60;
}
`,
    tests: `test('a missing order throws a TypeError', () => {
  expect(() => shippingCost()).toThrow(TypeError);
});
test('an empty order ships free', () => {
  expect(shippingCost({ items: [], total: 0, express: true })).toBe(0);
});
test('500 or more ships free, even express', () => {
  expect(shippingCost({ items: ['ramen'], total: 500, express: true })).toBe(0);
});
test('express costs 120', () => {
  expect(shippingCost({ items: ['kunai'], total: 200, express: true })).toBe(120);
});
test('standard costs 60', () => {
  expect(shippingCost({ items: ['kunai'], total: 200, express: false })).toBe(60);
});`,
    hints: [
      'Write one `if` per rule, each with its own `return` (or `throw`).',
      'Keep the rules in the order given: the first matching guard wins.',
    ],
    explanation:
      'Each guard handles one rule and leaves, in priority order, so the free-shipping rules beat express. The last line is the plain default, with no nesting at all.',
  },
  {
    id: 'early-return-puzzle',
    kind: 'predict',
    title: 'Early returns',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `function label(n) {
  if (n < 0) return 'negative';
  if (n === 0) return 'zero';
  if (n % 2 === 0) {
    return 'even';
    console.log('never printed');
  }
  return 'odd';
}

function firstLong(words) {
  for (const word of words) {
    if (word.length < 5) continue;
    return word;
  }
  return 'none';
}

console.log([label(-3), label(0), label(8), label(7)]);
console.log([firstLong(['Ino', 'Shikamaru', 'Choji']), firstLong(['Lee'])]);`,
    solution: `// Each guard returns, so later lines never run for that case.
// firstLong skips short words with continue and returns the first long one.`,
    output: ["['negative', 'zero', 'even', 'odd']", "['Shikamaru', 'none']"],
    hints: ['A `return` ends the function at once; code after it in the same block never runs.'],
    explanation:
      'The guards are checked in order and the first matching one returns. In the loop, `continue` skips short words and `return` stops at the first long one; if none is found, the line after the loop runs.',
  },
] satisfies Exercise[];
