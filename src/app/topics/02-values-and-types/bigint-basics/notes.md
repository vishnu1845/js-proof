## Definition

A **bigint** (ES2020) is a whole number of any size, written with an `n` at the end: `10n`. Normal numbers lose precision above `Number.MAX_SAFE_INTEGER` (2⁵³ − 1, about 9 quadrillion); bigints stay exact however big they get. They are their own [[primitive|primitive]] type: `typeof 10n` is `'bigint'`.

## Example

Past the safe limit, normal numbers start rounding. Bigints don't:

```js run
console.log(9007199254740991 + 2); // wrong: precision is lost
console.log(9007199254740991n + 2n); // exact
console.log(2n ** 64n);
```

```output
9007199254740992
9007199254740993n
18446744073709551616n
```

## How it works

`number` is a 64-bit floating-point value: it has room for about 15–16 exact digits. Above 2⁵³, not every whole number can be stored, so results get rounded to a nearby one. `bigint` stores as many digits as it needs.

Make a bigint with the `n` suffix or with `BigInt()`. Bigints and numbers don't mix in arithmetic, and division drops the decimal part:

```js run
console.log(BigInt(2) * 21n);
console.log(7n / 2n); // whole numbers only: the .5 is dropped

try {
  console.log(1n + 1);
} catch (error) {
  console.log(error.name); // can't mix bigint and number
}

console.log(1n == 1, 1n === 1, 2n > 1);
```

```output
42n
3n
TypeError
true false true
```

Convert on purpose when you must: `Number(big)` (may round) or `BigInt(whole)` (throws for decimals). `JSON.stringify` can't handle bigints either (it throws a `TypeError`), so send them as strings: `String(12345678901234567890n)`.

## Key points

- **Exact whole numbers of any size;** use them for IDs, money in the smallest unit, or big counters.
- **Write `123n` or `BigInt(123)`;** `typeof` is `'bigint'`.
- **No mixing:** `1n + 1` throws a `TypeError`. Convert one side first.
- **Division truncates:** `7n / 2n` is `3n`.
- **Comparisons work across types:** `1n == 1` is `true`, `1n === 1` is `false`, `2n > 1` is `true`.
- **`Math` functions don't accept bigints,** and `JSON.stringify` throws on them.
- **`Number.MAX_SAFE_INTEGER`** is 9007199254740991; check with `Number.isSafeInteger(n)`.

## Remember

- Numbers are exact only up to 2⁵³ − 1; bigints (`10n`) are exact at any size.
- Never mix bigints and numbers in maths; convert first.
