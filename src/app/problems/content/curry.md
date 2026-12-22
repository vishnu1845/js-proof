## Problem

Write `curry(fn)`: it returns a function that collects arguments over several calls. When it has as many as `fn` needs, it runs `fn`.

## Usage

```js
const add = curry((a, b, c) => a + b + c);

add(1)(2)(3); // 6
add(1, 2)(3); // 6
add(1)(2, 3); // 6
```

## Ask first

- **How do I know when to run?** `fn.length`, the number of parameters.
- **Can a call pass several arguments?** Yes.

## Hints

1. `fn.length` tells you how many arguments `fn` expects.
2. Enough arguments? Call `fn`. Not enough? Return a function that waits for more.
3. The new function calls `curried` again with the old and the new arguments together.

## Starter

```js
function curry(fn) {
  // Your code here
}

const add = curry((a, b, c) => a + b + c);
console.log(add?.(1)(2)(3)); // 6
```

## Tests

```js
const add = (a, b, c) => a + b + c;
test('one argument at a time', () => expect(curry(add)(1)(2)(3)).toBe(6));
test('all at once', () => expect(curry(add)(1, 2, 3)).toBe(6));
test('any mix', () => {
  expect(curry(add)(1, 2)(3)).toBe(6);
  expect(curry(add)(1)(2, 3)).toBe(6);
});
test('partly filled functions can be reused', () => {
  const addTen = curry(add)(10);
  expect(addTen(1, 1)).toBe(12);
  expect(addTen(5)(5)).toBe(20);
});
test('keeps the order', () =>
  expect(curry((a, b, c) => [a, b, c])('x')('y')('z')).toEqual(['x', 'y', 'z']));
```

## Approach: Collect until it is enough

Time O(n), space O(n)

`curried` checks if it has enough arguments. If not, it returns a small function that remembers the ones so far and asks again. `n` is the number of parameters.

```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return (...more) => curried.apply(this, [...args, ...more]);
  };
}
```

## Watch

```js
const add = curry((a, b, c) => a + b + c);
console.log(add(1)(2)(3));
```

## Remember

Curry is closure plus recursion: remember the arguments so far, and call yourself again until there are enough.

## Mistakes

- Saving the arguments in one shared array outside `curried`: the second use of `addTen` then has too many.
- Using it on a function with default or rest parameters: `fn.length` counts only the parameters before them.
- Mixing up currying and partial application. Partial application fixes some arguments once, like `fn.bind(null, 1)`.

## Follow-ups

### Write sum(1)(2)(3)() that ends with an empty call.

Without a fixed number of arguments, the empty call is the signal: `const sum = (a) => (b) => (b === undefined ? a : sum(a + b))`.

### Where is currying useful?

To make small, reusable functions from a general one: `const log = curry((level, message) => …)`, then `const warn = log('warn')`.
