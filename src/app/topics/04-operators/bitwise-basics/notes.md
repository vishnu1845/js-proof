## Definition

**Bitwise operators** work on numbers as **32-bit integers**, bit by bit: `&` (AND), `|` (OR), `^` (XOR), `~` (NOT), `<<` (shift left), `>>` (shift right, keeps the sign) and `>>>` (shift right, fills with zeros). You won't need them often, but you'll see them in flags, permissions, hashing, graphics and old code.

## Example

```js run
const a = 0b0110; // 6
const b = 0b0011; // 3

console.log(a & b, a | b, a ^ b); // 0010, 0111, 0101
console.log(1 << 3, 16 >> 2, ~5);
console.log((5).toString(2), parseInt('101', 2));
```

```output
2 7 5
8 4 -6
101 5
```

## How it works

Each operator lines up the bits of both numbers:

| Operator | A bit is 1 when…                                       |
| -------- | ------------------------------------------------------ |
| `a & b`  | both bits are 1                                        |
| `a \| b` | either bit is 1                                        |
| `a ^ b`  | the bits differ                                        |
| `~a`     | the bit was 0 (every bit flips, so `~n` is `-(n + 1)`) |

The most useful pattern is **flags**: each power of two is one switch, and one number holds them all:

```js run
const READ = 1; // 001
const WRITE = 2; // 010
const EXECUTE = 4; // 100

let permissions = READ | WRITE; // turn on: 011
console.log((permissions & WRITE) !== 0); // is WRITE on?
permissions &= ~WRITE; // turn off: 001
console.log((permissions & WRITE) !== 0, permissions);
console.log((permissions & EXECUTE) !== 0);
```

```output
true
false 1
false
```

Things to know:

- **Everything is converted to a 32-bit integer first,** so decimals are cut off and big numbers wrap around: `2 ** 32 | 0` is `0`. That's why `x | 0` or `~~x` as a "fast `Math.trunc`" breaks for numbers beyond about ±2.1 billion. Use `Math.trunc`.
- **`n & 1`** is `1` for odd and `0` for even integers.
- **`x >>> 0`** turns a number into an unsigned 32-bit integer.
- **`~str.indexOf(x)`** was an old trick for "contains" (`~-1` is `0`). Use `includes`.
- **Precedence trap:** `&`, `|` and `^` bind **weaker** than `===`, so `flags & WRITE === 0` means `flags & (WRITE === 0)`. Always use parentheses.
- **BigInts** support the bitwise operators too (not `>>>`), without the 32-bit limit.

## Key points

- **Bitwise operators work on 32-bit integers,** bit by bit.
- **Flags:** `|` turns on, `& ~` turns off, `&` checks, `^` toggles.
- **Decimals are truncated and big numbers wrap:** prefer `Math.trunc` over `| 0`.
- **`~n` is `-(n + 1)`.**
- **Wrap bitwise tests in parentheses:** they bind weaker than `===`.

## Remember

- Bitwise = 32-bit integer maths, one bit at a time.
- For flags: `|` set, `& ~` clear, `&` test (in parentheses).
