## Problem

Write `twoSum(numbers, target)`: find the two numbers that add up to `target` and return their indexes. There is exactly one answer, and you can't use the same item twice.

## Examples

- `twoSum([2, 7, 11, 15], 9)` → `[0, 1]`: 2 + 7 is 9
- `twoSum([3, 2, 4], 6)` → `[1, 2]`: not `[0, 0]`, one item can't be used twice
- `twoSum([3, 3], 6)` → `[0, 1]`

## Ask first

- **Indexes or the numbers themselves?** Here indexes.
- **Is there always an answer?** Here yes. If not, agree on what to return.
- **Is the array sorted?** Not here. If it is, two pointers do it without a Map.

## Hints

1. The simple way: check every pair with two loops.
2. For each number you know what its partner must be: `target - number`.
3. Remember the numbers you have seen in a `Map`: number → index. Then the partner is one lookup away.

## Starter

```js
function twoSum(numbers, target) {
  // Your code here
}

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
```

## Tests

```js
const sorted = (pair) => [...pair].sort((a, b) => a - b);
test('finds the pair', () => expect(sorted(twoSum([2, 7, 11, 15], 9))).toEqual([0, 1]));
test('does not use one item twice', () => expect(sorted(twoSum([3, 2, 4], 6))).toEqual([1, 2]));
test('works with equal numbers', () => expect(sorted(twoSum([3, 3], 6))).toEqual([0, 1]));
test('works with negative numbers', () =>
  expect(sorted(twoSum([-4, 1, 9, -2], -6))).toEqual([0, 3]));
test('works with 0', () => expect(sorted(twoSum([5, 0, 8, 0], 0))).toEqual([1, 3]));
```

## Approach: Check every pair

Time O(n²), space O(1)

For each number, look at every number after it. Say this one first: it shows you understood the task.

```js
function twoSum(numbers, target) {
  for (let i = 0; i < numbers.length; i++) {
    for (let j = i + 1; j < numbers.length; j++) {
      if (numbers[i] + numbers[j] === target) return [i, j];
    }
  }
  return [];
}
```

## Approach: Remember in a Map

Time O(n), space O(n)

Walk through the list once. At each number ask: have I already seen its partner? If yes, done. If no, remember this number and go on. The Map trades memory for speed.

```js
function twoSum(numbers, target) {
  const seen = new Map(); // number → index

  for (let i = 0; i < numbers.length; i++) {
    const partner = target - numbers[i];
    if (seen.has(partner)) return [seen.get(partner), i];
    seen.set(numbers[i], i);
  }

  return [];
}
```

## Watch

```js
twoSum([11, 2, 15, 7], 9);
```

## Remember

"Find a pair", "have I seen this before?": put what you have seen in a Map and look up what you need. It turns the inner loop into one step.

## Mistakes

- Adding the number to the Map before checking: then `[3, 2, 4]` with 6 finds 3 twice.
- Writing `if (seen.get(partner))`: index 0 is falsy, so the first item is never found. Use `has`.
- Using `indexOf` inside the loop. It looks like one loop, but it is O(n²).

## Follow-ups

### The array is sorted. Can you do it without the Map?

Two pointers: one at each end. Sum too small: move the left one. Too big: move the right one. O(n) time, O(1) space.

### Find three numbers that add up to 0.

Sort, then fix one number and run the two-pointer version on the rest: O(n²). Skip equal numbers so the same triple isn't returned twice.
