## Definition

**Blocking** is when one piece of work keeps the thread so long that nothing else gets a turn: no clicks, no timers, no painting. **Microtask starvation** is a sneakier version: [[microtask|microtasks]] that keep queuing more microtasks. Since the microtask queue must be empty before the loop moves on, tasks and rendering never get a turn, even though no single callback is long.

## Example

100 000 microtasks in a row: a timer that was ready from the start has to wait for all of them:

```js run
let timerRan = false;
setTimeout(() => {
  timerRan = true;
}, 0);

let count = 0;
function spin() {
  count++;
  if (count < 100_000) {
    queueMicrotask(spin); // always one more microtask
  } else {
    console.log('after 100000 microtasks, timer ran?', timerRan);
  }
}
queueMicrotask(spin);

setTimeout(() => console.log('in the next task, timer ran?', timerRan), 0);
```

```output
after 100000 microtasks, timer ran? false
in the next task, timer ran? true
```

## How it works

A task gives the loop a chance to breathe between tasks: input, rendering and other tasks can go in between. Microtasks give **no** such chance: the loop keeps draining until the queue is empty. Make the chain endless (a recursive `.then`, a `queueMicrotask` loop) and the page freezes for good, just like `while (true) {}`.

To keep a page responsive during big work, split it into **chunks** and **yield** between them by scheduling the rest as a new **task**:

```js
async function processAll(items) {
  for (let i = 0; i < items.length; i++) {
    handle(items[i]);
    if (i % 500 === 499) {
      await yieldToBrowser(); // let clicks and painting happen
    }
  }
}
```

Ways to yield, best first:

- **`scheduler.yield()`** (a newer Web API: Chrome and Edge 129+, Firefox 142+, not Safari yet): yields, and your code continues ahead of other waiting tasks, so it doesn't lose its place. Always feature-check it.
- **`setTimeout(resolve, 0)`** in a promise: works everywhere, but the browser may wait 4 ms or more after many nested timers.
- **A `MessageChannel` message:** a task without the timer clamp.
- **`await Promise.resolve()` does NOT yield:** it's a microtask, so nothing else runs.

How long should a chunk be? Aim for well under **50 ms** (the long-task limit), and for a smooth 60 fps, a few milliseconds. For truly heavy work (image processing, parsing large files), move it to a **[[web-worker|Web Worker]]** instead.

## Key points

- **Blocking:** long synchronous work freezes input, timers and rendering.
- **Microtask starvation:** endless microtasks block the loop just as badly.
- **Yield with a task** (`scheduler.yield`, `setTimeout`, `MessageChannel`), not a microtask.
- **Chunk big jobs** into pieces well under 50 ms.
- **Heavy computation belongs in a Web Worker.**

## Remember

- Microtasks never let the browser breathe; tasks do.
- Split long work into chunks and yield with a task between them.
