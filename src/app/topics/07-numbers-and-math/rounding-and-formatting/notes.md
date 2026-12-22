## Definition

`Math.round`, `Math.floor`, `Math.ceil` and `Math.trunc` round to **whole numbers** (returning numbers). `num.toFixed(digits)` rounds to a number of decimals but returns a **string** for display. **`Intl.NumberFormat`** formats numbers for people: thousands separators, currencies, percentages and compact forms, following the rules of a locale such as `'en-IN'`.

## Example

```js run
console.log([
  Math.round(2.5),
  Math.round(-2.5),
  Math.floor(-4.7),
  Math.ceil(-4.2),
  Math.trunc(-4.7),
]);
console.log([(3.14159).toFixed(2), (2.5).toFixed(0), (1.005).toFixed(2)]);

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
console.log(inr.format(123456.5));
console.log(new Intl.NumberFormat('en-IN').format(10000000));
```

```output
[3, -2, -5, -4, -4]
['3.14', '3', '1.00']
₹1,23,456.50
1,00,00,000
```

## How it works

**Whole-number rounding:**

- `Math.round` rounds halves **up** (towards +∞): `2.5` → `3`, but `-2.5` → `-2`.
- `Math.floor` always goes down, `Math.ceil` always up, `Math.trunc` drops the decimals (towards zero). They differ only for negative numbers.

**Decimal rounding is tricky** because the decimal you see isn't the double that's stored. `1.005` is really `1.00499999999999989…`, so `(1.005).toFixed(2)` is `'1.00'` and `Math.round(1.005 * 100) / 100` is `1`. A dependable trick is to shift the decimal point with **exponent notation** in a string, which avoids the multiplication error:

```js run
function roundTo(n, digits) {
  return Number(Math.round(Number(`${n}e${digits}`)) + `e-${digits}`);
}

console.log(roundTo(1.005, 2), roundTo(2.345, 2), roundTo(1234.5678, 1));
```

```output
1.01 2.35 1234.6
```

**Rounding vs formatting:** round when the value is used in more maths; format only at the end, for display. `toFixed` and `Intl.NumberFormat` both return strings.

**`Intl.NumberFormat`** is the right tool for display:

- `{ style: 'currency', currency: 'INR' }` adds the symbol and two decimals;
- the locale decides grouping: `'en-IN'` uses lakhs and crores (`1,00,00,000`), `'en-US'` groups by thousands;
- `{ maximumFractionDigits: 1 }`, `{ style: 'percent' }`, `{ notation: 'compact' }` (`1.2M`) and more.

Create the formatter once and reuse it; it's faster than calling `toLocaleString` with options in a loop.

## Key points

- **`round` (halves up), `floor`, `ceil`, `trunc`** return whole numbers.
- **`toFixed` returns a string** and inherits [[floating-point|floating-point]] surprises (`1.005` → `'1.00'`).
- **Round decimals by shifting with exponent notation,** or work in integers.
- **Round for maths, format for display.**
- **`Intl.NumberFormat`** handles currency, grouping (lakh/crore) and locales.
- **Reuse formatters** instead of re-creating them.

## Remember

- `Math.round(-2.5)` is `-2`, and `(1.005).toFixed(2)` is `'1.00'`.
- Show money with `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })`.
