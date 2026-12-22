## Definition

In a [[promise|promise]] chain, a rejection (or an error **thrown** inside any callback) **skips** every following `then` success callback until it reaches a rejection handler: a `catch`, or the second argument of a `then`. That handler can **recover** by returning a value (the chain continues as fulfilled) or **pass the error on** by throwing again.

## Example

```js run
Promise.resolve('Naruto')
  .then((name) => {
    throw new Error(`${name} ran out of chakra`);
  })
  .then(() => console.log('skipped'))
  .then(() => console.log('also skipped'))
  .catch((error) => {
    console.log('caught:', error.message);
    return 'rested'; // recovered
  })
  .then((state) => console.log('back on track:', state));
```

```output
caught: Naruto ran out of chakra
back on track: rested
```

## How it works

A `throw` inside a `then` callback is like `return Promise.reject(error)`: the new promise rejects. Each `then` without a rejection handler just passes the rejection to the next promise, so the error **falls through** to the first handler below it. That's why one `catch` at the end can handle failures from every step, like a `try...catch` around synchronous code.

What the `catch` callback does decides what happens next:

- **returns a value** (or nothing): the chain is fulfilled again with that value;
- **throws** (or returns a rejected promise): the chain stays rejected, with the new error;
- to only log and keep failing, **rethrow**: `catch((error) => { log(error); throw error; })`.

A `catch` only sees errors from **above** it. Put it at the end, or put one where you can really recover.

**`then(onOk, onError)` is not the same as `then(onOk).catch(onError)`.** In the first, `onError` handles errors from the earlier promise, but **not** errors thrown by `onOk` itself:

```js run
const fail = () => {
  throw new Error('bug in the success handler');
};

Promise.resolve()
  .then(fail, () => console.log('two-argument then: not caught here'))
  .catch((error) => console.log('a later catch gets it:', error.message));

Promise.resolve()
  .then(fail)
  .catch((error) => console.log('then + catch catches it:', error.message));
```

```output
a later catch gets it: bug in the success handler
then + catch catches it: bug in the success handler
```

## Key points

- **A throw in any callback rejects** the promise that callback's `then` returned.
- **Rejections skip success callbacks** until a rejection handler.
- **`catch` returning a value recovers** the chain; throwing keeps it rejected.
- **Rethrow** to log an error without swallowing it.
- **A handler only catches errors from steps above it.**
- **`then(f, g)`: `g` doesn't catch errors from `f`;** `then(f).catch(g)` does.

## Remember

- Errors fall through the chain to the nearest `catch` below.
- `catch` either recovers (return) or passes the error on (throw).
