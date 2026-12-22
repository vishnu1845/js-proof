## Definition

The famous "JavaScript is weird" puzzles all follow from the rules in this topic: **ToPrimitive** (objects → [[primitive|primitives]]), **`+` prefers strings**, **other operators want numbers**, **`!` wants booleans**, and **`==`'s recipe**. Solve each one step by step and the weirdness disappears.

## Example

```js run
console.log([[] + {}, [] + [], {} + [], [] - {}]);
```

```output
['[object Object]', '', '[object Object]', NaN]
```

## How it works

**`[] + {}`**: both are objects, so ToPrimitive turns them into strings: `''` and `'[object Object]'`. `+` with strings joins: `'[object Object]'`.

**`[] + []`**: `'' + ''` is `''`. **`[] - {}`**: `-` wants numbers: `0 - NaN` is `NaN`.

(You may have seen `{} + []` give `0` in a console. That's because a line starting with `{` is read as an empty **block**, leaving just `+[]`, which is `0`. Inside an expression, like the array above, it's `'[object Object]'`.)

**`[] == ![]`** is `true`, the most famous one:

```js run
// ![] → [] is truthy, so ![] is false      →  [] == false
// boolean → number: false → 0              →  [] == 0
// object → primitive: [] → ''              →  '' == 0
// string → number: '' → 0                  →  0 == 0
console.log([] == ![]);
```

```output
true
```

A few more, all explained by the same rules:

```js run
console.log([true + true, '3' - -'3', '1' + 1 - 1, [1, 2, 3] + '', 0.1 * 3 === 0.3]);
console.log([Math.max() < Math.min(), [,] + [,], typeof NaN]);
```

```output
[2, 6, 10, '1,2,3', false]
[true, '', 'number']
```

- `true + true`: no strings, so numbers: `1 + 1`.
- `'3' - - '3'`: `-'3'` is `-3`, and `'3' - -3` is `6`.
- `'1' + 1 - 1`: `'11'` first, then `'11' - 1` is `10`.
- `0.1 * 3 === 0.3`: not [[type-coercion|coercion]] at all, but floating-point rounding (Topic 07).
- `Math.max()` with no arguments is `-Infinity` and `Math.min()` is `Infinity`.
- `[,] + [,]`: an array with one empty slot stringifies to `''`.

## Key points

- **Solve puzzles with the rules,** one operator at a time: ToPrimitive → `+` string rule → ToNumber → `==` recipe.
- **`[] + {}`** is `'[object Object]'`; **`[] + []`** is `''`.
- **`[] == ![]`** is `true` because `![]` is `false` and both sides end up `0`.
- **A line starting with `{`** is a block, which explains console-only answers like `{} + []` → `0`.
- **In real code,** avoid mixing types: convert explicitly and use `===`. Then none of this can bite.

## Remember

- Every coercion puzzle is ToPrimitive + the `+` rule + ToNumber + the `==` recipe.
- `[] == ![]` is true: `![]` is false, and both sides become 0.
