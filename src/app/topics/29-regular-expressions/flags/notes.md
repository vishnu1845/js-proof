## Definition

**Flags** are letters after the pattern that change how it works. The important ones: **`g`** (all matches), **`i`** (ignore big and small letters), **`m`** (lines) and **`v`** (full Unicode).

You can combine them: `/^todo/gim`.

## Example

```js run
const text = 'Naruto and naruto';

console.log(text.match(/naruto/)[0]);
console.log(text.match(/naruto/gi));
```

```output
naruto
['Naruto', 'naruto']
```

## How it works

| Flag | Meaning                                       |
| ---- | --------------------------------------------- |
| `g`  | find all, not only the first                  |
| `i`  | `A` = `a`                                     |
| `m`  | `^` and `$` also match at every line          |
| `s`  | `.` also matches a line break                 |
| `u`  | read emojis and rare letters as one character |
| `v`  | like `u`, plus more for `[…]` (ES2024)        |
| `y`  | match exactly at `lastIndex`                  |
| `d`  | also give the positions of the groups         |

```js run
const list = 'todo: eat\ndone: train\ntodo: sleep';
console.log(list.match(/^todo.*$/gm));

console.log(/a.b/.test('a\nb'), /a.b/s.test('a\nb'));
console.log('👍'.match(/./)[0].length, '👍'.match(/./v)[0].length);
```

```output
['todo: eat', 'todo: sleep']
false true
1 2
```

**The `g` trap: `test` remembers its place.** With `g`, the regex saves where it stopped (`lastIndex`), and the next call goes on from there:

```js run
const hasA = /a/g;

console.log(hasA.test('abc'));
console.log(hasA.test('abc')); // starts at index 1 now!
console.log(hasA.lastIndex);
```

```output
true
false
0
```

This is a famous bug: a check that is true, false, true, false… **Never use `g` with `test`.** You need `g` only for `match`, `matchAll` and `replace`.

## Key points

- **`v` is the best choice for new patterns** with special characters or emojis. `u` and `v` can't be combined.
- **With `u` or `v`** the engine is stricter: a useless `\` is an error. That finds mistakes.
- **`replaceAll` with a regex** needs the `g` flag, or it throws.

## Remember

- `g` all, `i` ignore case, `m` lines, `v` Unicode.
- No `g` with `test`.
