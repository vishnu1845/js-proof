## Remember

First all **normal code**, then all **microtasks** (promises), then the **tasks** (timers).

## Answer

Normal code is also the code inside `new Promise(…)`, and in an `async` function everything up to its first `await`. Microtasks run in the order they were queued, timers by their delay. So I sort the lines into these three groups and read them out.

## Add this

- Code after `await` is like code in a `then`: it is a microtask.
- A microtask that is added by a microtask still runs before the next timer.

## Proof

```js run
async function load() {
  console.log('B');
  await null;
  console.log('E');
}

console.log('A');
setTimeout(() => console.log('G'), 0);
load();
new Promise((resolve) => {
  console.log('C');
  resolve();
}).then(() => console.log('F'));
console.log('D');
```

```output
A
B
C
D
E
F
G
```

## Trap

Thinking that `new Promise(…)` is asynchronous. The function inside runs at once. Only the `then` waits.

## Follow-ups

### What if a microtask always adds another one?

The queue never gets empty, so timers, clicks and painting never get a turn. The page freezes, like with an endless loop.

### Is the order the same in Node.js?

For promises and timers yes. Node also has `process.nextTick`, which in CommonJS code runs before promise callbacks, and `setImmediate`.
