## Definition

The **conditional (ternary) operator** `condition ? a : b` is the only operator with three operands: it evaluates to `a` if `condition` is [[truthy|truthy]], otherwise to `b`. Unlike `if`, it's an **expression**, so it can go anywhere a value can. The **comma operator** `a, b` evaluates both and gives the value of the **last** one.

## Example

```js run
const power = 9001;
const label = power > 9000 ? "It's over 9000!" : 'Not impressive';
console.log(label);

const items = 1;
console.log(`${items} ${items === 1 ? 'scroll' : 'scrolls'}`);
```

```output
It's over 9000!
1 scroll
```

## How it works

Only the chosen branch is evaluated, so `ok ? save() : warn()` calls exactly one function.

Ternaries can be **chained**; they group from the right, so this reads like an `if...else if` ladder:

```js run
function grade(score) {
  return score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 50 ? 'C' : 'F';
}

console.log([grade(95), grade(80), grade(60), grade(10)]);
```

```output
['A', 'B', 'C', 'F']
```

Keep chains short and one condition per line. If a branch needs statements, or the nesting gets deep, an `if` or a lookup object is clearer.

**The comma operator** is rare in hand-written code. Its two real uses:

- several updates in a `for` header: `for (let i = 0, j = 10; i < j; i++, j--)`;
- a quick log in an arrow body: `const f = (x) => (console.log(x), x * 2);`.

Commas in function calls, arrays, objects and `let a, b` declarations are **separators**, not the comma operator.

```js run
const result = (1, 2, 3);
console.log(result);

for (let i = 0, j = 3; i < j; i++, j--) {
  console.log(i, j);
}
```

```output
3
0 3
1 2
```

## Key points

- **`cond ? a : b`** is an expression: use it in assignments, returns, template literals.
- **Only the chosen branch runs.**
- **Chained ternaries group right;** keep them short and readable.
- **The comma operator** evaluates left to right and returns the last value.
- **Mostly seen in `for` headers;** most commas are just separators.

## Remember

- Use a ternary to choose between two values; use `if` to choose between two actions.
- `(a, b)` is `b`, after running `a`.
