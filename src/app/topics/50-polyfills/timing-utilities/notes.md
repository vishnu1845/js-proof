## Definition

These helpers take a function and return a **better version**: **`debounce`** waits for a quiet moment, **`throttle`** limits how often, **`once`** runs one time, **`memoize`** remembers results.

They're all [[closure|closures]]: the state lives in the outer function.

## Example

```js run
function debounce(fn, ms) {
  let id;
  return function (...args) {
    clearTimeout(id);
    id = setTimeout(() => fn.apply(this, args), ms);
  };
}

const search = debounce((text) => console.log(`search ${text}`), 10);
search('r');
search('ra');
search('ramen'); // only this one runs
```

```output
search ramen
```

## How it works

|            | What's kept in the closure     | Use it for                      |
| ---------- | ------------------------------ | ------------------------------- |
| `debounce` | the timer id                   | search box, `resize`, auto-save |
| `throttle` | the time of the last run       | `scroll`, `mousemove`           |
| `once`     | "already done?" and the result | setup, a payment button         |
| `memoize`  | a `Map` with results           | expensive calculations          |

**`once`, the shortest one:**

```js run
function once(fn) {
  let done = false;
  let result;
  return function (...args) {
    if (!done) {
      done = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

const init = once(() => {
  console.log('starting');
  return 'ready';
});
console.log(init(), init());
```

```output
starting
ready ready
```

**Two details that good answers have:**

- **`fn.apply(this, args)`:** passes on `this` and all arguments. So the returned function must be a normal `function`, not an [[arrow-function|arrow function]].
- **The extras** that follow-up questions ask for: `cancel()`, `flush()`, run at the start (`leading`), the maximum size of a cache.

**How do you test them?** With fake timers (`vi.useFakeTimers()`), so that the test doesn't really wait.

## Key points

- **Debounce or throttle?** Do you need only the last one, or a regular one? Search: debounce. Scroll: throttle.
- **Create it once,** not at every render or every event. Otherwise each version has its own timer.
- **Practice more:** `debounce`, `throttle` and `memoize` are in the problems section, step by step.

## Remember

- Outside the state, inside the function that uses it.
- Always pass on `this` and the arguments.
