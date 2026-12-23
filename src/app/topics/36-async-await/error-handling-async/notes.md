## Definition

With **`await`** you catch errors of async code with a normal **`try/catch`**. Without the `await`, the `catch` doesn't see them.

`finally` works too: use it to clean up, for example to hide a loading spinner.

## Example

```js run
const load = async () => {
  throw new Error('server is down');
};

let loading = true;
try {
  const data = await load();
  console.log(data);
} catch (error) {
  console.log('Error:', error.message);
} finally {
  loading = false;
}
console.log('loading:', loading);
```

```output
Error: server is down
loading: false
```

## How it works

**The `await` must be inside the `try`.** Here the [[promise|promise]] leaves the `try` before it fails:

```js run
const fail = async () => {
  throw new Error('lost');
};

async function wrong() {
  try {
    return fail(); // returns the promise, the try is over
  } catch {
    return 'caught inside';
  }
}
async function right() {
  try {
    return await fail(); // waits here, so the catch sees the error
  } catch {
    return 'caught inside';
  }
}
console.log(await wrong().catch(() => 'caught outside'));
console.log(await right());
```

```output
caught outside
caught inside
```

So `return await` is useful inside `try`. Outside of it, plain `return` is enough.

**`fetch` doesn't throw for 404 or 500.** It rejects only when no answer comes. Check `response.ok` yourself:

```js
async function getUser(id) {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
```

**Errors in [[callback|callbacks]] are not caught.** The callback runs later, when the `try` is long over. Turn it into a promise first (Topic 34):

```js
try {
  setTimeout(() => {
    throw new Error('nobody catches me');
  }, 10);
} catch {
  // never runs
}
```

**Catch where you can do something about it.** Often that's one place, near the user interface. In between, let the error pass:

```js run
const loadUser = async () => {
  throw new Error('404');
};
const loadPage = async () => `Page of ${await loadUser()}`; // no try here

try {
  console.log(await loadPage());
} catch (error) {
  console.log('Show a message:', error.message);
}
```

```output
Show a message: 404
```

## Key points

- **No `await`, no `catch`.** A promise that you don't await fails without you.
- **An empty `catch {}` hides bugs.** Log the error or show it.
- **Need the error of one call only?** `const user = await load().catch(() => null)` is short and clear.
- **Throw `Error` objects,** not text, so you get a stack trace.

## Remember

- `try` + `await` + `catch`: all three, or it doesn't work.
- `return await` inside `try`.
