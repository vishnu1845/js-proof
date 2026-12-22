## Problem

Write `memoize(fn)`: it returns a function with the same results as `fn`, but `fn` runs only once for the same arguments. It must work with any number of arguments.

## Usage

```js
const add = memoize((a, b) => {
  console.log('working');
  return a + b;
});

add(1, 2); // logs 'working', returns 3
add(1, 2); // returns 3 from the cache
add(2, 1); // logs 'working' again: different arguments
```

## Ask first

- **How many arguments?** Any number.
- **Are they primitives or objects?** Here primitives. Objects make the cache key harder.
- **Can the cache grow forever?** In real code this is a memory leak. Mention it.

## Hints

1. Keep a `Map` in the closure.
2. You need one key for all arguments. `JSON.stringify(args)` works for primitives.
3. Check with `cache.has(key)`, not with the cached value, because the result can be `0`, `''` or `undefined`.

## Starter

```js
function memoize(fn) {
  // Your code here
  return fn;
}

const add = memoize((a, b) => {
  console.log('working');
  return a + b;
});
console.log(add(1, 2), add(1, 2)); // 'working' only once
```

## Tests

```js
function counted(fn) {
  const wrapped = (...args) => {
    wrapped.calls++;
    return fn(...args);
  };
  wrapped.calls = 0;
  return wrapped;
}
test('runs once for the same arguments', () => {
  const add = counted((a, b) => a + b);
  const fast = memoize(add);
  expect([fast(1, 2), fast(1, 2), fast(1, 2)]).toEqual([3, 3, 3]);
  expect(add.calls).toBe(1);
});
test('the order of arguments matters', () => {
  const minus = counted((a, b) => a - b);
  const fast = memoize(minus);
  expect([fast(5, 3), fast(3, 5)]).toEqual([2, -2]);
});
test('1 and "1" are different', () => {
  const fast = memoize((value) => typeof value);
  expect([fast(1), fast('1')]).toEqual(['number', 'string']);
});
test('does not mix up ("a,b") and ("a", "b")', () => {
  const fast = memoize((...args) => args.length);
  expect([fast('a,b'), fast('a', 'b')]).toEqual([1, 2]);
});
test('falsy results are cached too', () => {
  const zero = counted(() => 0);
  const fast = memoize(zero);
  fast();
  fast();
  expect(zero.calls).toBe(1);
});
```

## Approach: A Map with a text key

Time O(1), space O(n)

Turn all arguments into one text key. If the key is known, return the saved result. The time is for a repeated call; `n` is the number of different calls saved.

```js
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);
    if (!cache.has(key)) cache.set(key, fn.apply(this, args));
    return cache.get(key);
  };
}
```

## Watch

```js
const square = memoize((n) => n * n);
console.log(square(4), square(4), square(5));
```

## Remember

Memoize only pure functions: same input, same output, no side effects. A cache in a closure plus a good key is the whole idea.

## Mistakes

- `if (cache.get(key))`: results like `0` and `false` are computed every time.
- `args.join(',')` as the key: `('a,b')` and `('a', 'b')` get the same key, and so do `1` and `'1'`.
- Memoizing something that reads the clock, random numbers or changing state.

## Follow-ups

### What if the arguments are objects?

`JSON.stringify` is slow for big objects, fails on cycles and turns functions into `null`. Use nested Maps, one level per argument, with a `WeakMap` for objects.

### How do you stop the cache from growing forever?

Limit it. An LRU cache drops the entry that was not used for the longest time. A `Map` keeps insertion order, so delete and set again on every read, and remove the first key when it is full.
