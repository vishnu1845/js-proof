## Problem

Write `myReduce(list, callback, initialValue)` without `reduce()`. It works like `list.reduce(callback, initialValue)`, also when no initial value is given.

## Examples

- `myReduce([1, 2, 3], (sum, n) => sum + n, 10)` → `16`
- `myReduce([1, 2, 3], (sum, n) => sum + n)` → `6`: the first item becomes the start value
- `myReduce(['a', 'b'], (text, item, i) => text + item + i, '')` → `'a0b1'`

## Ask first

- **What if the list is empty and there is no initial value?** The real one throws a `TypeError`. So should yours.
- **On `Array.prototype`, or a normal function?** Here a normal function. It is safer than changing a built-in.

## Hints

1. Keep one variable, the accumulator. Replace it with what the callback returns.
2. The callback gets four arguments: accumulator, item, index, the whole list.
3. Was a third argument passed? `arguments.length < 3` tells you. Checking for `undefined` is not the same.

## Starter

```js
function myReduce(list, callback, initialValue) {
  // Your code here
}

console.log(myReduce([1, 2, 3], (sum, n) => sum + n, 10)); // 16
```

## Tests

```js
const add = (a, b) => a + b;
test('with an initial value', () => expect(myReduce([1, 2, 3], add, 10)).toBe(16));
test('without one, the first item is the start', () => expect(myReduce([1, 2, 3], add)).toBe(6));
test('passes index and list', () => {
  const list = ['a', 'b'];
  const calls = [];
  myReduce(list, (acc, item, i, all) => (calls.push([item, i, all === list]), acc), 0);
  expect(calls).toEqual([
    ['a', 0, true],
    ['b', 1, true],
  ]);
});
test('without a start value the callback begins at index 1', () => {
  const indexes = [];
  myReduce([5, 6, 7], (acc, item, i) => (indexes.push(i), acc));
  expect(indexes).toEqual([1, 2]);
});
test('an empty list with a start value', () => expect(myReduce([], add, 0)).toBe(0));
test('an empty list without one throws', () => expect(() => myReduce([], add)).toThrow(TypeError));
test('undefined is a real start value', () =>
  expect(myReduce([1], (acc) => String(acc), undefined)).toBe('undefined'));
```

## Approach: A loop and an accumulator

Time O(n), space O(1)

Decide first where to start: with the given value at index 0, or with the first item at index 1. After that it is a plain loop.

```js
function myReduce(list, callback, initialValue) {
  let start = 0;
  let result = initialValue;

  if (arguments.length < 3) {
    if (list.length === 0) {
      throw new TypeError('Reduce of empty array with no initial value');
    }
    result = list[0];
    start = 1;
  }

  for (let i = start; i < list.length; i++) {
    result = callback(result, list[i], i, list);
  }

  return result;
}
```

## Watch

```js
myReduce([3, 1, 4], (sum, n) => sum + n);
```

## Remember

reduce is a loop with one variable that is carried along. The special case is a missing start value: the first item is used, and an empty list throws.

## Mistakes

- Skipping the case without an initial value. It is what the interviewer waits for.
- `initialValue === undefined` as the check: someone can pass `undefined` on purpose.
- Forgetting to return inside your callback when you use reduce: the accumulator becomes `undefined`.

## Follow-ups

### Write map and filter the same way.

map: push `callback(list[i], i, list)` into a new array. filter: push the item when the callback returns something truthy.

### Does the real reduce call the callback for holes?

No. In `[1, , 3]` the empty place is skipped. Add `if (i in list)` to the loop to match it.
