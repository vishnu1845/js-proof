## Definition

The fastest code is the one that **doesn't run**. So remember results (**memoize**), wait for the end (**debounce**), and use one listener for many elements (**delegate**).

These ideas win more than any faster loop.

## Example

```js run
function memoize(fn) {
  const cache = new Map();
  return (key) => {
    if (!cache.has(key)) cache.set(key, fn(key));
    return cache.get(key);
  };
}

let calls = 0;
const price = memoize((id) => {
  calls++; // imagine something slow
  return id * 100;
});

console.log(price(7), price(7), price(7));
console.log('calculated', calls, 'time');
```

```output
700 700 700
calculated 1 time
```

## How it works

| Problem                                 | Idea                                     |
| --------------------------------------- | ---------------------------------------- |
| the same calculation again and again    | memoize                                  |
| `input`, `resize`: only the end matters | debounce                                 |
| `scroll`: regularly, but not too often  | throttle, `requestAnimationFrame`        |
| a listener on 1,000 rows                | one on the parent (delegation)           |
| 10,000 rows in the DOM                  | show 30 of them (virtual list), or pages |
| images far down                         | `loading="lazy"`                         |
| the same request from three places      | share one promise                        |

**Share a running request.** Put the [[promise|promise]] into the cache, not the result. Then a second call during the loading also finds it:

```js run
let requests = 0;
const load = async (id) => {
  requests++;
  await new Promise((resolve) => setTimeout(resolve, 5));
  return `user ${id}`;
};

const cache = new Map();
function getUser(id) {
  if (!cache.has(id)) {
    const promise = load(id);
    promise.catch(() => cache.delete(id)); // don't remember errors
    cache.set(id, promise);
  }
  return cache.get(id);
}

console.log(await Promise.all([getUser(1), getUser(1), getUser(1)]));
console.log(requests, 'request');
```

```output
['user 1', 'user 1', 'user 1']
1 request
```

**Stop early.** `some`, `every` and `find` stop at the first hit, `filter(…).length > 0` doesn't:

```js run
let checked = 0;
const isBig = (n) => {
  checked++;
  return n > 2;
};
const list = [1, 2, 3, 4, 5, 6];

console.log(list.some(isBig), checked);
```

```output
true 3
```

## Key points

- **A cache has a price:** memory, and old data. When is it cleared?
- **Memoize only [[pure-function|pure functions]]:** same input, same result.
- **Don't optimize what runs once.**

## Remember

- First ask: must it run at all?
- Remember it, wait, or do it once for all.
