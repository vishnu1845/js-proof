## Problem

Write `rotate(numbers, k)`: move the last `k` items to the front. Change the array itself and return it.

## Examples

- `rotate([1, 2, 3, 4, 5], 2)` → `[4, 5, 1, 2, 3]`
- `rotate([1, 2, 3], 4)` → `[3, 1, 2]`: after 3 steps it is back where it was, so 4 is the same as 1

## Ask first

- **Left or right?** Here right.
- **Can k be bigger than the length?** Yes.
- **In place?** Yes, that is the hard part.

## Hints

1. First make `k` smaller: `k % numbers.length`.
2. The short way: take the last k items with `splice(-k)` and put them in front with `unshift`.
3. In place with O(1) memory: reverse everything, then reverse the first k items, then the rest.

## Starter

```js
function rotate(numbers, k) {
  // Your code here

  return numbers;
}

console.log(rotate([1, 2, 3, 4, 5], 2)); // [4, 5, 1, 2, 3]
```

## Tests

```js
test('moves the last k items to the front', () =>
  expect(rotate([1, 2, 3, 4, 5], 2)).toEqual([4, 5, 1, 2, 3]));
test('k bigger than the length', () => expect(rotate([1, 2, 3], 4)).toEqual([3, 1, 2]));
test('k is 0', () => expect(rotate([1, 2, 3], 0)).toEqual([1, 2, 3]));
test('k is the length', () => expect(rotate([1, 2, 3], 3)).toEqual([1, 2, 3]));
test('changes the same array', () => {
  const numbers = [1, 2, 3];
  expect(rotate(numbers, 1)).toBe(numbers);
});
test('an empty array', () => expect(rotate([], 3)).toEqual([]));
```

## Approach: splice and unshift

Time O(n), space O(k)

Cut the last k items off and put them in front. The special case: `splice(-0)` would cut everything.

```js
function rotate(numbers, k) {
  const steps = k % numbers.length;
  if (steps) numbers.unshift(...numbers.splice(-steps));
  return numbers;
}
```

## Approach: Three reversals

Time O(n), space O(1)

Reversing everything brings the last items to the front, but backwards. Reverse both parts again and they are in order.

```js
function rotate(numbers, k) {
  const steps = k % numbers.length;

  function reverse(left, right) {
    while (left < right) {
      [numbers[left], numbers[right]] = [numbers[right], numbers[left]];
      left++;
      right--;
    }
  }

  reverse(0, numbers.length - 1);
  reverse(0, steps - 1);
  reverse(steps, numbers.length - 1);
  return numbers;
}
```

## Watch

```js
rotate([1, 2, 3, 4, 5], 2);
```

## Remember

Wrap-around means `%`. And reversing the whole, then the parts, moves a block without extra memory. The same trick reverses the words of a sentence.

## Mistakes

- Skipping `k % length`: the code fails or does too many rounds when k is big.
- `numbers = [...]` inside the function: that only changes the local variable, not the array of the caller.
- Rotating one step k times with `unshift(pop())`. It works, but it is O(n × k).

## Follow-ups

### Rotate to the left instead.

Rotating left by k is rotating right by `length - k`.

### Reverse the order of the words in a sentence.

`text.trim().split(/\s+/).reverse().join(' ')`. In place, on an array of characters: reverse all, then reverse each word.
