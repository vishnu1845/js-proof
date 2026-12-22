## Definition

**`BigInt`** (ES2020) is a separate [[primitive|primitive]] type for **whole numbers of any size**, exact to the last digit. Write it with an `n` suffix (`9007199254740993n`) or convert with `BigInt(value)`. BigInts and ordinary numbers **can't be mixed** in arithmetic; you convert one side explicitly.

## Example

```js run
const big = 2n ** 64n;
console.log(big, typeof big);
console.log(9007199254740993n + 1n); // exact, unlike numbers
console.log([7n / 2n, -7n / 2n, 7n % 2n]); // division drops the remainder
console.log([BigInt('123456789012345678901234567890'), BigInt(42)]);
```

```output
18446744073709551616n bigint
9007199254740994n
[3n, -3n, 1n]
[123456789012345678901234567890n, 42n]
```

## How it works

**Operators:** `+ - * ** %` work as usual; `/` **truncates** towards zero (no decimals); bitwise operators work except `>>>`. Unary `+` throws (`+10n`), because it would convert to a number; use `Number(big)` explicitly.

**No mixing:** `1n + 1` throws a `TypeError`. The language refuses to guess whether you want a possibly-rounded number or a BigInt. Convert deliberately: `BigInt(n)` (throws a `RangeError` for decimals like `1.5`) or `Number(big)` (may lose precision).

**Comparisons do mix:** `2n > 1`, `1n < 1.5` and `1n == 1` all work; `1n === 1` is `false` (different types). BigInts sort and compare fine alongside numbers.

```js run
const errors = [];
try {
  1n + 1;
} catch (e) {
  errors.push(e.name);
}
try {
  BigInt(1.5);
} catch (e) {
  errors.push(e.name);
}
try {
  JSON.stringify({ id: 1n });
} catch (e) {
  errors.push(e.name);
}
console.log(errors);
console.log([1n == 1, 1n === 1, 2n > 1, 0n ? 'truthy' : 'falsy']);
```

```output
['TypeError', 'RangeError', 'TypeError']
[true, false, true, 'falsy']
```

Other limits:

- **`Math` functions don't accept BigInt** (`Math.max(1n, 2n)` throws).
- **`JSON.stringify` throws** for BigInt; send them as strings (`big.toString()`).
- **Slower than numbers**, so use them only when you need exact big integers: IDs, money in very small units, cryptography, factorials, large counters.
- **`BigInt.asUintN(64, x)` / `asIntN`** wrap a value to a fixed bit width, like 64-bit integers in other languages.

## Key points

- **`BigInt`: exact whole numbers of any size;** literal `123n`.
- **No mixing with numbers in arithmetic:** convert explicitly.
- **`/` truncates;** there are no decimals.
- **Comparisons with numbers work;** `===` is `false` across types.
- **`JSON.stringify` and `Math` don't support BigInt.**
- **Use only when exactness matters;** numbers are faster.

## Remember

- `10n ** 30n` is exact; `1n + 1` is a `TypeError`.
- Convert on purpose: `BigInt(x)` or `Number(big)`.
