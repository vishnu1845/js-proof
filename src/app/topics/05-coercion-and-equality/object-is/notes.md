## Definition

`Object.is(a, b)` (ES2015) checks whether two values are **the same value**. It works like `===` with the two special cases fixed: `Object.is(NaN, NaN)` is `true`, and `Object.is(0, -0)` is `false`. JavaScript uses a fourth comparison too, **SameValueZero**, for `includes`, `Map` and `Set`: like `Object.is`, but with `0` and `-0` treated as equal.

## Example

```js run
console.log([NaN === NaN, Object.is(NaN, NaN)]);
console.log([0 === -0, Object.is(0, -0)]);
console.log([Object.is('Goku', 'Goku'), Object.is({}, {})]);
```

```output
[false, true]
[true, false]
[true, false]
```

## How it works

JavaScript has four ways to compare values:

| Comparison              | Converts types? | `NaN` vs `NaN` | `0` vs `-0` | Used by                    |
| ----------------------- | --------------- | -------------- | ----------- | -------------------------- |
| `==`                    | Yes             | `false`        | `true`      | `==`, `!=`                 |
| `===`                   | No              | `false`        | `true`      | `===`, `switch`, `indexOf` |
| SameValueZero           | No              | `true`         | `true`      | `includes`, `Map`, `Set`   |
| `Object.is` (SameValue) | No              | `true`         | `false`     | `Object.is`                |

The difference shows up when you search for `NaN`:

```js run
const readings = [3, NaN, 7];

console.log(readings.indexOf(NaN)); // uses ===: never finds NaN
console.log(readings.includes(NaN)); // uses SameValueZero: finds it
console.log(new Set([NaN, NaN]).size); // one NaN in a Set
```

```output
-1
true
1
```

`-0` is a real value in JavaScript: it comes from things like `-1 * 0` or `Math.round(-0.4)`, and `1 / -0` is `-Infinity`. You rarely need to care, but `Object.is` is the way to spot it. React uses `Object.is` to decide whether state changed.

## Key points

- **`Object.is` = `===` but `NaN` equals `NaN` and `0` differs from `-0`.**
- **SameValueZero** (`includes`, `Map`, `Set`): `NaN` equals `NaN`, `0` equals `-0`.
- **`indexOf` uses `===`,** so it can't find `NaN`; `includes` can.
- **Objects are still compared by identity** in all four.
- **Use `Number.isNaN(x)`** to test for `NaN`; use `Object.is(x, -0)` to test for negative zero.

## Remember

- `Object.is(NaN, NaN)` is true and `Object.is(0, -0)` is false; otherwise it's `===`.
- `includes` finds `NaN`; `indexOf` doesn't.
