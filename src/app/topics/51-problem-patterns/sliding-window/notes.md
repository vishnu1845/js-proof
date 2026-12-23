## Definition

A **window** is a connected part of a list or text. You move it over the data and **update** the result, instead of calculating each part again.

Look for the words "longest", "shortest" or "biggest" together with "part of" (subarray, substring).

## Example

```js run
function bestSum(numbers, size) {
  let sum = 0;
  let best = -Infinity;
  for (let right = 0; right < numbers.length; right++) {
    sum += numbers[right]; // a new one comes in
    if (right >= size) sum -= numbers[right - size]; // the oldest one goes out
    if (right >= size - 1) best = Math.max(best, sum);
  }
  return best;
}

console.log(bestSum([2, 1, 5, 1, 3, 2], 3)); // 5 + 1 + 3
```

```output
9
```

## How it works

**Fixed size:** as above. One in, one out.

**Flexible size:** the window grows to the right. If it breaks the rule, it shrinks from the left until it's fine again:

```js
let left = 0;
for (let right = 0; right < list.length; right++) {
  // 1. take list[right] in
  while (/* the window breaks the rule */) {
    // 2. take list[left] out
    left++;
  }
  // 3. the window is valid: update the best
}
```

```js run
function longestUnique(text) {
  const inside = new Set();
  let left = 0;
  let best = 0;
  for (let right = 0; right < text.length; right++) {
    while (inside.has(text[right])) inside.delete(text[left++]);
    inside.add(text[right]);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

console.log(longestUnique('abcabcbb'), longestUnique('bbbb'));
```

```output
3 1
```

**Two loops, but still O(n)?** Yes. `left` only moves forward, too. So each item comes in once and goes out once: at most 2n steps.

## Key points

- **The size of the window** is `right - left + 1`.
- **Longest:** update after shrinking. **Shortest:** update while shrinking.
- **With negative numbers** the flexible window doesn't work for sums. Use the running sum with a `Map`.
- **Problems with this pattern:** [Longest Substring Without Repeating Characters](/problems/longest-unique-substring).

## Remember

- In on the right, out on the left.
- Two pointers that only go forward → O(n).
