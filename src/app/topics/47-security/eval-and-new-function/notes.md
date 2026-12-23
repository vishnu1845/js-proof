## Definition

**`eval(text)`** and **`new Function(text)`** run text as JavaScript. If only a part of that text comes from a user, they can run anything.

You almost never need them. **Don't use them.**

## Example

```js run
console.log(eval('2 + 3 * 4'));

const userInput = 'globalThis.hacked = true; 42'; // "just a number"
eval(userInput);
console.log(globalThis.hacked);
```

```output
14
true
```

## How it works

**Why it's bad, besides the danger:**

- It's slow: the engine can't prepare anything.
- Tools can't check it: no types, no linting, no bundling.
- A strict CSP forbids it, so the page breaks.

**`eval` even sees your local variables.** `new Function` only sees global ones:

```js run
function test() {
  const secret = 'token-123';
  console.log(eval('secret')); // it can read it
  try {
    new Function('return secret')();
  } catch (error) {
    console.log(error.name);
  }
}
test();
```

```output
token-123
ReferenceError
```

**What to use instead:**

| You wanted to…                      | Better                                       |
| ----------------------------------- | -------------------------------------------- |
| read JSON                           | `JSON.parse(text)`                           |
| read a property with a dynamic name | `object[name]`                               |
| choose a function by its name       | an object with functions                     |
| wait and then run                   | `setTimeout(() => …)`, not `setTimeout('…')` |
| calculate a formula from the user   | a small parser or a library                  |

```js run
const actions = { add: (a, b) => a + b, multiply: (a, b) => a * b };

function calculate(name, a, b) {
  if (!Object.hasOwn(actions, name)) throw new Error(`Unknown action: ${name}`);
  return actions[name](a, b);
}

console.log(calculate('multiply', 6, 7));
```

```output
42
```

The check with `hasOwn` matters: otherwise somebody could call `constructor`.

## Key points

- **Hidden relatives:** `setTimeout('text')`, `onclick="…"` as text, and `import()` with an address from a user.
- **This site runs your code on purpose.** That's why it does it in a worker or a locked frame, without access to the page.
- **Real uses exist:** template compilers, playgrounds. Always with a sandbox.

## Remember

- Text from outside never becomes code.
- Instead of `eval`: `JSON.parse`, `object[name]`, an object with functions.
