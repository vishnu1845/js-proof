## Problem

Write `flatten(list)` without `flat()`: return a new array where all nested arrays are opened, however deep they are.

## Examples

- `flatten([1, [2, [3, [4]]]])` → `[1, 2, 3, 4]`
- `flatten(['a', [], ['b']])` → `['a', 'b']`

## Ask first

- **How deep?** All levels. `flat()` opens only one level by default.
- **May I use recursion?** Yes first, then often "and without it?".

## Hints

1. For each item there are two cases: it is an array, or it isn't. `Array.isArray(item)` tells you.
2. Not an array: push it. An array: flatten it and push all its items.
3. Without recursion: keep your own stack of items that still need work.

## Starter

```js
function flatten(list) {
  // Your code here
}

console.log(flatten([1, [2, [3, [4]]]])); // [1, 2, 3, 4]
```

## Tests

```js
test('opens all levels', () => expect(flatten([1, [2, [3, [4]]]])).toEqual([1, 2, 3, 4]));
test('keeps the order', () => expect(flatten([[1, 2], 3, [[4], 5]])).toEqual([1, 2, 3, 4, 5]));
test('empty arrays disappear', () => expect(flatten(['a', [], ['b']])).toEqual(['a', 'b']));
test('strings and objects stay as they are', () =>
  expect(flatten(['ab', [{ id: 1 }], [null]])).toEqual(['ab', { id: 1 }, null]));
test('does not change the input', () => {
  const input = [1, [2, [3]]];
  flatten(input);
  expect(input).toEqual([1, [2, [3]]]);
});
```

## Approach: Recursion

Time O(n), space O(n)

When an item is an array, solve the same problem for it and add the result. `n` counts all items on all levels.

```js
function flatten(list) {
  const result = [];

  for (const item of list) {
    if (Array.isArray(item)) result.push(...flatten(item));
    else result.push(item);
  }

  return result;
}
```

## Approach: Your own stack

Time O(n), space O(n)

Take the last item off the stack. If it is an array, put its items back on the stack. If not, it is part of the answer. Items come out from the end, so reverse once at the end. Very deep nesting can't overflow the call stack here.

```js
function flatten(list) {
  const stack = [...list];
  const result = [];

  while (stack.length > 0) {
    const item = stack.pop();
    if (Array.isArray(item)) stack.push(...item);
    else result.push(item);
  }

  return result.reverse();
}
```

## Watch

```js
flatten([1, [2, [3]], 4]);
```

## Remember

Nested data and "however deep" mean recursion: handle one item, call yourself for the nested part. Any recursion can be rewritten with your own stack.

## Mistakes

- Calling `flatten(item)` and ignoring what it returns.
- `result.push(flatten(item))` without spread: you add an array instead of its items.
- Checking with `typeof item === 'object'`: that is also true for `null` and plain objects.

## Follow-ups

### Add a depth, like flat(depth).

`flatten(list, depth = 1)`: open an array only when `depth > 0`, and pass `depth - 1` down.

### Flatten an object: { a: { b: 1 } } to { 'a.b': 1 }.

Same recursion with a path. For each key build `path ? path + '.' + key : key`. If the value is a plain object, go deeper, else save it.
