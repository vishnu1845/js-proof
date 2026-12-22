## Remember

A **race condition** is when an old response arrives after a new one. Cancel the old request with **`AbortController`**.

## Answer

For example, the user types "na", then "naruto". Two requests run. If the first one is slower, its old result replaces the new one on the screen. So I call `abort()` on the old request before I start a new one. Debounce helps, but it doesn't solve it.

## Add this

- Without abort, keep a counter: ignore a response if a newer request has started.
- In RxJS, `switchMap` does exactly this.

## Proof

```js run
const api = (text, ms) => new Promise((resolve) => setTimeout(resolve, ms, `results for ${text}`));
let latest = 0;
let screen = '';

async function search(text, ms) {
  const id = ++latest;
  const result = await api(text, ms);
  if (id !== latest) return console.log('ignored:', result);
  screen = result;
}

await Promise.all([search('na', 60), search('naruto', 10)]);
console.log('screen:', screen);
```

```output
ignored: results for na
screen: results for naruto
```

## Trap

"Debounce fixes it." It only makes it rarer. With a slow network, two requests can still overlap.

## Follow-ups

### How do you use AbortController?

Make one per request, pass `controller.signal` to `fetch`, and call `controller.abort()`. `fetch` then rejects with an `AbortError`, which you ignore.

### JavaScript has one thread. How can there be a race?

The code never runs in parallel, but the answers come in any order. Between an `await` and the next line, everything can have changed.
