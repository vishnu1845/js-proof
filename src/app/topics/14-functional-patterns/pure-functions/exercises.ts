import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-impure-cart',
    kind: 'fix',
    title: 'Make addToCart pure',
    level: 'medium',
    interview: true,
    prompt:
      '`addToCart(cart, item)` should return a cart with the item added (or its `qty` increased if it\u2019s already there) **without changing** the cart it received. Right now it changes the original. Make it pure.',
    starter: `function addToCart(cart, name) {
  const line = cart.lines.find((l) => l.name === name);
  if (line) line.qty += 1;
  else cart.lines.push({ name, qty: 1 });
  return cart;
}
`,
    solution: `function addToCart(cart, name) {
  const exists = cart.lines.some((l) => l.name === name);
  const lines = exists
    ? cart.lines.map((l) => (l.name === name ? { ...l, qty: l.qty + 1 } : l)) // a new line object
    : [...cart.lines, { name, qty: 1 }];
  return { ...cart, lines }; // a new cart
}
`,
    tests: `const fresh = () => ({ owner: 'Naruto', lines: [{ name: 'ramen', qty: 1 }] });
test('adds a new item', () => {
  expect(addToCart(fresh(), 'kunai').lines).toEqual([
    { name: 'ramen', qty: 1 },
    { name: 'kunai', qty: 1 },
  ]);
});
test('increases qty for an existing item', () => {
  expect(addToCart(fresh(), 'ramen').lines).toEqual([{ name: 'ramen', qty: 2 }]);
});
test('does not change the original cart or its lines', () => {
  const cart = fresh();
  const firstLine = cart.lines[0];
  addToCart(cart, 'ramen');
  addToCart(cart, 'kunai');
  expect(cart).toEqual(fresh());
  expect(firstLine.qty).toBe(1);
});
test('returns a new object', () => {
  const cart = fresh();
  expect(addToCart(cart, 'kunai') === cart).toBe(false);
});`,
    hints: [
      'Don\u2019t `push` into `cart.lines` or change `line.qty`.',
      'Build a new `lines` array: `map` to a copied line with `qty + 1`, or spread and add a new line.',
      'Return `{ ...cart, lines }`.',
    ],
    explanation:
      'The impure version changed both the array and a line object that the caller still holds. The pure version copies only what changes (the array and the one line) and shares the rest, so the caller\u2019s cart is untouched.',
  },
  {
    id: 'impure-surprise',
    kind: 'predict',
    title: 'Hidden side effects',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const team = ['Naruto', 'Sasuke', 'Sakura'];

function firstSorted(list) {
  return list.sort()[0];
}
function firstSortedPure(list) {
  return list.toSorted()[0];
}

console.log(firstSortedPure(team), team);
console.log(firstSorted(team), team);`,
    solution: `// toSorted returns a sorted copy: team is unchanged.
// sort sorts IN PLACE: the function changed the caller's array.`,
    output: ["Naruto ['Naruto', 'Sasuke', 'Sakura']", "Naruto ['Naruto', 'Sakura', 'Sasuke']"],
    hints: ['`sort` changes the array it\u2019s called on; `toSorted` (ES2023) returns a new one.'],
    explanation:
      'Both return the same value, but `firstSorted` has a side effect: it reorders the caller\u2019s array. That\u2019s the kind of bug pure functions avoid.',
  },
] satisfies Exercise[];
