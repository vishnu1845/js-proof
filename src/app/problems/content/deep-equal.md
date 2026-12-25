## Problem

Write `deepEqual(a, b)`. It returns `true` when both values have the same content, even if they are different objects. It must work with nested objects, arrays and dates.

## Usage

```js
const saved = { name: 'Goku', tags: ['saiyan'] };
const form = { tags: ['saiyan'], name: 'Goku' };

saved === form; // false: two different objects
deepEqual(saved, form); // true: the same content
```

## Ask first

- **Does the order of the keys matter?** No. In arrays the order does matter.
- **Is `NaN` equal to `NaN`?** Here yes, `Object.is` says so.
- **Which types?** Here plain objects, arrays and dates. Maps, Sets and cycles are follow-ups.

## Hints

1. Start with the simple case: `Object.is(a, b)` is true, so they are equal.
2. If one of them isn't an object, they are different. Remember that `typeof null` is `'object'`.
3. Both are objects: same number of keys, and every key is deep equal. That is the recursion.

## Starter

```js
function deepEqual(a, b) {
  // Your code here
}

console.log(deepEqual({ a: [1, 2] }, { a: [1, 2] })); // true
console.log(deepEqual({ a: 1 }, { a: 2 })); // false
```

## Tests

```js
test('primitives', () => {
  expect(deepEqual(1, 1)).toBe(true);
  expect(deepEqual(1, '1')).toBe(false);
  expect(deepEqual(NaN, NaN)).toBe(true);
});
test('nested objects and arrays', () => {
  expect(deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })).toBe(true);
  expect(deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 3 }] })).toBe(false);
});
test('the order of keys does not matter', () =>
  expect(deepEqual({ a: 1, b: 2 }, { b: 2, a: 1 })).toBe(true));
test('a missing key is not the same as undefined', () =>
  expect(deepEqual({ a: undefined }, { b: undefined })).toBe(false));
test('different length', () => expect(deepEqual([1, 2], [1, 2, 3])).toBe(false));
test('null is not an object with content', () => {
  expect(deepEqual(null, {})).toBe(false);
  expect(deepEqual({}, null)).toBe(false);
});
test('an array is not an object', () => expect(deepEqual([], {})).toBe(false));
test('dates', () => {
  expect(deepEqual(new Date(5), new Date(5))).toBe(true);
  expect(deepEqual(new Date(5), new Date(6))).toBe(false);
});
```

## Approach: Compare the JSON

Time O(n), space O(n)

One line, and people do it. But another order of keys gives another text, `undefined` disappears, and `NaN` becomes `null`. Say why you don't stop here.

```js partial
function deepEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}
```

## Approach: Recursion

Time O(n), space O(d)

Handle the simple values first, then compare the type of the two objects, then every key. `n` is the number of values and `d` is how deep they are nested.

```js
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (!isObject(a) || !isObject(b)) return false;
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false; // [] and {}
  if (a instanceof Date) return a.getTime() === b.getTime();

  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => Object.hasOwn(b, key) && deepEqual(a[key], b[key]))
  );
}

function isObject(value) {
  return typeof value === 'object' && value !== null;
}
```

## Watch

```js
console.log(deepEqual({ a: 1, b: [2] }, { b: [2], a: 1 }));
console.log(deepEqual({ a: 1 }, { a: 2 }));
```

## Remember

Same shape as a deep clone: simple values first, then the special types, then every key with recursion.

## Mistakes

- Forgetting `null`: `Object.keys(null)` throws.
- Checking only the keys of `a`: then `{ a: 1 }` equals `{ a: 1, b: 2 }`. Compare the number of keys, too.
- Comparing dates by their keys. A date has none, so all dates look equal.

## Follow-ups

### What about objects that contain themselves?

Remember the pairs you are already comparing in a `WeakMap`. If you meet the same pair again, return `true`.

### Why don't React and Angular do this on every change?

It walks through all the data each time. Comparing references with `===` is one step, and that is why we update state with new objects.
