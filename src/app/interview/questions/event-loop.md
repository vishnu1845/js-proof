## Remember

The **event loop** waits until the call stack is empty. Then it runs all microtasks, then one task, and repeats.

## Answer

JavaScript runs one thing at a time on the call stack. Slow work like timers and network runs outside, in the browser or Node. When it is done, its callback waits in a queue. Promise callbacks are microtasks, timers and clicks are tasks. That's why a resolved promise runs before a `setTimeout` of 0.

## Add this

- The browser can paint between two tasks. So one long task blocks clicks and drawing.
- Microtasks: `then`, `await`, `queueMicrotask`. Tasks: `setTimeout`, clicks, messages.

## Proof

```js run
console.log('1 sync');
setTimeout(() => console.log('4 timer'), 0);
Promise.resolve().then(() => console.log('3 promise'));
console.log('2 sync');
```

```output
1 sync
2 sync
3 promise
4 timer
```

## Trap

"`setTimeout(fn, 0)` runs at once." It runs after all the code that is running now and after all microtasks. The number is the shortest wait, not a promise.

## Follow-ups

### If JavaScript has one thread, how can it load five files at once?

The browser does the loading, with its own threads. JavaScript only runs the callbacks, one after another.

### How do you keep the page smooth during heavy work?

Move it to a Web Worker. Or cut it into parts and give the browser a break in between, with `scheduler.yield()` where it exists or `setTimeout`.
