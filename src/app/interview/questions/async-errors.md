## Remember

With `await` use **`try/catch`**, with `then` use **`catch`**, and with `fetch` also check **`response.ok`**.

## Answer

`fetch` is special: it rejects only when the request can't be completed, not for a 404 or 500, so I check `response.ok`. Errors that nobody catches go to the `unhandledrejection` event, where I log them.

## Add this

- Catch an error where you can do something about it: show a message, retry, use a fallback. If not, let it go up.
- `new Error('Could not load the hero', { cause: error })` adds context and keeps the original.

## Proof

```js run
async function load(response) {
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

try {
  await load(new Response('', { status: 404 }));
} catch (error) {
  console.log(error.message);
} finally {
  console.log('spinner off');
}
```

```output
HTTP 404
spinner off
```

## Trap

`try { setTimeout(() => { throw new Error(); }) } catch {}` catches nothing. The callback runs later, when the `try` is long over.

## Follow-ups

### What happens if you forget await before an async call in try?

The promise is returned to nobody. Its error skips the `catch` and becomes an unhandled rejection.

### When does finally run?

Always: after success, after an error, and also after a `return` in `try`. Use it to clean up.
