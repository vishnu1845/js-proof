## Definition

`promise.then(onFulfilled, onRejected)` registers callbacks for the result. `promise.catch(onRejected)` is short for `then(undefined, onRejected)`. `promise.finally(onSettled)` (ES2018) runs a callback either way, without receiving the result, and passes the result through. **Each of them returns a new [[promise|promise]]**, which is what makes chains possible.

## Example

```js run
function train(ninja, success) {
  return new Promise((resolve, reject) => {
    setTimeout(
      () => (success ? resolve(`${ninja} learned a jutsu`) : reject(new Error(`${ninja} gave up`))),
      10,
    );
  });
}

train('Naruto', true)
  .then((result) => console.log('then:', result))
  .finally(() => console.log('finally: training over'));

train('Konohamaru', false)
  .catch((error) => console.log('catch:', error.message))
  .finally(() => console.log('finally: training over'));
```

```output
then: Naruto learned a jutsu
finally: training over
catch: Konohamaru gave up
finally: training over
```

## How it works

- **`then(onFulfilled)`** runs `onFulfilled(value)` if the promise fulfils. Its optional second argument runs on rejection.
- **`catch(onRejected)`** runs `onRejected(reason)` if the promise rejects. What it returns becomes the value of the new promise, so the chain is **recovered**.
- **`finally(onSettled)`** runs `onSettled()` with **no arguments** in both cases. Its return value is ignored: the original value or error passes through. One exception: if `onSettled` throws (or returns a rejected promise), that error replaces the result.

Callbacks are **always** called asynchronously (as [[microtask|microtasks]]), even when the promise is already settled. A callback that isn't a function is ignored, and the result simply passes through to the next promise.

`finally` is the place for clean-up that must happen either way: hiding a loading spinner, closing a connection, releasing a lock.

```js run
Promise.resolve('Sharingan')
  .finally(() => 'ignored') // the return value is ignored
  .then((value) => console.log('value passes through:', value));

Promise.reject(new Error('lost'))
  .finally(() => console.log('cleaning up'))
  .catch((error) => console.log('error passes through:', error.message));
```

```output
cleaning up
value passes through: Sharingan
error passes through: lost
```

## Key points

- **`then(onFulfilled, onRejected?)`,** `catch(onRejected)`, `finally(onSettled)`.
- **Each returns a new promise,** so calls can be chained.
- **`catch` recovers:** its return value fulfils the next promise.
- **`finally` gets no arguments and passes the result through** (unless it throws).
- **Callbacks always run asynchronously,** as microtasks.
- **Use `finally` for clean-up** that must run on success and failure.

## Remember

- `then` for values, `catch` for errors, `finally` for clean-up.
- They all return new promises; `finally` doesn't change the result.
