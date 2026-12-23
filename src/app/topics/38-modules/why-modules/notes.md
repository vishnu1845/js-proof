## Definition

A **module** is a file with its own [[scope|scope]]. It shares only what it exports, and uses only what it imports.

[[es-module|ES modules]] came with ES2015. You use them with `<script type="module">` in a page, and in every modern framework.

## Example

```js
// money.js
export const format = (n) => `₹${n}`;

// cart.js
import { format } from './money.js';
console.log(format(120)); // ₹120
```

## How it works

Before modules, all scripts of a page shared one global scope. Two files with a variable `user` overwrote each other, and the order of the `<script>` tags had to be right. People hid their code in functions (the module pattern, Topic 11).

You can see the difference here. Two "files" use the same name, and nothing breaks:

```js run
const file = (code) => URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));

const a = await import(file(`const secret = 'A'; export const name = 'module ' + secret;`));
const b = await import(file(`const secret = 'B'; export const name = 'module ' + secret;`));

console.log(a.name, b.name);
console.log(a.secret); // not exported, so not visible
```

```output
module A module B
undefined
```

(`file()` makes a small module out of a text, so that we can try modules on this page. In a project you simply have two files.)

**A module runs only once,** no matter how many files import it. All of them get the same thing:

```js run
const file = (code) => URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
const counter = file(`console.log('counter.js runs'); export const state = { count: 0 };`);

const first = await import(counter);
const second = await import(counter);

first.state.count++;
console.log(second.state.count, first === second);
```

```output
counter.js runs
1 true
```

So a module is a natural place for something that should exist once, like a store or a connection (a singleton).

**What you get for free:** a clear list of what a file needs, private helpers, and "tree shaking": the build tool removes exports that nobody imports.

## Key points

- **Always strict,** and `this` is `undefined` at the top.
- **In the browser:** needs a server (`file://` doesn't work), and the path needs `./` and the file ending.
- **Loaded like `defer`:** modules don't block the page and run after the HTML is read.
- **One file = one job.** If you can't name it well, it does too much.

## Remember

- Own scope, explicit exports, runs once.
- Modules replaced global variables and script order.
