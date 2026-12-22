## Definition

The **global [[execution-context|execution context]]** is the first context the engine creates, for the top-level code of a script. There is one per script environment (a page, a worker, a Node.js process). It sets up the **[[global-object|global object]]** (`window`, `self`, `global`; `globalThis` everywhere), the global variables, and the top-level `this`. It's the bottom of the [[call-stack|call stack]], and it stays there until the program ends.

## Example

```js run script
var village = 'Leaf';
let leader = 'Tsunade';

console.log(this === globalThis); // classic script: top-level this is the global object
console.log(globalThis.village, globalThis.leader);
```

```output
true
Leaf undefined
```

## How it works

When a classic script starts, the creation phase of the global context:

1. Creates (or reuses) the **global object** with all the built-ins (`Math`, `JSON`, `setTimeout`…).
2. Sets top-level **`this`** to the global object.
3. Creates the declared names. `var` and function declarations go **on the global object**, which is why `globalThis.village` works. `let`, `const` and `class` go into a separate **declarative record** next to it: global, but not properties.

Then the execution phase runs the top-level lines.

Modules are different. Each module gets its own **module environment** whose outer environment is the global one. Top-level `this` in a module is `undefined`, and nothing declared there touches the global object:

```js run
var village = 'Sand';

console.log(this); // module: undefined
console.log(globalThis.village);
```

```output
undefined
undefined
```

Each new classic script on a page shares the same global context: a `var` from one script is visible in the next. That's why sloppy globals cause clashes, and why modules are the modern default.

## Key points

- **One global context** per page / worker / process; it's at the bottom of the call stack.
- **Classic scripts:** `this` = global object; `var` and functions become its properties; `let`/`const`/`class` are global but not properties.
- **Modules:** a module environment on top of the global one; `this` is `undefined`; nothing leaks to `globalThis`.
- **All classic scripts on a page share it,** so their globals can collide.
- **Built-ins live on the global object:** `globalThis.Math === Math`.

## Remember

- The global context is created first and holds the global object, the globals and top-level `this`.
- In modules, top-level code gets its own environment and `this` is `undefined`.
