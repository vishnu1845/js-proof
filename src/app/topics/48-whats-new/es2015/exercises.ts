import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'modernize',
    kind: 'fix',
    title: 'From 2009 to today',
    level: 'medium',
    interview: true,
    prompt:
      'This ES5 function works. Rewrite it with modern features: `const`/`let`, arrow functions, destructuring, default values, template literals and array methods. The result must stay the same. The test looks for old syntax in your function.',
    starter: `function summary(orders, options) {
  options = options || {};
  var currency = options.currency === undefined ? '₹' : options.currency;
  var result = [];
  for (var i = 0; i < orders.length; i++) {
    var order = orders[i];
    if (order.paid) {
      result.push(order.dish + ': ' + currency + order.price);
    }
  }
  return result.join(', ');
}
`,
    solution: `const summary = (orders, { currency = '₹' } = {}) =>
  orders
    .filter(({ paid }) => paid)
    .map(({ dish, price }) => \`\${dish}: \${currency}\${price}\`)
    .join(', ');
`,
    tests: `const orders = [{ dish: 'Ramen', price: 120, paid: true }, { dish: 'Tea', price: 20, paid: false }, { dish: 'Dango', price: 40, paid: true }];
test('same result', () => {
  expect(summary(orders)).toBe('Ramen: ₹120, Dango: ₹40');
  expect(summary(orders, { currency: '$' })).toBe('Ramen: $120, Dango: $40');
  expect(summary([], {})).toBe('');
});
test('no old syntax', () => {
  const code = String(summary);
  expect(/\\bvar\\b/.test(code)).toBe(false);
  expect(/' \\+|\\+ '/.test(code)).toBe(false);
  expect(code.includes('\`')).toBe(true);
});`,
    hints: [
      'The loop with `if` and `push` is `filter` + `map`.',
      "`{ currency = '₹' } = {}` handles both a missing object and a missing value.",
    ],
    explanation:
      "Twelve lines became five, and every step has a name: keep the paid ones, make a text, join. That's the real win of modern JavaScript.",
  },
] satisfies Exercise[];
