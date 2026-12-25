## Problem

Write `productExceptSelf(numbers)`. For each position, return the product of all the other numbers. You may not use division.

## Examples

- `productExceptSelf([1, 2, 3, 4])` → `[24, 12, 8, 6]`: 24 is 2 × 3 × 4
- `productExceptSelf([2, 5])` → `[5, 2]`
- `productExceptSelf([0, 4, 3])` → `[12, 0, 0]`: only the first one leaves the 0 out

## Ask first

- **Why no division?** A 0 in the list would break it, and it is the point of the task.
- **How short can the list be?** Here at least two numbers.

## Hints

1. The simple way: for each position, multiply all the others with a second loop.
2. The others are the numbers on the left and the numbers on the right.
3. Walk from the left and keep the product so far. Then walk from the right and do the same.

## Starter

```js
function productExceptSelf(numbers) {
  // Your code here
}

console.log(productExceptSelf([1, 2, 3, 4])); // [24, 12, 8, 6]
```

## Tests

```js
test('four numbers', () => expect(productExceptSelf([1, 2, 3, 4])).toEqual([24, 12, 8, 6]));
test('two numbers', () => expect(productExceptSelf([2, 5])).toEqual([5, 2]));
test('one zero', () => expect(productExceptSelf([0, 4, 3])).toEqual([12, 0, 0]));
test('two zeros', () => expect(productExceptSelf([0, 4, 0])).toEqual([0, 0, 0]));
test('negative numbers', () => expect(productExceptSelf([-1, 2, -3])).toEqual([-6, 3, -2]));
test('does not change the input', () => {
  const input = [1, 2, 3];
  productExceptSelf(input);
  expect(input).toEqual([1, 2, 3]);
});
```

## Approach: Multiply all the others

Time O(n²), space O(1)

Two loops: for each position go through the whole list and skip the position itself. Most of the work is done again and again.

```js
function productExceptSelf(numbers) {
  const result = [];

  for (let i = 0; i < numbers.length; i++) {
    let product = 1;
    for (let j = 0; j < numbers.length; j++) {
      if (j !== i) product *= numbers[j];
    }
    result.push(product);
  }

  return result;
}
```

## Approach: Left part times right part

Time O(n), space O(1)

First walk: save the product of everything on the left. Second walk, from the end: multiply it with the product of everything on the right. The result array doesn't count as extra space.

```js
function productExceptSelf(numbers) {
  const result = [];

  let left = 1;
  for (let i = 0; i < numbers.length; i++) {
    result[i] = left;
    left *= numbers[i];
  }

  let right = 1;
  for (let i = numbers.length - 1; i >= 0; i--) {
    result[i] *= right;
    right *= numbers[i];
  }

  return result;
}
```

## Watch

```js
productExceptSelf([1, 2, 3, 4]);
```

## Remember

"Everything except this one" is the left part combined with the right part. Two walks replace the inner loop.

## Mistakes

- Dividing the total product by each number: a single 0 gives `0 / 0`, which is `NaN`.
- Updating `left` before saving it: then the number itself is in its own product.

## Follow-ups

### And with division allowed?

Count the zeros. None: total divided by the number. One: everything is 0 except at the zero. Two or more: all 0.

### Where else does this idea help?

Prefix sums: save the sum of everything before each position, and the sum of any range is one subtraction.
