## Definition

To get part of a string: **`slice(start, end)`** returns the characters from `start` up to (not including) `end`, and accepts **negative** positions counted from the end. **`substring(start, end)`** is older: it treats negatives as `0` and **swaps** the arguments if `start > end`. **`at(i)`** (ES2022) reads one character and accepts negative indexes: `at(-1)` is the last one.

## Example

```js run
const name = 'Uzumaki Naruto';

console.log([name.slice(0, 7), name.slice(8), name.slice(-6), name.slice(-6, -3)]);
console.log([name.at(0), name.at(-1), name[name.length - 1]]);
console.log([name.substring(8), name.substring(-3, 3), name.substring(7, 0)]);
```

```output
['Uzumaki', 'Naruto', 'Naruto', 'Nar']
['U', 'o', 'o']
['Naruto', 'Uzu', 'Uzumaki']
```

## How it works

Think of positions as the **gaps between characters**: `slice(0, 7)` takes everything between gap 0 and gap 7. The length of the result is `end - start`. Leaving out `end` means "to the end".

The three differ in edge cases:

| Call       | `slice`                | `substring`              |
| ---------- | ---------------------- | ------------------------ |
| `(-3)`     | last 3 characters      | whole string (−3 → 0)    |
| `(4, 1)`   | `''` (start after end) | characters 1–3 (swapped) |
| `(2, 100)` | from 2 to the end      | from 2 to the end        |

**Use `slice`.** It works the same way as `Array.prototype.slice`, and negative positions are useful. `substring`'s swapping hides bugs. (`substr(start, length)` is a legacy method; avoid it.)

**`at(i)` vs `str[i]`:** both read one character. `at` accepts negative indexes; `str[-1]` is `undefined` (it looks for a property named `"-1"`). Out of range, both give `undefined`. `charAt(i)` returns `''` instead.

All of these work on [[utf-16|UTF-16]] **code units**, so they can cut an emoji in half (lesson 8).

## Key points

- **`slice(start, end)`:** end not included, negatives count from the end.
- **`substring`:** negatives become 0, swaps arguments: avoid.
- **`at(-1)`** reads the last character; `str[-1]` is `undefined`.
- **Result length = `end - start`.**
- **They work on code units,** not visible characters.

## Remember

- `slice` for parts, `at` for single characters (both take negatives).
- `str.slice(-3)` is the last three characters.
