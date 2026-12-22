## Definition

When a value is used as a condition, it's converted to a boolean. Exactly **8** values become `false`: `false`, `0`, `-0`, `0n`, `''` (the empty string), `null`, `undefined` and `NaN`. These are the **falsy** values. Every other value is **truthy**, including `'0'`, `'false'`, `[]`, `{}` and every function.

## Example

```js run
const falsy = [false, 0, -0, 0n, '', null, undefined, NaN];
console.log(falsy.map(Boolean));

const surprises = ['0', 'false', ' ', [], {}, () => {}];
console.log(surprises.map(Boolean));
```

```output
[false, false, false, false, false, false, false, false]
[true, true, true, true, true, true]
```

## How it works

ToBoolean doesn't look inside values: an empty array or object is still an object, so it's truthy. That surprises people coming from Python, where an empty list is falsy. To test "is this array empty?", check its length:

```js run
const team = [];

if (team) console.log('truthy: an empty array is still an object');
if (team.length) console.log('has members');
else console.log('no members yet');
```

```output
truthy: an empty array is still an object
no members yet
```

`&&` and `||` use truthiness too, but they return **one of the operands**, not a boolean. `a || b` returns `a` if it's truthy, else `b`. `a && b` returns `a` if it's falsy, else `b`:

```js run
console.log('' || 'Anonymous');
console.log('Naruto' || 'Anonymous');
console.log(0 && 'never reached');
console.log('Goku' && 'Vegeta');
```

```output
Anonymous
Naruto
0
Vegeta
```

That's why `||` is risky for defaults: a real `0` or `''` gets replaced. Use `??` (only `null`/`undefined`) when those are valid values.

## Key points

- **The 8 falsy values:** `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined`, `NaN`.
- **Everything else is truthy:** `'0'`, `'false'`, `' '`, `[]`, `{}`, functions, `new Boolean(false)`.
- **Empty arrays and objects are truthy;** check `array.length` or `Object.keys(obj).length`.
- **`!!value`** or `Boolean(value)` converts explicitly.
- **`||` and `&&` return an operand,** not `true`/`false`.
- **`??` for defaults** when `0`, `''` or `false` are meaningful.

## Remember

- 8 falsy values: false, 0, -0, 0n, '', null, undefined, NaN. Everything else is truthy.
- `[]` and `{}` are truthy; `'0'` and `'false'` are truthy too.
