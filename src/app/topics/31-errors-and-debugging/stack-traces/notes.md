## Definition

A **stack trace** shows which functions were running when an error was created: the newest one on top, the first one at the bottom.

Read it from the top, and stop at the first line that is in **your** code. That's where to look.

## Example

```js run
function cook() {
  throw new Error('no noodles');
}
function openKitchen() {
  cook();
}

try {
  openKitchen();
} catch (error) {
  const lines = error.stack.split('\n');
  const names = ['cook', 'openKitchen'].map((name) => lines.findIndex((l) => l.includes(name)));
  console.log('cook comes before openKitchen:', names[0] < names[1]);
}
```

```output
cook comes before openKitchen: true
```

## How it works

In Chrome it looks like this:

```text
TypeError: Cannot read properties of undefined (reading 'name')
    at getName (user.js:12:20)        <- it crashed here: line 12, column 20
    at renderCard (card.js:5:18)      <- called from here
    at Array.map (<anonymous>)        <- built-in, skip it
    at renderList (list.js:9:25)
```

**Three steps:**

1. Read the first line: type and message. Which value is `undefined`?
2. Go to the first line that is your file, not a library.
3. Ask: where did the wrong value come from? Often the cause is one line further down in the list.

**The stack is taken when the error is created,** not when you throw or catch it. So create it where the problem is:

```js run
const makeError = () => new Error('created in makeError');

function useIt() {
  throw makeError();
}
try {
  useIt();
} catch (error) {
  console.log(error.stack.includes('makeError'));
}
```

```output
true
```

**Async code:** modern engines add lines like `at async loadPage`, so you can follow `await`. With plain [[callback|callbacks]] the chain is cut.

**Production code is minified:** `at a (main.js:1:48210)`. A **source map** translates it back to your files. Upload it to your error service, but don't make it public if your code is private.

## Key points

- **Name your functions.** `anonymous` in a stack trace helps nobody.
- **`stack` isn't in the standard,** but all engines have it. The format is different, so don't build logic on it.
- **`console.trace()`** prints the current stack without an error.
- **Blackbox libraries** in DevTools ("ignore list") to see only your own lines.

## Remember

- Top = newest. Find the first line of your own code.
- The stack belongs to the place where `new Error()` ran.
