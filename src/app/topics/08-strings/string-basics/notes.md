## Definition

A **string** is a sequence of [[utf-16|UTF-16]] code units used for text. You write one with single quotes `'…'`, double quotes `"…"` or backticks `` `…` `` ([[template-literal|template literals]], next lesson). Strings are **[[primitive|primitives]]** and **immutable**: no method changes a string in place; every method returns a **new** string.

## Example

```js run
const name = 'Naruto';
const quote = 'Believe it!';
const line = 'It\'s a "ninja way"\nnew line\tand a tab';

console.log(name.length, quote.toUpperCase());
console.log(line);

const upper = name.toUpperCase();
console.log(name, upper); // the original didn't change
```

```output
6 BELIEVE IT!
It's a "ninja way"
new line	and a tab
Naruto NARUTO
```

## How it works

**Quotes:** single and double quotes are identical; pick one style (most codebases use single) and switch only to avoid escaping. Backticks add interpolation and multi-line text.

**Escape sequences** start with a backslash: `\'` and `\"` (a quote), `\\` (a backslash), `\n` (new line), `\t` (tab), `\u00e9` or `\u{1F44D}` (a Unicode character by code).

**Immutability:** `name[0] = 'B'` does nothing (and throws in strict code: a `TypeError`). To "change" a string, build a new one and reassign the variable:

```js run
let hero = 'naruto';
hero = hero[0].toUpperCase() + hero.slice(1); // a new string
console.log(hero, hero[0], hero.length);
```

```output
Naruto N 6
```

Reading characters: `str[i]` or `str.at(i)` (lesson 5). `str.length` counts **UTF-16 code units**, which is not always the number of characters you see (lesson 8).

Because strings are primitives, they compare **by value**: `'ab' === 'a' + 'b'` is `true`. Methods like `toUpperCase` come from `String.prototype` through a temporary wrapper (Topic 02).

Building long strings in a loop with `+=` is fine in modern engines; they optimise it. For lists, `array.join(', ')` is often clearer.

## Key points

- **Three quote styles:** `'…'`, `"…"`, `` `…` ``.
- **Escapes:** `\n`, `\t`, `\\`, `\'`, `\u{…}`.
- **Strings are immutable:** methods return new strings.
- **Compare by value** with `===`.
- **`length` counts UTF-16 code units,** not always visible characters.

## Remember

- No string method changes the original; reassign the result.
- `str[0] = 'x'` never works.
