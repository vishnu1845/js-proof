## Definition

Three ways to turn text into a number behave differently. **`Number(text)`** (or unary `+text`) converts the **whole** string and gives `NaN` if any part isn't numeric. **`parseInt(text, radix)`** reads an **integer** from the start of the string and stops at the first invalid character. **`parseFloat(text)`** does the same for a decimal number. Always pass the **radix** (usually `10`) to `parseInt`.

## Example

```js run
console.log([Number('42'), Number('42px'), Number(''), Number('  7  ')]);
console.log([parseInt('42px', 10), parseFloat('3.14 metres'), parseInt('px42', 10)]);
console.log([parseInt('ff', 16), parseInt('101', 2), parseInt('0x1F')]);
```

```output
[42, NaN, 0, 7]
[42, 3.14, NaN]
[255, 5, 31]
```

## How it works

**`Number()`** is strict about content but has quirks: an empty or blank string gives `0` (not `NaN`), surrounding spaces are ignored, `'0x1F'` is read as hex, `'1e3'` as 1000, and `null` gives `0` while `undefined` gives `NaN`. Use it when the whole input must be a number, then check with `Number.isNaN`/`Number.isFinite`.

**`parseInt()`** skips leading spaces, reads digits as far as it can and ignores the rest. Gotchas:

- **The radix.** Without it, `'0x…'` is read as hex. Old engines read `'08'` as octal; modern ones give `8`, but always passing `10` makes the intent clear.
- **It converts its argument to a string first.** `parseInt(0.0000005)` is `5`, because the number becomes the string `'5e-7'`.
- **Callbacks:** `['1', '2', '3'].map(parseInt)` gives `[1, NaN, NaN]`, because `map` passes the index as the second argument, the radix.

```js run
console.log(parseInt(0.0000005), String(0.0000005));
console.log(['1', '2', '3'].map(parseInt));
console.log(['1', '2', '3'].map(Number));
```

```output
5 5e-7
[1, NaN, NaN]
[1, 2, 3]
```

**`parseFloat()`** has no radix (always base 10) and accepts one decimal point and an exponent.

Which to use: `Number()` for "this must be a number" (form fields, query strings), `parseInt(x, 10)`/`parseFloat` for "read the number at the start" (`'42px'`, `'3.5rem'`). Remove separators and currency symbols yourself; none of them understand `1,299` (`parseInt` stops at the comma).

## Key points

- **`Number(x)`:** whole string or `NaN`; `''` becomes `0`.
- **`parseInt(x, 10)`:** leading integer, ignores the rest; always pass the radix.
- **`parseFloat(x)`:** leading decimal number.
- **`parseInt` stringifies its input:** `parseInt(0.0000005)` is `5`.
- **`.map(parseInt)` is a bug;** use `.map(Number)`.
- **Validate after converting** with `Number.isFinite`.

## Remember

- `Number()` for whole values, `parseInt(text, 10)` for numbers at the start of text.
- Never `.map(parseInt)`.
