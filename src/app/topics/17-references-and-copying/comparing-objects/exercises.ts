import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'deep-equal',
    kind: 'write',
    title: 'deepEqual(a, b)',
    level: 'hard',
    interview: true,
    prompt:
      'Write `deepEqual(a, b)` that returns `true` when two values have the same contents. Handle primitives (with `NaN` equal to `NaN`), arrays (same length, same items in order), plain objects (same own keys in any order) and `Date` (same time). An array never equals an object.',
    starter: `function deepEqual(a, b) {
  return a === b;
}
`,
    solution: `function deepEqual(a, b) {
  if (Object.is(a, b)) return true; // same primitive (NaN too) or same object
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;

  if (a instanceof Date || b instanceof Date) {
    return a instanceof Date && b instanceof Date && a.getTime() === b.getTime();
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((key) => Object.hasOwn(b, key) && deepEqual(a[key], b[key]));
}
`,
    tests: `test('primitives', () => {
  expect(deepEqual(1, 1)).toBe(true);
  expect(deepEqual('Luffy', 'Zoro')).toBe(false);
  expect(deepEqual(NaN, NaN)).toBe(true);
  expect(deepEqual(null, undefined)).toBe(false);
  expect(deepEqual(1, '1')).toBe(false);
});
test('nested objects in any key order', () => {
  expect(deepEqual({ a: 1, b: { c: [1, 2] } }, { b: { c: [1, 2] }, a: 1 })).toBe(true);
  expect(deepEqual({ a: 1, b: { c: [1, 2] } }, { a: 1, b: { c: [1, 3] } })).toBe(false);
  expect(deepEqual({ a: 1 }, { a: 1, b: undefined })).toBe(false);
  expect(deepEqual({ a: undefined }, { b: undefined })).toBe(false);
});
test('arrays', () => {
  expect(deepEqual([1, [2, 3]], [1, [2, 3]])).toBe(true);
  expect(deepEqual([1, 2], [2, 1])).toBe(false);
  expect(deepEqual([1, 2], [1, 2, 3])).toBe(false);
  expect(deepEqual([], {})).toBe(false);
  expect(deepEqual({ 0: 'a', length: 1 }, ['a'])).toBe(false);
});
test('dates', () => {
  expect(deepEqual(new Date(0), new Date(0))).toBe(true);
  expect(deepEqual(new Date(0), new Date(1))).toBe(false);
  expect(deepEqual(new Date(0), {})).toBe(false);
});
test('null inside objects', () => {
  expect(deepEqual({ a: null }, { a: null })).toBe(true);
  expect(deepEqual({ a: null }, { a: {} })).toBe(false);
});`,
    hints: [
      'Start with `Object.is(a, b)`: it handles equal primitives, `NaN` and the same object.',
      'If either side isn\u2019t a non-null object, they\u2019re not equal.',
      'Compare key counts, then check every key exists in `b` and its values are `deepEqual`.',
    ],
    explanation:
      '`Object.is` covers primitives and identical references, including `NaN`. For objects, matching key counts plus a recursive check of every key proves the same contents regardless of key order. Dates need their time compared, and the `Array.isArray` check stops an array from equalling an array-like object.',
  },
  {
    id: 'equality-puzzle',
    kind: 'predict',
    title: 'Equal or not?',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const straw = { hat: true };
const crew = new Set([straw, { hat: true }, straw]);
const bounties = new Map([[{ id: 1 }, 'Luffy']]);

console.log(crew.size, bounties.get({ id: 1 }));
console.log([straw].includes({ hat: true }), [straw].includes(straw));
console.log(JSON.stringify({ a: undefined, b: 1 }) === JSON.stringify({ b: 1 }));`,
    solution: `// Set and Map compare objects by identity: straw counts once, the look-alike is a second item.
// A new { id: 1 } is a different key. includes uses identity too.
// JSON.stringify drops undefined properties, so both strings are {"b":1}.`,
    output: ['2 undefined', 'false true', 'true'],
    hints: [
      'Sets, Maps and `includes` all compare objects by reference.',
      'What does `JSON.stringify` do with a property whose value is `undefined`?',
    ],
    explanation:
      'Every collection lookup uses identity, so a look-alike object never matches. And JSON comparison can call different objects equal: `{ a: undefined, b: 1 }` and `{ b: 1 }` stringify to the same text.',
  },
] satisfies Exercise[];
