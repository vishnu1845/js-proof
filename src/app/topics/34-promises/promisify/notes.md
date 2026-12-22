## Definition

**Promisifying** wraps an old callback-style function so it returns a [[promise|promise]] instead. Most callback APIs (especially in Node.js) follow the **error-first callback** convention: the last argument is a function called as `callback(error)` on failure or `callback(null, result)` on success. A promisified version resolves with `result` or rejects with `error`.

## Example

```js run
// an old callback API, error-first
function readScroll(name, callback) {
  setTimeout(() => {
    if (name === 'forbidden') callback(new Error('sealed scroll'));
    else callback(null, `${name}: secret technique`);
  }, 10);
}

// wrapped by hand
function readScrollAsync(name) {
  return new Promise((resolve, reject) => {
    readScroll(name, (error, text) => (error ? reject(error) : resolve(text)));
  });
}

readScrollAsync('Rasengan').then((text) => console.log(text));
readScrollAsync('forbidden').catch((error) => console.log('failed:', error.message));
```

```output
Rasengan: secret technique
failed: sealed scroll
```

## How it works

This is the one good use of `new Promise`: turning a callback into `resolve`/`reject`. Doing it by hand for every function gets old, so a general **`promisify(fn)`** returns a new function that takes the same arguments minus the callback, adds its own callback, and returns a promise.

Node.js ships one: `util.promisify(fn)`. Node also has promise versions of most core modules already, like `node:fs/promises` and `node:timers/promises`, so you rarely need it in new code.

Things to watch:

- **`this`:** if `fn` is a method, call it with the right `this` (`fn.call(this, ...)` inside the wrapper, or bind it first).
- **Callbacks with several results** (`callback(null, a, b)`) need a custom wrapper, since a promise has one value.
- **Not error-first?** Some browser APIs use separate success/error callbacks or events (`onload` / `onerror`). Wrap those by hand.
- **Callbacks called many times** (event listeners, streams) don't fit a promise, which settles once. Those are better as events, async iterators (Topic 37) or observables.

## Key points

- **Error-first callback:** `callback(error)` or `callback(null, result)`.
- **Promisify** = wrap so the function returns a promise.
- **`new Promise`** is the right tool for wrapping callbacks.
- **Node:** `util.promisify`, or the built-in `fs/promises`-style modules.
- **Keep `this`** when promisifying methods.
- **Only for one-time callbacks;** repeated callbacks need other tools.

## Remember

- Promisify: `resolve` on `callback(null, result)`, `reject` on `callback(error)`.
- Check for a built-in promise version before writing your own wrapper.
