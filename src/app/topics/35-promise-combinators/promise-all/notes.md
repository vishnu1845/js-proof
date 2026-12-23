## Definition

**`Promise.all`** waits until all [[promise|promises]] are fulfilled and gives you their results as one array. If one fails, it fails at once.

The results are in the order of the list, not in the order in which they finished.

## Example

```js run
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

const [user, orders] = await Promise.all([
  wait(20, 'Goku'), // slower
  wait(5, ['ramen']), // faster
]);

console.log(user, orders);
```

```output
Goku ['ramen']
```

## How it works

Use it when you need **all** results and the calls don't depend on each other. They run at the same time, so the total time is the time of the slowest one, not the sum.

**One failure rejects everything.** You get the first error, and the other results are lost to you:

```js run
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
const fail = (ms, text) => new Promise((_, reject) => setTimeout(reject, ms, new Error(text)));

try {
  await Promise.all([wait(5, 'profile'), fail(10, 'orders are down'), wait(20, 'cart')]);
} catch (error) {
  console.log(error.message);
}
```

```output
orders are down
```

The other calls are **not cancelled**. They keep running; you just don't hear from them. To stop them, use an `AbortController` (Topic 37).

**It doesn't start anything.** A promise is already running when you create it. `Promise.all` only waits:

```js run
const load = async (name) => {
  console.log('start', name);
  return name;
};

const promises = [load('a'), load('b')]; // both start here
console.log('now wait');
console.log(await Promise.all(promises));
```

```output
start a
start b
now wait
['a', 'b']
```

**Values that aren't promises** are fine, and an empty list is fulfilled right away:

```js run
console.log(await Promise.all([1, Promise.resolve(2)]));
console.log(await Promise.all([]));
```

```output
[1, 2]
[]
```

## Key points

- **Pass promises, not functions:** `Promise.all([load()])`, not `Promise.all([load])`.
- **With `map`:** `await Promise.all(ids.map((id) => load(id)))` is the everyday pattern.
- **Order is safe:** result 0 belongs to promise 0.
- **Want the good results even if one fails?** Use `Promise.allSettled`.
- **Hundreds of calls at once** can overload a server. Limit them (last lesson of this topic).

## Remember

- All must succeed, or you get the first error.
- It waits for promises; it doesn't start or stop them.
