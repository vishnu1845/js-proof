## Definition

A **retry** tries a failed request again. With **exponential backoff** the waiting time doubles each time: 1 s, 2 s, 4 s, …

So a short problem fixes itself, and a server that's already in trouble isn't flooded.

## Example

```js run
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function withRetry(fn, { times = 3, delay = 2 } = {}) {
  for (let i = 0; ; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === times - 1) throw error;
      const ms = delay * 2 ** i;
      console.log(`failed, wait ${ms} ms`);
      await wait(ms);
    }
  }
}

let calls = 0;
const shaky = async () => {
  if (++calls < 3) throw new Error('503');
  return 'data';
};
console.log(await withRetry(shaky));
```

```output
failed, wait 2 ms
failed, wait 4 ms
data
```

## How it works

**Not everything should be tried again.** The question is: can it be different the next time?

| Try again             | Don't try again              |
| --------------------- | ---------------------------- |
| no connection         | 400, 422: your data is wrong |
| 429 too many requests | 401, 403: not allowed        |
| 500, 502, 503, 504    | 404: it isn't there          |

**Be careful with `POST`.** Maybe the server did the work and only the answer got lost. A second try could order twice. Good APIs accept an **idempotency key**: the same id for the same order, so the second one is ignored.

```js
await fetch('/orders', {
  method: 'POST',
  headers: { 'Idempotency-Key': orderId, 'Content-Type': 'application/json' },
  body: JSON.stringify(order),
});
```

**Add a bit of randomness ("jitter").** If a server was down, a thousand browsers would all come back at the same moment. A random part spreads them:

```js run
const backoff = (attempt, random = Math.random()) =>
  Math.round(1000 * 2 ** attempt * (0.5 + random / 2));

console.log(backoff(0, 0), backoff(0, 1)); // between 500 and 1000
console.log(backoff(3, 0), backoff(3, 1)); // between 4000 and 8000
```

```output
500 1000
4000 8000
```

**Listen to the server:** with 429 or 503 it may send `Retry-After: 30`. Then wait that long.

## Key points

- **3 tries are enough** in most cases. After that, show a message and a button.
- **Set a limit** for the waiting time, for example 30 seconds.
- **The user should be able to cancel** (a signal).
- **Don't retry on several levels:** 3 × 3 × 3 are suddenly 27 requests.

## Remember

- Only for errors that can go away: network, 429, 5xx.
- Double the time, add randomness, stop after a few tries.
