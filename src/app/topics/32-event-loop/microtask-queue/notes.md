## Definition

A **microtask** is a small callback that must run **as soon as the current code finishes**, before the [[event-loop|event loop]] moves on to the next task or renders. Promise callbacks (`then`, `catch`, `finally`, the code after `await`), `queueMicrotask(fn)` and `MutationObserver` callbacks are microtasks. Whenever the [[call-stack|call stack]] empties, the engine runs **every** queued microtask, including ones added along the way, before anything else.

## Example

```js run
setTimeout(() => console.log('task: timer'), 0);

Promise.resolve().then(() => console.log('microtask: then'));
queueMicrotask(() => console.log('microtask: queueMicrotask'));

console.log('sync');
```

```output
sync
microtask: then
microtask: queueMicrotask
task: timer
```

## How it works

When the script (a task) finishes, the engine reaches a **microtask checkpoint**: it runs the oldest microtask, then the next, and keeps going until the queue is **empty**. Only then does the loop render (if needed) and start the next task. That's why both microtasks beat the 0 ms timer, even though the timer was set first.

A microtask that queues another microtask doesn't wait for the next turn: the new one runs in the same checkpoint. Promise chains use this, one step at a time, so two chains interleave:

```js run
Promise.resolve()
  .then(() => console.log('a1'))
  .then(() => console.log('a2'));

Promise.resolve()
  .then(() => console.log('b1'))
  .then(() => console.log('b2'));
```

```output
a1
b1
a2
b2
```

`a1` and `b1` are queued first. Running `a1` settles the promise that `a2` waits on, so `a2` is queued, behind `b1`. Each `.then` step is one trip through the microtask queue.

`queueMicrotask(fn)` (a Web API, available in browsers and Node) queues `fn` directly, without creating a promise. Use it when you want "right after this code, before anything else", for example to batch several updates into one.

Microtask checkpoints also happen **after each callback** the browser calls, such as each event listener for a real user click, not only after a whole task.

## Key points

- **Microtasks:** promise reactions, `await` continuations, `queueMicrotask`, `MutationObserver`.
- **They run when the call stack empties,** before the next task and before rendering.
- **The whole queue is drained,** including microtasks added while draining.
- **So promise callbacks always beat timers** queued at the same time.
- **Each `.then` step is a separate microtask,** so chains interleave.

## Remember

- After the current code: all microtasks, then (maybe) render, then the next task.
- `Promise.then` beats `setTimeout(fn, 0)`, every time.
