## Problem

`numbers` is sorted from small to big. Write `binarySearch(numbers, target)`: return the index of `target`, or -1 if it isn't there. It must be faster than looking at every item.

## Examples

- `binarySearch([1, 3, 5, 7, 9, 11], 7)` → `3`
- `binarySearch([1, 3, 5], 4)` → `-1`

## Ask first

- **Is the array really sorted?** It must be, or binary search doesn't work.
- **Can values repeat?** Here no. If yes, ask which index is wanted.

## Hints

1. Look at the middle item. If the target is bigger, it can only be in the right half.
2. Keep `left` and `right`: the part that can still hold the target.
3. When the middle is too small, `left = middle + 1`. When it is too big, `right = middle - 1`.

## Starter

```js
function binarySearch(numbers, target) {
  // Your code here
}

console.log(binarySearch([1, 3, 5, 7, 9, 11], 7)); // 3
```

## Tests

```js
const numbers = [1, 3, 5, 7, 9, 11];
test('finds every item', () =>
  expect(numbers.map((n) => binarySearch(numbers, n))).toEqual([0, 1, 2, 3, 4, 5]));
test('returns -1 when it is not there', () => {
  expect(binarySearch(numbers, 4)).toBe(-1);
  expect(binarySearch(numbers, 0)).toBe(-1);
  expect(binarySearch(numbers, 99)).toBe(-1);
});
test('one item', () => expect(binarySearch([5], 5)).toBe(0));
test('an empty array', () => expect(binarySearch([], 5)).toBe(-1));
```

## Approach: Look at every item

Time O(n), space O(1)

This is what `indexOf` does. It ignores the best clue we have: the array is sorted.

```js
function binarySearch(numbers, target) {
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === target) return i;
  }
  return -1;
}
```

## Approach: Halve the range

Time O(log n), space O(1)

Compare with the middle and throw away the half that can't hold the target. A million items need at most 20 steps.

```js
function binarySearch(numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    if (numbers[middle] === target) return middle;
    if (numbers[middle] < target) left = middle + 1;
    else right = middle - 1;
  }

  return -1;
}
```

## Watch

```js
binarySearch([1, 3, 5, 7, 9, 11, 13, 15], 13);
```

## Remember

"Sorted" in the question is the clue: think of binary search. Halving a list each time is O(log n).

## Mistakes

- `while (left < right)`: a range with one item is never checked. It must be `<=`.
- `left = middle` without the `+ 1`: the loop can run forever.
- Forgetting `Math.floor`: `numbers[2.5]` is `undefined`.

## Follow-ups

### Where should the target be inserted if it is missing?

Return `left` instead of -1. When the loop ends, `left` is exactly the right place.

### Values repeat. Find the first position.

When the middle matches, save it and go on in the left half: `right = middle - 1`.
