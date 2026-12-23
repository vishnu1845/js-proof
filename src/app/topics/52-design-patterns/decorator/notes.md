## Definition

A **decorator** wraps a function or an object and **adds something**, without changing the original. From outside it looks the same.

`debounce`, `memoize` and `once` are decorators.

## Example

```js run
const withLog = (fn) =>
  function (...args) {
    console.log(`${fn.name}(${args.join(', ')})`);
    return fn.apply(this, args);
  };

const add = (a, b) => a + b;
const loggedAdd = withLog(add);

console.log(loggedAdd(2, 3));
```

```output
add(2, 3)
5
```

## How it works

**Like an onion:** every layer does one thing and passes the call on. You can combine them as you like:

```js run
const withDefault =
  (fn, fallback) =>
  (...args) => {
    try {
      return fn(...args);
    } catch {
      return fallback;
    }
  };
const withTiming =
  (fn, report) =>
  (...args) => {
    const start = performance.now();
    try {
      return fn(...args);
    } finally {
      report(performance.now() - start);
    }
  };

const parse = withTiming(withDefault(JSON.parse, {}), (ms) => console.log('took time:', ms >= 0));
console.log(parse('{broken'));
```

```output
took time: true
{}
```

`JSON.parse` knows nothing about timing or default values. And both layers can be used for any other function.

**The syntax `@decorator`** is a proposal for JavaScript (stage 2.7 in December 2026). TypeScript already knows it, and Angular is built on it: `@Component`, `@Injectable`. Such a decorator gets the [[class|class]] or method and can add something. The idea is the same, only the writing is different.

**Decorator or inheritance?** With inheritance you'd need a class for every combination: `LoggedStore`, `CachedStore`, `LoggedCachedStore`… With layers you just put them together.

## Key points

- **Keep the form:** same arguments, same kind of result. Then nobody notices the wrapper.
- **Pass on `this`** with `fn.apply(this, args)`.
- **For async functions** use `await` in the wrapper. Otherwise `try` and timing don't see the end.
- **The order matters:** `withCache(withLog(fn))` logs only when it isn't in the cache.

## Remember

- Wrap it, add something, pass it on.
- Same form outside.
