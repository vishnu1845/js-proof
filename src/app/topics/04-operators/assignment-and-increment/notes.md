## Definition

`=` stores a value in a variable or property, and the whole assignment is an **expression** whose value is the value assigned. **Compound assignment** (`+=`, `-=`, `*=`, `/=`, `%=`, `**=`, and the bitwise ones) applies an operator and assigns in one step. `++` and `--` add or subtract 1: in **prefix** form (`++x`) the expression gives the **new** value, in **postfix** form (`x++`) the **old** one.

## Example

```js run
let chakra = 10;
chakra += 5; // chakra = chakra + 5
chakra *= 2; // chakra = chakra * 2
console.log(chakra);

let clones = 1;
console.log(clones++); // gives 1, then clones becomes 2
console.log(++clones); // clones becomes 3, then gives 3
console.log(clones);
```

```output
30
1
3
3
```

## How it works

Because an assignment has a value, assignments can be **chained**; they group from the **right**:

```js run
let a;
let b;
a = b = 7; // b = 7 first, its value 7 goes into a
console.log(a, b);
console.log((a = 42)); // the assignment's value is 42
```

```output
7 7
42
```

The same fact causes the classic bug `if (x = 5)`, which assigns and then checks whether `5` is [[truthy|truthy]] (always). Linters flag it; write `===` in conditions.

Prefix vs postfix only matters when you **use** the result in the same expression. As a statement on its own (`i++;`), both just add 1. Inside bigger expressions they're easy to misread, so many style guides allow them only in simple loop counters.

Other rules:

- `const` variables can't be reassigned: `x += 1`, `x++` or `x = 2` on a `const` throws a `TypeError`.
- `++` converts to a number first: with `let s = '5'`, `s++` makes `s` the number `6`, while `s += 1` makes `'51'` (because `+` joins strings).
- `x += y` evaluates `x` once, which matters for things like `obj[getKey()] += 1`.

## Key points

- **An assignment is an expression;** its value is the assigned value.
- **Chained assignments** run right to left: `a = b = 0`.
- **Compound operators** combine an operation with `=`.
- **`++x` gives the new value, `x++` the old one.**
- **`++` converts to a number;** `+= 1` on a string joins.
- **`const` can't be reassigned** with `=`, `+=`, `++` or `--`.

## Remember

- Prefix `++x`: change, then use. Postfix `x++`: use, then change.
- Don't write `=` where you mean `===`.
