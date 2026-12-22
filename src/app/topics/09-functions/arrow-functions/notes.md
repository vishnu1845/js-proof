## Definition

An **[[arrow-function|arrow function]]** (ES2015) is a short way to write a function expression: `(params) => expression` or `(params) => { statements }`. With an expression body, its value is **returned automatically**. Arrow functions also have **no own `this`, `arguments` or `prototype`**, and can't be used with `new`.

## Example

```js run
const double = (n) => n * 2; // expression body: implicit return
const greet = (name) => {
  const message = `Hello, ${name}`;
  return message; // block body: needs return
};
const now = () => 'always';
const toNinja = (name) => ({ name, rank: 'Genin' }); // object: wrap in ( )

console.log(double(21), greet('Ino'), now());
console.log(toNinja('Choji'));
console.log([1, 2, 3].map((n) => n * n));
```

```output
42 Hello, Ino always
{name: 'Choji', rank: 'Genin'}
[1, 4, 9]
```

## How it works

**Syntax forms:**

- One parameter: parentheses optional (`n => n * 2`); many style guides (and Prettier) keep them anyway.
- No parameters: `() => …`.
- **Expression body** (no braces): the expression's value is returned.
- **Block body** (`{ … }`): works like a normal function body; you must `return`.
- **Returning an object literal:** wrap it in parentheses, `() => ({ a: 1 })`. Without them, `{` starts a block, and `a: 1` is read as a **label**, so the function returns `undefined`.

**What arrows don't have** (Topic 12, lesson 7):

- **No own `this`:** they use the `this` of the code around them. Perfect for [[callback|callbacks]] inside methods; wrong for object methods.
- **No `arguments`:** use [[rest-parameter|rest parameters]].
- **Can't be constructors:** `new` throws, and there's no `prototype`.

So arrows shine for short callbacks (`map`, `filter`, `then`, event handlers inside classes) and small helpers. Use regular functions (or method shorthand) for object methods, constructors and functions that need their own `this` or `arguments`.

Arrows are always **expressions**, so like other function expressions they can't be called before their line (Topic 10).

## Key points

- **`(a, b) => a + b`:** expression body returns automatically.
- **Block body `{ }` needs `return`.**
- **Return an object with `() => ({ … })`.**
- **No own `this`, `arguments` or `prototype`;** can't use `new`.
- **Great for callbacks,** not for object methods or constructors.

## Remember

- No braces → implicit return; braces → write `return`.
- Wrap a returned object literal in parentheses.
