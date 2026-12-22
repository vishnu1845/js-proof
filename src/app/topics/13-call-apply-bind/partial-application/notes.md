## Definition

**Partial application** means fixing some of a function's arguments now and getting back a new function that takes the rest later. `bind` does it with its extra arguments: `const double = multiply.bind(null, 2)`. The first argument to `bind` is still `this`, so pass `null` when the function doesn't use `this`.

## Example

```js run
function multiply(a, b) {
  return a * b;
}

const double = multiply.bind(null, 2); // a is fixed to 2
const triple = multiply.bind(null, 3);

console.log(double(21), triple(5));
console.log([1, 2, 3].map(double));

function log(level, place, message) {
  return `[${level}] ${place}: ${message}`;
}
const warnLeaf = log.bind(null, 'WARN', 'Leaf');
console.log(warnLeaf('Akatsuki spotted'));
```

```output
42 15
[2, 4, 6]
[WARN] Leaf: Akatsuki spotted
```

## How it works

Partial application turns a general function into specialised ones: a generic `log(level, place, message)` becomes `warnLeaf(message)`. That's handy for [[callback|callbacks]], where the caller decides the last argument (`map`, event handlers, `then`).

`bind` works for this, but it always fixes `this` too, and it can only preset **leading** arguments. A small helper with rest and spread does the same without `this` and reads more clearly:

```js run
const partial =
  (fn, ...preset) =>
  (...later) =>
    fn(...preset, ...later);

const greet = (greeting, name) => `${greeting}, ${name}!`;
const hello = partial(greet, 'Hello');
console.log(hello('Hinata'), hello('Neji'));
```

```output
Hello, Hinata! Hello, Neji!
```

An [[arrow-function|arrow function]] written by hand is often clearest of all: `const hello = (name) => greet('Hello', name);`.

**Partial application vs currying:** partial application fixes some arguments in one step and returns a function for the rest. **Currying** turns `f(a, b, c)` into `f(a)(b)(c)`, one argument at a time (Topic 14). They're related, and libraries like Lodash provide both.

## Key points

- **Partial application:** preset some arguments, get a function for the rest.
- **`fn.bind(null, a, b)`** presets leading arguments (and fixes `this`).
- **A `partial` helper or an arrow** does it without touching `this`.
- **Great for callbacks** and turning general functions into specific ones.
- **Currying** is the one-argument-at-a-time cousin.

## Remember

- `bind(null, x)` = "this function, with x already filled in".
- Use `null` for `this` when the function doesn't need it.
