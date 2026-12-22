## Definition

**`===`** checks if two strings are the same. **`localeCompare`** sorts them the way people expect.

`<` and `>` compare [[utf-16|UTF-16]] code units, not the alphabet: `'Z'` comes before `'a'`, and `'É'` comes after `'z'`.

## Example

```js run
const names = ['zoro', 'Luffy', 'ace', 'Émile', 'eve'];

console.log([...names].sort()); // by code units
console.log([...names].sort((a, b) => a.localeCompare(b, 'en'))); // by language rules
console.log(
  ['item10', 'item2', 'item1'].sort((a, b) => a.localeCompare(b, 'en', { numeric: true })),
);
```

```output
['Luffy', 'ace', 'eve', 'zoro', 'Émile']
['ace', 'Émile', 'eve', 'Luffy', 'zoro']
['item1', 'item2', 'item10']
```

## How it works

`localeCompare(b, locale, options)` returns a negative number if `a` comes first, positive if `b` does, and `0` if they're equal, following the rules of a language. **`Intl.Collator`** does the same and is faster for sorting large lists.

Code-unit order puts `'Z'` (90) before `'a'` (97) and accented letters like `'É'` (201) after all plain letters. That's fine for machine keys but wrong for anything a person reads.

`localeCompare` uses Unicode collation for a language, so it sorts accents next to their base letter and treats case as a minor difference. Useful **options**:

- `{ numeric: true }`: compare digit runs as numbers, so `'item2'` comes before `'item10'` ("natural sort").
- `{ sensitivity: 'base' }`: ignore case and accents, so `'Résumé'` and `'resume'` compare as equal (`0`). Good for case-insensitive equality checks.
- `{ caseFirst: 'upper' }`: decide which case comes first when they'd otherwise tie.

```js run
console.log('Résumé'.localeCompare('resume', 'en', { sensitivity: 'base' }));
console.log(
  'a'.localeCompare('b', 'en'),
  'b'.localeCompare('a', 'en'),
  'a'.localeCompare('a', 'en'),
);

const collator = new Intl.Collator('en', { numeric: true });
console.log(['v10', 'v9', 'v1'].sort(collator.compare));
```

```output
0
-1 1 0
['v1', 'v9', 'v10']
```

Only rely on the **sign** of the result (negative, zero, positive), not on the exact value. Pass a **locale** explicitly when the result must be the same for every user; without one, the browser's language is used, and Swedish, German and Turkish sort some letters differently.

For case-insensitive **equality**, `a.toLowerCase() === b.toLowerCase()` works for most text; `localeCompare(…, { sensitivity: 'base' }) === 0` also ignores accents.

## Key points

- **`<` and `sort()` compare code units:** capitals first, accents last.
- **`localeCompare`** compares by language rules; use its sign.
- **`{ numeric: true }`** for natural sorting of numbers in text.
- **`{ sensitivity: 'base' }`** ignores case and accents.
- **`Intl.Collator`** for big lists: create once, pass `collator.compare` to `sort`.
- **Pass a locale** for consistent results.

## Remember

- Sort names with `(a, b) => a.localeCompare(b, 'en')`, not plain `sort()`.
- `'item2'` before `'item10'` needs `{ numeric: true }`.
