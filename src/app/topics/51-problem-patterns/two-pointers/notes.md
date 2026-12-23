## Definition

Two indexes move through the data, instead of two loops inside each other. Either **from both ends to the middle**, or **one fast and one slow** in the same direction.

So O(n²) becomes O(n), with O(1) memory.

## Example

```js run
function isPalindrome(text) {
  let left = 0;
  let right = text.length - 1;
  while (left < right) {
    if (text[left] !== text[right]) return false;
    left++;
    right--;
  }
  return true;
}

console.log(isPalindrome('racecar'), isPalindrome('ramen'));
```

```output
true false
```

## How it works

**From both ends: for sorted lists and mirrors.** Which pointer moves? The one that can improve the result:

```js run
function pairWithSum(sorted, target) {
  let left = 0;
  let right = sorted.length - 1;
  while (left < right) {
    const sum = sorted[left] + sorted[right];
    if (sum === target) return [sorted[left], sorted[right]];
    if (sum < target)
      left++; // too small: take a bigger number
    else right--; // too big: take a smaller one
  }
  return null;
}

console.log(pairWithSum([1, 3, 4, 6, 9], 10));
```

```output
[1, 9]
```

Why don't we miss a pair? If the sum is too small, the left number is too small even with the **biggest** partner. So we can forget it.

**Fast and slow: to change a list in place.** The fast one reads, the slow one writes:

```js run
function removeZeros(list) {
  let write = 0;
  for (let read = 0; read < list.length; read++) {
    if (list[read] !== 0) list[write++] = list[read];
  }
  list.length = write;
  return list;
}

console.log(removeZeros([0, 5, 0, 7, 8]));
```

```output
[5, 7, 8]
```

## Key points

- **From both ends only works for sorted data** (or mirrors). Not sorted? Sort it first: O(n log n), or use a `Map`.
- **`while (left < right)`:** with `<=` an item could be paired with itself.
- **Problems with this pattern:** [Valid Palindrome](/problems/valid-palindrome), [Move Zeroes](/problems/move-zeroes), [Merge Sorted Arrays](/problems/merge-sorted-arrays).

## Remember

- Sorted + pair → from both ends.
- In place → read and write pointer.
