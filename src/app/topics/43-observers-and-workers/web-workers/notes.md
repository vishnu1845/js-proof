## Definition

A **[[web-worker|Web Worker]]** runs JavaScript in **another thread**. So a long calculation doesn't freeze your page.

A worker can't touch the DOM. You talk to it with messages: **`postMessage`** and **`onmessage`**.

## Example

```js run
const code = `
  onmessage = (event) => {
    let sum = 0;
    for (let i = 1; i <= event.data; i++) sum += i;
    postMessage(sum);
  };
`;
const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
const worker = new Worker(url);

const answer = new Promise((resolve) => (worker.onmessage = (event) => resolve(event.data)));
worker.postMessage(1_000_000);
console.log('the page is still free');

console.log(await answer);
worker.terminate();
```

```output
the page is still free
500000500000
```

(Normally the worker's code is in its own file. Here it's a text, so the example fits into one box.)

## How it works

In a real project it looks like this. All bundlers understand this line:

```js
// main.js
const worker = new Worker(new URL('./sum.worker.js', import.meta.url), { type: 'module' });
worker.onmessage = (event) => show(event.data);
worker.onerror = (event) => console.error(event.message);
worker.postMessage(1_000_000);
```

**JavaScript is still single-threaded.** Each worker has its own [[event-loop|event loop]] and its own memory. They don't share variables, they send copies.

| A worker has                           | A worker doesn't have   |
| -------------------------------------- | ----------------------- |
| `fetch`, timers, `crypto`, IndexedDB   | `document`, `window`    |
| `import`, `console`, `OffscreenCanvas` | `localStorage`, `alert` |

**When is it worth it?** When something takes longer than about 50 ms: parsing a big file, image filters, search in thousands of entries, encryption. **Not** for a `fetch`: waiting doesn't block anyway.

**Different kinds:**

- **Dedicated Worker:** belongs to one page. The normal one.
- **Shared Worker:** shared by several tabs.
- **Service Worker:** sits between the page and the network. For offline apps, caching and push messages.

## Key points

- **Starting costs time and memory.** Start one and keep it. Don't make a new one for each task.
- **`terminate()`** stops it immediately, also in the middle of a loop.
- **`navigator.hardwareConcurrency`** tells you the number of processor cores.
- **The library `comlink`** hides the messages: you just call `await worker.sum(1000)`.
- **This site** runs your code in a worker, too. That's why an endless loop doesn't kill the page.

## Remember

- Heavy calculation → worker. No DOM, only messages.
- For waiting you don't need a worker.
