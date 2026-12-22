## Definition

Every "what order does this log in?" puzzle is solved with the same three rules: **first** all the synchronous code, to the end; **then** every [[microtask|microtask]] (promise callbacks, code after `await`, `queueMicrotask`), including new ones added meanwhile; **then** the next task (timers, events), one at a time, each followed again by all its microtasks.

## Example

```js run
console.log('1 sync');

setTimeout(() => console.log('6 timer (task)'), 0);

Promise.resolve().then(() => console.log('4 then (microtask)'));

(async () => {
  console.log('2 async function starts (sync)');
  await null;
  console.log('5 after await (microtask)');
})();

console.log('3 sync end');
```

```output
1 sync
2 async function starts (sync)
3 sync end
4 then (microtask)
5 after await (microtask)
6 timer (task)
```

## How it works

The method: read the code **once**, top to bottom, and keep three lists.

1. **Output:** log every synchronous `console.log` as you meet it.
2. **Microtask queue:** each `then`/`catch`/`finally` on a settled promise, each `queueMicrotask`, and each `await` adds an entry, in the order you meet them.
3. **Task queue:** each `setTimeout` (shortest delay first, then in order), each event.

Then empty the microtask queue in order (adding any new entries to its end), and only then take the first task, run it, and empty the microtasks again.

The usual traps:

- **An `async` function runs synchronously** until its first `await`. Only the part after `await` is a microtask.
- **`new Promise(executor)` runs the executor synchronously.** Only `then` callbacks are async.
- **A `.then` on a promise that isn't settled yet** isn't queued until the promise settles.
- **Each step of a chain is a separate microtask,** so chains interleave (lesson 4).
- **`await` on a promise returned by another `async` function** can take extra microtask steps, so don't build logic on exact counts across `async` boundaries: if the order matters, make it explicit with `await`.

```js run
new Promise((resolve) => {
  console.log('executor runs now');
  resolve();
}).then(() => console.log('then runs later'));

console.log('after new Promise');
```

```output
executor runs now
after new Promise
then runs later
```

## Key points

- **Sync → all microtasks → one task → all microtasks → …**
- **`async` functions are sync until the first `await`.**
- **Promise executors run immediately;** `then` callbacks are microtasks.
- **Code after `await` is a microtask.**
- **Microtasks queued by a task run right after that task,** before the next one.
- **Don't depend on exact microtask counts** across `async` functions in real code.

## Remember

- Sync first, then microtasks (promises, `await`), then tasks (timers), one at a time.
- After every task, the microtask queue is emptied again.
