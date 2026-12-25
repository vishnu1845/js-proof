## Remember

**fetch** rejects only when no answer arrives, like a network error. A 404 or 500 is an answer, so check `response.ok`.

## Answer

`fetch` returns a promise for the response. First I check `response.ok` and throw an error if it is false. Then I read the body with `await response.json()`, which is a second promise. Everything sits in a `try/catch`, and I show loading, error and data in the UI.

## Add this

- For a time limit: `fetch(url, { signal: AbortSignal.timeout(5000) })`.
- For a POST: set the method, the `Content-Type` header, and `JSON.stringify` the body.

## Proof

```js run
async function load(response) {
  try {
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    console.log('got', await response.json());
  } catch (error) {
    console.log('failed:', error.message);
  }
}

// Real Response objects, the same kind fetch gives you
await load(new Response('{"hero":"Goku"}'));
await load(new Response('Not found', { status: 404 }));
```

```output
got {hero: 'Goku'}
failed: HTTP 404
```

## Trap

Writing `.catch()` and thinking a 404 lands there. Without the `ok` check, your code goes on with an error page as if it were data.

## Follow-ups

### Why are there two awaits?

The first one waits for the headers and the status. The body may still be on its way, and `json()` waits for it.

### Would you retry a failed request?

Only when it can help: a network error, 429 or a 5xx. Wait longer each time, and don't blindly repeat a POST.
