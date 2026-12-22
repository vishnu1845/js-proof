## Problem

Write `promiseAll(items)` without `Promise.all()`. It returns a promise that fulfills with all results, in the order of the input. If one fails, it rejects at once with that error.

## Usage

```js
const slow = new Promise((resolve) => setTimeout(resolve, 50, 'slow'));

const results = await promiseAll([slow, Promise.resolve('fast'), 7]);
console.log(results); // ['slow', 'fast', 7]
```

## Ask first

- **What about values that aren't promises?** They count as already done.
- **What about an empty list?** It fulfills with `[]`.
- **In which order are the results?** The order of the input, not the order of finishing.

## Hints

1. Return `new Promise((resolve, reject) => …)` and loop over the items inside it.
2. Save each result at its own index: `results[i] = value`. `push` would use the order of finishing.
3. Count how many are done. When the count reaches the length, resolve. The empty list never gets there, so handle it on its own.

## Starter

```js
function promiseAll(items) {
  // Your code here
}

console.log(await promiseAll([Promise.resolve(1), 2])); // [1, 2]
```

## Tests

```js
const later = (value, ms) => new Promise((resolve) => setTimeout(resolve, ms, value));
test('keeps the order of the input', async () =>
  expect(await promiseAll([later('slow', 40), later('fast', 5)])).toEqual(['slow', 'fast']));
test('accepts plain values', async () =>
  expect(await promiseAll([1, Promise.resolve(2)])).toEqual([1, 2]));
test('an empty list', async () => expect(await promiseAll([])).toEqual([]));
test('undefined results count too', async () =>
  expect(await promiseAll([Promise.resolve(undefined), later(1, 5)])).toEqual([undefined, 1]));
test('rejects with the first error', async () => {
  const failure = promiseAll([later(1, 20), Promise.reject(new Error('no network'))]);
  await expect(failure).rejects.toThrow('no network');
});
test('runs everything in parallel', async () => {
  const start = performance.now();
  await promiseAll([later(1, 60), later(2, 60), later(3, 60)]);
  expect(performance.now() - start).toBeLessThan(150);
});
```

## Approach: Count what's done

Time O(n), space O(n)

`Promise.resolve(item)` turns plain values into promises. Each result goes to its own place, and the last one to finish resolves the outer promise. A promise can settle only once, so later errors and results are ignored.

```js
function promiseAll(items) {
  return new Promise((resolve, reject) => {
    const results = [];
    let done = 0;

    if (items.length === 0) resolve(results);

    items.forEach((item, i) => {
      Promise.resolve(item).then((value) => {
        results[i] = value;
        done++;
        if (done === items.length) resolve(results);
      }, reject);
    });
  });
}
```

## Watch

```js
promiseAll([Promise.resolve('a'), 'b']).then((all) => console.log(all));
```

## Remember

Index for the order, counter for the end, `reject` for the first error. Then the empty list. Those four points are the whole question.

## Mistakes

- `results.push(value)`: the order of finishing, not the order of the input.
- Checking `results.length === items.length`: if the last item finishes first, the length is already right but the others are missing.
- `await` in a `for` loop: it works one after another, and an early rejection in a later item is noticed too late.

## Follow-ups

### Change it to allSettled.

Never reject. Save `{ status: 'fulfilled', value }` or `{ status: 'rejected', reason }` and count both cases.

### Does Promise.all stop the other requests when one fails?

No. They keep running, only their results are ignored. To stop them, pass an `AbortController` signal to each `fetch`.

### There are 1,000 requests. Is Promise.all still fine?

It starts all of them at once. Limit how many run at the same time: that is the next problem.
