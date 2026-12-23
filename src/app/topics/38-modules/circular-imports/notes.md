## Definition

A **circular import** is when file A imports file B, and B imports A, directly or through other files.

It often works. It breaks when a file **uses** the other one while it's still loading: then the value isn't there yet.

## Example

```js
// a.js
import { b } from './b.js';
export const a = 'A';
console.log(b);

// b.js: runs first
import { a } from './a.js';
export const b = 'B';
console.log(a); // ReferenceError: Cannot access 'a' before initialization
```

## How it works

You start `a.js`. It needs `b.js`, so `b.js` runs first. `b.js` wants `a`, but `a.js` hasn't run yet. The name exists, the value doesn't: that's the [[temporal-dead-zone|temporal dead zone]] (Topic 3).

You can see the same thing in one file:

```js run
function fileB() {
  try {
    console.log(a); // b.js runs before a.js is ready
  } catch (error) {
    console.log(error.name);
  }
  return 'B';
}

const b = fileB();
const a = 'A';
console.log(a, b);
```

```output
ReferenceError
A B
```

**Using it later is fine.** If `b.js` reads `a` inside a function that is called after both files have loaded, everything works, because imports are live:

```js run
const readLater = () => a; // only a function, nothing is read yet

const a = 'A';
console.log(readLater());
```

```output
A
```

**How to fix it:**

1. **Move the shared part** into a third file that both import. This is almost always the right answer.
2. **Pass it as an argument** instead of importing it.
3. **Import the exact file,** not the barrel `index.js`. Barrels are the most common reason for circles.

## Key points

- **The sign:** `Cannot access 'X' before initialization`, or `undefined` for a [[class|class]] you want to extend.
- **CommonJS** gives you a half-finished object instead: some properties are simply `undefined`.
- **Function declarations survive a circle,** because they're [[hoisting|hoisted]]. `const` and `class` don't.
- **Find them with a tool:** ESLint's `import/no-cycle`, `madge`, or the warning of your build tool.

## Remember

- A circle is a problem only if something is used while loading.
- Fix: a third file for the shared part.
