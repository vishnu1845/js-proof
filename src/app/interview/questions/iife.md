## Remember

An **IIFE** is a function that runs right where it is written: Immediately Invoked Function Expression.

## Answer

The parentheses around it turn the function into an expression, and the `()` after it calls it. Before ES2015 it was the way to get a private scope, because `var` only respects functions. Today a block with `let` or a module does that, so I use it rarely.

## Add this

- The module pattern is an IIFE that returns an object: the inner variables stay private.
- One modern use is an async IIFE, to use `await` where top-level `await` isn't allowed, such as a classic script.

## Proof

```js run
const counter = (function () {
  let count = 0; // private
  return { increment: () => ++count };
})();

counter.increment();
console.log(counter.increment(), counter.count, typeof count);
```

```output
2 undefined undefined
```

## Trap

Writing `function () { … }()` without the outer parentheses. JavaScript reads it as a declaration, and that is a syntax error.

## Follow-ups

### Why did old code start with a semicolon, like `;(function () {`?

Without a semicolon on the line before, the `(` would be read as a call of that line. The extra one protects against it.

### Do you still need an IIFE today?

Seldom. Modules have their own scope, and `{ let x }` gives a private block.
