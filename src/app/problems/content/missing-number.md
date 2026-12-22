## Problem

An array holds `n` different numbers from 0 to `n`, so exactly one is missing. Write `missingNumber(numbers)` to find it.

## Examples

- `missingNumber([3, 0, 1])` → `2`: the full list would be 0, 1, 2, 3
- `missingNumber([0, 1])` → `2`: the last one can be missing
- `missingNumber([1])` → `0`: the first one too

## Ask first

- **Does it start at 0 or 1?** Here 0.
- **Is exactly one missing, with no duplicates?** Yes.
- **Is it sorted?** No.

## Hints

1. Put the numbers in a `Set` and check 0, 1, 2… one by one.
2. Without extra memory: what would the sum be if nothing was missing?
3. The sum from 0 to n is `n * (n + 1) / 2`. The difference is the missing number.

## Starter

```js
function missingNumber(numbers) {
  // Your code here
}

console.log(missingNumber([3, 0, 1])); // 2
```

## Tests

```js
test('finds a number in the middle', () => expect(missingNumber([3, 0, 1])).toBe(2));
test('the last number is missing', () => expect(missingNumber([0, 1])).toBe(2));
test('0 is missing', () => expect(missingNumber([1])).toBe(0));
test('works for a longer list', () => expect(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1])).toBe(8));
```

## Approach: Look it up in a Set

Time O(n), space O(n)

`set.has()` is O(1) on average, so checking every number from 0 is O(n). With `numbers.includes()` instead it would be O(n²).

```js
function missingNumber(numbers) {
  const seen = new Set(numbers);

  for (let i = 0; i <= numbers.length; i++) {
    if (!seen.has(i)) return i;
  }
}
```

## Approach: Compare the sums

Time O(n), space O(1)

We know what the sum should be. Take away what is there, and the missing number is left.

```js
function missingNumber(numbers) {
  const n = numbers.length;
  const expected = (n * (n + 1)) / 2;
  let actual = 0;

  for (const number of numbers) {
    actual += number;
  }

  return expected - actual;
}
```

## Watch

```js
missingNumber([3, 0, 1]);
```

## Remember

When the full set is known, compare totals instead of searching. Expected minus actual is what's missing.

## Mistakes

- Using `numbers.length - 1` for `n`. One is missing, so the length already is `n`.
- Sorting with `sort()` and no compare function, which breaks from 10 on.
- Looping with `i < numbers.length`: the last number is never checked.

## Follow-ups

### What if two numbers are missing?

Use the Set approach and collect every number that isn't in it. It stays O(n).

### How do you find the one duplicate instead?

Same trick the other way round: actual sum minus expected sum. Or add the numbers to a Set and return the first that is already there.
