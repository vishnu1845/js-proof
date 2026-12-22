## Definition

`+` is two operators in one: **addition** and **string joining**. It first turns both sides into [[primitive|primitives]] (hint `'default'`). Then, if **either** side is a string, it converts the other to a string and joins them. Only when neither side is a string does it convert both to numbers and add. Strings win.

## Example

```js run
console.log([1 + 2, '1' + 2, 1 + '2', 1 + 2 + '3', '1' + 2 + 3]);
```

```output
[3, '12', '12', '33', '123']
```

## How it works

`+` works left to right, one pair at a time. In `1 + 2 + '3'`, the first `+` sees two numbers (`3`), the second sees a number and a string (`'33'`). In `'1' + 2 + 3`, the string comes first, so everything after it joins.

The other maths operators (`-`, `*`, `/`, `%`, `**`) have no string mode: they always convert to numbers. That makes mixed expressions lopsided:

```js run
console.log(['10' + 5, '10' - 5, '10' * '2', '3' + 4 * 5]);
```

```output
['105', 5, 20, '320']
```

(`*` happens before `+`, so `'3' + 4 * 5` is `'3' + 20`.)

Unary `+` (just one value) is different again: it always converts to a number. It's a short way to write `Number(x)`:

```js run
const age = '25';

console.log([+age + 1, +'', +'3px', +true, +[]]);
```

```output
[26, 0, NaN, 1, 0]
```

`null`, `undefined` and booleans follow the number rules when no string is involved: `null + 1` is `1` (null → 0), `undefined + 1` is `NaN`, `true + true` is `2`.

## Key points

- **If either side of `+` is a string, it joins.** Otherwise it adds numbers.
- **Left to right:** `1 + 2 + '3'` is `'33'`, `'1' + 2 + 3` is `'123'`.
- **Other maths operators always convert to numbers:** `'10' - 5` is `5`.
- **Unary `+x`** converts to a number, like `Number(x)`.
- **Objects become primitives first:** `[] + {}` is `'' + '[object Object]'`.
- **Use template literals to build text** and `Number()` before adding user input.

## Remember

- `+` joins when either side is a string, otherwise adds.
- `-`, `*`, `/` always do maths; unary `+` converts to a number.
