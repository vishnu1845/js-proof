## Definition

JavaScript strings are sequences of **UTF-16 code units** (16-bit numbers). Most characters fit in one code unit, but characters outside the Basic Multilingual Plane, such as most **emoji**, need **two** (a "surrogate pair"). And what a person sees as one character (a "grapheme") can be several **code points** combined. So `str.length` counts code units, not visible characters.

## Example

```js run
const like = '👍';
console.log(like.length, [...like].length);
console.log(like.charCodeAt(0), like.codePointAt(0));

const family = '👨‍👩‍👧';
console.log(family.length, [...family].length);
console.log([...new Intl.Segmenter('en').segment(family)].length);
```

```output
2 1
55357 128077
8 5
1
```

## How it works

Three levels of "character":

| Level      | What it is                          | How to count                                 |
| ---------- | ----------------------------------- | -------------------------------------------- |
| Code unit  | 16-bit piece of UTF-16              | `str.length`, `str[i]`, `slice`              |
| Code point | one Unicode character number        | `[...str].length`, `for...of`, `codePointAt` |
| Grapheme   | what a person sees as one character | `Intl.Segmenter`                             |

`'👍'` is one code point (U+1F44D) stored as two code units. Indexing and `slice` work on code units, so they can cut it in half. **Iteration** (`for...of`, spread, `Array.from`) walks code points, so `[...str]` keeps emoji whole.

Some visible characters are **several code points**: the family emoji is three people joined by "zero-width joiners", flags are two regional letters, and `'é'` can be one code point or `e` plus a combining accent. Only **`Intl.Segmenter`** (with `granularity: 'grapheme'`, the default) counts what users see.

The same text can also have different code points: `'é'` (U+00E9) vs `'e\u0301'`. They look identical but aren't `===`. **`normalize()`** converts both to the same form before comparing:

```js run
const a = 'é';
const b = 'e\u0301'; // e + combining accent
console.log(a === b, a.length, b.length);
console.log(a.normalize() === b.normalize());
```

```output
false 1 2
true
```

Practical rules: use `str.length` for storage and byte-ish limits, `[...str]` or `codePointAt` when processing characters, `Intl.Segmenter` for user-facing counts and truncation, and `normalize()` before comparing or storing user text.

## Key points

- **Strings are UTF-16 code units;** emoji usually take two.
- **`length`, indexes and `slice` count code units.**
- **`for...of` and `[...str]` iterate code points.**
- **`Intl.Segmenter`** counts visible characters (graphemes).
- **`normalize()`** makes equivalent text compare equal.
- **`codePointAt`/`String.fromCodePoint`** work with full code points.

## Remember

- `'👍'.length` is 2, `[...'👍'].length` is 1.
- Count what users see with `Intl.Segmenter`.
