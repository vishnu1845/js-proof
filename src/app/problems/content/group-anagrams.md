## Problem

Write `groupAnagrams(words)`. Put words that use exactly the same letters into one group. Groups and words keep the order in which they first appear.

## Examples

- `groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])` → `[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]`
- `groupAnagrams(['zoro'])` → `[['zoro']]`

## Ask first

- **Upper and lower case?** Here all words are lowercase.
- **Does the order matter?** Here yes. Often any order is fine.
- **Can the same word come twice?** Yes, and both go into the group.

## Hints

1. How can you see that "eat" and "tea" belong together? Find something that is the same for both.
2. Sort the letters: both become "aet". That is the key of the group.
3. Use a `Map`: key → list of words.

## Starter

```js
function groupAnagrams(words) {
  // Your code here
}

console.log(groupAnagrams(['eat', 'tea', 'bat'])); // [['eat', 'tea'], ['bat']]
```

## Tests

```js
test('groups the classic list', () =>
  expect(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])).toEqual([
    ['eat', 'tea', 'ate'],
    ['tan', 'nat'],
    ['bat'],
  ]));
test('counts the letters', () => expect(groupAnagrams(['aab', 'abb'])).toEqual([['aab'], ['abb']]));
test('the same word twice', () => expect(groupAnagrams(['a', 'a'])).toEqual([['a', 'a']]));
test('works with empty words', () => expect(groupAnagrams(['', ''])).toEqual([['', '']]));
test('no words, no groups', () => expect(groupAnagrams([])).toEqual([]));
```

## Approach: Compare with each group

Time O(n² · k log k), space O(n)

For each word, look for a group whose first word has the same letters. It works, but it searches all groups again and again. `k` is the length of a word.

```js
function groupAnagrams(words) {
  const sortLetters = (word) => [...word].sort().join('');
  const groups = [];

  for (const word of words) {
    const group = groups.find(([first]) => sortLetters(first) === sortLetters(word));
    if (group) group.push(word);
    else groups.push([word]);
  }

  return groups;
}
```

## Approach: A key in a Map

Time O(n · k log k), space O(n · k)

Turn each word into a key that all its anagrams share: its sorted letters. The Map finds the right group in one step.

```js
function groupAnagrams(words) {
  const groups = new Map(); // sorted letters → words

  for (const word of words) {
    const key = [...word].sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }

  return [...groups.values()];
}
```

## Watch

```js
groupAnagrams(['eat', 'tan', 'tea', 'nat']);
```

## Remember

"Group things that belong together": find a key that is the same for the whole group, and collect in a Map.

## Mistakes

- Using an array as the key: `['a', 'b']` is a new object each time, so the Map never finds it. Join it to a string.
- Comparing only the length or a set of letters: "aab" and "abb" are not anagrams.

## Follow-ups

### Can you do it without sorting each word?

Count the 26 letters and use the counts as the key, like `1,0,0,2,…`. Then it is O(n · k), which helps for long words.

### Is there something built in for grouping?

Yes, since ES2024: `Map.groupBy(words, sortLetters)` or `Object.groupBy`. You still need the idea of the key.
