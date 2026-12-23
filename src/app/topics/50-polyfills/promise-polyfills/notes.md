## Definition

All four combinators have the same skeleton: **`new Promise`**, a loop, **`Promise.resolve(item).then(…)`**, and a **counter**. They differ only in the question: when is it finished?

The harder task is a small **Promise of your own**.

## Example

```js run
function myAll(items) {
  return new Promise((resolve, reject) => {
    const results = [];
    let open = items.length;
    if (open === 0) resolve(results);

    items.forEach((item, i) => {
      Promise.resolve(item).then((value) => {
        results[i] = value; // by index, not push: keeps the order
        if (--open === 0) resolve(results);
      }, reject);
    });
  });
}

const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
console.log(await myAll([wait(15, 'slow'), wait(1, 'fast'), 'plain']));
```

```output
['slow', 'fast', 'plain']
```

## How it works

|              | Finished when         | Result                         | Empty list    |
| ------------ | --------------------- | ------------------------------ | ------------- |
| `all`        | all good, or one bad  | list of values / first error   | `[]`          |
| `allSettled` | all done              | list with `status`             | `[]`          |
| `any`        | one good, or all bad  | first value / `AggregateError` | rejects       |
| `race`       | the first one is done | its value or error             | waits forever |

**The classic mistakes:** `push` instead of the index (wrong order), checking `results.length` instead of a counter, and forgetting the empty list.

**What must a [[promise|promise]] be able to do?**

1. Three states: pending, fulfilled, rejected. It changes only **once**.
2. `then` can be called before or after the result is there.
3. The [[callback|callbacks]] always run later, as a **[[microtask|microtask]]**.
4. `then` returns a **new** promise with the result of the callback.
5. If the callback returns a promise, wait for it.
6. If the callback throws, the new promise is rejected.

With these six sentences you can already answer "how does a promise work inside?". The exercise turns them into code.

## Key points

- **`Promise.resolve(item)`** also handles plain values in the list.
- **`all` doesn't stop the others** after an error. It only stops waiting.
- **Practice more:** all four are exercises in Topic 35, and `all` is in the problems section with a step-by-step view.

## Remember

- Index instead of `push`, a counter, the empty list.
- A promise: one state change, callbacks as microtasks, `then` gives a new one.
