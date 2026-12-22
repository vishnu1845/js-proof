## Definition

**`Math.sumPrecise(numbers)`** (ES2026) adds up an iterable of numbers and returns the **correctly rounded** sum: as if every number were added with unlimited precision and rounded only once at the end. A normal `+` loop rounds after every step, so errors pile up, and big numbers can "swallow" small ones.

## Example

```js run
const values = [1e20, 0.1, -1e20];

console.log(values.reduce((sum, n) => sum + n, 0)); // 0.1 got lost
console.log(Math.sumPrecise(values));

const tenths = Array(10).fill(0.1);
console.log(
  tenths.reduce((sum, n) => sum + n, 0),
  Math.sumPrecise(tenths),
);
```

```output
0
0.1
0.9999999999999999 1
```

## How it works

In the loop, `1e20 + 0.1` has to fit in one double. Near 10²⁰ the gap between doubles is about 16 000, so `0.1` vanishes, and subtracting `1e20` leaves `0`. `Math.sumPrecise` keeps track of the lost parts (using an exact algorithm) and only rounds the final total, so it finds the `0.1`.

What it doesn't do: it can't make `0.1` itself exact. `Math.sumPrecise([0.1, 0.2])` is still `0.30000000000000004`, because those two doubles really do add up to slightly more than `0.3`. It removes the **extra** error from adding, not the error of storing decimals (lesson 2).

Details:

- **Takes any iterable** of numbers: arrays, `Set`s, generators.
- **No conversion:** a string or BigInt in the list throws a `TypeError`. That's stricter than `+`, on purpose.
- **Empty input returns `-0`** (the neutral value for adding doubles), which prints as `-0` and equals `0`.
- **`NaN` or `Infinity` in the input** behave like normal addition (`NaN` in, `NaN` out).
- **New:** Chrome and Edge 147+, Firefox 137+, Safari 26.2+. Check support or [[polyfill|polyfill]] for older browsers; the classic fallback is **Neumaier (compensated) summation**.

Use it for long sums where accuracy matters: totals of many measurements, statistics, financial reports in [[floating-point|floating point]]. For everyday small sums, `+` is fine; for money, integers of the smallest unit are still best.

## Key points

- **`Math.sumPrecise(iterable)`** (ES2026) returns the correctly rounded sum.
- **Prevents error build-up** and small values vanishing next to huge ones.
- **Doesn't fix decimal storage:** `0.1 + 0.2` is still not `0.3`.
- **Strict input:** only numbers; others throw a `TypeError`.
- **Empty input gives `-0`.**
- **Newer than most features:** check support.

## Remember

- For long floating-point sums, `Math.sumPrecise` beats a `+` loop.
- It rounds once at the end; a loop rounds at every step.
