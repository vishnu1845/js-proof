## Problem

Write `sortNumbers(numbers)` without `sort()` or `toSorted()`: return a new array with the numbers from small to big.

## Examples

- `sortNumbers([5, 2, 9, 1])` → `[1, 2, 5, 9]`
- `sortNumbers([3, 3, -1])` → `[-1, 3, 3]`

## Ask first

- **New array or in place?** Here a new array.
- **Which algorithm?** Usually one simple (bubble) and one fast (merge or quick).

## Hints

1. Bubble sort: compare neighbours and swap them when they are in the wrong order. After one round the biggest is at the end.
2. Merge sort: an array with 0 or 1 items is already sorted.
3. Split the array in two, sort each half by calling yourself, then merge the two sorted halves.

## Starter

```js
function sortNumbers(numbers) {
  // Your code here
}

console.log(sortNumbers([5, 2, 9, 1])); // [1, 2, 5, 9]
```

## Tests

```js
test('sorts numbers', () => expect(sortNumbers([5, 2, 9, 1])).toEqual([1, 2, 5, 9]));
test('sorts as numbers, not as text', () =>
  expect(sortNumbers([10, 9, 1, 100])).toEqual([1, 9, 10, 100]));
test('duplicates and negative numbers', () => expect(sortNumbers([3, 3, -1])).toEqual([-1, 3, 3]));
test('empty and one item', () => expect([sortNumbers([]), sortNumbers([1])]).toEqual([[], [1]]));
test('does not change the input', () => {
  const numbers = [2, 1];
  sortNumbers(numbers);
  expect(numbers).toEqual([2, 1]);
});
```

## Approach: Bubble sort

Time O(n²), space O(n)

Swap neighbours that are in the wrong order. Each round moves the next biggest number to its place, so each round is one shorter. When a round swaps nothing, the array is sorted. The copy is the only extra memory.

```js
function sortNumbers(numbers) {
  const result = [...numbers];

  for (let end = result.length - 1; end > 0; end--) {
    let swapped = false;
    for (let i = 0; i < end; i++) {
      if (result[i] > result[i + 1]) {
        [result[i], result[i + 1]] = [result[i + 1], result[i]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }

  return result;
}
```

## Approach: Merge sort

Time O(n log n), space O(n)

Split until each part has one item. Then merge sorted parts back together, always taking the smaller first item. Halving gives log n levels, and each level touches all n items.

```js
function sortNumbers(numbers) {
  if (numbers.length < 2) return [...numbers];

  const middle = Math.floor(numbers.length / 2);
  const left = sortNumbers(numbers.slice(0, middle));
  const right = sortNumbers(numbers.slice(middle));

  return merge(left, right);
}

function merge(a, b) {
  const result = [];
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) result.push(a[i++]);
    else result.push(b[j++]);
  }

  return [...result, ...a.slice(i), ...b.slice(j)];
}
```

## Watch

```js
sortNumbers([5, 2, 9, 1]);
```

## Remember

Divide and conquer: split, solve the small parts, join the answers. The fast general sorts are O(n log n); bubble sort is O(n²) and only for learning.

## Mistakes

- Calling the function again without a base case for 0 or 1 items: the stack overflows.
- Using `result[i] > result[i + 1]` up to the last index: the neighbour is `undefined`.
- Forgetting that `sort()` in real code sorts as text by default. Pass `(a, b) => a - b`.

## Follow-ups

### How does quick sort work?

Pick one item, the pivot. Put smaller items left, bigger ones right, and do the same with both sides. O(n log n) on average, O(n²) when the pivots are bad.

### What does "stable" mean, and is JavaScript's sort stable?

Equal items keep their order. Yes, since ES2019 the standard requires `sort()` to be stable. Merge sort is stable because of the `<=`.
