## Definition

JavaScript runs your code on **one thread** with **one [[call-stack|call stack]]**: only one piece of your code runs at a time, and it always **runs to completion** before anything else of yours can start. Waiting work (timers, clicks, network replies) is queued, and the **[[event-loop|event loop]]** starts each queued callback only when the stack is empty.

## Example

A timer that is due can't interrupt code that is still running:

```js run
const start = Date.now();

setTimeout(() => {
  const waited = Date.now() - start;
  console.log(waited >= 100 ? 'timer: waited 100 ms or more' : 'timer: on time');
}, 0);

while (Date.now() - start < 100) {
  // busy for 100 ms: nothing else can run
}
console.log('loop done');
```

```output
loop done
timer: waited 100 ms or more
```

## How it works

The timer asked for 0 ms, but its callback can only start when the call stack is empty, and the `while` loop keeps it busy for 100 ms. On a web page, that same thread also handles clicks, typing and (between tasks) drawing the screen, so a long-running piece of JavaScript **freezes the page**: buttons don't respond and animations stop.

"Run to completion" also has a good side: a function can't be interrupted halfway by another callback, so two of your callbacks never change the same variable at the same time. That makes JavaScript much simpler than languages with shared-memory threads.

Asynchronous APIs don't break the rule. `setTimeout`, `fetch` or a click listener don't run your callback on another thread: they **schedule** it. The waiting happens outside your JavaScript (next lesson), and the callback runs later, on the same single thread.

For real parallel work, a page can start **Web Workers**: each has its own thread, its own call stack and its own event loop, and talks to the page by messages. (The examples on this site run in one.)

The loop itself, in simplified form:

```text
while (true) {
  run the oldest waiting task (a script, a timer callback, an event…)
  run every waiting microtask (promise callbacks…)
  update the screen if it's time
}
```

The next lessons fill in each line.

## Key points

- **One thread, one call stack** for your JavaScript.
- **Run to completion:** a function is never interrupted by another callback.
- **Callbacks wait** until the call stack is empty.
- **Long synchronous work freezes the page:** no clicks, no rendering.
- **Async APIs schedule callbacks;** they don't run them in parallel.
- **Web Workers** are the way to run JavaScript on other threads.

## Remember

- Only one piece of your code runs at a time, and it finishes before the next starts.
- Async callbacks run later, on the same thread, when the stack is empty.
