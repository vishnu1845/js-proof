## Definition

**Hoisting** is the name for this behaviour: you can refer to some variables and functions **before** the line that declares them. Nothing actually moves. Before running a [[scope|scope]]'s code, the engine first creates all of its declarations. Function declarations are created complete (usable at once), `var` starts as `undefined`, and `let`, `const` and `class` exist but stay off-limits until their line runs (the [[temporal-dead-zone|temporal dead zone]], next lesson).

## Example

```js run
console.log(greet()); // a function declaration: ready before its line
console.log(power); // var: exists, but undefined until assigned

function greet() {
  return 'Hello from a hoisted function';
}
var power = 9000;
console.log(power);
```

```output
Hello from a hoisted function
undefined
9000
```

## How it works

Running a scope happens in two steps. First, the **creation phase**: the engine scans the scope for declarations and makes room for each name. Then the **execution phase**: the code runs line by line. What each name holds between the two steps depends on how it was declared:

| Declaration                                       | Before its line                    | Called "hoisted"?                    |
| ------------------------------------------------- | ---------------------------------- | ------------------------------------ |
| `function greet() {}`                             | The whole function: callable       | Fully                                |
| `var x = 1`                                       | `undefined`                        | The declaration only, not the value  |
| `let` / `const` / `class`                         | Off-limits: `ReferenceError` (TDZ) | Created, but not usable              |
| `const fn = () => {}` / `var fn = function () {}` | Follows the `const` / `var` rule   | Like a variable, not like a function |

That last row catches people out. A function **expression** assigned to a variable is only a variable until its line runs:

```js run
try {
  early();
} catch (error) {
  console.log(error.name); // early is still undefined: not a function yet
}

var early = function () {
  return 'too late';
};
```

```output
TypeError
```

The `var` rule also explains a classic bug: a `var` inside a function is created for the **whole** function, so it [[shadowing|shadows]] the outer variable even on lines above it:

```js run
var hero = 'Goku';

function battle() {
  console.log(hero); // the inner var hero already exists here: undefined
  var hero = 'Vegeta';
}

battle();
```

```output
undefined
```

## Key points

- **Nothing moves:** declarations are created before the code runs; assignments stay where they are.
- **Function declarations** can be called before their line.
- **`var`** exists early as `undefined`; its value arrives on its line.
- **`let`, `const`, `class`** exist early but throw a `ReferenceError` if used before their line (TDZ).
- **Function expressions and arrow functions** follow their variable's rule, not the function rule.
- **Write code top-down anyway:** declare before use. Hoisting is something to understand, not to rely on (except calling helper functions declared lower in a file).

## Remember

- Declarations are created first, then the code runs.
- Functions are ready early; `var` is `undefined` early; `let`/`const` are off-limits early.
