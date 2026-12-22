## Problem

Write `compress(text)`: replace each group of equal neighbours with the character and its count.

## Examples

- `compress('aaabbc')` → `'a3b2c1'`
- `compress('aabaa')` → `'a2b1a2'`: only neighbours are grouped
- `compress('')` → `''`

## Ask first

- **Do I write the 1 for single characters?** Here yes. Some versions leave it out.
- **What if the result is longer than the input?** Here return it anyway. LeetCode-style versions keep the original.

## Hints

1. Walk through the text and count how long the current group is.
2. A group ends when the next character is different, or when the text ends.
3. When it ends, add the character and the count to the result and start again at 1.

## Starter

```js
function compress(text) {
  // Your code here
}

console.log(compress('aaabbc')); // 'a3b2c1'
```

## Tests

```js
test('counts groups', () => expect(compress('aaabbc')).toBe('a3b2c1'));
test('groups only neighbours', () => expect(compress('aabaa')).toBe('a2b1a2'));
test('no repeats', () => expect(compress('abc')).toBe('a1b1c1'));
test('counts above 9', () => expect(compress('z'.repeat(12))).toBe('z12'));
test('an empty text', () => expect(compress('')).toBe(''));
```

## Approach: Look at the next character

Time O(n), space O(n)

Keep a count. While the next character is the same, the group goes on. When it differs, write the group down. At the last character `text[i + 1]` is `undefined`, which also ends the group, so the end needs no special code.

```js
function compress(text) {
  let result = '';
  let count = 1;

  for (let i = 0; i < text.length; i++) {
    if (text[i] === text[i + 1]) {
      count++;
    } else {
      result += text[i] + count;
      count = 1;
    }
  }

  return result;
}
```

## Watch

```js
compress('aaabbc');
```

## Remember

"Count the run": compare each item with its neighbour, and do the work when the run ends. The last run is the one people forget.

## Mistakes

- Losing the last group, because the loop writes a group only when a new one starts.
- Using a Map to count: `'aabaa'` then gives `a4b1`, because it ignores positions.
- Forgetting to set the count back to 1.

## Follow-ups

### Now decode 'a3b2c1' back to 'aaabbc'.

Match each pair with a regex: `text.replace(/(\D)(\d+)/g, (_, char, count) => char.repeat(count))`.

### Can you compress with a regex too?

Yes: `text.replace(/(.)\1*/gs, (run, char) => char + run.length)`. `\1*` means "the same character again". Explain the loop first, then show this.
