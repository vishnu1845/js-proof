## Definition

**`setInterval(fn, ms)`** calls a function again and again, every `ms` milliseconds, until you stop it with `clearInterval(id)`.

A **recursive `setTimeout`** does the same, but starts the next timer only when the work is done.

## Example

```js run
let count = 0;

const id = setInterval(() => {
  count++;
  console.log('tick', count);
  if (count === 3) clearInterval(id);
}, 5);
```

```output
tick 1
tick 2
tick 3
```

## How it works

`setInterval` doesn't care how long your function takes. For async work that's a problem: with a slow server, the second request starts before the first has answered. The recursive version always waits:

```js run
const request = (n) => new Promise((resolve) => setTimeout(resolve, 5, `answer ${n}`));
let n = 0;

async function poll() {
  console.log(await request(++n));
  if (n < 3) setTimeout(poll, 5); // plan the next one only now
}
poll();
```

```output
answer 1
answer 2
answer 3
```

|                  | `setInterval`       | recursive `setTimeout` |
| ---------------- | ------------------- | ---------------------- |
| Gap              | from start to start | from end to start      |
| Slow async work  | can overlap         | never overlaps         |
| Change the delay | no                  | yes, each round        |
| Good for         | a simple clock      | polling a server       |

**With `async/await`** it becomes a normal loop, which is the easiest to read:

```js run
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

for (let i = 1; i <= 2; i++) {
  console.log('check', i);
  await sleep(5);
}
```

```output
check 1
check 2
```

**A clock must not count ticks.** Ticks come late, and background tabs slow them down. Compute the time from a real start value:

```js
const end = Date.now() + 60_000;
const id = setInterval(() => {
  const left = Math.max(0, Math.round((end - Date.now()) / 1000));
  show(left);
  if (left === 0) clearInterval(id);
}, 250);
```

## Key points

- **Always keep the id,** and clear it when the page or component goes away. A forgotten interval is a common memory leak.
- **The first call comes after `ms`,** not at once. Call the function yourself first if you need that.
- **For animations** use `requestAnimationFrame`.
- **Polling:** let the delay grow when there's nothing new.

## Remember

- `setInterval` for simple ticks, recursive `setTimeout` for work that takes time.
- Every interval needs its `clearInterval`.
