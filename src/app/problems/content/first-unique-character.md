## Problem

Write `firstUnique(text)`: it returns the first character that appears exactly once. If there is none, return `null`.

## Examples

- `firstUnique('swiss')` → `'w'`: s appears three times, w once
- `firstUnique('level')` → `'v'`
- `firstUnique('aabb')` → `null`

## Ask first

- **Return the character or its index?** Here the character. LeetCode asks for the index.
- **Are `A` and `a` the same?** Here they are different.

## Hints

1. For one character: is its first position also its last position?
2. That searches the text again for every character. Count them all first instead.
3. Go through the text a second time, in order. The first with a count of 1 wins.

## Starter

```js
function firstUnique(text) {
  // Your code here
}

console.log(firstUnique('swiss')); // 'w'
```

## Tests

```js
test('finds the first unique character', () => expect(firstUnique('swiss')).toBe('w'));
test('it can be in the middle', () => expect(firstUnique('level')).toBe('v'));
test('returns null when all repeat', () => expect(firstUnique('aabb')).toBeNull());
test('repeats can be far apart', () => expect(firstUnique('abca')).toBe('b'));
test('works for an empty text', () => expect(firstUnique('')).toBeNull());
```

## Approach: indexOf and lastIndexOf

Time O(n²), space O(1)

A character is unique when its first and last positions are the same. Short, but each check reads the text again.

```js
function firstUnique(text) {
  for (const character of text) {
    if (text.indexOf(character) === text.lastIndexOf(character)) return character;
  }
  return null;
}
```

## Approach: Count, then look again

Time O(n), space O(k)

First pass: count every character. Second pass: return the first one with a count of 1. Two passes after each other are still O(n).

```js
function firstUnique(text) {
  const counts = new Map();
  for (const character of text) {
    counts.set(character, (counts.get(character) ?? 0) + 1);
  }

  for (const character of text) {
    if (counts.get(character) === 1) return character;
  }

  return null;
}
```

## Watch

```js
firstUnique('swiss');
```

## Remember

Count first, decide second. You can't know that a character is unique until you have seen the whole text.

## Mistakes

- Returning during the first pass, before all characters are counted.
- Counting in a plain object and looping over its keys: number-like keys such as `'2'` come first, so the order is wrong.

## Follow-ups

### Find the character that appears most often.

Same first pass. In the second pass keep the best so far: when a count is bigger, save the character and its count.

### The characters arrive one by one. What is the first unique now?

Keep the counts in a Map. A Map remembers the order of its keys, so the first key with a count of 1 is the answer at any time.
