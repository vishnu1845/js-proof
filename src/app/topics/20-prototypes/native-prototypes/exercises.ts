import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'polyfill-map',
    kind: 'polyfill',
    title: 'Write Array.prototype.myMap',
    level: 'medium',
    interview: true,
    prompt:
      'Add `myMap(callback, thisArg)` to arrays: it returns a new array with `callback(value, index, array)` for each item, calling `callback` with `this = thisArg`. Don\u2019t use `map`. Add it the polite way, with `Object.defineProperty`, so it doesn\u2019t show up in `for...in` loops.',
    starter: `Object.defineProperty(Array.prototype, 'myMap', {
  value: function (callback, thisArg) {
    // build and return a new array
  },
  writable: true,
  configurable: true,
});
`,
    solution: `Object.defineProperty(Array.prototype, 'myMap', {
  value: function (callback, thisArg) {
    const result = [];
    for (let i = 0; i < this.length; i++) {
      // this = the array myMap was called on
      result.push(callback.call(thisArg, this[i], i, this));
    }
    return result;
  },
  writable: true,
  configurable: true,
  // enumerable is left out: it defaults to false, so for...in won't list it
});
`,
    tests: `test('maps every value', () => {
  expect([1, 2, 3].myMap((n) => n * 2)).toEqual([2, 4, 6]);
});
test('passes value, index and array', () => {
  const seen = [];
  const crew = ['Luffy', 'Zoro'];
  crew.myMap((value, index, array) => seen.push([value, index, array === crew]));
  expect(seen).toEqual([
    ['Luffy', 0, true],
    ['Zoro', 1, true],
  ]);
});
test('uses thisArg as this', () => {
  const bonus = { amount: 10 };
  const result = [1, 2].myMap(function (n) {
    return n + this.amount;
  }, bonus);
  expect(result).toEqual([11, 12]);
});
test('returns a new array and leaves the original alone', () => {
  const original = [1, 2];
  const mapped = original.myMap((n) => n);
  expect(mapped === original).toBe(false);
  expect(original).toEqual([1, 2]);
});
test('does not show up in for...in', () => {
  const keys = [];
  for (const key in ['a']) keys.push(key);
  expect(keys).toEqual(['0']);
});
test('does not use the real map', () => {
  const realMap = Array.prototype.map;
  Array.prototype.map = () => {
    throw new Error('map was used');
  };
  try {
    expect([3].myMap((n) => n + 1)).toEqual([4]);
  } finally {
    Array.prototype.map = realMap;
  }
});`,
    hints: [
      'Inside the method, `this` is the array it was called on.',
      'Loop from 0 to `this.length - 1` and push `callback.call(thisArg, this[i], i, this)`.',
    ],
    explanation:
      'A method on `Array.prototype` gets the array as `this` (implicit binding). `callback.call(thisArg, ...)` gives the callback the requested `this`. `defineProperty` without `enumerable` makes it non-enumerable, the way built-in methods are, so loops don\u2019t trip over it.',
  },
  {
    id: 'where-methods-live',
    kind: 'predict',
    title: 'Where do built-in methods live?',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const scores = [90, 85];

console.log([
  typeof Array.prototype.map,
  Object.hasOwn(scores, 'map'),
  'map' in scores,
  Object.hasOwn(scores, 'length'),
  Object.getPrototypeOf('Goku') === String.prototype,
  typeof Object.getPrototypeOf(Object.prototype),
]);`,
    solution: `// map lives on Array.prototype, not on the array: hasOwn false, in true (in checks the chain).
// length IS an own property of every array.
// A string primitive uses String.prototype. Object.prototype's prototype is null: typeof null is 'object'.`,
    output: ["['function', false, true, true, true, 'object']"],
    hints: [
      '`in` checks the whole chain; `Object.hasOwn` checks only the object itself.',
      '`typeof null` is a famous quirk.',
    ],
    explanation:
      "Methods are shared on the prototype, while data such as `length` is own. `Object.getPrototypeOf` on a primitive uses its wrapper\u2019s prototype. The top of the chain is `null`, and `typeof null` is `'object'`.",
  },
] satisfies Exercise[];
