import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-reduce',
    kind: 'polyfill',
    title: 'Write your own reduce',
    level: 'hard',
    interview: true,
    prompt:
      'Write `myReduce(list, fn, start)` without using `reduce`. Call `fn(acc, item, index, list)`. When no `start` is passed, begin with the first item. An empty list without a `start` throws a `TypeError`.',
    starter: `function myReduce(list, fn, start) {
  let acc = start;
  for (let i = 0; i < list.length; i++) {
    acc = fn(acc, list[i], i, list);
  }
  return acc;
}
`,
    solution: `function myReduce(list, fn, ...rest) {
  const hasStart = rest.length > 0; // undefined can be a real start value
  if (!hasStart && list.length === 0) {
    throw new TypeError('Reduce of empty array with no initial value');
  }
  let acc = hasStart ? rest[0] : list[0];
  for (let i = hasStart ? 0 : 1; i < list.length; i++) {
    acc = fn(acc, list[i], i, list);
  }
  return acc;
}
`,
    tests: `const add = (a, b) => a + b;
test('with a start value', () => {
  expect(myReduce([1, 2, 3], add, 10)).toBe(16);
  expect(myReduce([], add, 0)).toBe(0);
});
test('without a start value', () => {
  expect(myReduce([1, 2, 3], add)).toBe(6);
  expect(myReduce([7], add)).toBe(7);
});
test('starts at index 1 when there is no start value', () => {
  const indexes = [];
  myReduce(['a', 'b', 'c'], (acc, item, i) => { indexes.push(i); return acc; });
  expect(indexes).toEqual([1, 2]);
});
test('an empty list without a start value throws', () => {
  expect(() => myReduce([], add)).toThrow(TypeError);
});
test('undefined is a real start value', () => {
  expect(myReduce([], add, undefined)).toBe(undefined);
  expect(myReduce(['x'], (acc, item) => [acc, item], undefined)).toEqual([undefined, 'x']);
});`,
    hints: [
      'Without a start value, `acc` is `list[0]` and the loop begins at index 1.',
      'How can you tell “no start value” from “the start value is `undefined`”?',
      'A rest parameter counts what was really passed: `...rest`, then `rest.length`.',
    ],
    explanation:
      'The loop is simple; the start value is the real question. A rest parameter shows if it was passed at all, so even `undefined` works as a start value, like in the built-in.',
  },
  {
    id: 'cart-total',
    kind: 'write',
    title: 'Total of a cart',
    level: 'easy',
    interview: true,
    prompt:
      'Write `cartTotal(items, discount = 0)` with `reduce`. Each item has a `price` and a `qty`. Take `discount` percent off the sum: `cartTotal([{ price: 100, qty: 2 }], 10)` is `180`. An empty cart costs `0`.',
    starter: `function cartTotal(items, discount = 0) {
  return items.reduce((sum, item) => sum + item.price * item.qty);
}
`,
    solution: `function cartTotal(items, discount = 0) {
  const sum = items.reduce((total, item) => total + item.price * item.qty, 0);
  return sum - (sum * discount) / 100;
}
`,
    tests: `test('adds price times quantity', () => {
  expect(cartTotal([{ price: 120, qty: 2 }, { price: 40, qty: 3 }])).toBe(360);
  expect(cartTotal([{ price: 50, qty: 1 }])).toBe(50);
});
test('takes off the discount', () => {
  expect(cartTotal([{ price: 100, qty: 2 }], 10)).toBe(180);
  expect(cartTotal([{ price: 100, qty: 1 }], 100)).toBe(0);
});
test('an empty cart costs 0', () => {
  expect(cartTotal([])).toBe(0);
  expect(cartTotal([], 20)).toBe(0);
});`,
    hints: [
      'What is `sum` in the first round when you pass no start value?',
      'Get the sum first, then take off the discount.',
    ],
    explanation:
      'Without `0`, the first `sum` is an object, and adding to it makes text. With the start value the empty cart works too.',
  },
] satisfies Exercise[];
