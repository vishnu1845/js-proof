import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'top-customers',
    kind: 'write',
    title: 'Top customers',
    level: 'medium',
    interview: true,
    prompt:
      "Write `topCustomers(orders, count)`. Each order has `user`, `total` and `status`. Add up the `total` of the `'paid'` orders for each user, and return the names of the `count` best users, highest sum first.",
    starter: `function topCustomers(orders, count) {
  return orders.map((order) => order.user).slice(0, count);
}
`,
    solution: `function topCustomers(orders, count) {
  const paid = orders.filter((order) => order.status === 'paid');
  const sums = paid.reduce((acc, { user, total }) => {
    acc[user] = (acc[user] ?? 0) + total;
    return acc;
  }, {});

  return Object.entries(sums)
    .toSorted(([, a], [, b]) => b - a)
    .slice(0, count)
    .map(([user]) => user);
}
`,
    tests: `const orders = [
  { user: 'Goku', total: 300, status: 'paid' },
  { user: 'Bulma', total: 600, status: 'paid' },
  { user: 'Goku', total: 400, status: 'paid' },
  { user: 'Vegeta', total: 9000, status: 'cancelled' },
  { user: 'Gohan', total: 100, status: 'paid' },
];
test('adds up per user and sorts', () => {
  expect(topCustomers(orders, 2)).toEqual(['Goku', 'Bulma']);
  expect(topCustomers(orders, 1)).toEqual(['Goku']);
});
test('ignores orders that are not paid', () => {
  expect(topCustomers(orders, 10)).toEqual(['Goku', 'Bulma', 'Gohan']);
});
test('no orders', () => {
  expect(topCustomers([], 3)).toEqual([]);
});
test('does not change the input', () => {
  const copy = structuredClone(orders);
  topCustomers(orders, 2);
  expect(orders).toEqual(copy);
});`,
    hints: [
      'Three steps: keep the paid orders, add up per user, then sort.',
      '`reduce` into an object: `{ Goku: 700, … }`.',
      '`Object.entries(sums)` gives `[user, sum]` pairs that you can sort and cut with `slice`.',
    ],
    explanation:
      'Each method does one job: `filter` selects, `reduce` adds up, `Object.entries` makes it a list again, and `toSorted`, `slice` and `map` form the answer.',
  },
  {
    id: 'chain-order-puzzle',
    kind: 'predict',
    title: 'In which order do they run?',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const out = [];

const result = [1, 2]
  .map((n) => {
    out.push(\`m\${n}\`);
    return n * 2;
  })
  .filter((n) => {
    out.push(\`f\${n}\`);
    return n > 2;
  });

console.log(out.join(' '));
console.log(result);`,
    solution: `// map finishes the whole list before filter starts.
// filter sees the new values: 2 and 4.`,
    output: ['m1 m2 f2 f4', '[4]'],
    hints: ['Does `filter` start before `map` is finished?', 'Which values does `filter` get?'],
    explanation:
      'Each array method makes a complete new array before the next one begins. So it is all of `map`, then all of `filter`.',
  },
] satisfies Exercise[];
