## Definition

`new Promise(executor)` creates a [[promise|promise]] and calls `executor(resolve, reject)` **immediately and synchronously**. The executor starts the work and later calls `resolve(value)` to fulfil the promise or `reject(reason)` to reject it. If the executor **throws**, the promise is rejected with that error. `Promise.resolve(value)` and `Promise.reject(reason)` are shortcuts for promises that are already settled.

## Example

```js run
console.log('1: before');

const scroll = new Promise((resolve, reject) => {
  console.log('2: the executor runs right away');
  setTimeout(() => {
    const found = true;
    if (found) resolve('Rasengan scroll');
    else reject(new Error('scroll not found'));
  }, 10);
});

console.log('3: after');
scroll.then((value) => console.log('4:', value));
```

```output
1: before
2: the executor runs right away
3: after
4: Rasengan scroll
```

## How it works

The executor is a normal function call. Only the **handlers** (`then`, `catch`) are asynchronous. Use `new Promise` to **wrap** something that isn't a promise yet, such as a callback API or a timer.

Errors inside the executor are caught for you, but only **synchronous** ones:

```js run
const broken = new Promise(() => {
  throw new Error('chakra overload'); // becomes a rejection
});
broken.catch((error) => console.log('caught:', error.message));
```

```output
caught: chakra overload
```

A throw inside a `setTimeout` callback in the executor is **not** caught: it happens later, outside the executor. Call `reject` there instead.

Shortcuts:

- `Promise.resolve(value)`: fulfilled with `value`. If `value` is already a native promise, it's returned **as is**; if it's a [[thenable|thenable]], the new promise follows it.
- `Promise.reject(reason)`: rejected with `reason`.

A common mistake is **wrapping a promise in a new promise** ("explicit construction anti-pattern"):

```js
// ✗ if loadNinja rejects, this promise stays pending forever
function getRank(name) {
  return new Promise((resolve) => {
    loadNinja(name).then((ninja) => resolve(ninja.rank));
  });
}

// ✓ just return the chain: errors pass through
function getRank(name) {
  return loadNinja(name).then((ninja) => ninja.rank);
}
```

## Key points

- **The executor runs synchronously,** right inside `new Promise`.
- **Call `resolve(value)` or `reject(error)`** when the work finishes.
- **A synchronous throw in the executor** rejects the promise; a throw inside a later callback doesn't.
- **Reject with `Error` objects.**
- **`Promise.resolve` / `Promise.reject`** make settled promises.
- **Only use `new Promise` to wrap non-promise APIs;** never wrap an existing promise.

## Remember

- `new Promise((resolve, reject) => { ... })`: the function runs now, the handlers later.
- If you already have a promise, chain on it instead of wrapping it.
