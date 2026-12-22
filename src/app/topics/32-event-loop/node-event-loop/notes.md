## Definition

Node.js runs JavaScript with the same rules (one thread, run to completion, promises are [[microtask|microtasks]]), but its [[event-loop|event loop]], built on the **libuv** library, works in **phases**: timers, pending callbacks, poll (I/O), check (`setImmediate`), close callbacks. Node also has two extra queues that run before everything else: **`process.nextTick`** callbacks, then promise microtasks.

## Example

The basics work the same in Node and in browsers:

```js run
setTimeout(() => console.log('timer (task)'), 0);
Promise.resolve().then(() => console.log('promise (microtask)'));
queueMicrotask(() => console.log('queueMicrotask (microtask)'));
console.log('sync');
```

```output
sync
promise (microtask)
queueMicrotask (microtask)
timer (task)
```

## How it works

Each turn of Node's loop goes through the phases in order:

```text
   ┌─> timers          setTimeout / setInterval callbacks that are due
   │   pending         some system I/O callbacks
   │   poll            new I/O events (files, network); may wait here
   │   check           setImmediate callbacks
   └── close           'close' events (sockets…)
```

After **every** callback in any phase, Node empties two queues: first all `process.nextTick` callbacks, then all promise microtasks. So `nextTick` always beats promises:

```js
// Node only
setImmediate(() => console.log('setImmediate'));
setTimeout(() => console.log('setTimeout'), 0);
Promise.resolve().then(() => console.log('promise'));
process.nextTick(() => console.log('nextTick'));
console.log('sync');

// sync
// nextTick
// promise
// setTimeout     ← these two can swap when run from the main module
// setImmediate
```

`setTimeout(fn, 0)` vs `setImmediate(fn)` from the main script depends on timing (how fast the loop reaches the timers phase), so their order **isn't guaranteed**. Inside an I/O callback it is: the loop is in the poll phase, so check (`setImmediate`) comes before the next timers phase.

```js
// Node only
import { readFile } from 'node:fs';

readFile(import.meta.filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate')); // always first here
});
```

Practical advice: use promises and `queueMicrotask` (same everywhere) for "right after this"; use `setImmediate` in Node for "after I/O, in the next turn"; and avoid recursive `process.nextTick`, which starves I/O the same way endless microtasks starve a browser.

## Key points

- **Same core rules** as browsers: one thread, run to completion, microtasks before tasks.
- **libuv phases:** timers → pending → poll → check → close.
- **`process.nextTick` runs before promise microtasks,** after every callback.
- **`setImmediate`** runs in the check phase, after I/O.
- **`setTimeout(0)` vs `setImmediate`:** unordered in the main module, `setImmediate` first inside I/O callbacks.
- **Recursive `nextTick` starves the loop.**

## Remember

- Node: nextTick → promises → then the phases (timers, I/O, check…).
- For code that runs in both, stick to promises, `queueMicrotask` and `setTimeout`.
