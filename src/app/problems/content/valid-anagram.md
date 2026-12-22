## Problem

Two words are anagrams when they use exactly the same letters, the same number of times. Write `isAnagram(a, b)` and return `true` or `false`.

## Examples

- `isAnagram('listen', 'silent')` → `true`
- `isAnagram('hello', 'world')` → `false`
- `isAnagram('aab', 'abb')` → `false`: same letters, but not the same number of times

## Ask first

- **Does case matter?** Here the words are lower case.
- **Can there be spaces?** Not here. If yes, ask if they count.

## Hints

1. Different lengths can never be anagrams. Check that first.
2. The short way: sort the letters of both words and compare.
3. The faster way: count each letter of `a`, then take the letters of `b` away.

## Starter

```js
function isAnagram(a, b) {
  // Your code here
}

console.log(isAnagram('listen', 'silent')); // true
```

## Tests

```js
test('finds an anagram', () => expect(isAnagram('listen', 'silent')).toBe(true));
test('different letters', () => expect(isAnagram('hello', 'world')).toBe(false));
test('counts how often a letter appears', () => expect(isAnagram('aab', 'abb')).toBe(false));
test('different lengths', () => expect(isAnagram('goku', 'gokuu')).toBe(false));
test('two empty words', () => expect(isAnagram('', '')).toBe(true));
```

## Approach: Sort both

Time O(n log n), space O(n)

Sorted, two anagrams become the same word.

```js
function isAnagram(a, b) {
  const sorted = (word) => [...word].sort().join('');
  return sorted(a) === sorted(b);
}
```

## Approach: Count the letters

Time O(n), space O(k)

Count every letter of `a` in a Map. Then walk through `b` and use the letters up. A letter that is missing or used up means no. `k` is the number of different letters.

```js
function isAnagram(a, b) {
  if (a.length !== b.length) return false;

  const counts = new Map();
  for (const letter of a) {
    counts.set(letter, (counts.get(letter) ?? 0) + 1);
  }

  for (const letter of b) {
    if (!counts.get(letter)) return false;
    counts.set(letter, counts.get(letter) - 1);
  }

  return true;
}
```

## Watch

```js
isAnagram('naan', 'anna');
```

## Remember

"Same letters", "how many times", "appears twice": count with a Map. `map.set(x, (map.get(x) ?? 0) + 1)` is the line to know by heart.

## Mistakes

- Comparing `Set`s of letters: `'aab'` and `'abb'` have the same Set.
- Skipping the length check: `isAnagram('ab', 'a')` then returns `true`.
- Comparing two arrays with `===`. That compares references, so join them first.

## Follow-ups

### Group a list of words by anagram.

Use the sorted letters as a key: `Object.groupBy(words, (word) => [...word].sort().join(''))`, then take the values.

### What if the words can hold emoji?

`a[i]` can cut an emoji in half. `for...of` and spread go character by character, so they are safe here.
