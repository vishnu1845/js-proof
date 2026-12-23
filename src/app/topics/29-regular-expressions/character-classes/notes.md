## Definition

A **character class** matches **one** character from a group: `[abc]`, `[a-z]`, `[^0-9]` (not a digit). There are short forms like `\d`, `\w` and `\s`.

**Unicode properties** like `\p{L}` match letters of all languages, not only a–z.

## Example

```js run
console.log('Room 42b'.match(/[0-9]/g));
console.log('Room 42b'.match(/[^a-z ]/gi));
console.log('a b\tc'.split(/\s/));
```

```output
['4', '2']
['4', '2']
['a', 'b', 'c']
```

## How it works

| Class | Matches                                  | The opposite |
| ----- | ---------------------------------------- | ------------ |
| `\d`  | 0–9                                      | `\D`         |
| `\w`  | a–z, A–Z, 0–9 and `_`                    | `\W`         |
| `\s`  | space, tab, line break                   | `\S`         |
| `.`   | everything except a line break           |              |
| `\b`  | the edge of a word (no character itself) | `\B`         |

**Inside `[ ]` most special characters are normal:** `[.+]` is a dot or a plus. Only `]`, `\`, `^` at the start and `-` between two characters are special.

**`\w` knows only English letters.** That's a real problem for names:

```js run
console.log('Zoë'.match(/\w+/)[0]); // cut off
console.log('Zoë'.match(/\p{L}+/v)[0]);
console.log('नारुतो Émile'.match(/[\p{L}\p{M}]+/gv));
```

```output
Zo
Zoë
['नारुतो', 'Émile']
```

`\p{L}` is a letter, `\p{M}` a mark (like Hindi vowel signs), `\p{N}` a number, `\p{Emoji}` an emoji. They need the `u` or `v` flag.

**Word edges** with `\b` find whole words:

```js run
const text = 'cat, concatenate, cat';

console.log(text.match(/cat/g).length, text.match(/\bcat\b/g).length);
```

```output
3 2
```

**New with `v`: subtract and combine.** `[\p{L}--[a-z]]` means letters, but not a–z:

```js run
console.log('naïve café'.match(/[\p{L}--[a-z]]/gv));
```

```output
['ï', 'é']
```

## Key points

- **`[A-z]` is a bug:** it also contains `[`, `\`, `]`, `^`, `_` and `` ` ``. Write `[A-Za-z]`.
- **One class = one character.** For more, add a quantifier: `\d+`.
- **`\b` also knows only English letters.**
- **`[^…]`** also matches line breaks.

## Remember

- `\d` digit, `\w` word character, `\s` space. Capital letter = the opposite.
- For real names and languages: `\p{L}` with `v`.
