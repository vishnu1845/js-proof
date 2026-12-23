## Definition

For [[type-coercion|coercion]] puzzles you need three rules: **`+` with a text makes text**, all other math makes **numbers**, and **`if`** asks for [[truthy|truthy]] or [[falsy|falsy]].

Objects and arrays become a simple value first: `[1, 2]` → `'1,2'`, `{}` → `'[object Object]'`.

## Example

```js run
console.log(1 + '2', '3' - 1, '4' * '2');
console.log([] + [], [] + {}, [1, 2] + 3);
console.log(+true, +'', +' 5 ', +'5px');
```

```output
12 2 8
 [object Object] 1,23
1 0 5 NaN
```

## How it works

**To a number:**

| Value                                | Number |
| ------------------------------------ | ------ |
| `''`, `' '`, `[]`, `null`, `false`   | 0      |
| `true`                               | 1      |
| `'5'`, `[5]`                         | 5      |
| `undefined`, `'5px'`, `{}`, `[1, 2]` | `NaN`  |

**Falsy** are only: `false`, `0`, `-0`, `0n`, `''`, `null`, `undefined`, `NaN`. Everything else is truthy, also `[]`, `{}` and `'0'`.

**`==` in four steps:** same type → like `===`. `null` and `undefined` → only equal to each other. Otherwise make numbers. An object becomes a simple value first:

```js run
console.log(null == undefined, null == 0);
console.log('' == 0, '0' == false, [] == false);
console.log(NaN == NaN);
```

```output
true false
true true true
false
```

**From left to right:** the order decides when `+` becomes text:

```js run
console.log(1 + 2 + '3', '1' + 2 + 3);
console.log(3 > 2 > 1); // (3 > 2) is true, and true > 1 is 1 > 1
```

```output
33 123
false
```

## Key points

- **In real code use `===`,** and convert on purpose with `Number(…)` and `String(…)`.
- **`+` alone in front** makes a number: `+'5'`.
- **`!!value`** makes a boolean.
- **Say "I'd never write this, but here's what happens".** That's a good sentence in an interview.

## Remember

- `+` and a text → text. Other math → number.
- `[]` is truthy, but `[] == false`.
