## Definition

**Strict mode** (ES5) is an opt-in, stricter way to run JavaScript. You turn it on with the line `'use strict';` at the top of a script or a function. Modules and classes are always strict. It turns silent mistakes into errors, gives plain function calls `this === undefined`, and forbids a few confusing features.

## Example

The same typo in two functions. In sloppy mode, assigning to an undeclared name quietly creates a global variable. In strict mode, it's an error:

```js run script
function sloppy() {
  oops = 1; // typo for a declared variable
  return typeof oops;
}

function strict() {
  'use strict';
  try {
    whoops = 1;
  } catch (error) {
    return error.name;
  }
}

console.log(sloppy());
console.log(strict());
```

```output
number
ReferenceError
```

## How it works

`'use strict'` is a **directive**: a plain string as the first statement of a script or a function. Old engines just ignore the string, which is why it was safe to add in ES5. It applies to the whole script or function it starts, including functions inside it.

In a plain function call (not a method), sloppy mode sets `this` to the global object. Strict mode leaves it `undefined`, so a forgotten `new` or a lost method can't change globals by accident:

```js run script
function sloppyThis() {
  return this === globalThis;
}

function strictThis() {
  'use strict';
  return this;
}

console.log(sloppyThis());
console.log(strictThis());
```

```output
true
undefined
```

Writes that can't happen fail loudly instead of silently. Changing a frozen object throws a `TypeError` in strict code; in sloppy code the change is just ignored:

```js run script
'use strict';
const hero = Object.freeze({ name: 'Goku' });

try {
  hero.name = 'Vegeta';
} catch (error) {
  console.log(error.name);
}
console.log(hero.name);
```

```output
TypeError
Goku
```

## Key points

- **Turn it on:** `'use strict';` as the first statement of a script or function. Modules and `class` bodies are always strict.
- **No accidental globals:** assigning to an undeclared name throws `ReferenceError`.
- **`this` in a plain call is `undefined`,** not the global object.
- **Failed writes throw:** to read-only or frozen properties, getter-only properties, `NaN` or `undefined`.
- **Forbidden:** `with`, duplicate parameter names, octal literals like `010`, `delete` on a plain variable. These are `SyntaxError`s: the code doesn't run at all.
- **`eval` and `arguments` are tamer:** `eval` can't add variables to the surrounding [[scope|scope]].
- **Use it everywhere:** writing modules gives it to you for free.

## Remember

- Strict mode turns silent mistakes into errors; modules and classes are always strict.
- In strict mode, a plain function call gets `this === undefined`.
