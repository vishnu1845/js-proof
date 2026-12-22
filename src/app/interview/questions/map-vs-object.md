## Remember

A **Map** is a collection of key-value pairs where a key can be of any type. An **object** has only string and symbol keys.

## Answer

I use an object for a fixed set of known keys, like a user. I use a `Map` when keys come and go, or when they aren't strings. A `Map` knows its `size`, keeps insertion order and has no inherited keys. A `Set` is a list of unique values with a fast `has`.

## Add this

- `WeakMap` keys are held weakly: when nobody else uses the object, the entry can be cleaned up. Good for extra data about an object. You can't loop over it.
- `JSON.stringify` ignores Maps. Use `Object.fromEntries(map)` first.

## Proof

```js run
const object = { b: 1, 2: 'two', 1: 'one' };
console.log(Object.keys(object)); // whole numbers first, as strings

const map = new Map([
  ['b', 1],
  [2, 'two'],
  [1, 'one'],
]);
console.log([...map.keys()], map.size);

console.log('toString' in {}, new Map().has('toString'));
console.log([...new Set([3, 3, 1])]);
```

```output
['1', '2', 'b']
['b', 2, 1] 3
true false
[3, 1]
```

## Trap

Setting a property on a Map: `map.score = 1` doesn't add an entry. `size` stays 0 and `has('score')` is `false`. Use `set` and `get`.

## Follow-ups

### How do you remove duplicates from an array?

`[...new Set(list)]`. It works for primitives. Objects are compared by reference, so use a Map with an id as the key.

### Which is faster?

For many inserts and deletes a Map usually wins. For a few fixed keys an object is fine. Measure before you change it.
