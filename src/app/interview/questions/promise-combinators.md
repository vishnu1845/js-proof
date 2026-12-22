## Remember

**`all`**: all must succeed. **`allSettled`**: wait for all. **`race`**: the first to finish. **`any`**: the first to succeed.

## Answer

`Promise.all` rejects as soon as one fails. `allSettled` never rejects: it tells me the result of each one. `race` takes the first one, good or bad. `any` rejects only when all fail. I use `all` most, for requests that don't need each other.

## Add this

- Use `all` when you need everything, `allSettled` for a dashboard where one failed box is fine, `any` for the fastest server.
- When `all` rejects, the other requests go on. Only their results are ignored.

## Proof

```js run
const ok = (value, ms) => new Promise((resolve) => setTimeout(resolve, ms, value));
const fail = (text, ms) => new Promise((_, reject) => setTimeout(reject, ms, new Error(text)));
const make = () => [ok('slow', 60), fail('down', 10), ok('fast', 30)];

await Promise.all(make()).catch((error) => console.log('all', error.message));
console.log(
  'allSettled',
  (await Promise.allSettled(make())).map((r) => r.status),
);
await Promise.race(make()).catch((error) => console.log('race', error.message));
console.log('any', await Promise.any(make()));
```

```output
all down
allSettled ['fulfilled', 'rejected', 'fulfilled']
race down
any fast
```

## Trap

Mixing up `race` and `any`. `race` also takes a failure as the winner. `any` skips failures.

## Follow-ups

### How do you add a timeout to a request?

`fetch(url, { signal: AbortSignal.timeout(5000) })`. It also stops the request. With `Promise.race` and a timer the request would go on in the background.

### What does Promise.any reject with?

An `AggregateError`. Its `errors` property holds all the errors.
