## Definition

A **[[higher-order-function|higher-order function]]** is a function that **takes a function as an argument**, **returns a function**, or both. They let you write the "shape" of an operation once (loop over items, retry, time, log, guard) and plug in the specific behaviour as a function.

## Example

```js run
// takes a function
function times(n, action) {
  const results = [];
  for (let i = 0; i < n; i++) results.push(action(i));
  return results;
}
console.log(times(3, (i) => `clone ${i + 1}`));

// returns a function
function greaterThan(limit) {
  return (n) => n > limit;
}
const isStrong = greaterThan(9000);
console.log([8000, 9001, 12000].filter(isStrong));
```

```output
['clone 1', 'clone 2', 'clone 3']
[9001, 12000]
```

## How it works

You use higher-order functions all the time: `map`, `filter`, `reduce`, `sort`, `find`, `addEventListener`, `setTimeout`, `then`. Writing your own follows two patterns:

**Taking a function** separates _what to do_ from _how to repeat or control it_: `times`, `retry(task, attempts)`, `measure(fn)`.

**Returning a function** builds specialised functions from settings (`greaterThan(9000)`), or **wraps** an existing function to add behaviour around it, called a _decorator_:

```js run
function withLogging(fn) {
  return (...args) => {
    const result = fn(...args);
    console.log(`${fn.name}(${args.join(', ')}) = ${result}`);
    return result;
  };
}

const add = (a, b) => a + b;
const loggedAdd = withLogging(add);
loggedAdd(2, 3);
loggedAdd(10, 20);
```

```output
add(2, 3) = 5
add(10, 20) = 30
```

`once`, `debounce`, `throttle`, `memoize` (lesson 6) and `curry` (lesson 4) are all decorators.

Returned functions keep access to the outer function's variables through [[closure|closures]] (Topic 11): that's how `isStrong` remembers `9000`.

Small predicates combine nicely with higher-order helpers like `not(fn)` or `both(f, g)`, which makes filters read like sentences.

## Key points

- **Higher-order function:** takes and/or returns a function.
- **Taking functions** separates control flow from the specific action.
- **Returning functions** creates configured functions and decorators.
- **Decorators** wrap a function to add behaviour (logging, caching, limiting).
- **Closures** let returned functions remember their settings.

## Remember

- If a function receives or returns a function, it's higher-order.
- Write the repeating shape once, pass in the part that changes.
