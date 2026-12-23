## Definition

**`Promise.any`** gives you the first [[promise|promise]] that succeeds. Failures are ignored, unless all of them fail.

If all fail, it rejects with an **`AggregateError`**: one error that holds all the others in `errors`.

## Example

```js run
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

const first = await Promise.any([
  Promise.reject(new Error('server A is down')),
  wait(20, 'answer from B'),
  wait(5, 'answer from C'),
]);

console.log(first);
```

```output
answer from C
```

## How it works

Use it when several sources can give the same answer and you want the fastest one that works: mirrors of a file, two map providers, a cache and a server.

**When everything fails** you get one `AggregateError`. The single errors are in its `errors` array, in list order:

```js run
try {
  await Promise.any([Promise.reject(new Error('A down')), Promise.reject(new Error('B down'))]);
} catch (error) {
  console.log(error.name);
  console.log(error.errors.map((e) => e.message));
}
```

```output
AggregateError
['A down', 'B down']
```

**An empty list rejects too,** because there is nobody who could succeed:

```js run
await Promise.any([]).catch((error) => console.log(error.name, error.errors.length));
```

```output
AggregateError 0
```

**`any` or `race`?** `race` takes the first one that finishes, also a failure. `any` takes the first one that **works**:

```js run
const quickFail = () => Promise.reject(new Error('failed fast'));
const slowOk = () => new Promise((resolve) => setTimeout(resolve, 10, 'worked'));

console.log(await Promise.any([quickFail(), slowOk()]));
console.log(await Promise.race([quickFail(), slowOk()]).catch((e) => e.message));
```

```output
worked
failed fast
```

## Key points

- **The slower calls keep running.** Cancel them with an `AbortController` if they cost something.
- **You don't learn which one won.** Put the name into the value if you need it.
- **`AggregateError`** has a normal `message` and an extra `errors` array.
- **Think of it as `||` for promises,** and of `Promise.all` as `&&`.

## Remember

- First success wins; failures count only if all fail.
- All failed → `AggregateError` with `errors`.
