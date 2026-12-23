## Definition

A **long task** is code that keeps the main thread busy for more than **50 ms**. During that time the page can't react: no clicks, no scrolling effects, no typing.

The fix: do less, **split it into pieces**, or move it to a worker.

## Example

```js run
const items = Array.from({ length: 6 }, (_, i) => i + 1);
const pause = () => new Promise((resolve) => setTimeout(resolve)); // let others work

const click = setTimeout(() => console.log('a click is handled'), 0); // comes in between

for (let i = 0; i < items.length; i += 2) {
  console.log('work on', items.slice(i, i + 2));
  await pause();
}
```

```output
work on [1, 2]
a click is handled
work on [3, 4]
work on [5, 6]
```

## How it works

There's only one main thread. Your code, clicks, layout and painting all wait in the same line. A [[promise|promise]] doesn't help: [[microtask|microtasks]] run before the browser gets its turn (Topic 32). You need a real **break**:

```js
const pause = () =>
  globalThis.scheduler?.yield?.() ?? new Promise((resolve) => setTimeout(resolve));
```

`scheduler.yield()` is made for this: after the break your work goes on before other waiting tasks. It isn't in all browsers yet, so the line has a fallback.

**Don't pause after every item,** that's slow. Pause when time is up:

```js run
async function processAll(items, work, budget = 8) {
  let start = performance.now();
  let pauses = 0;

  for (const item of items) {
    work(item);
    if (performance.now() - start > budget) {
      await new Promise((resolve) => setTimeout(resolve));
      pauses++;
      start = performance.now();
    }
  }
  return pauses;
}

const busy = (ms) => {
  const end = performance.now() + ms;
  while (performance.now() < end);
};
console.log((await processAll([1, 2, 3, 4], () => busy(10))) >= 3);
```

```output
true
```

**Show something first, then work.** After a click, update the button at once, take a break, then start the heavy part. The user sees a reaction immediately. That's what **INP** measures.

## Key points

- **Find them:** in the Performance panel long tasks have a red corner. In code: `new PerformanceObserver(…)` with the type `longtask` (Chrome).
- **Common reasons:** too much JavaScript at the start, big lists, JSON with many megabytes, expensive code in `scroll` or `input` listeners.
- **For non-urgent work:** `requestIdleCallback` (not in Safari by default).
- **60 frames per second** means only 16 ms for everything in one frame.

## Remember

- Over 50 ms is too long.
- Split with real breaks (`scheduler.yield`, `setTimeout`), not with promises.
