## Definition

A double has 52 fraction bits, so whole numbers are exact only up to **2⁵³ − 1**, which is `Number.MAX_SAFE_INTEGER` (9 007 199 254 740 991). Beyond that, not every integer can be stored, and some silently become their neighbour. `Number.isSafeInteger(n)` (ES2015) checks that a value is a whole number inside the safe range.

## Example

```js run
console.log(Number.MAX_SAFE_INTEGER);
console.log(2 ** 53 === 2 ** 53 + 1); // two different integers, one double
console.log(9007199254740993); // stored as its neighbour
console.log(Number.isSafeInteger(2 ** 53 - 1), Number.isSafeInteger(2 ** 53));
```

```output
9007199254740991
true
9007199254740992
true false
```

## How it works

Up to 2⁵³ every integer has its own double. Above it, the gap between neighbouring doubles becomes 2, then 4, then 8…, so odd numbers can't be represented at all. Arithmetic there still "works" but the results are rounded, which is the worst kind of bug: silent.

Where this bites in real code:

- **IDs from APIs.** Databases and services (Twitter/X, Discord, many 64-bit IDs) use numbers above 2⁵³. `JSON.parse` turns them into rounded doubles, so two different IDs can collide. That's why such APIs also send IDs **as strings**; keep them as strings.
- **Timestamps in nanoseconds, large counters, cryptography.**
- **Multiplying big numbers:** the result may leave the safe range even if the inputs didn't.

What to do:

- Check inputs with `Number.isSafeInteger` when exactness matters.
- Keep big identifiers as **strings** (you rarely do maths on IDs).
- Use **`BigInt`** (lesson 8) for exact big-integer maths.

`Number.MIN_SAFE_INTEGER` is the negative limit, −(2⁵³ − 1). Don't confuse the safe limit with `Number.MAX_VALUE` (about 1.8 × 10³⁰⁸), the largest double at all, which is nowhere near exact.

## Key points

- **Integers are exact up to `Number.MAX_SAFE_INTEGER`** (2⁵³ − 1).
- **Beyond it, integers get rounded silently.**
- **`Number.isSafeInteger`** checks whole + inside the range.
- **Big IDs from APIs: keep them as strings.**
- **Exact big-number maths: `BigInt`.**

## Remember

- Above 9 007 199 254 740 991, integers stop being exact.
- Big IDs are strings; big maths is `BigInt`.
