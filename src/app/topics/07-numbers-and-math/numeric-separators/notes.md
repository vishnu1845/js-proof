## Definition

**Numeric separators** (ES2021) let you put underscores `_` between digits in number **literals** to make them readable: `1_000_000` is exactly `1000000`. They're only for source code: the value is the same, they never appear when printing, and string conversion functions like `Number('1_000')` don't accept them.

## Example

```js run
const population = 1_40_00_00_000; // grouped the Indian way
const budget = 1_000_000;
const fraction = 0.000_001;
const mask = 0b1111_0000;
const colour = 0xff_99_00;

console.log(population, budget, fraction, mask, colour);
console.log(1_000 === 1000);
```

```output
1400000000 1000000 0.000001 240 16750848
true
```

## How it works

The underscores are simply ignored by the parser, so you can group digits any way that helps: thousands, lakhs and crores, bytes in a hex value, nibbles in binary.

Rules (each breaks with a `SyntaxError`):

- **Only between digits:** not at the start (`_100` is a variable name!), not at the end (`100_`), not next to the decimal point (`1_.5`, `1._5`) or the exponent `e`.
- **One at a time:** `1__000` is invalid.
- **Not right after a leading `0`:** `0_1` is invalid (it would look like an old octal literal).

They work in all numeric literals: decimal, binary `0b`, octal `0o`, hex `0x`, and `BigInt` (`1_000_000n`).

**Strings are a different story.** The conversion functions follow their own rules and don't know about separators:

```js run
console.log([Number('1_000'), parseInt('1_000', 10), parseFloat('1_000.5')]);
```

```output
[NaN, 1, 1]
```

So don't put underscores in data, JSON or user input; strip them first if you must accept them.

## Key points

- **`1_000_000` is `1000000`:** underscores only improve readability.
- **Allowed in all number literals,** including binary, hex and BigInt.
- **Only single underscores between digits.**
- **`Number('1_000')` is `NaN`;** `parseInt` stops at the underscore.
- **They're never printed:** output shows plain digits.

## Remember

- Separators are for code you read, not data you parse.
- Group digits however makes sense: thousands, lakhs, bytes.
