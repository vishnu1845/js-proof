## Definition

**Memoization** is caching a function's results by its arguments: the first call with some arguments computes and stores the result; later calls with the **same** arguments return the stored result immediately. It's only safe for **pure** functions (lesson 2), because a cached answer must stay correct.

## Example

```js run
function memoize(fn) {
  const cache = new Map();
  return (n) => {
    if (cache.has(n)) return cache.get(n);
    const result = fn(n);
    cache.set(n, result);
    return result;
  };
}

let calls = 0;
const slowSquare = (n) => {
  calls++;
  return n * n;
};
const fastSquare = memoize(slowSquare);

console.log(fastSquare(9), fastSquare(9), fastSquare(4), calls);
```

```output
81 81 16 2
```

## How it works

**The cache key** is the tricky part. A `Map` compares keys like `===` (SameValueZero), which is perfect for one [[primitive|primitive]] argument. For several arguments, or objects, you need a **key function** that turns the arguments into one key: `(...args) => args.join('|')` for simple values, `JSON.stringify(args)` for plain data, or something domain-specific like `(user) => user.id`. Objects as keys are compared **by reference**: a new object with the same contents is a cache miss.

**Recursive functions** benefit most: memoizing Fibonacci turns an exponential number of calls into a linear one, because each `fib(n)` is computed once.

```js run
let calls = 0;
const cache = new Map();
function fib(n) {
  calls++;
  if (n < 2) return n;
  if (cache.has(n)) return cache.get(n);
  const value = fib(n - 1) + fib(n - 2);
  cache.set(n, value);
  return value;
}

console.log(fib(40), calls); // without the cache: over 300 million calls
```

```output
102334155 79
```

**Costs and limits:**

- **Memory grows** with every new argument. Long-lived caches need a size limit (an LRU cache) or expiry.
- **`WeakMap`** caches keyed by objects let entries be garbage-collected when the object is gone (Topic 25).
- **Don't memoize** impure functions (time, random, network without care), or cheap ones where the lookup costs more than the work.

Frameworks build on the same idea: React's `useMemo`, Angular's `computed()` signals and pure pipes, and reselect's selectors all cache by inputs.

## Key points

- **Memoize = cache results by arguments.**
- **Only for [[pure-function|pure functions]].**
- **`Map` keys use `===`-like equality;** use a key function for several or object arguments.
- **Huge wins for repeated or recursive work** (Fibonacci, dynamic programming).
- **Watch memory:** limit, expire, or use `WeakMap` for object keys.

## Remember

- Same input → stored output, so the function must be pure.
- The cache key decides what counts as "the same input".
