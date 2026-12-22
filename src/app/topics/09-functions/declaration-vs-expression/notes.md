## Definition

A **function declaration** is a statement that starts with `function name(…) {…}`: it creates a variable `name` holding the function, set up during the creation phase, so it can be called **before** its line ([[hoisting]], Topic 10). A **function expression** creates a function as a **value** inside an expression, usually assigned to a variable: `const name = function (…) {…}`. It exists only once that line has run.

## Example

```js run
console.log(declared('Naruto')); // works: declarations are ready early

function declared(name) {
  return `Hello, ${name}`;
}

try {
  expressed('Sasuke'); // the const is in its TDZ
} catch (error) {
  console.log(error.name);
}

const expressed = function (name) {
  return `Hi, ${name}`;
};
console.log(expressed('Sasuke'));
```

```output
Hello, Naruto
ReferenceError
Hi, Sasuke
```

## How it works

Both create the same kind of function object; the difference is **when** the name gets its value:

|                      | Declaration | Expression in `const`  | Expression in `var`                        |
| -------------------- | ----------- | ---------------------- | ------------------------------------------ |
| Call before the line | ✓ works     | `ReferenceError` (TDZ) | `TypeError` (`undefined` isn't a function) |
| Can be anonymous     | no          | yes                    | yes                                        |

So "function expressions aren't hoisted" is only half true: the **variable** is hoisted (Topic 10), the function isn't assigned until its line runs.

A function expression can have its **own name**: `const factorial = function fact(n) { … }`. That name is visible **only inside** the function, which helps recursion (it keeps working even if the outer variable changes) and shows up in stack traces.

```js run
const countdown = function tick(n) {
  return n === 0 ? ['liftoff'] : [n, ...tick(n - 1)]; // 'tick' is visible inside
};

console.log(countdown(3));
console.log(typeof tick); // but not outside
```

```output
[3, 2, 1, 'liftoff']
undefined
```

Which to use is mostly style. Declarations read well for a file's main helpers and can be placed after the code that uses them. Expressions (and [[arrow-function|arrow functions]], lesson 5) are natural when a function is a value: passed as an argument, stored in an object, or chosen conditionally. In modules and strict code, declarations inside `{ }` blocks are scoped to that block.

## Key points

- **Declaration:** `function name() {}` statement, usable before its line.
- **Expression:** a function value, usually assigned; usable after its line.
- **`const` + expression before its line → `ReferenceError`;** `var` → `TypeError`.
- **Named function expressions** have a name visible only inside: good for recursion and stack traces.
- **Both make the same kind of function object.**

## Remember

- Declarations are ready from the start of their [[scope|scope]]; expressions only after their line runs.
- A named function expression's name only exists inside the function.
