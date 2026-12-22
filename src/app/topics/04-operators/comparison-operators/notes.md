## Definition

**Comparison operators** (`<`, `>`, `<=`, `>=`) compare two values and give `true` or `false`.

Two **strings** are compared character by character by their UTF-16 code units (not alphabetically as people expect); in every other case both sides are converted to **numbers** first. Equality (`==`, `===`, `!=`, `!==`) has its own rules, covered in Topic 05.

## Example

```js run
console.log(10 > 9, '10' > 9); // number comparison
console.log('10' > '9'); // two strings: '1' vs '9'
console.log('apple' < 'banana', 'Zebra' < 'apple'); // uppercase letters come first
console.log(NaN < 1, NaN > 1, NaN >= NaN);
```

```output
true true
false
true true
false false false
```

## How it works

**String vs string:** the first character that differs decides, using its code unit number. All uppercase letters (65–90) come before all lowercase ones (97–122), and digits come before letters. That's why `'Zebra' < 'apple'` and `'10' < '9'`. For text people read, use `a.localeCompare(b)`, which follows the rules of a language; for numbers stored as strings, convert them first.

**Anything else:** both sides become numbers. `null` becomes `0`, `undefined` becomes `NaN`, `true` becomes `1`. So `null >= 0` is `true` even though `null == 0` is `false` (equality doesn't convert `null`). Any comparison with `NaN` is `false`, even `NaN >= NaN`.

The classic sorting bug comes from the same place: `array.sort()` with no comparator converts items to **strings** and compares them:

```js run
console.log([10, 9, 100, 1].sort());
console.log([10, 9, 100, 1].sort((a, b) => a - b));
```

```output
[1, 10, 100, 9]
[1, 9, 10, 100]
```

A comparator returns a negative number if `a` comes first, positive if `b` comes first, and `0` to keep their order. `a - b` does exactly that for numbers.

## Key points

- **Two strings compare by character codes:** `'Z' < 'a'`, `'10' < '9'`.
- **Otherwise both sides become numbers.**
- **Anything compared with `NaN` is `false`.**
- **`null >= 0` is `true`** but `null == 0` is `false`.
- **Use `localeCompare`** for human text, and `(a, b) => a - b` to sort numbers.
- **`sort()` without a comparator** sorts as strings.

## Remember

- Strings compare letter by letter by code; everything else compares as numbers.
- Sort numbers with `(a, b) => a - b`.
