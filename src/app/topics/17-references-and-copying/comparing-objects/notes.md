## Definition

`===` (and `Object.is`) compare objects by **identity**: they're equal only if both sides are the **same object**, never because they contain the same data. To compare **contents** you need a **shallow equal** (compare top-level properties with `===`) or a **deep equal** (compare recursively). JavaScript has no built-in deep equality for objects.

## Example

```js run
const a = { name: 'Luffy', bounty: 3000 };
const b = { name: 'Luffy', bounty: 3000 };
const c = a;

console.log(a === b, a === c, Object.is(a, b));
console.log([1, 2] === [1, 2], {} == {});
console.log(JSON.stringify(a) === JSON.stringify(b));
console.log(JSON.stringify({ x: 1, y: 2 }) === JSON.stringify({ y: 2, x: 1 }));
```

```output
false true false
false false
true
false
```

## How it works

**Identity is cheap and is often what you want.** Frameworks detect changes by checking whether a reference changed (that's why immutable updates create new objects). Sets and Maps use identity too: `new Set([{}, {}]).size` is `2`.

**Content comparison** comes in two depths:

```js run
function shallowEqual(a, b) {
  const keysA = Object.keys(a);
  if (keysA.length !== Object.keys(b).length) return false;
  return keysA.every((key) => Object.hasOwn(b, key) && Object.is(a[key], b[key]));
}

const crew = ['Zoro'];
console.log(shallowEqual({ ship: 'Sunny', crew }, { ship: 'Sunny', crew })); // same crew array
console.log(shallowEqual({ ship: 'Sunny', crew }, { ship: 'Sunny', crew: ['Zoro'] })); // equal-looking, different array
```

```output
true
false
```

A **deep equal** walks into nested objects and arrays and compares leaves. A good one handles: different key **order** (equal), arrays vs objects (not equal), `NaN` (equal to itself, via `Object.is`), `Date` (compare `getTime()`), and ideally `Map`, `Set` and circular references. Test runners (`toEqual` here, Jest, Vitest) and Lodash's `isEqual` do this; Node has `util.isDeepStrictEqual`.

**`JSON.stringify` comparison** is a tempting shortcut, but it fails on key order, treats `undefined` properties as missing, turns `NaN` into `null` and Dates into strings, and throws on circular data (lesson 6).

## Key points

- **`===` and `Object.is` compare identity** for objects, never contents.
- **Shallow equal:** same keys, top-level values `Object.is`-equal.
- **Deep equal:** recursive; no built-in, use a library or write one.
- **`JSON.stringify` comparison** breaks on key order and special values.
- **Identity checks are a feature:** change detection relies on them.

## Remember

- Two literals are never `===`, even when they look the same.
- Compare contents with a shallow or deep equal function.
