## Problem

A palindrome reads the same forwards and backwards. Write `isPalindrome(text)`: ignore upper and lower case, spaces and punctuation, and return `true` or `false`.

## Examples

- `isPalindrome('level')` → `true`
- `isPalindrome('A man, a plan, a canal: Panama')` → `true`: only letters and digits count
- `isPalindrome('Naruto')` → `false`

## Ask first

- **Do case, spaces and punctuation count?** Here no.
- **What about an empty text?** It is a palindrome: nothing is different.

## Hints

1. Clean the text first: `text.toLowerCase().replace(/[^a-z0-9]/g, '')`.
2. The short way: compare the clean text with its reverse.
3. The better way: one pointer at each end. Compare, then move both one step inwards.

## Starter

```js
function isPalindrome(text) {
  // Your code here
}

console.log(isPalindrome('level')); // true
```

## Tests

```js
test('a simple palindrome', () => expect(isPalindrome('level')).toBe(true));
test('not a palindrome', () => expect(isPalindrome('Naruto')).toBe(false));
test('ignores case, spaces and punctuation', () =>
  expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true));
test('works for an even length', () => expect(isPalindrome('abba')).toBe(true));
test('digits count', () => expect(isPalindrome('1a2')).toBe(false));
test('an empty text is a palindrome', () => expect(isPalindrome('')).toBe(true));
```

## Approach: Reverse and compare

Time O(n), space O(n)

Clean the text, build its reverse, compare the two. Clear and short, but it makes a full second copy.

```js
function isPalindrome(text) {
  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === [...clean].reverse().join('');
}
```

## Approach: Two pointers

Time O(n), space O(n)

Start at both ends and walk to the middle. The first pair that differs gives the answer, so it can stop early and needs no reversed copy. The clean text is the only extra memory.

```js
function isPalindrome(text) {
  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0;
  let right = clean.length - 1;

  while (left < right) {
    if (clean[left] !== clean[right]) return false;
    left++;
    right--;
  }

  return true;
}
```

## Watch

```js
isPalindrome('Race car');
```

## Remember

When you compare a list with itself from both ends, use two pointers: `left` at the start, `right` at the end, move inwards while `left < right`.

## Mistakes

- Forgetting to clean the text, so `'Level'` fails because of the capital L.
- Calling `.reverse()` on a string. Strings don't have it; spread into an array first.
- Looping over the whole text. After the middle you compare the same pairs again.

## Follow-ups

### Can you do it with O(1) extra space?

Yes. Don't build the clean text. Let each pointer skip characters that are not letters or digits, and compare lower case versions on the way.

### What if you may delete one character?

At the first difference, try both: skip the left one or skip the right one. If either rest is a palindrome, return `true`.
