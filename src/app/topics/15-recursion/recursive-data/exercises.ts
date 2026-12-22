import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'flatten',
    kind: 'write',
    title: 'flatten(nested) without .flat',
    level: 'medium',
    interview: true,
    prompt:
      'Write `flatten(nested)` that returns a new, flat array of all non-array values in order, at any depth. Don\u2019t use `flat` or `flatMap`. `flatten([1, [2, [3, [4]], 5]])` is `[1, 2, 3, 4, 5]`.',
    starter: `function flatten(nested) {
  return nested.flat(Infinity);
}
`,
    solution: `function flatten(nested) {
  const result = [];
  for (const item of nested) {
    if (Array.isArray(item)) result.push(...flatten(item)); // recurse into sub-arrays
    else result.push(item);
  }
  return result;
}
`,
    tests: `test('any depth', () => {
  expect(flatten([1, [2, [3, [4]], 5]])).toEqual([1, 2, 3, 4, 5]);
});
test('empty arrays disappear', () => {
  expect(flatten([[], [[], ['a']], []])).toEqual(['a']);
});
test('keeps non-array values as they are', () => {
  const ninja = { name: 'Lee' };
  expect(flatten([ninja, ['x', [null]]])).toEqual([ninja, 'x', null]);
});
test('does not use flat', () => {
  const realFlat = Array.prototype.flat;
  const realFlatMap = Array.prototype.flatMap;
  Array.prototype.flat = Array.prototype.flatMap = () => {
    throw new Error('flat was used');
  };
  let result;
  try {
    result = flatten([1, [2, [3]]]);
  } finally {
    Array.prototype.flat = realFlat;
    Array.prototype.flatMap = realFlatMap;
  }
  expect(result).toEqual([1, 2, 3]);
});`,
    hints: [
      'Loop over the items; push plain values, and for arrays push everything `flatten(item)` returns.',
      '`result.push(...flatten(item))` adds all the flattened values at once.',
    ],
    explanation:
      'Each call flattens one level and trusts the recursive call to flatten anything deeper. Plain values are the base case, so the order is preserved exactly.',
  },
  {
    id: 'sum-deep',
    kind: 'write',
    title: 'sumDeep(object)',
    level: 'medium',
    prompt:
      'Write `sumDeep(value)` that adds up every number inside nested objects and arrays, at any depth. Ignore strings, booleans, `null` and other non-numbers.',
    starter: `function sumDeep(value) {
  return Object.values(value).reduce((a, b) => a + b, 0);
}
`,
    solution: `function sumDeep(value) {
  if (typeof value === 'number') return value; // base case: a number
  if (value === null || typeof value !== 'object') return 0; // other primitives count as 0
  let total = 0;
  for (const child of Object.values(value)) total += sumDeep(child); // arrays and objects
  return total;
}
`,
    tests: `test('nested objects and arrays', () => {
  const report = {
    leaf: { genin: 10, chunin: [4, 6] },
    sand: { genin: 7, notes: 'ok' },
    total: null,
  };
  expect(sumDeep(report)).toBe(27);
});
test('ignores non-numbers', () => {
  expect(sumDeep({ a: '5', b: true, c: [null, undefined, 2] })).toBe(2);
});
test('plain values', () => {
  expect(sumDeep(9)).toBe(9);
  expect(sumDeep({})).toBe(0);
});`,
    hints: [
      'Base cases: a number returns itself; any other non-object returns 0.',
      'For arrays and objects, `Object.values` gives the children: add `sumDeep(child)` for each.',
    ],
    explanation:
      'The type of each value decides the case: numbers are counted, other primitives are ignored, and containers recurse into their values. `Object.values` works for both arrays and plain objects.',
  },
] satisfies Exercise[];
