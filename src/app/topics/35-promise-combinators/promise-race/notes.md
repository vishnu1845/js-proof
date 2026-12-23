## Definition

**`Promise.race`** gives you the [[promise|promise]] that finishes first, no matter if it succeeded or failed.

The classic use is a timeout: let the real work race against a timer.

## Example

```js run
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

const winner = await Promise.race([wait(20, 'Rock Lee'), wait(5, 'Minato')]);

console.log(winner);
```

```output
Minato
```

## How it works

**A failure can win too.** That's what makes the timeout work: the timer rejects, and if it's first, the whole race rejects:

```js run
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

function withTimeout(promise, ms) {
  const timeout = new Promise((_, reject) => {
    setTimeout(() => reject(new Error(`No answer after ${ms} ms`)), ms);
  });
  return Promise.race([promise, timeout]);
}

console.log(await withTimeout(wait(5, 'data'), 50));
console.log(await withTimeout(wait(80, 'data'), 10).catch((e) => e.message));
```

```output
data
No answer after 10 ms
```

**The loser keeps running.** `race` doesn't cancel anything. In a real helper you clear the timer, so it doesn't stay behind. For `fetch` there is a better way that really stops the request:

```js
// stops the request after 5 seconds
await fetch('/api/user', { signal: AbortSignal.timeout(5000) });
```

**An empty list never finishes.** The promise stays pending forever, because nobody can win:

```js run
const race = Promise.race([]);
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

console.log(await Promise.race([race, wait(10, 'still waiting')]));
```

```output
still waiting
```

## Key points

- **First to settle wins,** good or bad. For the first _success_ use `Promise.any`.
- **A timeout with `race` stops the waiting, not the work.**
- **Clear the timer** in `finally`, or it keeps running for nothing.
- **For `fetch`:** `AbortSignal.timeout(ms)` is shorter and cancels the request.

## Remember

- `race` = first to finish. `any` = first to succeed.
- Timeout: race the work against a timer that rejects.
