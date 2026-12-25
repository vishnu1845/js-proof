## Problem

Write a class `LRUCache` with `get(key)` and `set(key, value)`. It holds at most `capacity` entries. When it is full, it drops the entry that was not used for the longest time. LRU means "least recently used".

## Usage

```js
const cache = new LRUCache(2);
cache.set('luffy', 1);
cache.set('zoro', 2);
cache.get('luffy'); // 1, and luffy is now the last one used
cache.set('nami', 3); // full: zoro goes
cache.get('zoro'); // undefined
```

## Ask first

- **Does reading count as using?** Yes, `get` and `set` both do.
- **What does `get` return for a missing key?** Here `undefined`.
- **How fast must it be?** The usual goal is O(1) for both.

## Hints

1. You need two things: find a value by its key, and know the order of use.
2. A `Map` does both: it remembers the order in which keys were added.
3. "Used now" means: delete the key and add it again, so it moves to the end. The oldest one is `map.keys().next().value`.

## Starter

```js
class LRUCache {
  constructor(capacity) {
    // Your code here
  }

  get(key) {}

  set(key, value) {}
}

const cache = new LRUCache(2);
cache.set('luffy', 1);
console.log(cache.get('luffy')); // 1
```

## Tests

```js
test('saves and reads', () => {
  const cache = new LRUCache(2);
  cache.set('a', 1);
  expect(cache.get('a')).toBe(1);
  expect(cache.get('b')).toBe(undefined);
});
test('drops the oldest entry when full', () => {
  const cache = new LRUCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  cache.set('c', 3);
  expect([cache.get('a'), cache.get('b'), cache.get('c')]).toEqual([undefined, 2, 3]);
});
test('reading makes an entry new again', () => {
  const cache = new LRUCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  cache.get('a');
  cache.set('c', 3);
  expect([cache.get('a'), cache.get('b')]).toEqual([1, undefined]);
});
test('writing the same key updates it and drops nothing', () => {
  const cache = new LRUCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  cache.set('a', 10);
  expect([cache.get('a'), cache.get('b')]).toEqual([10, 2]);
});
test('writing makes an entry new again', () => {
  const cache = new LRUCache(2);
  cache.set('a', 1);
  cache.set('b', 2);
  cache.set('a', 10);
  cache.set('c', 3);
  expect([cache.get('a'), cache.get('b')]).toEqual([10, undefined]);
});
test('works with falsy values', () => {
  const cache = new LRUCache(2);
  cache.set('a', 0);
  cache.set('b', 2);
  expect(cache.get('a')).toBe(0);
  cache.set('c', 3);
  expect([cache.get('a'), cache.get('b')]).toEqual([0, undefined]);
});
```

## Approach: An array in order of use

Time O(n), space O(n)

Keep `[key, value]` pairs, the last used one at the end. Finding a key means searching the array, so it gets slow when the cache is big.

```js
class LRUCache {
  #capacity;
  #entries = [];

  constructor(capacity) {
    this.#capacity = capacity;
  }

  get(key) {
    const i = this.#entries.findIndex(([known]) => known === key);
    if (i === -1) return undefined;
    const [entry] = this.#entries.splice(i, 1);
    this.#entries.push(entry);
    return entry[1];
  }

  set(key, value) {
    this.#entries = this.#entries.filter(([known]) => known !== key);
    this.#entries.push([key, value]);
    if (this.#entries.length > this.#capacity) this.#entries.shift();
  }
}
```

## Approach: A Map that keeps the order

Time O(1), space O(n)

A Map finds a key in one step and remembers the order of adding. Delete and add again moves an entry to the end, so the first key is always the oldest.

```js
class LRUCache {
  #capacity;
  #map = new Map();

  constructor(capacity) {
    this.#capacity = capacity;
  }

  get(key) {
    if (!this.#map.has(key)) return undefined;
    const value = this.#map.get(key);
    this.#map.delete(key);
    this.#map.set(key, value); // now the newest
    return value;
  }

  set(key, value) {
    this.#map.delete(key);
    this.#map.set(key, value);
    if (this.#map.size > this.#capacity) {
      this.#map.delete(this.#map.keys().next().value); // the oldest
    }
  }
}
```

## Watch

```js
const cache = new LRUCache(2);
cache.set('luffy', 1);
cache.set('zoro', 2);
cache.get('luffy');
cache.set('nami', 3);
console.log(cache.get('zoro'), cache.get('luffy'));
```

## Remember

A Map is a dictionary with an order. Delete and set again means "used just now".

## Mistakes

- Checking `if (map.get(key))`: a saved 0 or empty string looks missing. Use `has`.
- Only calling `set` for a known key: the value changes, but the place in the order doesn't. Delete first.

## Follow-ups

### And without the order of a Map, like in other languages?

A hash map plus a doubly linked list. The map finds the node, and the list moves it to the front in one step.

### Where is this used?

Browser and image caches, database pages, and memoize with a limit. Without a limit, a cache is a memory leak.
