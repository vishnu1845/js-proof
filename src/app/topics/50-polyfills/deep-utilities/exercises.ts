import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'deep-equal',
    kind: 'write',
    title: 'deepEqual with dates and circles',
    level: 'hard',
    interview: true,
    prompt:
      'Write `deepEqual(a, b)`. It compares simple values with `Object.is`, and arrays and plain objects deeply (the order of the keys doesn’t matter). Two `Date`s are equal if they show the same time. An array is never equal to an object. Circles must not lead to an endless loop.',
    starter: `function deepEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}
`,
    solution: `function deepEqual(a, b, seen = new WeakMap()) {
  if (Object.is(a, b)) return true;
  if (Object(a) !== a || Object(b) !== b) return false;
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
  if (a instanceof Date) return Object.is(a.getTime(), b.getTime());

  if (seen.get(a) === b) return true; // we're already comparing these two
  seen.set(a, b);

  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => Object.hasOwn(b, key) && deepEqual(a[key], b[key], seen))
  );
}
`,
    tests: `test('nested, in any order', () => {
  expect(deepEqual({ a: 1, b: [1, { c: null }] }, { b: [1, { c: null }], a: 1 })).toBe(true);
  expect(deepEqual({ a: [1, 2] }, { a: [2, 1] })).toBe(false);
});
test('missing is not undefined, NaN is NaN', () => {
  expect(deepEqual({ a: undefined }, { b: undefined })).toBe(false);
  expect(deepEqual({ a: undefined }, {})).toBe(false);
  expect(deepEqual([NaN], [NaN])).toBe(true);
});
test('types', () => {
  expect(deepEqual(new Date(5), new Date(5))).toBe(true);
  expect(deepEqual(new Date(5), new Date(6))).toBe(false);
  expect(deepEqual([], {})).toBe(false);
  expect(deepEqual(null, {})).toBe(false);
});
test('circles', () => {
  const make = (name) => { const x = { name }; x.self = x; return x; };
  expect(deepEqual(make('a'), make('a'))).toBe(true);
  expect(deepEqual(make('a'), make('b'))).toBe(false);
});`,
    hints: [
      'Order: the same? → simple values? → same type? → dates → keys.',
      "For circles, remember in a `WeakMap` which pairs you're comparing already.",
    ],
    explanation:
      'Every line removes one kind of case, so the last part is short. Say this order aloud in the interview, and the code writes itself.',
  },
  {
    id: 'unflatten',
    kind: 'write',
    title: 'get by path and unflatten',
    level: 'medium',
    interview: true,
    prompt:
      "Write `getPath(object, path, fallback)` for paths like `'user.address.city'` or `'items.0.name'`: return the value, or `fallback` if a part is missing or the value is `undefined`. And `unflatten(flat)`: turn `{ 'a.b': 1, 'a.c': 2 }` back into `{ a: { b: 1, c: 2 } }`.",
    starter: `function getPath(object, path, fallback) {
  return object[path] ?? fallback;
}

function unflatten(flat) {
  return { ...flat };
}
`,
    solution: `function getPath(object, path, fallback) {
  const value = path.split('.').reduce((part, key) => part?.[key], object);
  return value === undefined ? fallback : value;
}

function unflatten(flat) {
  const result = {};
  for (const [path, value] of Object.entries(flat)) {
    const keys = path.split('.');
    const last = keys.pop();
    let part = result;
    for (const key of keys) part = part[key] ??= {};
    part[last] = value;
  }
  return result;
}
`,
    tests: `const data = { user: { address: { city: 'Pune' }, age: 0, nick: null }, items: [{ name: 'Ramen' }] };
test('getPath', () => {
  expect(getPath(data, 'user.address.city')).toBe('Pune');
  expect(getPath(data, 'items.0.name')).toBe('Ramen');
  expect(getPath(data, 'user.phone.home', 'none')).toBe('none');
});
test('0 and null are real values', () => {
  expect(getPath(data, 'user.age', 18)).toBe(0);
  expect(getPath(data, 'user.nick', 'x')).toBe(null);
});
test('unflatten', () => {
  expect(unflatten({ 'a.b': 1, 'a.c.d': 2, e: 3 })).toEqual({ a: { b: 1, c: { d: 2 } }, e: 3 });
  expect(unflatten({})).toEqual({});
});`,
    hints: [
      "`path.split('.')` and then one step deeper for each key: `reduce`.",
      '`part = part[key] ??= {}` creates the missing level and goes into it.',
    ],
    explanation:
      'Two very common helpers in real apps. If the paths come from users, also block `__proto__` and `constructor` (Topic 47).',
  },
] satisfies Exercise[];
