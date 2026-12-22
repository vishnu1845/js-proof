## Definition

`0.1 + 0.2` gives `0.30000000000000004` because `0.1` and `0.2` can't be stored exactly in binary, just as `1/3` can't be written exactly in decimal. Each is rounded to the nearest double, and the tiny errors show up in the result. Never compare decimal results with `===`: compare with a **tolerance**, such as `Number.EPSILON` (ES2015), or avoid decimals by working in whole units.

## Example

```js run
console.log(0.1 + 0.2);
console.log(0.1 + 0.2 === 0.3);
console.log([0.1 * 3, 0.3 - 0.1, 1.1 + 2.2]);
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);
```

```output
0.30000000000000004
false
[0.30000000000000004, 0.19999999999999998, 3.3000000000000003]
true
```

## How it works

In binary, `0.1` is `0.000110011001100…` forever. With 52 fraction bits it's cut off, so the stored value is a hair above 0.1. Adding two such values adds their errors, and the result lands on a double just above the one closest to `0.3`.

When printing, JavaScript shows the **shortest** decimal that maps back to the exact stored double. That's why `0.1` prints as `0.1`, but the sum, which is a different double, prints with all its digits.

**Comparing with a tolerance:** `Number.EPSILON` (about 2.2 × 10⁻¹⁶) is the gap between `1` and the next double. For values near 1 it works as a tolerance; for bigger or smaller values, scale it:

```js
const nearlyEqual = (a, b) =>
  Math.abs(a - b) <= Number.EPSILON * Math.max(1, Math.abs(a), Math.abs(b));
```

**For money, don't use decimals at all.** Store whole paise or cents as integers (`₹12.50` → `1250`), add those exactly, and divide only for display. Libraries or `BigInt` cover bigger cases, and `Intl.NumberFormat` handles formatting (lesson 6).

## Key points

- **Most decimals can't be stored exactly** in binary [[floating-point|floating point]].
- **`0.1 + 0.2 !== 0.3`;** errors are tiny but real.
- **Never compare decimal results with `===`;** use a tolerance.
- **`Number.EPSILON`** is the tolerance near 1; scale it for other sizes.
- **Money: integers of the smallest unit** (paise, cents).
- **Not a JavaScript bug:** every language with doubles behaves the same.

## Remember

- Decimal maths is approximate; compare with a tolerance.
- Count money in whole paise or cents.
