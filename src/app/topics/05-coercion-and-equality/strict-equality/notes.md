## Definition

`===` (strict equality) never converts. Two values are strictly equal only if they have the **same type** and the **same value**. For objects, "same value" means **the same object**. It has just two special cases: `NaN === NaN` is `false`, and `0 === -0` is `true`. Default to `===` (and `!==`) everywhere.

## Example

```js run
console.log(['1' === 1, 1 === 1, null === undefined, 'Goku' === 'Goku']);
console.log([[] === [], NaN === NaN, 0 === -0]);
```

```output
[false, true, false, true]
[false, false, true]
```

## How it works

The rules are short enough to keep in your head:

1. **Different types → `false`.** No conversion, ever.
2. **Numbers:** equal values are equal, except `NaN` (never equal to anything, even itself); `0` and `-0` count as equal.
3. **Strings, booleans, [[bigint|bigints]], `null`, `undefined`:** equal if they're the same value.
4. **Symbols:** equal only to themselves.
5. **Objects (arrays, functions…):** equal only if both sides are the **same object**.

That's why we default to it: you can predict the answer without remembering any conversion table, and type bugs show up as `false` instead of hiding:

```js run
const input = '0'; // from a form

console.log(input == false); // true: a surprising match
console.log(input === '0'); // say what you mean
```

```output
true
true
```

To compare **contents** of objects, `===` won't do: compare the fields you care about, or use a deep-equality helper. To find `NaN`, use `Number.isNaN(x)`.

## Key points

- **`===` = same type and same value;** no [[type-coercion|coercion]].
- **Objects:** same reference only. `{} === {}` is `false`.
- **`NaN !== NaN`;** test with `Number.isNaN(x)`.
- **`0 === -0`** is `true` (use `Object.is` to tell them apart, next lesson).
- **Linters enforce it** (ESLint `eqeqeq`), often with an exception for `== null`.
- **`switch` uses `===`** to match its cases.

## Remember

- Default to `===` and `!==`: no conversions, no surprises.
- The only special cases: `NaN` isn't equal to itself, and `0 === -0`.
