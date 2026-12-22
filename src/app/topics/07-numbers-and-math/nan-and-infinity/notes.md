## Definition

**`NaN`** is the result of a failed calculation. **`Infinity`** is a number that got too big, or a division by zero.

`0 / 0` is `NaN`, and `1 / 0` is `Infinity`. `NaN` is the only value that is **not equal to itself**.

## Example

```js run
console.log([0 / 0, Number('Goku'), Math.sqrt(-1), NaN + 1]);
console.log(NaN === NaN, Object.is(NaN, NaN), typeof NaN);
console.log([isNaN('Goku'), Number.isNaN('Goku'), Number.isNaN(NaN)]);
console.log([1 / 0, -1 / 0, 2 ** 1024, Infinity - Infinity]);
```

```output
[NaN, NaN, NaN, NaN]
false true number
[true, false, true]
[Infinity, -Infinity, Infinity, NaN]
```

## How it works

`NaN`, `Infinity` and `-Infinity` are all of type `number`. Test them with `Number.isNaN` and `Number.isFinite` (ES2015), not the older global `isNaN` and `isFinite`, which convert their argument first.

**`NaN` spreads:** any maths with `NaN` gives `NaN`, so one bad input can quietly ruin a whole calculation. And since `NaN !== NaN`, `if (x === NaN)` is always `false`.

**`isNaN(x)` vs `Number.isNaN(x)`:** the global `isNaN` first **converts** `x` to a number, so it answers "would this become NaN?": `isNaN('Goku')` is `true`, `isNaN('')` is `false`. `Number.isNaN` doesn't convert: it's `true` only for the actual `NaN` value. Same story with `isFinite('5')` (`true`) vs `Number.isFinite('5')` (`false`).

| Check                | `NaN` | `'abc'` | `''`  | `'5'` | `Infinity` |
| -------------------- | ----- | ------- | ----- | ----- | ---------- |
| `isNaN(x)`           | true  | true    | false | false | false      |
| `Number.isNaN(x)`    | true  | false   | false | false | false      |
| `Number.isFinite(x)` | false | false   | false | false | false      |

**Infinity** behaves like a value larger than any number: `Infinity > 1e308` is `true`, `Infinity + 1` is `Infinity`, but `Infinity - Infinity` and `Infinity * 0` are `NaN`. Doubles overflow to `Infinity` above about 1.8 × 10³⁰⁸.

The best "is this a usable number?" check for input is usually `Number.isFinite(x)`: it rejects `NaN`, both infinities and non-numbers in one go.

Array methods differ too: `[NaN].includes(NaN)` is `true`, but `[NaN].indexOf(NaN)` is `-1` (Topic 05).

## Key points

- **`NaN` = a failed numeric result;** it spreads through maths.
- **`NaN !== NaN`;** test with `Number.isNaN` or `Object.is`.
- **Global `isNaN`/`isFinite` convert first;** the `Number.` versions don't.
- **`Infinity`** comes from overflow or dividing by zero.
- **`Number.isFinite(x)`** is the best "real, usable number" check.
- **All of them are `typeof 'number'`.**

## Remember

- Use `Number.isNaN` and `Number.isFinite`, never `=== NaN`.
- One `NaN` in a calculation makes the whole result `NaN`.
