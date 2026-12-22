## Definition

The spec defines three conversion operations that every [[type-coercion|coercion]] uses. **ToString** turns a value into text. **ToNumber** turns it into a number (or `NaN` when that's impossible). **ToBoolean** turns it into `true` or `false`. `String()`, `Number()` and `Boolean()` call them directly, and operators call them for you.

## Example

```js run
console.log([String(42), String(null), String([1, 2]), String({})]);
console.log([Number('  12  '), Number(''), Number('12px'), Number(true), Number(null)]);
console.log([Boolean('false'), Boolean(0), Boolean([]), Boolean('')]);
```

```output
['42', 'null', '1,2', '[object Object]']
[12, 0, NaN, 1, 0]
[true, false, true, false]
```

## How it works

**ToNumber** is the one with surprises:

| Value                   | `Number(value)`                                            |
| ----------------------- | ---------------------------------------------------------- |
| `'42'`, `'  42  '`      | `42` (spaces around are ignored)                           |
| `''`, `'   '`           | `0`                                                        |
| `'42px'`, `'abc'`       | `NaN`                                                      |
| `'0x1F'`, `'1e3'`       | `31`, `1000`                                               |
| `true` / `false`        | `1` / `0`                                                  |
| `null`                  | `0`                                                        |
| `undefined`             | `NaN`                                                      |
| `[]` / `[7]` / `[1, 2]` | `0` / `7` / `NaN` (via their string: `''`, `'7'`, `'1,2'`) |
| `{}`                    | `NaN`                                                      |

`null → 0` but `undefined → NaN` is worth remembering: `null + 1` is `1`, `undefined + 1` is `NaN`.

**ToString** is mostly what you'd expect: numbers print as you'd write them, `null` → `'null'`, `undefined` → `'undefined'`, arrays join their items with commas (`[1, [2, 3]]` → `'1,2,3'`), and plain objects become `'[object Object]'` unless they have their own `toString`.

**ToBoolean** is the simplest: a short list of values become `false` (the [[falsy|falsy]] values, next lesson), and **everything else** becomes `true`, including `'false'`, `'0'`, `[]` and `{}`.

For reading numbers out of text, `parseInt` and `parseFloat` are more forgiving than `Number`: they read digits from the start and stop at the first character they can't use:

```js run
console.log(Number('42px'), parseInt('42px'), parseFloat('3.5kg'));
console.log(parseInt('px42'), parseInt(0.0000005));
```

```output
NaN 42 3.5
NaN 5
```

That last one is a famous trap. `parseInt` expects a string, so the **number** `0.0000005` is converted first, and its string form is `'5e-7'`. `parseInt` reads the leading `5` and stops at the `e`. Always pass strings to `parseInt`, and give it a radix: `parseInt(text, 10)`.

## Key points

- **`Number()` is strict:** the whole string must be a number (spaces aside); `''` is `0`.
- **`parseInt` / `parseFloat` are lenient:** they read a leading number and ignore the rest. Use `parseInt(text, 10)`.
- **`null` → 0, `undefined` → NaN.**
- **Arrays convert through their string:** `[]` → `''` → `0`; `[1, 2]` → `'1,2'` → `NaN`.
- **Symbols refuse implicit conversion:** `` `${Symbol()}` `` throws a `TypeError`; `String(Symbol('x'))` works.
- **BigInt:** `Number(10n)` works, but `+10n` throws a `TypeError`.

## Remember

- Three operations: ToString, ToNumber, ToBoolean; every coercion is one of them.
- `Number('')` is `0`, `Number('12px')` is `NaN`, `Number(null)` is `0`, `Number(undefined)` is `NaN`.
