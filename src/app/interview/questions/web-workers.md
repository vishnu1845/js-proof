## Remember

A **web worker** runs JavaScript in a second thread, so heavy work doesn't freeze the page.

## Answer

The page has one main thread for my code, clicks and painting. A loop that takes two seconds blocks all of them, and a promise doesn't help, because it runs on the same thread. A worker does: I send it data with `postMessage` and get the result in a message.

## Add this

- A worker has no DOM and no `window`. It can use `fetch`, timers and IndexedDB.
- Data is copied, not shared. For big buffers, transfer them instead of copying.

## Proof

```js run
const code = 'onmessage = (event) => postMessage(event.data * 2)';
const url = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));

const worker = new Worker(url);
const answer = new Promise((resolve) => (worker.onmessage = (event) => resolve(event.data)));

worker.postMessage(21);
console.log('the page goes on');
console.log('worker says', await answer);
worker.terminate();
```

```output
the page goes on
worker says 42
```

## Trap

"I make it `async`, then it doesn't block." `async` helps with waiting, not with computing. A heavy loop blocks in an async function, too.

## Follow-ups

### When is a worker not worth it?

For small jobs: starting it and copying the data can cost more than the work. Splitting the work into short pieces can be enough.

### Is a service worker the same?

No. It sits between the page and the network, for caching, offline use and push messages.
