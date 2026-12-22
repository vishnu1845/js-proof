## Definition

The **arithmetic operators** work on numbers: `+` add, `-` subtract, `*` multiply, `/` divide, `%` **remainder** and `**` **exponent** (ES2016). Division never gives an integer by itself, dividing by zero gives `Infinity` instead of an error, and any maths with `NaN` gives `NaN`.

## Example

```js run
console.log(7 + 2, 7 - 2, 7 * 2, 7 / 2);
console.log(7 % 2, 2 ** 10);
console.log(1 / 0, -1 / 0, 0 / 0);
console.log(0.1 + 0.2);
```

```output
9 5 14 3.5
1 1024
Infinity -Infinity NaN
0.30000000000000004
```

## How it works

All numbers are 64-bit floating point (Topic 02), so `7 / 2` is `3.5`, and decimals like `0.1` can't be stored exactly: compare money in whole cents, or round for display.

**`%` is a remainder, not a modulo.** The result takes the sign of the **left** number:

```js run
console.log(7 % 3, -7 % 3, 7 % -3);
console.log(((-7 % 3) + 3) % 3); // a true modulo: always 0 to 2
```

```output
1 -1 1
2
```

That matters when wrapping around, like stepping backwards through a list: `(index - 1) % length` gives `-1` at the start. Use `((n % m) + m) % m`.

**`**` raises to a power** and groups from the **right**: `2 ** 3 ** 2` is `2 ** 9`, which is `512`. A minus sign right before the base is a `SyntaxError` (`-2 ** 2`), because it's unclear whether you mean `(-2) ** 2` or `-(2 ** 2)`: write the parentheses.

**`+` also joins strings.** If either side is a string, `+` concatenates (`'3' + 4` is `'34'`), while `-`, `*`, `/`, `%` and `**` always convert to numbers. Topic 05 covers these rules. The unary `+x` converts to a number, `-x` too and flips the sign.

Number limits: integers are exact up to `Number.MAX_SAFE_INTEGER` (2⁵³ − 1). Beyond that, use `BigInt` (`10n ** 20n`), which can't be mixed with normal numbers in one operation.

## Key points

- **`+ - * /` work as expected,** with floating-point results.
- **`%` is a remainder:** the sign follows the left number.
- **`**` is the exponent operator** (ES2016), grouping right to left.
- **`x / 0` is `Infinity`;** `0 / 0` and maths with `NaN` give `NaN`.
- **Decimals are approximate:** `0.1 + 0.2` isn't exactly `0.3`.
- **`+` joins strings;** the other operators convert to numbers.

## Remember

- `%` is a remainder (`-7 % 3` is `-1`); use `((n % m) + m) % m` for a real modulo.
- `**` is power; put parentheses around a negative base.
