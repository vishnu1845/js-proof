## Definition

An **`AbortController`** cancels async work. You pass its **`signal`** to `fetch`, and when you call **`abort()`**, the request stops and the [[promise|promise]] rejects with an `AbortError`.

For a time limit there's a shortcut: **`AbortSignal.timeout(ms)`**.

## Example

```js
const controller = new AbortController();

fetch('/api/big-report', { signal: controller.signal })
  .then((response) => response.json())
  .catch((error) => {
    if (error.name === 'AbortError') return; // I did this myself
    showError(error);
  });

cancelButton.onclick = () => controller.abort();
```

## How it works

The controller has the button, the signal is the wire. One signal can go to many requests and listeners, and one `abort()` stops them all.

**Your own functions can listen to a signal, too:**

```js run
function wait(ms, { signal } = {}) {
  return new Promise((resolve, reject) => {
    signal?.throwIfAborted();
    const id = setTimeout(resolve, ms, 'done');
    signal?.addEventListener('abort', () => {
      clearTimeout(id);
      reject(signal.reason);
    });
  });
}

const controller = new AbortController();
setTimeout(() => controller.abort(), 5);

console.log(await wait(1000, { signal: controller.signal }).catch((error) => error.name));
```

```output
AbortError
```

**A time limit.** The error has another name, so you can tell "too slow" from "cancelled":

```js run
const signal = AbortSignal.timeout(5);
await new Promise((resolve) => signal.addEventListener('abort', resolve));

console.log(signal.aborted, signal.reason.name);
```

```output
true TimeoutError
```

**Both at once:** cancel by hand _or_ after 5 seconds:

```js
const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]);
await fetch('/api/report', { signal });
```

**An aborted signal stays aborted.** For the next request you need a new controller:

```js run
const controller = new AbortController();
controller.abort('user left the page');

console.log(controller.signal.aborted, controller.signal.reason);
```

```output
true user left the page
```

## Key points

- **`AbortError` isn't a real error.** Ignore it, don't show it to the user.
- **The server may have done the work already.** `abort` only means "I don't want the answer any more".
- **In frameworks:** abort when the component is destroyed.
- **The signal also works for `addEventListener`,** streams and many Node functions.

## Remember

- Controller: `abort()`. Signal: give it to `fetch`.
- `AbortSignal.timeout(5000)` for a time limit.
