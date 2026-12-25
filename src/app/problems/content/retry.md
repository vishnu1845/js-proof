## Problem

Write `retry(task, attempts, delay)`. `task` is a function that returns a promise. If it fails, wait and try again, at most `attempts` times in total. Double the waiting time after each failure. If the last try fails too, reject with its error.

## Usage

```js
const loadHeroes = async () => {
  const response = await fetch('/api/heroes');
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
};

const heroes = await retry(loadHeroes, 3, 200); // waits 200 ms, then 400 ms
```

## Ask first

- **Is `attempts` the number of tries or of retries?** Here all tries, the first one included.
- **Which error comes out at the end?** The last one.
- **Should every error be retried?** Here yes. In real code only errors that can go away.

## Hints

1. `task` must be a function. A promise can't be started a second time.
2. A loop with `try/catch` inside: `return await task()` leaves the loop when it works.
3. In the `catch`: was it the last try? Then throw. If not, wait `delay * 2 ** (try - 1)`.

## Starter

```js
async function retry(task, attempts, delay = 100) {
  // Your code here
}

let calls = 0;
const flaky = async () => {
  calls++;
  if (calls < 3) throw new Error('busy');
  return 'done';
};
console.log(await retry(flaky, 3, 10)); // 'done'
```

## Tests

```js
function failing(times) {
  const state = { calls: 0 };
  state.task = async () => {
    state.calls++;
    if (state.calls <= times) throw new Error(`failure ${state.calls}`);
    return 'done';
  };
  return state;
}
test('works at once: one call', async () => {
  const state = failing(0);
  expect(await retry(state.task, 3, 1)).toBe('done');
  expect(state.calls).toBe(1);
});
test('works after two failures', async () => {
  const state = failing(2);
  expect(await retry(state.task, 3, 1)).toBe('done');
  expect(state.calls).toBe(3);
});
test('gives up after the last try, with the last error', async () => {
  const state = failing(9);
  await expect(retry(state.task, 3, 1)).rejects.toThrow('failure 3');
  expect(state.calls).toBe(3);
});
test('waits longer each time', async () => {
  const start = performance.now();
  await retry(failing(2).task, 3, 20); // 20 + 40 ms
  expect(performance.now() - start >= 55).toBe(true);
});
```

## Approach: Try again at once

Time O(n), space O(1)

`n` is the number of tries. A loop with `try/catch` handles the counting, but it doesn't wait. If a server is down because of too many requests, this makes it worse.

```js partial
async function retry(task, attempts) {
  for (let i = 1; ; i++) {
    try {
      return await task();
    } catch (error) {
      if (i === attempts) throw error;
    }
  }
}
```

## Approach: Wait longer each time

Time O(n), space O(1)

The same loop with a pause that doubles: this is called exponential backoff. `return await` matters here: without `await` the promise would leave the `try` before it fails, and `catch` would never see the error.

```js
async function retry(task, attempts, delay = 100) {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  for (let i = 1; ; i++) {
    try {
      return await task();
    } catch (error) {
      if (i === attempts) throw error;
      await wait(delay * 2 ** (i - 1));
    }
  }
}
```

## Watch

```js
let calls = 0;
const flaky = async () => {
  calls++;
  if (calls < 2) throw new Error('busy');
  return 'done';
};
retry(flaky, 3, 1).then((result) => console.log(result, calls));
```

## Remember

Pass a function, not a promise. Try, catch, wait longer, and let the last error out.

## Mistakes

- Taking a promise: it has already failed, and asking it again gives the same error.
- Writing `return task()` in the `try`: the `catch` never runs for an async error.
- Waiting after the last failure, too. The user waits for nothing.

## Follow-ups

### Which requests should you not retry?

Errors that stay the same: 400, 401, 404. And be careful with a POST, because the first one may have worked. The server needs an idempotency key to notice the double.

### A thousand clients retry at the same second. What helps?

Jitter: add a random part to each delay, so they don't all come back together.
