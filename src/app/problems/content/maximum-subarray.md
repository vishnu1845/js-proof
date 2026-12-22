## Problem

Write `maxSubarray(numbers)`: find the group of neighbouring items with the biggest sum, and return that sum. The group has at least one item.

## Examples

- `maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])` → `6`: the group 4, -1, 2, 1
- `maxSubarray([5, 4, -1, 7, 8])` → `23`: the whole array
- `maxSubarray([-3, -1, -2])` → `-1`: all negative, so the best is one item

## Ask first

- **Must the items be next to each other?** Yes, that is what subarray means.
- **Can the group be empty?** No. So a list of negative numbers has a negative answer.

## Hints

1. The simple way: start at every index and add up from there. Keep the biggest sum.
2. Walk once. At each number there are only two choices: join the group before it, or start a new one.
3. Start new when the sum so far is negative: it only makes the number smaller. `Math.max(number, sum + number)` does exactly that.

## Starter

```js
function maxSubarray(numbers) {
  // Your code here
}

console.log(maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
```

## Tests

```js
test('finds a group in the middle', () =>
  expect(maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])).toBe(6));
test('the whole array can be best', () => expect(maxSubarray([5, 4, -1, 7, 8])).toBe(23));
test('all negative', () => expect(maxSubarray([-3, -1, -2])).toBe(-1));
test('one item', () => expect(maxSubarray([7])).toBe(7));
test('a dip can be worth it', () => expect(maxSubarray([3, -2, 5])).toBe(6));
```

## Approach: Every start and end

Time O(n²), space O(1)

Start at every index, add one item at a time, keep the best sum.

```js
function maxSubarray(numbers) {
  let best = -Infinity;

  for (let start = 0; start < numbers.length; start++) {
    let sum = 0;
    for (let end = start; end < numbers.length; end++) {
      sum += numbers[end];
      best = Math.max(best, sum);
    }
  }

  return best;
}
```

## Approach: Kadane's algorithm

Time O(n), space O(1)

`current` is the best sum that ends at this number. Either the number joins the group before it, or it starts fresh, whichever is bigger. `best` remembers the biggest `current` ever seen.

```js
function maxSubarray(numbers) {
  let current = -Infinity;
  let best = -Infinity;

  for (const number of numbers) {
    current = Math.max(number, current + number);
    best = Math.max(best, current);
  }

  return best;
}
```

## Watch

```js
maxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]);
```

## Remember

A negative past only drags you down: drop it and start again. `current = Math.max(number, current + number)` is the whole algorithm.

## Mistakes

- Starting `best` at 0: a list of negative numbers then returns 0.
- Dropping the group at every negative number. `[3, -2, 5]` is worth 6 because the sum is still positive after the dip.

## Follow-ups

### Return the group, not only its sum.

When you start fresh, save the start index. When `best` grows, save the start and the current index. At the end, `slice`.

### What is this technique called?

Dynamic programming: the answer for this item is built from the answer for the item before it.
