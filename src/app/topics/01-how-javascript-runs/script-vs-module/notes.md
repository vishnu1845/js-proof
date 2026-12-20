## Definition

JavaScript code is loaded either as a **classic script** or as a **module**. A classic script shares the global [[scope|scope]] with every other script and runs in sloppy mode unless it asks for strict mode. A **module** (`<script type="module">`, a `.mjs` file, anything loaded with `import`) has its own scope, is always in [[strict-mode|strict mode]], can use `import`, `export` and top-level `await`, and runs only once however many times it is imported.

## Example

In a classic script, a top-level `var` becomes a property of the global object, and top-level `this` is the global object:

```js run script
var team = 'Team 7';
console.log(globalThis.team);
console.log(this === globalThis);
```

```output
Team 7
true
```

The same code as a module: `team` stays private to the module, and top-level `this` is `undefined`:

```js run
var team = 'Team 7';
console.log(globalThis.team);
console.log(this);
```

```output
undefined
undefined
```

## How it works

Modules were added in ES2015 to fix the problems of sharing one global scope: two scripts that both declare `var config` overwrite each other. In a module, top-level variables belong to that file. Other files only see what you `export`, and they ask for it with `import`:

```js
// math.js
export const double = (n) => n * 2;

// main.js
import { double } from './math.js';
console.log(double(21)); // 42
```

In HTML, the `type` attribute picks the mode:

```html
<script src="app.js"></script>
<!-- classic script -->
<script type="module" src="main.js"></script>
<!-- module -->
```

Only modules can `await` at the top level (ES2022). The rest of the module waits, and so does any module that imports it:

```js run
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

await wait(10);
console.log('waited at the top level');
```

```output
waited at the top level
```

`let`, `const` and `class` at the top of a classic script are global too, but they don't become properties of `globalThis`: only `var` and function declarations do.

## Key points

- **Own scope:** a module's top-level variables are private unless exported.
- **Always strict:** no `'use strict'` needed; mistakes like assigning to an undeclared name throw.
- **Top-level `this` is `undefined`** in a module, the global object in a classic script.
- **`import` / `export` and top-level `await`** work only in modules.
- **Deferred and run once:** module scripts wait for the HTML to be parsed (like `defer`), and each module runs once even if imported many times.
- **Needs a server:** browsers load modules over `http(s)`, not from `file://` pages.
- **On JSProof:** examples run as modules unless they're marked `script`.

## Remember

- Module = own scope + strict mode + `import` / `export` + top-level `await`.
- Classic script = shared global scope; top-level `var` lands on `globalThis`.
