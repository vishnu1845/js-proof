## Definition

The order is always: **1. all synchronous code, 2. all [[microtask|microtasks]]** ([[promise|promises]], `await`), **3. one task** (`setTimeout`), then again all microtasks, and so on.

Make three lists on paper, and you solve every puzzle.

## Example

```js run
console.log('1 sync');
setTimeout(() => console.log('4 timer'));
Promise.resolve().then(() => console.log('3 microtask'));
console.log('2 sync');
```

```output
1 sync
2 sync
3 microtask
4 timer
```

## How it works

**The lists:**

```text
sync        1 sync, 2 sync
microtasks  3 microtask
tasks       4 timer
```

**What goes where?**

| Code                                               | Where        |
| -------------------------------------------------- | ------------ |
| normal lines, and the function in `new Promise(…)` | runs **now** |
| an `async` function up to the first `await`        | runs **now** |
| everything after an `await`                        | microtask    |
| `.then`, `.catch`, `.finally`, `queueMicrotask`    | microtask    |
| `setTimeout`, clicks, messages                     | task         |

```js run
async function train() {
  console.log('B: runs now');
  await null;
  console.log('D: after await');
}

console.log('A');
train();
console.log('C');
```

```output
A
B: runs now
C
D: after await
```

**Microtasks can add more microtasks.** All of them run before the next timer:

```js run
setTimeout(() => console.log('timer'));
Promise.resolve()
  .then(() => console.log('then 1'))
  .then(() => console.log('then 2'));
```

```output
then 1
then 2
timer
```

## Key points

- **`setTimeout(fn, 0)` isn't immediate.** It means "after everything that's waiting now".
- **`new Promise` isn't async.** Only its `then` is.
- **After each timer** all microtasks run first, then the next timer.
- **A `then` in a chain** is only put in the list when the one before is finished.

## Remember

- Sync → microtasks → one task → microtasks → …
- After `await` = microtask.
