## Definition

**Default binding** is the rule for a plain call, `fn()`, with nothing before the dot and no `call`, `apply`, `bind` or `new`. In **[[strict-mode|strict mode]]**, `this` is `undefined`. In old **sloppy mode**, `this` is the [[global-object|global object]] (`window` in a page, `globalThis` everywhere). Modules and classes are always strict, so in modern code a plain call gives `undefined`.

## Example

This lesson's examples run as a module (strict):

```js run
function show() {
  return this;
}

console.log(show());
```

```output
undefined
```

The same function in a classic script, without `'use strict'` (sloppy mode):

```js run script
function show() {
  return this === globalThis;
}

console.log(show());
```

```output
true
```

## How it works

Sloppy mode replaces a missing `this` with the global object. That was a design mistake: a function called by accident without its object could read and even **create** global variables through `this`. Strict mode (ES5) stopped the replacement, so the bug throws a `TypeError` early instead:

```js run script
var hero = 'Goku';

function loose() {
  return this.hero; // this = the global object: reads the global var
}

function strict() {
  'use strict';
  return this.hero; // this = undefined: reading .hero throws
}

console.log(loose());
try {
  console.log(strict());
} catch (error) {
  console.log(error.name);
}
```

```output
Goku
TypeError
```

Where the mode comes from:

- **Modules** (`<script type="module">`, `import`/`export` files) are always strict.
- **Class bodies** are always strict.
- **`'use strict'`** turns it on, but only as the **very first statement** of a script or a function. Anywhere else, it's just a string that does nothing.
- **Everything else** in a classic script is sloppy.

What about the top level? Outside any function, `this` is the global object in a classic script and `undefined` in a module. In Node.js CommonJS files, top-level `this` is `module.exports` (an empty object at first), not the global object.

## Key points

- **Default binding = a plain call `fn()`.**
- **Strict mode: `this` is `undefined`.** Sloppy mode: the global object.
- **Modules and classes are always strict.**
- **`'use strict'` only works as the first statement** of a script or function.
- **Top-level `this`:** global object in a classic script, `undefined` in a module, `module.exports` in a Node.js CommonJS file.
- **`this.x` in a plain strict call throws a `TypeError`,** which is good: you find the bug now.

## Remember

- A plain call gives `undefined` in strict code, the global object in sloppy code.
- Modern code (modules, classes) is strict, so expect `undefined`.
