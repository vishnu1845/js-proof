## Problem

In the Fibonacci sequence each number is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8… Write `fibonacci(n)`: it returns the number at position `n`, counting from 0.

## Examples

- `fibonacci(0)` → `0`
- `fibonacci(1)` → `1`
- `fibonacci(7)` → `13`: 0, 1, 1, 2, 3, 5, 8, 13

## Ask first

- **Does counting start at 0 or 1?** Here `fibonacci(0)` is 0.
- **One number, or the whole list?** Here one number.
- **How big is n?** From about 40, plain recursion is too slow.

## Hints

1. The rule is already a recursion: `fibonacci(n - 1) + fibonacci(n - 2)`. When does it stop?
2. The recursion computes the same positions again and again. Save them, or build up from the start.
3. To build up, you need only the last two numbers, not the whole list.

## Starter

```js
function fibonacci(n) {
  // Your code here
}

console.log(fibonacci(7)); // 13
```

## Tests

```js
test('starts with 0 and 1', () => expect([fibonacci(0), fibonacci(1)]).toEqual([0, 1]));
test('adds the two numbers before', () =>
  expect([2, 3, 4, 5, 6, 7].map((n) => fibonacci(n))).toEqual([1, 2, 3, 5, 8, 13]));
test('works for 20', () => expect(fibonacci(20)).toBe(6765));
```

## Approach: Plain recursion

Time O(2ⁿ), space O(n)

Write the rule down as it is. It is right, but it asks for the same positions many times: `fibonacci(40)` makes over 300 million calls.

```js
function fibonacci(n) {
  if (n < 2) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}
```

## Approach: Remember the answers

Time O(n), space O(n)

Keep the recursion, but save each answer in a Map. Each position is computed once. This is memoization, or top-down dynamic programming.

```js
function fibonacci(n, saved = new Map()) {
  if (n < 2) return n;
  if (saved.has(n)) return saved.get(n);

  const result = fibonacci(n - 1, saved) + fibonacci(n - 2, saved);
  saved.set(n, result);
  return result;
}
```

## Approach: Keep only two numbers

Time O(n), space O(1)

Start at the beginning and walk forward. Only the last two numbers matter, so two variables are enough.

```js
function fibonacci(n) {
  let current = 0;
  let next = 1;

  for (let i = 0; i < n; i++) {
    [current, next] = [next, current + next];
  }

  return current;
}
```

## Watch

```js
fibonacci(5);
```

## Remember

This is the pattern for every "recursion is too slow" question: plain recursion, then save the answers, then build up and keep only what you need. Climbing stairs is the same problem with another story.

## Mistakes

- No base case, or only one: `fibonacci(1)` then asks for `fibonacci(-1)`.
- Updating `current` before `next` uses it. Swap both at once with destructuring.
- Saying recursion is O(n). It is O(2ⁿ) in time; only the stack depth is O(n).

## Follow-ups

### In how many ways can you climb n stairs, 1 or 2 steps at a time?

The last move came from one step below or two steps below, so `ways(n) = ways(n - 1) + ways(n - 2)`. It is Fibonacci again.

### What happens for fibonacci(100)?

The result is bigger than `Number.MAX_SAFE_INTEGER`, so the last digits are wrong. Use `BigInt`: start with `0n` and `1n`.
