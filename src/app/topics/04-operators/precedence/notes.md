## Definition

**Precedence** decides which operator is applied first when an expression mixes them: `*` before `+`, `&&` before `||`, and so on. **Associativity** decides the order for operators of the same precedence: most go **left to right** (`a - b - c` is `(a - b) - c`), but `**`, assignment and the ternary go **right to left**. Parentheses override both.

## Example

```js run
console.log(2 + 3 * 4, (2 + 3) * 4);
console.log(10 - 4 - 3, 2 ** (3 ** 2));
console.log(true || (false && false), (true || false) && false);
console.log(typeof 1 + 2);
```

```output
14 20
3 512
true false
number2
```

## How it works

A practical ranking, from binds **tightest** to **weakest** (not the full table):

| Level | Operators                                       | Associativity |
| ----- | ----------------------------------------------- | ------------- |
| 1     | grouping `( )`                                  | —             |
| 2     | member access `.` `?.` `[]`, calls `f()`, `new` | left          |
| 3     | postfix `x++` `x--`                             | —             |
| 4     | prefix `!` `typeof` `-x` `+x` `++x` `await`     | right         |
| 5     | `**`                                            | **right**     |
| 6     | `*` `/` `%`                                     | left          |
| 7     | `+` `-`                                         | left          |
| 8     | shifts `<<` `>>` `>>>`                          | left          |
| 9     | `<` `>` `<=` `>=` `in` `instanceof`             | left          |
| 10    | `==` `!=` `===` `!==`                           | left          |
| 11    | `&`, then `^`, then `\|`                        | left          |
| 12    | `&&`, then `\|\|` and `??`                      | left          |
| 13    | `? :` ternary                                   | **right**     |
| 14    | `=` `+=` `??=` … assignment, arrow `=>`         | **right**     |
| 15    | comma `,`                                       | left          |

The traps come from **unary operators binding tightly**:

- `typeof 1 + 2` is `(typeof 1) + 2`, so `'number' + 2`, which is `'number2'`.
- `!user.role === 'admin'` is `(!user.role) === 'admin'`: a boolean compared with a string, always `false`. Write `user.role !== 'admin'`.
- `-2 ** 2` is a `SyntaxError`: JavaScript refuses to guess.

…and from **`&`, `|` binding weaker than `===`** (lesson 8), and from mixing `??` with `||` or `&&`, which needs parentheses.

**Precedence is not evaluation order.** Operands are still evaluated left to right: in `a() + b() * c()`, the calls run `a`, `b`, `c`, and only the multiplication happens before the addition.

The best rule: when an expression mixes operators from different rows, add **parentheses**. They cost nothing and make the meaning obvious.

## Key points

- **Precedence:** which operator binds first; **associativity:** order within the same level.
- **`**`, assignment and `? :` are right-associative;** most others are left.
- **Unary operators (`!`, `typeof`, `-`) bind very tightly.**
- **`&&` before `||`;** `&`/`|` weaker than comparisons.
- **Operands still evaluate left to right.**
- **When in doubt, use parentheses.**

## Remember

- `*` before `+`, `&&` before `||`, `!` and `typeof` before almost everything.
- Mixed operators? Add parentheses.
