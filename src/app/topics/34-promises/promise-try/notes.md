## Definition

`Promise.try(fn, ...args)` (ES2025) calls `fn(...args)` **right away** and always returns a [[promise|promise]]: fulfilled with what `fn` returns, following it if `fn` returns a promise, and **rejected** if `fn` throws synchronously. It gives one way to start a chain from a function that might be sync or async, so every error ends up in the same `catch`.

## Example

```js run
function parseScroll(text) {
  if (!text) throw new Error('empty scroll'); // a synchronous throw
  return text.toUpperCase();
}

Promise.try(parseScroll, 'kage bunshin').then((result) => console.log('result:', result));

Promise.try(parseScroll, '').catch((error) => console.log('caught:', error.message)); // not thrown at the caller
```

```output
result: KAGE BUNSHIN
caught: empty scroll
```

## How it works

Without `Promise.try`, a function that **sometimes** throws synchronously and **sometimes** returns a rejected promise forces you to handle errors in two places: a `try...catch` around the call and a `.catch` on the result. `Promise.try` turns both into a rejection.

The older alternatives each have a catch:

| Code                                      | Runs `fn`           | Sync throw becomes             |
| ----------------------------------------- | ------------------- | ------------------------------ |
| `fn()`                                    | now                 | a real throw (not a rejection) |
| `Promise.resolve().then(fn)`              | later (a microtask) | a rejection                    |
| `new Promise((resolve) => resolve(fn()))` | now                 | a rejection                    |
| `Promise.try(fn)`                         | now                 | a rejection                    |

`Promise.try` is the clear, short version of the third line, and it passes extra arguments to `fn` too. Inside an `async` function you don't need it: an `async` function already turns a synchronous throw into a rejection.

It's new (Chrome 128, Firefox 134, Safari 18.2), so check your targets or [[polyfill|polyfill]] it.

## Key points

- **`Promise.try(fn, ...args)`** (ES2025) calls `fn` now and returns a promise.
- **A synchronous throw becomes a rejection,** handled by the chain's `catch`.
- **A returned promise is followed;** a returned value fulfils.
- **Unlike `Promise.resolve().then(fn)`,** it doesn't delay `fn` to a [[microtask|microtask]].
- **Not needed inside `async` functions,** which already work this way.

## Remember

- `Promise.try(fn)`: run now, and every error becomes a rejection.
- One `catch` for both sync and async failures.
