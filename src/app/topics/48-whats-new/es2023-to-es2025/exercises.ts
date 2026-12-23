import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'modern-report',
    kind: 'write',
    title: 'A report without changing anything',
    level: 'medium',
    interview: true,
    prompt:
      'Write `report(orders)` for orders like `{ dish, price, city }`. Return `{ top, byCity }`: `top` are the names of the two most expensive dishes (highest first), `byCity` is an object with the number of orders per city. The array `orders` must not be changed.',
    starter: `function report(orders) {
  const top = orders.sort((a, b) => b.price - a.price).slice(0, 2);
  return { top, byCity: {} };
}
`,
    solution: `function report(orders) {
  const top = orders
    .toSorted((a, b) => b.price - a.price)
    .slice(0, 2)
    .map((order) => order.dish);

  const groups = Object.groupBy(orders, (order) => order.city);
  const byCity = Object.fromEntries(Object.entries(groups).map(([city, list]) => [city, list.length]));
  return { top, byCity };
}
`,
    tests: `const orders = [
  { dish: 'Tea', price: 20, city: 'Pune' },
  { dish: 'Ramen', price: 120, city: 'Mumbai' },
  { dish: 'Sushi', price: 90, city: 'Pune' },
];
test('the two most expensive', () => {
  expect(report(orders).top).toEqual(['Ramen', 'Sushi']);
});
test('orders per city', () => {
  expect({ ...report(orders).byCity }).toEqual({ Pune: 2, Mumbai: 1 });
});
test('the original order stays', () => {
  expect(orders.map((order) => order.dish)).toEqual(['Tea', 'Ramen', 'Sushi']);
});`,
    hints: [
      '`toSorted` instead of `sort`.',
      '`Object.groupBy(orders, …)` gives an object with lists. You need their lengths.',
    ],
    explanation:
      'Two years, two methods: `toSorted` (ES2023) protects the data of the caller, `groupBy` (ES2024) replaces a whole `reduce`.',
  },
] satisfies Exercise[];
