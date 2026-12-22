## Problem

Write `secondLargest(numbers)`: it returns the second largest different value. If there is none, return `null`.

## Examples

- `secondLargest([10, 5, 8, 20])` → `10`
- `secondLargest([20, 20, 8])` → `8`: 20 counts once
- `secondLargest([7, 7])` → `null`: there is only one value

## Ask first

- **Do equal numbers count twice?** Here no: we want different values.
- **What do I return if there is no second value?** Here `null`.
- **Can numbers be negative?** Yes.

## Hints

1. The short way: remove duplicates with a `Set`, sort from big to small, take index 1.
2. One pass is enough. Keep two variables: `largest` and `second`.
3. When you find a new largest, the old largest becomes the second.

## Starter

```js
function secondLargest(numbers) {
  // Your code here
}

console.log(secondLargest([10, 5, 8, 20])); // 10
```

## Tests

```js
test('finds the second largest', () => expect(secondLargest([10, 5, 8, 20])).toBe(10));
test('ignores duplicates of the largest', () => expect(secondLargest([20, 20, 8])).toBe(8));
test('the largest can come first', () => expect(secondLargest([9, 1, 4])).toBe(4));
test('works with negative numbers', () => expect(secondLargest([-5, -1, -3])).toBe(-3));
test('returns null when there is no second value', () => {
  expect(secondLargest([7, 7])).toBeNull();
  expect(secondLargest([])).toBeNull();
});
test('does not change the input', () => {
  const numbers = [3, 1, 2];
  secondLargest(numbers);
  expect(numbers).toEqual([3, 1, 2]);
});
```

## Approach: Sort

Time O(n log n), space O(n)

A `Set` removes duplicates, spread makes a new array, so the input stays as it was. Then sort and take the second.

```js
function secondLargest(numbers) {
  const sorted = [...new Set(numbers)].sort((a, b) => b - a);
  return sorted[1] ?? null;
}
```

## Approach: One pass

Time O(n), space O(1)

Keep the best two so far. A bigger number pushes the old largest down to second place. A number between the two replaces only the second.

```js
function secondLargest(numbers) {
  let largest = -Infinity;
  let second = -Infinity;

  for (const number of numbers) {
    if (number > largest) {
      second = largest;
      largest = number;
    } else if (number > second && number < largest) {
      second = number;
    }
  }

  return second === -Infinity ? null : second;
}
```

## Watch

```js
secondLargest([10, 5, 20, 8, 20]);
```

## Remember

"Largest", "smallest", "second best": keep the best so far in a variable and update it in one pass. No sorting needed.

## Mistakes

- `numbers.sort()` without a compare function: it sorts as text, so 10 comes before 5.
- Sorting the input itself. `sort()` changes the array of the caller.
- Starting `largest` at 0: every negative list then gives a wrong answer.

## Follow-ups

### Now find the k-th largest.

Sorting is fine for small lists: O(n log n). For huge lists keep a small list (or heap) of only the best k values.

### Why not Math.max twice?

It works: find the max, filter it out, take the max again. It is O(n) too, but it reads the list three times, and `Math.max(...numbers)` can throw a RangeError for very long arrays.
