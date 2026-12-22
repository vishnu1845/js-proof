## Definition

The **global object** holds everything that is available everywhere, and **`globalThis`** is its name in every environment.

It holds the built-ins (`Math`, `JSON`, `setTimeout`…) and the global variables of classic scripts. Its older names are `window` in a web page, `self` in a worker and `global` in Node.js.

## Example

```js run
console.log(typeof globalThis); // works everywhere
console.log(typeof self); // this sandbox is a worker
console.log(typeof window, typeof global); // page-only and Node-only
console.log(globalThis.Math === Math);
```

```output
object
object
undefined undefined
true
```

## How it works

In a **classic script**, top-level `var` and function declarations become **properties of the global object**. Top-level `let`, `const` and `class` are global too, but they are kept in a separate place and don't become properties:

```js run script
var fromVar = 1;
let fromLet = 2;
function fromFunction() {}

console.log('fromVar' in globalThis);
console.log('fromLet' in globalThis);
console.log('fromFunction' in globalThis);
```

```output
true
false
true
```

In a **module**, nothing you declare at the top level touches the global object. That's one more reason to use modules.

Because classic-script `var`s land on the global object, they can collide with properties the browser already has. In a web page, `window.name` is a built-in that only stores strings, so a global `var name` quietly turns your number into text:

```js run script dom
var name = 42;
console.log(typeof name, name);

var total = 42;
console.log(typeof total);
```

```output
string 42
number
```

The same goes for `status`, `top`, `parent`, `length` and other `window` properties. Use `let`/`const`, a module, or simply a more specific name.

## Key points

- **`globalThis`** is the global object in pages, workers, Node.js and every other runtime.
- **Classic scripts:** top-level `var` and `function` become global-object properties; `let`, `const` and `class` don't.
- **Modules:** top-level declarations stay in the module.
- **Name clashes:** a global `var name` in a page is `window.name`, which only holds strings.
- **Accidental globals:** assigning to an undeclared name in sloppy mode creates a global property; [[strict-mode|strict mode]] throws instead.
- **Keep the global [[scope|scope]] clean:** fewer globals means fewer clashes between scripts.

## Remember

- Use `globalThis` to reach the global object anywhere.
- Only classic-script `var` and functions become properties of it; modules keep everything to themselves.
