## Definition

A **variable** is a name for a value. JavaScript has three ways to declare one. **`const`** (ES2015) can't be reassigned. **`let`** (ES2015) can be reassigned. Both live only inside the block `{ }` where they're declared. **`var`** is the old way (before ES2015): it can be reassigned and redeclared, and it ignores blocks, belonging to the whole function instead. Use `const` by default, `let` when the value must change, and avoid `var`.

## Example

```js run
const hero = 'Goku'; // never reassigned
let power = 9000; // will change
power += 1;

console.log(hero, power);

try {
  hero = 'Vegeta';
} catch (error) {
  console.log(error.name); // a const can't be reassigned
}
```

```output
Goku 9001
TypeError
```

## How it works

The three keywords differ in four ways:

|                             | `const`                | `let`                  | `var`          |
| --------------------------- | ---------------------- | ---------------------- | -------------- |
| Reassign                    | ❌ `TypeError`         | ✅                     | ✅             |
| Redeclare in the same scope | ❌ `SyntaxError`       | ❌ `SyntaxError`       | ✅ (silently)  |
| Scope                       | Block `{ }`            | Block `{ }`            | Whole function |
| Before its line             | `ReferenceError` (TDZ) | `ReferenceError` (TDZ) | `undefined`    |

`var` ignoring blocks is the classic surprise. A `var` inside an `if` or a loop is visible in the whole function:

```js run
function check() {
  if (true) {
    var fromVar = 'still here';
    let fromLet = 'gone after the }';
  }
  console.log(fromVar);
  console.log(typeof fromLet);
}

check();
```

```output
still here
undefined
```

Redeclaring is the other one. With `var`, a second `var` of the same name in a long function silently reuses the first variable. With `let` and `const`, it's a `SyntaxError` before the code even runs, so the mistake is caught at once:

```js
let rank = 'Genin';
let rank = 'Chunin'; // SyntaxError: the whole file won't run
```

`const` must get its value right away: `const x;` is also a `SyntaxError`.

## Key points

- **`const` by default:** it tells readers "this name always means this value".
- **`let` when you must reassign:** counters, running totals, values that change in a loop.
- **Avoid `var`:** function [[scope|scope]], silent redeclaration and `undefined` before its line all hide bugs. You'll still read it in old code.
- **`const` is about the name, not the value:** a `const` object can still change inside (next lesson).
- **Every one of them is block- or function-scoped;** none is "more global" than another inside a function. At the top of a script, `var` also lands on `globalThis` (lesson 4).

## Remember

- `const` by default, `let` when the value changes, no `var`.
- `let` and `const` live in their block; `var` lives in the whole function.
