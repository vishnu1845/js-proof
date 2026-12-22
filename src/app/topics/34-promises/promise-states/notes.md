## Definition

A [[promise|promise]] is always in one of three **states**: **pending** (not finished), **fulfilled** (finished with a **value**) or **rejected** (failed with a **reason**, usually an `Error`). Fulfilled or rejected together are called **settled**. A promise settles **at most once**: after that its state and result never change.

## Example

Only the first call counts:

```js run
const promise = new Promise((resolve, reject) => {
  resolve('first');
  resolve('second'); // ignored
  reject(new Error('too late')); // ignored
});

promise.then((value) => console.log('fulfilled with', value));
```

```output
fulfilled with first
```

## How it works

```text
               resolve(value)
          ┌──────────────────────► fulfilled (value)
pending ──┤
          └──────────────────────► rejected (reason)
               reject(reason) or a throw
```

There's no way to read the state directly from code (DevTools shows it when you log a promise). You find out by attaching handlers.

**"Resolved" is not the same as "fulfilled".** Resolving a promise with **another promise** (or any thenable) doesn't fulfil it: it **locks it in** to follow that other promise. So a "resolved" promise can still end up **rejected**:

```js run
const follower = new Promise((resolve) => {
  resolve(Promise.reject(new Error('the scroll was fake')));
});

follower.then(
  () => console.log('fulfilled'),
  (error) => console.log('rejected:', error.message),
);
```

```output
rejected: the scroll was fake
```

So the exact words are: **fulfilled** (has a value), **rejected** (has a reason), **settled** (one of the two), **resolved** (fate decided, perhaps by another promise), **pending** (not settled).

## Key points

- **Three states:** pending, fulfilled (value), rejected (reason).
- **Settled = fulfilled or rejected;** it happens at most once.
- **Later `resolve`/`reject` calls are ignored.**
- **Reject with `Error` objects,** so you get a message and a stack trace.
- **"Resolved" ≠ "fulfilled":** resolving with a promise follows that promise.
- **No synchronous way to read the state;** use handlers.

## Remember

- Pending → fulfilled or rejected, once, for good.
- Resolving with a promise means "become whatever that promise becomes".
