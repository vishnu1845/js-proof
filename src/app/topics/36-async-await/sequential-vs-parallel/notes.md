## Definition

Two `await`s below each other run **one after the other**. To run them **at the same time**, start both first and wait with `Promise.all`.

If the second call needs the result of the first, one after the other is right. If not, you only lose time.

## Example

```js run
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
const time = async (fn) => {
  const start = performance.now();
  await fn();
  return performance.now() - start;
};

const oneByOne = await time(async () => {
  await wait(30);
  await wait(30);
});
const together = await time(async () => {
  await Promise.all([wait(30), wait(30)]);
});

console.log(oneByOne > together); // about 60 ms and 30 ms
```

```output
true
```

## How it works

A call starts when you **call** the function, not when you `await` it. So the question is: where do the calls stand?

```js run
const load = async (name) => {
  console.log('start', name);
  await null;
  console.log('done', name);
};

await load('user');
await load('orders'); // starts only after user is done
console.log('---');
await Promise.all([load('user'), load('orders')]); // both start first
```

```output
start user
done user
start orders
done orders
---
start user
start orders
done user
done orders
```

**When one needs the other, keep the order.** Mix both ways: first what's needed, then the rest together:

```js run
const getUser = async () => ({ id: 7, city: 'Konoha' });
const getOrders = async (userId) => [`order of ${userId}`];
const getWeather = async (city) => `sunny in ${city}`;

const user = await getUser(); // the others need this
const [orders, weather] = await Promise.all([getOrders(user.id), getWeather(user.city)]);

console.log(orders, weather);
```

```output
['order of 7'] sunny in Konoha
```

**Don't do it like this:** starting both and then awaiting them one by one. It runs in parallel, but if the second one fails while you wait for the first, nobody is listening yet, and you get an "[[unhandled-rejection|unhandled rejection]]":

```js
const a = loadA();
const b = loadB();
await a; // if b fails now, its error is not handled
await b;
```

`Promise.all([loadA(), loadB()])` listens to both from the beginning.

## Key points

- **Ask for each `await`:** does it need the result of the one before?
- **Parallel time = the slowest one.** Sequential time = the sum.
- **It's not real multithreading.** The waiting overlaps, your code still runs one line at a time.
- **Too many at once?** Use a pool with a limit (Topic 35).

## Remember

- Independent calls → `Promise.all`.
- The call starts the work, `await` only waits.
