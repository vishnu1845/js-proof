## Problem

`a` and `b` are both sorted from small to big. Write `mergeSorted(a, b)`: return one new sorted array with all items.

## Examples

- `mergeSorted([1, 4, 7], [2, 3, 9])` → `[1, 2, 3, 4, 7, 9]`
- `mergeSorted([], [1, 2])` → `[1, 2]`

## Ask first

- **New array, or into the first one?** Here a new array.
- **Do I keep duplicates?** Yes.

## Hints

1. You could join and sort, but the arrays are already sorted. Use that.
2. Put one pointer at the start of each array. The smaller of the two items comes next.
3. When one array is used up, add everything that is left of the other.

## Starter

```js
function mergeSorted(a, b) {
  // Your code here
}

console.log(mergeSorted([1, 4, 7], [2, 3, 9])); // [1, 2, 3, 4, 7, 9]
```

## Tests

```js
test('merges in order', () =>
  expect(mergeSorted([1, 4, 7], [2, 3, 9])).toEqual([1, 2, 3, 4, 7, 9]));
test('different lengths', () => expect(mergeSorted([5], [1, 2, 3, 10])).toEqual([1, 2, 3, 5, 10]));
test('one is empty', () => {
  expect(mergeSorted([], [1, 2])).toEqual([1, 2]);
  expect(mergeSorted([1, 2], [])).toEqual([1, 2]);
});
test('keeps duplicates', () => expect(mergeSorted([1, 2], [2, 3])).toEqual([1, 2, 2, 3]));
test('does not change the inputs', () => {
  const a = [1, 3];
  const b = [2];
  mergeSorted(a, b);
  expect([a, b]).toEqual([[1, 3], [2]]);
});
```

## Approach: Join and sort

Time O(n log n), space O(n)

One line, but it throws away the fact that both arrays are sorted. `n` is the number of items in both.

```js
function mergeSorted(a, b) {
  return [...a, ...b].sort((x, y) => x - y);
}
```

## Approach: Two pointers

Time O(n), space O(n)

Compare the first unused item of each array and take the smaller one. When one array runs out, the rest of the other is already in order.

```js
function mergeSorted(a, b) {
  const result = [];
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i]);
      i++;
    } else {
      result.push(b[j]);
      j++;
    }
  }

  return [...result, ...a.slice(i), ...b.slice(j)];
}
```

## Watch

```js
mergeSorted([1, 4, 7], [2, 3, 9]);
```

## Remember

Two sorted lists: one pointer in each, always take the smaller. This is the "merge" of merge sort.

## Mistakes

- Forgetting the rest after the loop: one array always has items left.
- Using `shift()` to take items. It moves every other item, and it changes the input.
- `sort()` without `(x, y) => x - y`: it sorts as text, so 10 comes before 2.

## Follow-ups

### Merge b into a, which has empty places at the end.

Work from the end: put the bigger item at the last free place and walk left. That way nothing is overwritten.

### Merge k sorted lists.

Merge them in pairs, then the results in pairs, and so on: O(n log k).
