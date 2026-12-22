## Definition

The **temporal dead zone (TDZ)** is the time between the start of a [[scope|scope]] and the line where a `let`, `const` or `class` is declared. The variable already exists during that time, but any use of it, even `typeof`, throws a `ReferenceError`. It's "temporal" because it depends on **when** code runs, not where it's written.

## Example

```js run
try {
  console.log(hero); // hero exists, but its line hasn't run yet
} catch (error) {
  console.log(error.name);
}

let hero = 'Goku';
console.log(hero);
```

```output
ReferenceError
Goku
```

Chrome's message says exactly what happened: _Cannot access 'hero' before initialization_. Firefox and Safari word it differently, but it's the same error.

## How it works

When a scope starts, `let`, `const` and `class` names are created but **not initialised**. They become usable when their declaration line runs; for `let x;` with no value, that's when `x` becomes `undefined`.

The zone is about time. A function may **mention** a `let` written below it, as long as the function is **called** after the declaration has run:

```js run
function showRank() {
  return rank; // fine, as long as this runs after rank's line
}

const rank = 'Chunin';
console.log(showRank());
```

```output
Chunin
```

The TDZ also applies inside a block that [[shadowing|shadows]] an outer name. From the start of the block, the name means the inner variable, even before its line:

```js run
const village = 'Leaf';

{
  try {
    console.log(village); // the inner village, still in its TDZ
  } catch (error) {
    console.log(error.name);
  }
  const village = 'Sand';
}
```

```output
ReferenceError
```

Why have it at all? `var` silently gives `undefined` before its line, which hides bugs. The TDZ turns "used too early" into a loud error, and it makes `const` mean something: a `const` can never be seen holding anything but its one value.

## Key points

- **Applies to** `let`, `const` and `class` (and default parameters that refer to later ones).
- **From the start of the scope until the declaration line runs:** any use throws `ReferenceError`.
- **Even `typeof` throws** in the TDZ, unlike with undeclared names.
- **About time, not position:** a function written above can use the variable if it's called after the declaration.
- **Fix:** move the declaration above the first use, or call the function later.

## Remember

- `let`/`const`/`class` exist from the start of their scope but can't be touched before their line.
- `var` gives `undefined` too early; `let`/`const` give a clear `ReferenceError`.
