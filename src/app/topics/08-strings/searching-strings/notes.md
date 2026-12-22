## Definition

To **find text inside a string**: `includes(text)` (ES2015) answers yes or no, `startsWith(text)` and `endsWith(text)` (ES2015) check the edges, and `indexOf(text)` / `lastIndexOf(text)` return the **position** of the first or last match, or `-1` when there's none. All of them are **case-sensitive**. For patterns, use `search`, `match` and regular expressions (Topic 28).

## Example

```js run
const quote = 'I never go back on my word, that is my ninja way';

console.log([quote.includes('ninja'), quote.includes('Ninja')]);
console.log([quote.startsWith('I never'), quote.endsWith('way'), quote.startsWith('never', 2)]);
console.log([quote.indexOf('my'), quote.lastIndexOf('my'), quote.indexOf('Sasuke')]);
```

```output
[true, false]
[true, true, true]
[19, 36, -1]
```

## How it works

**Pick by the question you're asking:**

- "Does it contain…?" → `includes`. Clearer than `indexOf(x) !== -1`.
- "Does it begin/end with…?" → `startsWith` / `endsWith`, with an optional position (where to start, or where to treat the string as ending).
- "Where is…?" → `indexOf` / `lastIndexOf`, with an optional start position. Loop with it to find every match:

```js run
const text = 'ramen, more ramen, always ramen';
const positions = [];
let at = text.indexOf('ramen');
while (at !== -1) {
  positions.push(at);
  at = text.indexOf('ramen', at + 1); // keep searching after the last match
}
console.log(positions);
```

```output
[0, 12, 26]
```

**Case-insensitive search:** lower-case both sides first: `text.toLowerCase().includes(word.toLowerCase())`. For languages with special case rules, `toLocaleLowerCase` or `localeCompare` with `sensitivity: 'base'` (lesson 7) handle more cases.

**Watch out with `indexOf` in conditions:** `if (str.indexOf(x))` is wrong, because a match at position `0` is [[falsy|falsy]] and "not found" (`-1`) is [[truthy|truthy]]. Use `includes`, or compare with `-1`.

An empty search string is found everywhere: `'abc'.includes('')` is `true` and `'abc'.indexOf('')` is `0`.

## Key points

- **`includes`** for yes/no, **`startsWith`/`endsWith`** for edges.
- **`indexOf`/`lastIndexOf`** give positions, or `-1`.
- **All are case-sensitive:** lower-case both sides to ignore case.
- **Never use `indexOf` as a boolean:** `0` is a match, `-1` is truthy.
- **Optional positions** let you search from a point.

## Remember

- `includes` asks "is it there?"; `indexOf` asks "where?".
- `if (s.indexOf(x))` is a bug.
