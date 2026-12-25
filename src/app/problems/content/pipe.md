## Problem

Write `pipe(...functions)`. It returns one function that runs them from left to right: the result of each one goes into the next one.

## Usage

```js
const slug = pipe(
  (text) => text.trim(),
  (text) => text.toLowerCase(),
  (text) => text.replaceAll(' ', '-'),
);

slug('  One Piece '); // 'one-piece'
```

## Ask first

- **Left to right or right to left?** `pipe` goes left to right. `compose` is the same from right to left.
- **How many arguments can the first function take?** Here any number. All the others get one value.
- **What about no functions?** Then the value comes back unchanged.

## Hints

1. The function you return remembers the list `functions`: a closure.
2. Start with the input, go through the list, and replace the value with the result of each function.
3. "Go through a list and carry one value along" is exactly what `reduce` does.

## Starter

```js
function pipe(...functions) {
  return (...args) => {
    // Your code here
  };
}

const double = (n) => n * 2;
const addOne = (n) => n + 1;
console.log(pipe(double, addOne)(5)); // 11
```

## Tests

```js
const double = (n) => n * 2;
const addOne = (n) => n + 1;
test('runs from left to right', () => {
  expect(pipe(double, addOne)(5)).toBe(11);
  expect(pipe(addOne, double)(5)).toBe(12);
});
test('one function', () => expect(pipe(double)(4)).toBe(8));
test('no functions give the value back', () => expect(pipe()(7)).toBe(7));
test('the first function can take more arguments', () =>
  expect(pipe((a, b) => a + b, double)(1, 2)).toBe(6));
test('the result can be used many times', () => {
  const run = pipe(double, addOne);
  expect([run(1), run(2)]).toEqual([3, 5]);
});
```

## Approach: A loop

Time O(n), space O(1)

The first function gets all the arguments, every other one gets the last result. `n` is the number of functions.

```js
function pipe(...functions) {
  return (...args) => {
    if (!functions.length) return args[0];

    const [first, ...rest] = functions;
    let result = first(...args);
    for (const fn of rest) result = fn(result);
    return result;
  };
}
```

## Approach: reduce

Time O(n), space O(n)

Join two functions into one, then join that with the next, until only one is left. The start value is a function that gives its argument back, so an empty list works, too.

```js
function pipe(...functions) {
  const join =
    (f, g) =>
    (...args) =>
      g(f(...args));
  const same = (value) => value;

  return functions.length ? functions.reduce(join) : same;
}
```

## Watch

```js
const double = (n) => n * 2;
const addOne = (n) => n + 1;
console.log(pipe(double, addOne, double)(5));
```

## Remember

Many small functions, one after the other. RxJS `pipe`, middleware and Unix pipes are the same idea.

## Mistakes

- Calling the functions inside `pipe` right away. It must return a function and wait for the value.
- `reduce` without a start value on an empty list: it throws a `TypeError`.

## Follow-ups

### Now write `compose`.

The same from right to left: use `reduceRight`, or `pipe(...functions.toReversed())`.

### And if some of the functions are async?

Make the returned function `async` and write `result = await fn(result)` in the loop. It works for both kinds, because `await` on a normal value gives that value.
