## Definition

**Type coercion** is converting a value from one type to another, by JavaScript itself (implicit) or by you (explicit).

**Explicit** conversion is when you ask for it: `Number('42')`, `String(7)`, `Boolean(x)`. **Implicit** conversion (type coercion) is when JavaScript does it for you because an operator or statement needs a different type: `'5' * 2`, `if (name)`, `'Hi ' + 5`. Only three conversions exist: to **string**, to **number** and to **boolean**.

## Example

The same conversions, written two ways:

```js run
console.log(['5' * 2, Number('5') * 2]); // to number
console.log(['Level ' + 9, 'Level ' + String(9)]); // to string
console.log([!!'Goku', Boolean('Goku')]); // to boolean
```

```output
[10, 10]
['Level 9', 'Level 9']
[true, true]
```

## How it works

Every operator expects certain types. When it gets something else, it converts:

| Where                                   | Converts to                      | Example                     |
| --------------------------------------- | -------------------------------- | --------------------------- |
| `-`, `*`, `/`, `%`, `**`, unary `+`     | number                           | `'6' / '2'` → `3`           |
| `+` with a string on either side        | string                           | `1 + '2'` → `'12'`          |
| `if`, `while`, `? :`, `!`, `&&`, `\|\|` | boolean                          | `if ('')` → false           |
| `<`, `>`, `<=`, `>=`                    | number (unless both are strings) | `'10' > 9` → `true`         |
| `==`                                    | it depends (lesson 6)            | `'1' == 1` → `true`         |
| Template literals, `String()`           | string                           | `` `${[1, 2]}` `` → `'1,2'` |

Explicit conversion says what you mean, so readers (and future you) don't have to know the rules:

```js run
const input = '25';

console.log(input + 5); // implicit: joins text
console.log(Number(input) + 5); // explicit: maths
```

```output
255
30
```

Implicit coercion isn't bad in itself. `if (items.length)` and `` `Total: ${price}` `` are clear and idiomatic. The trouble starts when it surprises you: mixed types with `+` and `==` are the usual suspects.

## Key points

- **Three target types only:** string, number, boolean.
- **Explicit:** `String(x)`, `Number(x)`, `Boolean(x)` (without `new`), or `` `${x}` ``, unary `+x`, `!!x`.
- **Implicit:** maths operators want numbers; `+` prefers strings; conditions want booleans.
- **Comparisons `<` `>`** turn values into numbers, except when both sides are strings (then they compare letter by letter: `'10' < '9'` is `true`).
- **Prefer explicit conversion at boundaries:** form inputs, URL parameters and JSON are text until you convert them.

## Remember

- Coercion = converting types; explicit when you ask, implicit when an operator does it.
- There are only three conversions: to string, to number, to boolean.
