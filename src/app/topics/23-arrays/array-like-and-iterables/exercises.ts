import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'to-array',
    kind: 'write',
    title: 'toArray(value)',
    level: 'medium',
    interview: true,
    prompt:
      'Write `toArray(value)` that always returns a **new** real array: `null`/`undefined` → `[]`; a real array → a shallow copy; any iterable or array-like (strings, Sets, Maps, `{ length }` objects) → its items via `Array.from`; anything else (a number, a plain object without `length`, a function) → `[value]`.',
    starter: `function toArray(value) {
  return [...value];
}
`,
    solution: `function toArray(value) {
  if (value == null) return [];
  const iterable = typeof value[Symbol.iterator] === 'function';
  const arrayLike = typeof value === 'object' && typeof value.length === 'number';
  if (iterable || arrayLike) return Array.from(value); // also copies real arrays
  return [value];
}
`,
    tests: `test('nullish values', () => {
  expect(toArray(null)).toEqual([]);
  expect(toArray(undefined)).toEqual([]);
});
test('arrays are copied', () => {
  const input = ['Levi'];
  const result = toArray(input);
  expect(result).toEqual(['Levi']);
  expect(result === input).toBe(false);
});
test('iterables and array-likes', () => {
  expect(toArray('Eren')).toEqual(['E', 'r', 'e', 'n']);
  expect(toArray(new Set([1, 1, 2]))).toEqual([1, 2]);
  expect(toArray(new Map([['a', 1]]))).toEqual([['a', 1]]);
  expect(toArray({ length: 2, 0: 'x', 1: 'y' })).toEqual(['x', 'y']);
});
test('single values are wrapped', () => {
  expect(toArray(42)).toEqual([42]);
  const obj = { name: 'Mikasa' };
  expect(toArray(obj)).toEqual([obj]);
  const fn = function (a, b) {};
  expect(toArray(fn)).toEqual([fn]);
});`,
    hints: [
      'Check `value == null` first.',
      "Iterable: `typeof value[Symbol.iterator] === 'function'`. Array-like: an object with a numeric `length`.",
      'Functions have a `length` too, so only treat **objects** as array-like.',
    ],
    explanation:
      "`Array.from` covers every iterable and array-like and always returns a fresh array. Spread alone fails on plain array-likes and on single values. Requiring `typeof value === 'object'` stops functions, whose `length` is their parameter count, from being converted.",
  },
  {
    id: 'array-like-puzzle',
    kind: 'predict',
    title: 'Which ones work?',
    level: 'medium',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `const attempt = (fn) => {
  try {
    return fn();
  } catch (error) {
    return error.name;
  }
};

const arrayLike = { length: 3, 0: 'a', 2: 'c' };
const scouts = new Map([['Levi', 1]]);

console.log(Array.from(arrayLike), attempt(() => [...arrayLike]));
console.log(Array.prototype.join.call(arrayLike, '-'), Array.isArray(Array.from('ab')));
console.log(attempt(() => scouts.length), Array.from(scouts.keys()), attempt(() => [...'hi'].length));
console.log(attempt(() => Array.from({ length: -1 })), Array.from({ length: '2' }).length);`,
    solution: `// Array.from reads indexes 0..length-1: index 1 is missing, so undefined. Spread needs an iterator: TypeError.
// join is generic: missing index 1 becomes an empty string.
// Maps have no length (undefined, no error); keys() is iterable. Strings spread into characters.
// A negative length is clamped to 0. length '2' is converted to the number 2.`,
    output: ["['a', undefined, 'c'] TypeError", 'a--c true', "undefined ['Levi'] 2", '[] 2'],
    hints: [
      '`Array.from` on an array-like reads every index from 0 to `length` − 1.',
      'Generic methods like `join` only need `length` and indexes.',
      '`length` is converted to a non-negative integer.',
    ],
    explanation:
      'Array-likes work with `Array.from` and borrowed array methods but not with spread, which requires `Symbol.iterator`. `Array.from` reads every index up to `length`, producing `undefined` for gaps, and normalises odd `length` values instead of throwing.',
  },
] satisfies Exercise[];
