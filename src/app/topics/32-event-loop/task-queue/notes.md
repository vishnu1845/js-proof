## Definition

A **task** (often called a **macrotask**) is one unit of work the [[event-loop|event loop]] starts from scratch on an empty [[call-stack|call stack]]: running a `<script>`, a timer callback, an event from the user, a network callback, a `postMessage` message. Tasks wait in **task queues**, and the event loop runs **one task per turn**, oldest first, always to completion.

## Example

A task can queue another task, but it goes to the back of the line:

```js run
setTimeout(() => {
  console.log('task 1 starts');
  setTimeout(() => console.log('task 3 (queued by task 1)'), 0);
  console.log('task 1 ends');
}, 0);

setTimeout(() => console.log('task 2'), 0);
```

```output
task 1 starts
task 1 ends
task 2
task 3 (queued by task 1)
```

## How it works

The whole script is the first task. It queues task 1 and task 2. Task 1 runs to completion, and while running it queues task 3 **behind** task 2. So each turn of the loop picks the oldest task and runs it until the call stack is empty again.

What creates a task:

- `setTimeout` / `setInterval` callbacks (when their time comes)
- user events: clicks, key presses, scrolling
- network and file callbacks, `XMLHttpRequest` events
- `postMessage` between windows, workers and `MessageChannel` ports
- parsing and running `<script>` elements

Browsers keep **several** task queues (for example user input, timers, network) and may pick from them in a different order to stay responsive, such as handling a click before an old timer. Within one source the order is kept. That's why you should never depend on the order of a timer **versus** a click or a message, only on the order within each kind.

One trap: **dispatching an event yourself is not a task.** `element.click()` or `target.dispatchEvent(event)` calls the listeners **synchronously**, right there, before the next line runs:

```js run
const radio = new EventTarget();
radio.addEventListener('ping', () => console.log('listener'));

setTimeout(() => console.log('timer'), 0);
console.log('before dispatch');
radio.dispatchEvent(new Event('ping')); // runs the listener now
console.log('after dispatch');
```

```output
before dispatch
listener
after dispatch
timer
```

## Key points

- **A task** starts on an empty stack: script, timer, event, network callback, message.
- **One task per loop turn,** oldest first, run to completion.
- **Tasks queued during a task** wait behind the ones already queued.
- **Different task sources** may be interleaved by the browser; order is only kept within a source.
- **`dispatchEvent` and `element.click()` run listeners synchronously,** not as a new task.

## Remember

- Tasks are the big units of work: one per turn of the event loop.
- A new task always goes to the back of the queue.
