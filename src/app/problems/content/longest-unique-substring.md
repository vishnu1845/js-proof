## Problem

Write `longestUnique(text)`: return the length of the longest substring that has no repeated character. A substring is a part of the text without gaps.

## Examples

- `longestUnique('abcabcbb')` → `3`: 'abc'
- `longestUnique('bbbbb')` → `1`: 'b'
- `longestUnique('pwwkew')` → `3`: 'wke'. 'pwke' has a gap, so it doesn't count

## Ask first

- **The length or the substring itself?** Here the length.
- **Which characters can appear?** Any.

## Hints

1. The simple way: start at every index and go right until a character repeats.
2. Think of a window from `left` to `right`. It must never hold a character twice.
3. When the new character is already in the window, move `left` until it isn't. A `Set` holds what's in the window.

## Starter

```js
function longestUnique(text) {
  // Your code here
}

console.log(longestUnique('abcabcbb')); // 3
```

## Tests

```js
test('finds the longest part', () => expect(longestUnique('abcabcbb')).toBe(3));
test('all the same', () => expect(longestUnique('bbbbb')).toBe(1));
test('the best part is in the middle', () => expect(longestUnique('pwwkew')).toBe(3));
test('a repeat from outside the window is fine', () => expect(longestUnique('abba')).toBe(2));
test('all different', () => expect(longestUnique('goku')).toBe(4));
test('an empty text', () => expect(longestUnique('')).toBe(0));
```

## Approach: Start at every index

Time O(n²), space O(n)

From each start go right and collect characters in a Set until one repeats. It reads the same characters again and again.

```js
function longestUnique(text) {
  let best = 0;

  for (let start = 0; start < text.length; start++) {
    const seen = new Set();
    for (let end = start; end < text.length && !seen.has(text[end]); end++) {
      seen.add(text[end]);
      best = Math.max(best, seen.size);
    }
  }

  return best;
}
```

## Approach: Sliding window

Time O(n), space O(n)

Keep one window with no repeats. `right` adds a character. If it is already inside, `left` lets characters go until it isn't. Each character enters once and leaves once, so it is O(n) even with a loop in a loop.

```js
function longestUnique(text) {
  const inside = new Set();
  let left = 0;
  let best = 0;

  for (let right = 0; right < text.length; right++) {
    while (inside.has(text[right])) {
      inside.delete(text[left]);
      left++;
    }
    inside.add(text[right]);
    best = Math.max(best, right - left + 1);
  }

  return best;
}
```

## Watch

```js
longestUnique('pwwkew');
```

## Remember

"Longest" or "shortest" part without gaps, with a rule: use a sliding window. `right` makes it bigger, `left` makes it smaller when the rule breaks.

## Mistakes

- Clearing the whole Set on a repeat: `'dvdf'` then gives 2 instead of 3.
- Getting the size wrong: the window has `right - left + 1` characters.
- Saying it is O(n²) because of the inner `while`. `left` only moves forward, at most n steps in total.

## Follow-ups

### Can left jump instead of walking?

Yes. Keep a Map of character → last index, and set `left = Math.max(left, lastIndex + 1)`. The `Math.max` stops it from going back.

### The biggest sum of k neighbours?

A window with a fixed size: add the new number, take away the one that leaves, keep the biggest sum.
