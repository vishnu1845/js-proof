## Definition

`==` (loose equality) compares two values **after** converting them to a common type, using a fixed algorithm from the spec (IsLooselyEqual). If both values already have the same type, it acts exactly like `===`. If not, it follows a short list of steps, nearly all of which end in **comparing numbers**.

## Example

```js run
console.log(['1' == 1, 0 == '', null == undefined, null == 0, true == '1', [] == 0]);
```

```output
[true, true, true, false, true, true]
```

## How it works

For `x == y`, the spec checks these steps in order:

1. **Same type?** Compare like `===` (so `NaN == NaN` is still `false`).
2. **`null` and `undefined`** are equal to each other, and to **nothing else**.
3. **Number and string:** convert the string to a number. (`'1' == 1` → `1 == 1`)
4. **BigInt and string:** convert the string to a BigInt.
5. **Boolean on either side:** convert the boolean to a number (`true` → 1, `false` → 0) and start again. (`true == '1'` → `1 == '1'` → `1 == 1`)
6. **Object and [[primitive|primitive]]:** turn the object into a primitive (ToPrimitive, hint `'default'`) and start again. (`[] == 0` → `'' == 0` → `0 == 0`)
7. **BigInt and number:** compare their mathematical values (`1n == 1` → true).
8. **Anything else:** `false`.

Walk through `[] == false` with the steps:

```js run
// 5. a boolean: false → 0          →  [] == 0
// 6. object vs number: [] → ''     →  '' == 0
// 3. string vs number: '' → 0      →  0 == 0
console.log([] == false);
```

```output
true
```

Step 2 explains two classics: `null == 0` is `false` (null only equals undefined), even though `null >= 0` is `true` (relational operators use plain ToNumber, and `null` → 0). Step 5 explains the boolean trap: `'true' == true` is `false`, because `true` becomes `1` and `'true'` becomes `NaN`:

```js run
console.log(['true' == true, 'false' == false, '0' == false, null >= 0]);
```

```output
[false, false, true, true]
```

The one widely accepted use of `==`: `value == null`, which is `true` for exactly `null` and `undefined`.

## Key points

- **Same type → same as `===`.**
- **`null == undefined`** and neither equals anything else (not `0`, not `''`, not `false`).
- **Booleans become numbers first:** `'true' == true` is `false`; `'1' == true` is `true`.
- **Objects become primitives first:** `[] == ''`, `[0] == false` are `true`.
- **Strings and numbers meet as numbers.**
- **`x == null`** is a handy "null or undefined" check; for everything else, use `===`.

## Remember

- `==` converts by a fixed recipe: booleans → numbers, objects → primitives, strings vs numbers → numbers.
- `null == undefined` is true; `null == 0` is false.
