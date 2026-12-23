import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'object-map',
    kind: 'write',
    title: 'map and filter for objects',
    level: 'easy',
    interview: true,
    prompt:
      'Write `mapObject(object, fn)` and `filterObject(object, test)`. Both call the function with `(value, key)` and return a **new** object. Use `Object.entries` and `Object.fromEntries`.',
    starter: `function mapObject(object, fn) {
  return object;
}

function filterObject(object, test) {
  return object;
}
`,
    solution: `function mapObject(object, fn) {
  return Object.fromEntries(Object.entries(object).map(([key, value]) => [key, fn(value, key)]));
}

function filterObject(object, test) {
  return Object.fromEntries(Object.entries(object).filter(([key, value]) => test(value, key)));
}
`,
    tests: `const prices = { ramen: 120, tea: 20 };
test('mapObject', () => {
  expect(mapObject(prices, (price) => price * 2)).toEqual({ ramen: 240, tea: 40 });
  expect(mapObject(prices, (price, key) => key.length)).toEqual({ ramen: 5, tea: 3 });
});
test('filterObject', () => {
  expect(filterObject(prices, (price) => price > 50)).toEqual({ ramen: 120 });
  expect(filterObject(prices, (price, key) => key === 'tea')).toEqual({ tea: 20 });
});
test('the original stays', () => {
  expect(prices).toEqual({ ramen: 120, tea: 20 });
});`,
    hints: [
      'Object → list of pairs → work on it → object again.',
      '`map` must return a pair: `[key, newValue]`.',
    ],
    explanation:
      'This path (`entries` → array method → `fromEntries`) is one of the most useful patterns in modern JavaScript.',
  },
] satisfies Exercise[];
