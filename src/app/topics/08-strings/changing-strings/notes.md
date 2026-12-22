## Definition

Common string transformations, each returning a **new** string: **`padStart`/`padEnd`** (ES2017) fill up to a length, **`trim`/`trimStart`/`trimEnd`** (ES2019) remove whitespace, **`replace`** changes the first match and **`replaceAll`** (ES2021) every match, **`split`** turns a string into an array and **`join`** turns an array back into a string. Plus `toUpperCase`, `toLowerCase` and `repeat`.

## Example

```js run
console.log(['7'.padStart(3, '0'), 'Lee'.padEnd(6, '.') + '|', '  Gaara  '.trim() + '|']);
console.log(['a-b-c'.replace('-', '+'), 'a-b-c'.replaceAll('-', '+')]);
console.log('Naruto,Sasuke,Sakura'.split(','));
console.log(['Kakashi', 'Guy'].join(' & '), 'ha'.repeat(3));
```

```output
['007', 'Lee...|', 'Gaara|']
['a+b-c', 'a+b+c']
['Naruto', 'Sasuke', 'Sakura']
Kakashi & Guy hahaha
```

## How it works

**Padding** is for fixed-width output: invoice numbers (`'7'.padStart(3, '0')`), aligned columns, times (`String(minutes).padStart(2, '0')`). If the string is already long enough, nothing changes.

**Trimming** removes spaces, tabs and line breaks (all Unicode whitespace) from the ends only, never the middle. Always trim user input before checking it's empty.

**`replace` with a string replaces only the first match.** Before ES2021 people wrote `replace(/-/g, '+')`; `replaceAll` is clearer. Both accept a function to compute each replacement, and a regular expression for patterns (Topic 28). In the replacement string, `$&` means "the match", so escape a literal `$` as `$$`.

**`split(separator)`** cuts at every separator: consecutive separators give empty strings (`'a,,b'` → `['a', '', 'b']`), and `split('')` splits into [[utf-16|UTF-16]] code units (which breaks emoji, lesson 8). A `limit` argument caps the number of pieces. **`join(separator)`** glues an array back, `','` by default.

Split → transform → join is a classic pattern:

```js run
const slug = '  Hidden Leaf Village  '.trim().toLowerCase().split(' ').join('-');
console.log(slug);

const words = 'the will of fire'.split(' ').map((w) => w[0].toUpperCase() + w.slice(1));
console.log(words.join(' '));
```

```output
hidden-leaf-village
The Will Of Fire
```

## Key points

- **`padStart`/`padEnd`** fill to a length (no change if already long).
- **`trim*`** remove whitespace from the ends only.
- **`replace` (first) vs `replaceAll` (every match).**
- **`split` → array, `join` → string;** empty pieces appear between repeated separators.
- **Chain them:** strings are immutable, so each method returns a new one.

## Remember

- `replace` changes one match; `replaceAll` changes them all.
- Trim user input before validating it.
