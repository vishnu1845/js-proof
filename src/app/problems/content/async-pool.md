## Problem

Write `asyncPool(tasks, limit)`. `tasks` is a list of functions that return a promise. Run them all, but never more than `limit` at the same time. Fulfill with the results in the order of the input.

## Usage

```js
const tasks = ids.map((id) => () => fetch(`/api/heroes/${id}`));

const responses = await asyncPool(tasks, 3); // at most 3 requests at once
```

## Ask first

- **Why functions and not promises?** A promise has already started. A function starts when we call it.
- **What if one fails?** Here the whole pool rejects, like `Promise.all`.

## Hints

1. Think of `limit` workers at a counter. Each worker takes the next task, finishes it, takes the next one.
2. A worker is an `async` function with a `while` loop. All workers share one variable: the index of the next task.
3. Start `limit` workers and wait for all of them with `Promise.all`.

## Starter

```js
async function asyncPool(tasks, limit) {
  // Your code here
}

const task = (value, ms) => () => new Promise((resolve) => setTimeout(resolve, ms, value));
console.log(await asyncPool([task('a', 30), task('b', 10), task('c', 10)], 2)); // ['a', 'b', 'c']
```

## Tests

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function tracker(count, ms = 15) {
  const state = { running: 0, most: 0, started: 0 };
  const tasks = Array.from({ length: count }, (_, i) => async () => {
    state.started++;
    state.running++;
    state.most = Math.max(state.most, state.running);
    await wait(ms);
    state.running--;
    return i;
  });
  return { state, tasks };
}
test('returns all results in order', async () => {
  const task = (value, ms) => () => wait(ms).then(() => value);
  expect(await asyncPool([task('a', 30), task('b', 5), task('c', 10)], 2)).toEqual(['a', 'b', 'c']);
});
test('never runs more than the limit', async () => {
  const { state, tasks } = tracker(7);
  await asyncPool(tasks, 3);
  expect(state.most).toBe(3);
  expect(state.started).toBe(7);
});
test('a limit bigger than the list', async () => {
  const { tasks } = tracker(2);
  expect(await asyncPool(tasks, 10)).toEqual([0, 1]);
});
test('an empty list', async () => expect(await asyncPool([], 3)).toEqual([]));
test('rejects when a task fails', async () => {
  const tasks = [() => wait(5), () => Promise.reject(new Error('task failed'))];
  await expect(asyncPool(tasks, 2)).rejects.toThrow('task failed');
});
```

## Approach: Groups of n

Time O(n), space O(n)

Cut the list into groups and wait for each group with `Promise.all`. It keeps the limit, but a slow task blocks its whole group while other places stay empty.

```js
async function asyncPool(tasks, limit) {
  const results = [];

  for (let i = 0; i < tasks.length; i += limit) {
    const group = tasks.slice(i, i + limit);
    results.push(...(await Promise.all(group.map((task) => task()))));
  }

  return results;
}
```

## Approach: Workers

Time O(n), space O(n)

Start `limit` workers. Each one takes the next task as soon as it is free, so no place stays empty. `next++` is safe: JavaScript runs one piece of code at a time, and there is no `await` between reading and increasing it.

```js
async function asyncPool(tasks, limit) {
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
```

## Watch

```js
const task = (value) => async () => value;
asyncPool([task('a'), task('b'), task('c')], 2).then((all) => console.log(all));
```

## Remember

Promise.all has no brake. When you need one, start a few workers that share a "next" index.

## Mistakes

- Taking a list of promises: they have all started already, so there is nothing to limit.
- Reading `next` after the `await`: another worker has changed it in the meantime.
- Using `push` for results: they come in the order of finishing.

## Follow-ups

### One failed request should not stop the rest.

Put `try/catch` inside the worker and save `{ status, value }` or `{ status, reason }`, like `Promise.allSettled`.

### Add a retry.

Wrap the task, not the pool: `() => retry(task, 3)`. Wait longer after each failure (backoff) so a struggling server can recover.
