## Definition

An **unhandled rejection** is a [[promise|promise]] that rejects with **no rejection handler** attached by the time the current [[microtask|microtasks]] finish. Browsers then fire an `unhandledrejection` event and log "Uncaught (in promise)" in the console; Node.js (since version 15) **crashes the process** by default. It almost always means an error was silently lost.

## Example

```js run error
Promise.reject(new Error('Network down'));
```

```output
Uncaught (in promise) Error: Network down  (line 1)
```

## How it works

Every rejected promise needs someone to handle it: a `catch`, a two-argument `then`, an `await` inside `try...catch`, or a caller who receives the promise and handles it. When a rejection reaches the end of a chain with nobody listening, it's reported.

The usual causes:

- **"Fire and forget":** calling a promise-returning function without `await`, `return` or `.catch`, for example `saveDraft()` inside a click handler.
- **A missing `return`** inside a `then`, so the inner promise isn't part of the chain (lesson 5).
- **A `catch` in the wrong place,** above the step that fails.

Fixes: `return` or `await` promises so callers can handle them, and put a `catch` wherever a chain ends, even if it only reports the error:

```js run
function saveDraft() {
  return Promise.reject(new Error('offline'));
}

saveDraft().catch((error) => console.log('could not save:', error.message));
```

```output
could not save: offline
```

As a **safety net** (for logging, not for normal handling), pages can listen for the global event:

```js
window.addEventListener('unhandledrejection', (event) => {
  reportToServer(event.reason); // event.preventDefault() hides the console message
});
```

In Node.js, `process.on('unhandledRejection', handler)` does the same; without a handler, the process exits with an error.

A handler attached **later** (say, in a timer) still runs, and the browser then fires `rejectionhandled`. But don't rely on that: attach handlers in the same step that creates the promise.

## Key points

- **Unhandled = rejected with no handler** once the microtasks are done.
- **Browsers log "Uncaught (in promise)";** Node crashes by default.
- **Main causes:** fire-and-forget calls, missing `return`, a misplaced `catch`.
- **Return or `await` every promise,** and end every chain with a handler.
- **`unhandledrejection`** is a safety net for logging, not a replacement for `catch`.

## Remember

- Every promise that can reject needs a handler somewhere.
- "Uncaught (in promise)" means an error was lost: find the chain without a `catch`.
