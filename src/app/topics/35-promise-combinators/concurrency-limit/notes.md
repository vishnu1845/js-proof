## Definition

A **concurrency limit** means running many async jobs, but only a few at the same time. When one finishes, the next one starts.

There is no built-in for this. You write a small "pool", or use a library like `p-limit`.

## Example

```js run
async function pool(tasks, limit) {
  const results = [];
  let next = 0;

  async function worker() {
    while (next < tasks.length) {
      const i = next++;
      results[i] = await tasks[i]();
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}

const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
const tasks = [30, 10, 20].map((ms) => () => wait(ms, `${ms} ms`));

console.log(await pool(tasks, 2));
```

```output
['30 ms', '10 ms', '20 ms']
```

## How it works

Why not start all 500 requests at once? The server may block you, the browser has its own limit per host, and memory fills up. One after the other is too slow. So you run, for example, 5 at a time.

**The idea: a few workers share one list.** Each worker takes the next task, waits for it, and takes another one, until the list is empty:

```js run
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const jobs = ['a', 'b', 'c', 'd'];
let next = 0;

async function worker(name) {
  while (next < jobs.length) {
    const job = jobs[next++]; // take one, and move on
    await wait(name === 'fast' ? 5 : 60);
    console.log(name, 'did', job);
  }
}
await Promise.all([worker('slow'), worker('fast')]);
```

```output
fast did b
fast did c
fast did d
slow did a
```

`next++` is safe: JavaScript runs one thing at a time, so two workers can never take the same job.

**Pass functions, not [[promise|promises]].** A promise is already running. A function can wait for its turn:

```js
pool(
  urls.map((url) => () => fetch(url)),
  5,
); // functions: start later
pool(
  urls.map((url) => fetch(url)),
  5,
); // too late: all 500 have started
```

**Chunks are simpler, but slower.** With groups of 5 and `Promise.all` per group, everybody waits for the slowest one in the group. A pool has no such gaps.

## Key points

- **Tasks are functions** that return a promise.
- **Save results by index,** so the order is right.
- **One failure** rejects the pool, like `Promise.all`. Catch inside the task if the others should go on.
- **3 to 6 at a time** is a good start for requests to one server.

## Remember

- N workers, one shared list, take the next one when done.
- Give the pool functions, never running promises.
