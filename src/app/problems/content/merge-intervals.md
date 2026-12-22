## Problem

An interval is `[start, end]`. Write `mergeIntervals(intervals)`: join all intervals that overlap and return the result, sorted by start.

## Examples

- `mergeIntervals([[1, 3], [2, 6], [8, 10]])` → `[[1, 6], [8, 10]]`: 1–3 and 2–6 overlap
- `mergeIntervals([[1, 4], [4, 5]])` → `[[1, 5]]`: touching counts as overlapping
- `mergeIntervals([[1, 10], [2, 3]])` → `[[1, 10]]`: one can be inside another

## Ask first

- **Are they sorted?** No.
- **Do touching intervals count?** Here yes.

## Hints

1. Sort by start. After that, an interval can only overlap with the one before it.
2. Compare with the last interval in the result: does the new one start before that one ends?
3. If yes, make the last one longer with `Math.max` of both ends. If no, add the new one.

## Starter

```js
function mergeIntervals(intervals) {
  // Your code here
}

console.log(
  mergeIntervals([
    [1, 3],
    [2, 6],
    [8, 10],
  ]),
); // [[1, 6], [8, 10]]
```

## Tests

```js
test('joins overlapping intervals', () =>
  expect(
    mergeIntervals([
      [1, 3],
      [2, 6],
      [8, 10],
    ]),
  ).toEqual([
    [1, 6],
    [8, 10],
  ]));
test('touching counts', () =>
  expect(
    mergeIntervals([
      [1, 4],
      [4, 5],
    ]),
  ).toEqual([[1, 5]]));
test('one inside another', () =>
  expect(
    mergeIntervals([
      [1, 10],
      [2, 3],
    ]),
  ).toEqual([[1, 10]]));
test('the input is not sorted', () =>
  expect(
    mergeIntervals([
      [8, 10],
      [1, 3],
      [2, 4],
    ]),
  ).toEqual([
    [1, 4],
    [8, 10],
  ]));
test('does not change the input', () => {
  const input = [
    [2, 6],
    [1, 3],
  ];
  mergeIntervals(input);
  expect(input).toEqual([
    [2, 6],
    [1, 3],
  ]);
});
test('an empty list', () => expect(mergeIntervals([])).toEqual([]));
```

## Approach: Sort, then join

Time O(n log n), space O(n)

Sorting by start puts everything that can overlap next to each other. Then one pass is enough: make the last interval longer, or start a new one. The sort is the slow part.

```js
function mergeIntervals(intervals) {
  const sorted = intervals.toSorted((a, b) => a[0] - b[0]);
  const result = [];

  for (const [start, end] of sorted) {
    const last = result.at(-1);
    if (last && start <= last[1]) {
      last[1] = Math.max(last[1], end);
    } else {
      result.push([start, end]);
    }
  }

  return result;
}
```

## Watch

```js
mergeIntervals([
  [8, 10],
  [1, 3],
  [2, 6],
]);
```

## Remember

When the order of the input doesn't matter for the answer, sort first. Many hard-looking problems become one simple pass.

## Mistakes

- Setting `last[1] = end` without `Math.max`: `[1, 10]` and `[2, 3]` then become `[1, 3]`.
- Pushing the original interval and changing it later: that changes the input of the caller.
- Comparing only neighbours of the input instead of the last interval of the result.

## Follow-ups

### Can a person attend all meetings?

Sort by start and check that no meeting starts before the one before it ends.

### How many rooms are needed?

Sort the starts and the ends separately. Walk through the starts: if a meeting has ended, reuse its room, else add one.
