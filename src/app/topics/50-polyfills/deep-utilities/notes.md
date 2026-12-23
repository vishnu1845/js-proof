## Definition

Deep helpers work on **nested** objects. All of them are recursive: handle simple values first, then go through the keys and call yourself.

The favorites in interviews are **`deepClone`**, **`deepEqual`** and **`flattenObject`**.

## Example

```js run
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;

  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => Object.hasOwn(b, key) && deepEqual(a[key], b[key]))
  );
}

console.log(deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }));
console.log(deepEqual({ a: 1 }, { a: 1, b: undefined }));
```

```output
true
false
```

## How it works

**The recipe for everything deep:**

1. The simple case first: not an object, or `null` → finished.
2. Special types, if they're asked for: `Date`, `Map`, `Set`, array.
3. Go through the keys and call yourself.
4. Circles? Remember the visited objects in a `WeakMap`.

**`flattenObject`** turns nested keys into paths:

```js run
function flattenObject(object, prefix = '') {
  return Object.entries(object).reduce((result, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    const nested = value !== null && typeof value === 'object' && !Array.isArray(value);
    return Object.assign(result, nested ? flattenObject(value, path) : { [path]: value });
  }, {});
}

console.log(flattenObject({ user: { name: 'Nami', address: { city: 'Pune' } }, age: 20 }));
```

```output
{'user.name': 'Nami', 'user.address.city': 'Pune', age: 20}
```

**Before you write:** ask about the limits. "Only plain objects and arrays? Dates? Circles?" Good questions make the task smaller and make a good impression.

## Key points

- **`JSON.stringify(a) === JSON.stringify(b)`** isn't a real comparison: another order of keys gives `false`, and `undefined` disappears.
- **`Object.is`** instead of `===`, so that `NaN` equals `NaN`.
- **In real code:** `structuredClone` for copies, `node:util` `isDeepStrictEqual` or a library for comparing.
- **Practice more:** `deepClone` is in the problems section, step by step.

## Remember

- Simple case first, then the keys, then yourself.
- Ask: dates? circles?
