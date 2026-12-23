import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-filter',
    kind: 'polyfill',
    title: 'Write your own filter',
    level: 'easy',
    interview: true,
    prompt:
      'Write `myFilter(list, test)` without using `filter`. Keep the items where `test(item, index, list)` returns something truthy. Return a new array.',
    starter: `function myFilter(list, test) {
  // …
}
`,
    solution: `function myFilter(list, test) {
  const result = [];
  for (let i = 0; i < list.length; i++) {
    if (test(list[i], i, list)) result.push(list[i]);
  }
  return result;
}
`,
    tests: `test('keeps the items that pass', () => {
  expect(myFilter([1, 2, 3, 4], (n) => n % 2 === 0)).toEqual([2, 4]);
});
test('accepts truthy values, not only true', () => {
  expect(myFilter(['Goku', '', 'Vegeta'], (name) => name)).toEqual(['Goku', 'Vegeta']);
});
test('passes the index and the list', () => {
  expect(myFilter(['a', 'b', 'a'], (x, i, list) => list.indexOf(x) === i)).toEqual(['a', 'b']);
});
test('no match gives an empty array', () => {
  expect(myFilter([1, 2], () => false)).toEqual([]);
});
test('leaves the input alone', () => {
  const list = [1, 2, 3];
  myFilter(list, (n) => n > 1);
  expect(list).toEqual([1, 2, 3]);
});`,
    hints: [
      'Loop over the list and decide for each item.',
      'Push the item itself, not what `test` returned.',
    ],
    explanation:
      'It is almost `map`, with one difference: the result of the function decides *if* the item is kept, and the item itself goes into the new array.',
  },
  {
    id: 'product-filters',
    kind: 'write',
    title: 'Filters of a shop page',
    level: 'medium',
    prompt:
      'Write `filterProducts(products, { type, maxPrice, inStock })`. Every filter is optional: when it is `undefined`, it doesn’t filter anything. A product must pass all the filters that are set.',
    starter: `function filterProducts(products, { type, maxPrice, inStock } = {}) {
  return products.filter((p) => p.type === type && p.price <= maxPrice && p.inStock === inStock);
}
`,
    solution: `function filterProducts(products, { type, maxPrice, inStock } = {}) {
  return products
    .filter((p) => type === undefined || p.type === type)
    .filter((p) => maxPrice === undefined || p.price <= maxPrice)
    .filter((p) => inStock === undefined || p.inStock === inStock);
}
`,
    tests: `const products = [
  { name: 'Kunai', type: 'weapon', price: 200, inStock: true },
  { name: 'Katana', type: 'weapon', price: 4500, inStock: false },
  { name: 'Ramen', type: 'food', price: 120, inStock: true },
  { name: 'Water', type: 'food', price: 0, inStock: true },
];
const names = (filters) => filterProducts(products, filters).map((p) => p.name);
test('no filters keep everything', () => {
  expect(filterProducts(products).length).toBe(4);
  expect(names({})).toEqual(['Kunai', 'Katana', 'Ramen', 'Water']);
});
test('one filter', () => {
  expect(names({ type: 'food' })).toEqual(['Ramen', 'Water']);
  expect(names({ maxPrice: 200 })).toEqual(['Kunai', 'Ramen', 'Water']);
});
test('all filters together', () => {
  expect(names({ type: 'weapon', maxPrice: 1000, inStock: true })).toEqual(['Kunai']);
});
test('0 and false are real filters', () => {
  expect(names({ maxPrice: 0 })).toEqual(['Water']);
  expect(names({ inStock: false })).toEqual(['Katana']);
});`,
    hints: [
      'For each filter ask: is it set? If not, the product passes.',
      '`type === undefined || p.type === type`',
      'Don’t write `!maxPrice`: a `maxPrice` of `0` is a real filter.',
    ],
    explanation:
      '“Not set, or it matches” is the pattern for optional filters. Checking for `undefined`, and not for falsy, keeps `maxPrice: 0` and `inStock: false` working.',
  },
] satisfies Exercise[];
