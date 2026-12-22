## Definition

The JavaScript **engine** (V8, SpiderMonkey, JavaScriptCore) only runs code: it has no clock, no network and no screen. Timers, `fetch`, DOM events and file access come from the **host**, the browser or Node.js. The host does the waiting **outside** your JavaScript and, when the work is done, puts your callback in a queue for the [[event-loop|event loop]].

## Example

```js run
console.log('1: ask the host for a 20 ms timer');
setTimeout(() => console.log('3: the host queued my callback'), 20);
console.log('2: my code carries on straight away');
```

```output
1: ask the host for a 20 ms timer
2: my code carries on straight away
3: the host queued my callback
```

## How it works

`setTimeout(callback, 20)` returns immediately. The browser starts its own timer, and 20 ms later it queues a **task** that will call `callback`. `fetch(url)` works the same way: the browser's network code downloads the response on other threads, then queues the work that settles your promise. Your JavaScript thread is free the whole time.

Which APIs belong to whom:

| From the engine (ECMAScript)                       | From the host (browser / Node)                                 |
| -------------------------------------------------- | -------------------------------------------------------------- |
| `Promise`, `async`/`await`, `Array`, `Map`, `JSON` | `setTimeout`, `setInterval`, `fetch`, `console`                |
|                                                    | DOM, events, `localStorage`, `requestAnimationFrame` (browser) |
|                                                    | `fs`, `process.nextTick`, `setImmediate` (Node)                |

Promises are part of the language, but the **event loop** itself is defined by the host (the HTML standard in browsers, libuv in Node). That's why browsers and Node agree on the basics but differ in details (lesson 8).

Timer facts worth knowing:

- **The delay is a minimum, not a promise.** The callback runs **at least** that late, and later if the thread is busy.
- **Nested timers get clamped.** After 5 levels of timers set from timer callbacks, browsers wait at least 4 ms each time.
- **Background tabs are throttled:** timers there may run only once a second or less.
- **Extra arguments** go to the callback: `setTimeout(greet, 100, 'Mikasa')`.
- **`clearTimeout(id)`** cancels a timer that hasn't run yet.

## Key points

- **The engine runs code; the host provides the async APIs.**
- **The host waits** (timers, network, disk) outside your JavaScript.
- **When it's done, the host queues your callback** for the event loop.
- **`setTimeout` delays are minimums;** nested timers are clamped to 4 ms, background tabs are throttled.
- **Browsers and Node** each define their own event loop around the same engine ideas.

## Remember

- `setTimeout` and `fetch` belong to the host, not to JavaScript itself.
- The host waits; your thread only runs the callback when it's queued and the stack is empty.
