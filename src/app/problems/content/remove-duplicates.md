## Problem

Write `removeDuplicates(values)`. Return a new array with every value once, in the order of its first appearance.

## Examples

- `removeDuplicates([3, 1, 3, 2, 1])` → `[3, 1, 2]`
- `removeDuplicates(['Naruto', 'Naruto'])` → `['Naruto']`
- `removeDuplicates([1, '1'])` → `[1, '1']`: a number and a string are different values

## Ask first

- **Does the order matter?** Here yes: the first appearance wins.
- **New array or in place?** Here a new one, and the input stays as it is.
- **Can the values be objects?** Not here. Two objects are never equal, so they need a key like `id`.

## Hints

1. Build a second array and add only what isn't in it yet.
2. `includes` searches the whole result each time. Which structure can answer "have I seen this?" in one step?
3. A `Set` keeps each value once and remembers the order.

## Starter

```js
function removeDuplicates(values) {
  // Your code here
}

console.log(removeDuplicates([3, 1, 3, 2, 1])); // [3, 1, 2]
```

## Tests

```js
test('keeps the first of each value', () =>
  expect(removeDuplicates([3, 1, 3, 2, 1])).toEqual([3, 1, 2]));
test('does not mix up 1 and "1"', () => expect(removeDuplicates([1, '1', 1])).toEqual([1, '1']));
test('works with falsy values', () =>
  expect(removeDuplicates([0, false, 0, '', null, false])).toEqual([0, false, '', null]));
test('works with NaN', () => expect(removeDuplicates([NaN, NaN]).length).toBe(1));
test('an empty array', () => expect(removeDuplicates([])).toEqual([]));
test('does not change the input', () => {
  const input = [1, 1];
  removeDuplicates(input);
  expect(input).toEqual([1, 1]);
});
```

## Approach: Look before you add

Time O(n²), space O(n)

Add a value only if the result doesn't have it yet. Easy to read, but `includes` walks through the result for every value.

```js
function removeDuplicates(values) {
  const result = [];

  for (const value of values) {
    if (!result.includes(value)) result.push(value);
  }

  return result;
}
```

## Approach: Remember in a Set

Time O(n), space O(n)

A Set answers "have I seen this?" in one step. In real code this is one line, `[...new Set(values)]`, because a Set keeps the order of adding. Say the short version, and be ready to write the loop.

```js
function removeDuplicates(values) {
  const seen = new Set();
  const result = [];

  for (const value of values) {
    if (seen.has(value)) continue;
    seen.add(value);
    result.push(value);
  }

  return result;
}
```

## Watch

```js
removeDuplicates([3, 1, 3, 2, 1]);
```

## Remember

"Unique", "distinct", "seen before": use a Set.

## Mistakes

- Using an object as the memory: its keys are strings, so `1` and `'1'` become the same.
- Using `indexOf`: it never finds `NaN`. `includes` and `Set` do.
- Expecting a Set to remove equal objects. It compares references, not content.

## Follow-ups

### Remove duplicates from an array of users, by id.

Put them in a Map: `[...new Map(users.map((user) => [user.id, user])).values()]`. The last user with an id wins. To keep the first one, check `has` before you set.

### The array is sorted, and you may not use extra memory.

Two pointers: one reads, one writes. Write a value only when it is different from the last written one.
