## Definition

JavaScript has **one** number type for integers and decimals alike: a **64-bit floating-point** number in the **IEEE 754** "double" format, the same as `double` in C or Java. Each number is stored as 1 sign bit, 11 exponent bits and 52 fraction bits: roughly 15–17 significant decimal digits, at any scale from tiny to huge. (`BigInt`, lesson 8, is a separate type for big whole numbers.)

## Example

```js run
console.log(1 === 1.0, typeof 42, typeof 4.2);
console.log(Number.isInteger(5.0), Number.isInteger(5.5));
console.log(Number.MAX_VALUE, Number.MIN_VALUE);
console.log(0.5 + 0.25, 1 / 3);
```

```output
true number number
true false
1.7976931348623157e+308 5e-324
0.75 0.3333333333333333
```

## How it works

A double works like scientific notation in base 2: `sign × 1.fraction × 2^exponent`. That design gives a huge **range** (`Number.MAX_VALUE` is about 1.8 × 10³⁰⁸, the smallest positive number is 5 × 10⁻³²⁴) with a fixed amount of **precision** (52 fraction bits).

Consequences you'll meet in the next lessons:

- **"Integer" is just a value, not a type.** `5` and `5.0` are the same number; `Number.isInteger` checks the value.
- **Decimals like `0.1` can't be stored exactly** in binary, so tiny errors appear (lesson 2).
- **Whole numbers are exact only up to 2⁵³** (lesson 3).
- **There are special values:** `Infinity`, `-Infinity` and `NaN` (lesson 4).
- **There's a negative zero, `-0`.** It's `=== 0`, but it shows up in results like `0 * -1` and `1 / -0` is `-Infinity`. Only `Object.is` tells it apart.

```js run
console.log([0 * -1, -0 + 0, 1 / -0, Math.sign(-0)]);
console.log(-0 === 0, Object.is(-0, 0));
```

```output
[-0, 0, -Infinity, -0]
true false
```

The same format is used by nearly every language and every CPU, so none of this is a JavaScript bug: Python, Java and C# give the same results.

## Key points

- **One `number` type:** 64-bit IEEE 754 doubles, for integers and decimals.
- **~15–17 significant digits** of precision, with a huge range.
- **`5 === 5.0`;** `Number.isInteger` checks the value.
- **Special values:** `Infinity`, `-Infinity`, `NaN`, and `-0`.
- **`Object.is(x, -0)`** is the reliable test for negative zero.
- **`BigInt`** is the separate type for very big whole numbers.

## Remember

- Every JavaScript number is a 64-bit float.
- Precision is limited, so decimals and very big integers aren't always exact.
