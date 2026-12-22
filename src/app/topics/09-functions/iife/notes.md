## Definition

An **[[iife|IIFE]]** (Immediately Invoked Function Expression) is a function expression that is **called right where it's defined**: `(function () { … })()` or `(() => { … })()`. It runs once and gives you a private [[scope]]: variables inside don't leak out, while its return value can be kept.

## Example

```js run
const counter = (() => {
  let count = 0; // private: nothing outside can touch it
  return {
    increment: () => ++count,
    value: () => count,
  };
})();

counter.increment();
counter.increment();
console.log(counter.value(), typeof count);
```

```output
2 undefined
```

## How it works

The parentheses around the function make it an **expression** (a statement starting with `function` would be a declaration, which can't be called in place); the final `()` calls it. Variants you'll see: `(function () {})()`, `(function () {}())`, `(() => {})()`, and `!function () {}()`.

**Why IIFEs existed:** before [[es-module|ES modules]] and block-scoped `let`/`const`, a script's top-level `var`s were globals shared with every other script on the page. Wrapping a script in an IIFE kept its variables private, and returning an object exposed only a public API: the **module pattern** (Topic 11). Libraries like jQuery were built this way.

**Today**, ES modules give every file its own scope, and `{ }` blocks scope `let`/`const`, so IIFEs are rarer. They're still handy for:

- running setup code once and keeping only its result (as above);
- `async` IIFEs, `(async () => { await … })()`, in classic scripts or CommonJS, where top-level `await` isn't available;
- creating a scope inside an expression.

**The semicolon trap:** if the line before an IIFE has no semicolon, the parentheses are read as a **call** on that line's value. This code, written without semicolons:

```text
const ninja = 'Lee'
(function () {
  console.log('setup')
})()
```

is read as one statement, `const ninja = 'Lee'(function () {…})()`: it tries to call the string `'Lee'`.

```js run
try {
  const ninja = 'Lee'(function () {
    console.log('setup');
  })();
} catch (error) {
  console.log(error.name);
}
```

```output
TypeError
```

That's why IIFE-heavy code often starts lines with `;(function () { … })()`. With semicolons (or a formatter) it doesn't happen.

## Key points

- **IIFE = define and call a function expression at once.**
- **Gives a private scope;** the return value can be kept.
- **Was the module pattern** before ES modules.
- **Still useful:** one-off setup, `async` IIFEs in non-module code.
- **A missing semicolon before an IIFE** turns it into a call on the previous line.

## Remember

- `(() => { … })()` runs immediately and keeps its variables private.
- In modern code, modules and blocks usually replace IIFEs.
