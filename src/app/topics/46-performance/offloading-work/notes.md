## Definition

Long work belongs **off the main thread**, in a **worker**. If that isn't possible, cut it into pieces and **yield**: give the browser a turn in between.

The goal: the page always reacts within a moment.

## Example

```js run
const yieldToBrowser = () => new Promise((resolve) => setTimeout(resolve));

const log = [];
setTimeout(() => log.push('user clicked')); // waits for a free moment

for (let part = 1; part <= 3; part++) {
  log.push(`part ${part}`);
  await yieldToBrowser();
}
console.log(log);
```

```output
['part 1', 'user clicked', 'part 2', 'part 3']
```

## How it works

**Which one?**

| Situation                               | Solution                      |
| --------------------------------------- | ----------------------------- |
| pure calculation, more than about 50 ms | a worker                      |
| it needs the DOM                        | pieces with `yield`           |
| not urgent (statistics, preparing)      | `requestIdleCallback`         |
| waiting for the server                  | nothing: that's already async |
| the server could do it once for all     | do it there                   |

**`async` doesn't make it faster.** This is a common misunderstanding. The function below blocks exactly as long as without `async`:

```js run
async function heavy() {
  const end = performance.now() + 30;
  while (performance.now() < end); // blocks!
  return 'done';
}

const start = performance.now();
const promise = heavy(); // we wait here, before any await
console.log(performance.now() - start >= 29);
console.log(await promise);
```

```output
true
done
```

**A worker costs something, too:** starting it (some milliseconds) and copying the data. For a sum of 100 numbers it's slower than doing it directly. For big buffers use transfer (Topic 43).

**Priorities.** `scheduler.postTask(fn, { priority: 'background' })` lets you say what's urgent: `user-blocking`, `user-visible` or `background`. (Not in Safari yet, so check first.)

## Key points

- **Several workers** can share the work: one per processor core, not more.
- **First less, then elsewhere:** better algorithm → smaller data → worker.
- **Keep the user informed:** progress and a cancel button.
- **WebAssembly** can be faster for pure number work, but it still blocks if it runs on the main thread.

## Remember

- `async` doesn't move work away. Workers do.
- Needs the DOM? Then in pieces.
