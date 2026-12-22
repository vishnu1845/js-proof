## Definition

A **rest parameter** (ES2015), written `...name` as the **last** parameter, collects all remaining arguments into a **real array**. Before it, functions used the **`arguments`** object: an array-like list of every argument, available in regular functions (not [[arrow-function|arrow functions]]). In new code, use rest parameters.

## Example

```js run
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3), sum(), sum(10));

function team(leader, ...members) {
  return `${leader} leads ${members.join(', ')} (${members.length} members)`;
}
console.log(team('Kakashi', 'Naruto', 'Sasuke', 'Sakura'));
```

```output
6 0 10
Kakashi leads Naruto, Sasuke, Sakura (3 members)
```

## How it works

The rest parameter gets everything **after** the named parameters, as an array: `map`, `reduce`, `includes` and friends work right away, and with no extra arguments it's an empty array (never `undefined`). There can be only one, and it must be last.

**`arguments`** is older and weaker:

|                    | Rest `...args`               | `arguments`                   |
| ------------------ | ---------------------------- | ----------------------------- |
| Type               | real array                   | array-like object (no `map`)  |
| Contains           | only the remaining arguments | all arguments                 |
| In arrow functions | ✓                            | ✗ (uses the outer function's) |
| Name it yourself   | ✓                            | ✗                             |

```js run
function oldStyle() {
  console.log(arguments.length, Array.isArray(arguments));
  return Array.from(arguments).join('+'); // convert before using array methods
}
console.log(oldStyle('a', 'b', 'c'));

const arrow = (...args) => args.length; // arrows have no arguments object
console.log(arrow(1, 2));
```

```output
3 false
a+b+c
2
```

Don't confuse rest with **spread**: the same `...` in a **call** (`Math.max(...scores)`) spreads an array **into** separate arguments; in a **parameter list** it gathers arguments into an array.

A function's `length` doesn't count the rest parameter (lesson 8).

## Key points

- **`...rest`** gathers the remaining arguments into a real array.
- **Must be the last parameter;** only one allowed.
- **No extra arguments → empty array.**
- **`arguments`** is array-like, includes everything, and doesn't exist in arrows.
- **`...` in a call spreads; in parameters it gathers.**

## Remember

- Use `function f(...args)` instead of `arguments`.
- Rest gathers, spread scatters.
