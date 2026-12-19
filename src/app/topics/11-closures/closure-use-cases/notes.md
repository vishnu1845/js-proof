## Definition

Closures are behind many small helpers you use every day. A function can remember its **setup** (configuration), whether it has **already run** (once), the **results** it already worked out ([[memoization]]), or **how many times** it was called. In each case the memory is a variable in the [[closure|closure]].

## Example

A function factory: set it up once, use it many times. Each logger remembers its own `prefix`:

```js run
function makeLogger(prefix) {
  return (message) => console.log(`[${prefix}] ${message}`);
}

const db = makeLogger('db');
const auth = makeLogger('auth');

db('connected');
auth('Zoro signed in');
```

```output
[db] connected
[auth] Zoro signed in
```

## How it works

**Once.** `once(fn)` returns a function that calls `fn` the first time and returns the saved result after that. Perfect for setup code that must not run twice:

```js run
function once(fn) {
  let done = false;
  let result;

  return (...args) => {
    if (!done) {
      done = true;
      result = fn(...args);
    }
    return result;
  };
}

const connect = once(() => {
  console.log('Connecting…');
  return 'connected';
});

console.log(connect());
console.log(connect());
```

```output
Connecting…
connected
connected
```

**Memoize.** `memoize(fn)` keeps a cache of answers in the closure. A repeated question is answered from the cache, without running `fn` again:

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
const square = memoize((n) => {
  calls += 1;
  return n * n;
});

console.log(square(9), square(9), square(4));
console.log(`fn ran ${calls} times`);
```

```output
81 81 16
fn ran 2 times
```

**Counting.** A wrapper can count calls without a global variable. The count is private to that one wrapper:

```js run
function countCalls(fn) {
  let count = 0;

  const wrapped = (...args) => {
    count += 1;
    return fn(...args);
  };
  wrapped.count = () => count;
  return wrapped;
}

const add = countCalls((a, b) => a + b);
add(1, 2);
add(3, 4);
console.log(add.count());
```

```output
2
```

## Key points

- **Function factory (configuration):** `makeLogger('db')`, `makeTax(18)`. Set up once, call many times; each result keeps its own settings.
- **once:** a flag and a saved result in the closure. Set the flag **before** calling `fn`, in case `fn` throws or calls back into itself.
- **memoize:** a `Map` in the closure. Use `cache.has(key)`, not `if (cache.get(key))`, or a result of `0`, `''` or `false` is never cached.
- **Only memoize pure functions:** same input, same output, no side effects. Otherwise the cache returns stale answers.
- **Interview classics:** write `once`, `memoize`, a counter, and later `debounce` and `throttle` (Topic 33). All are closures.

## Remember

- A closure is a function with a memory: settings, a "done" flag, a cache, a count.
- `memoize` checks `cache.has(key)`, so falsy results are cached too.
