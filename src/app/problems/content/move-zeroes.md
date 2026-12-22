## Problem

Write `moveZeroes(numbers)`: it moves every 0 to the end and keeps the order of the other numbers. Change the array itself and return it.

## Examples

- `moveZeroes([0, 1, 0, 3, 12])` → `[1, 3, 12, 0, 0]`
- `moveZeroes([4, 2])` → `[4, 2]`: nothing to move

## Ask first

- **New array, or the same one?** The same one: "in place".
- **Does the order matter?** Yes, for the numbers that aren't 0.

## Hints

1. With a new array it is easy: first all numbers that aren't 0, then the zeros. How do you do it in place?
2. Keep a pointer `write`: the place where the next non-zero number goes.
3. When you meet a non-zero number, swap it with the one at `write` and move `write` one step.

## Starter

```js
function moveZeroes(numbers) {
  // Your code here

  return numbers;
}

console.log(moveZeroes([0, 1, 0, 3, 12])); // [1, 3, 12, 0, 0]
```

## Tests

```js
test('moves zeros to the end', () =>
  expect(moveZeroes([0, 1, 0, 3, 12])).toEqual([1, 3, 12, 0, 0]));
test('keeps the order', () => expect(moveZeroes([5, 0, 4, 0, 3])).toEqual([5, 4, 3, 0, 0]));
test('changes the same array', () => {
  const numbers = [0, 7];
  expect(moveZeroes(numbers)).toBe(numbers);
  expect(numbers).toEqual([7, 0]);
});
test('no zeros', () => expect(moveZeroes([4, 2])).toEqual([4, 2]));
test('only zeros', () => expect(moveZeroes([0, 0])).toEqual([0, 0]));
```

## Approach: Collect and copy back

Time O(n), space O(n)

Collect the numbers that aren't 0, then write them back and fill the rest with 0. Right, but it needs a second array.

```js
function moveZeroes(numbers) {
  const kept = numbers.filter((number) => number !== 0);

  for (let i = 0; i < numbers.length; i++) {
    numbers[i] = kept[i] ?? 0;
  }

  return numbers;
}
```

## Approach: A write pointer

Time O(n), space O(1)

`i` reads every number. `write` waits at the first place that can still be filled. Each non-zero number is swapped to `write`, so the zeros drift to the end.

```js
function moveZeroes(numbers) {
  let write = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] !== 0) {
      [numbers[write], numbers[i]] = [numbers[i], numbers[write]];
      write++;
    }
  }

  return numbers;
}
```

## Watch

```js
moveZeroes([0, 1, 0, 3, 12]);
```

## Remember

"In place, keep the order": one pointer reads, one pointer writes. The same pattern removes duplicates from a sorted array.

## Mistakes

- Using `splice` inside the loop: the indexes shift and items are skipped. Each `splice` is also O(n).
- Returning `numbers.filter(…)`: that is a new array, not in place.
- Using `if (numbers[i])`: it also moves `NaN`. Say what you mean: `!== 0`.

## Follow-ups

### Remove duplicates from a sorted array, in place.

Same two pointers: when `numbers[i]` differs from `numbers[write - 1]`, write it and move `write`.

### Move the zeros to the front instead.

Walk from the end to the start with `write` at the last index, and move `write` to the left.
