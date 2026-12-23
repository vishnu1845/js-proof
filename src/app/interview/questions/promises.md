## Remember

A **promise** is an object that represents the eventual completion or failure of an async operation.

## Answer

In short: a result that comes later. It starts as pending and settles once: fulfilled with a value or rejected with an error. After that it never changes. `then` returns a new promise, so steps can be chained, and one `catch` at the end handles an error from any step.

## Add this

- It solves callback hell: the steps are flat, and there is one place for errors.
- What you return from `then` goes to the next `then`. If you return a promise, the chain waits for it.

## Proof

```js run
Promise.resolve(2)
  .then((n) => n * 10)
  .then((n) => {
    throw new Error(`stopped at ${n}`);
  })
  .then(() => console.log('never runs'))
  .catch((error) => {
    console.log(error.message);
    return 'saved';
  })
  .then((value) => console.log(value));
```

```output
stopped at 20
saved
```

## Trap

Forgetting `return` inside `then`. The next step then gets `undefined` and doesn't wait.

## Follow-ups

### What is the difference between then(a, b) and then(a).catch(b)?

In `then(a, b)`, `b` doesn't catch an error thrown in `a`. With `.catch(b)` it does.

### Can you cancel a promise?

No. You can cancel the work behind it, for example a `fetch` with an `AbortController`.
