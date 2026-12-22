## Problem

Write `deepClone(value)`: return a full copy of nested objects and arrays, so changing the copy never changes the original. Also copy `Date`, `Map` and `Set`, and handle an object that contains itself.

## Usage

```js
const hero = { name: 'Goku', skills: ['kick'], born: new Date(0) };
const copy = deepClone(hero);

copy.skills.push('fly');
console.log(hero.skills); // ['kick'] : the original is safe
```

## Ask first

- **Is `structuredClone` allowed?** In real code use it. Here they want to see you build it.
- **Which types must work?** Agree on a list, for example objects, arrays, dates, Maps, Sets.
- **Can there be cycles?** Asking this shows experience.

## Hints

1. Primitives and functions can be returned as they are. Only objects need work.
2. For arrays and plain objects: make an empty one, then clone each value into it.
3. For cycles, remember every object you have cloned in a `WeakMap`: original → copy. If you meet it again, return the saved copy.

## Starter

```js
function deepClone(value) {
  // Your code here
}

const hero = { name: 'Goku', skills: ['kick'] };
const copy = deepClone(hero);
copy?.skills.push('fly');
console.log(hero.skills); // ['kick']
```

## Tests

```js
test('copies nested data', () => {
  const original = { a: 1, b: { c: [1, { d: 2 }] } };
  const copy = deepClone(original);
  expect(copy).toEqual(original);
  copy.b.c[1].d = 99;
  expect(original.b.c[1].d).toBe(2);
});
test('primitives and null', () =>
  expect([deepClone(5), deepClone('a'), deepClone(null), deepClone(undefined)]).toEqual([
    5,
    'a',
    null,
    undefined,
  ]));
test('dates stay dates', () => {
  const date = new Date(0);
  const copy = deepClone({ date }).date;
  expect(copy).toBeInstanceOf(Date);
  expect(copy === date).toBe(false);
  expect(copy.getTime()).toBe(0);
});
test('Maps and Sets', () => {
  const original = { map: new Map([['a', { x: 1 }]]), set: new Set([1, 2]) };
  const copy = deepClone(original);
  copy.map.get('a').x = 5;
  copy.set.add(3);
  expect(original.map.get('a').x).toBe(1);
  expect(original.set.size).toBe(2);
});
test('an object that contains itself', () => {
  const original = { name: 'loop' };
  original.self = original;
  const copy = deepClone(original);
  expect(copy.self === copy).toBe(true);
  expect(copy === original).toBe(false);
});
```

## Approach: JSON there and back

Time O(n), space O(n)

`JSON.parse(JSON.stringify(value))` is the answer everybody knows. Say it, and say what breaks: dates become strings, `undefined` and functions disappear, Maps become `{}`, and a cycle throws. It handles plain nested data only:

```js partial
function deepClone(value) {
  if (value === undefined) return undefined;
  return JSON.parse(JSON.stringify(value));
}
```

## Approach: Recursion with a WeakMap

Time O(n), space O(n)

Handle one value at a time. Each object is saved in `copies` before its children are cloned, so a cycle finds the copy that is already there.

```js
function deepClone(value, copies = new WeakMap()) {
  if (typeof value !== 'object' || value === null) return value;
  if (copies.has(value)) return copies.get(value);
  if (value instanceof Date) return new Date(value);

  if (value instanceof Map) {
    const copy = new Map();
    copies.set(value, copy);
    for (const [key, item] of value) {
      copy.set(deepClone(key, copies), deepClone(item, copies));
    }
    return copy;
  }

  if (value instanceof Set) {
    const copy = new Set();
    copies.set(value, copy);
    for (const item of value) copy.add(deepClone(item, copies));
    return copy;
  }

  const copy = Array.isArray(value) ? [] : {};
  copies.set(value, copy);
  for (const key of Object.keys(value)) {
    copy[key] = deepClone(value[key], copies);
  }
  return copy;
}
```

## Watch

```js
const hero = { name: 'Goku', skills: ['kick'] };
const copy = deepClone(hero);
copy.skills.push('fly');
console.log(hero.skills, copy.skills);
```

## Remember

Spread copies one level. `structuredClone(value)` copies all levels and is the right tool in real code. Build it by hand only when they ask how it works.

## Mistakes

- Forgetting `null`: `typeof null` is `'object'`, and `Object.keys(null)` throws.
- Saving the copy in the WeakMap after cloning the children: a cycle then never ends.
- Not passing `copies` to the recursive call.

## Follow-ups

### What can't structuredClone copy?

Functions and DOM nodes: it throws a `DataCloneError`. It also drops the prototype, so a class instance becomes a plain object.

### Now write deepEqual(a, b).

Same shape: `Object.is` for primitives, then the same type, the same number of keys, and `deepEqual` for every key. Dates compare by `getTime()`.
