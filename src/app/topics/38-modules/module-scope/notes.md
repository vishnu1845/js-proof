## Definition

Variables at the top of a module belong to the **module**, not to the [[global-object|global object]]. Modules are always **strict**, and `this` is `undefined` at the top level.

In a classic script, `var` and functions at the top become properties of `window`.

## Example

```js run
var hero = 'Naruto';

console.log(globalThis.hero);
console.log(this);
```

```output
undefined
undefined
```

The same code as a classic script:

```js run script
var hero = 'Naruto';

console.log(globalThis.hero);
console.log(this === globalThis);
```

```output
Naruto
true
```

## How it works

|                     | Classic script                | Module                        |
| ------------------- | ----------------------------- | ----------------------------- |
| Top-level `var`     | on `window`                   | private                       |
| Mode                | sloppy, unless `'use strict'` | always strict                 |
| `this` at the top   | `window`                      | `undefined`                   |
| `import` / `export` | not allowed                   | yes                           |
| Top-level `await`   | no                            | yes                           |
| Runs                | when the parser reaches it    | after the HTML (like `defer`) |
| Loaded twice        | runs twice                    | runs once                     |

**Strict mode shows mistakes at once.** In a module, a forgotten `const` is an error and not a new global:

```js run
try {
  power = 9001;
} catch (error) {
  console.log(error.name);
}
```

```output
ReferenceError
```

**Do you need a real global?** Then say so: `globalThis.appVersion = '1.0'`. That's rarely a good idea, but at least everybody can see it.

**In HTML,** functions of a module aren't visible for `onclick="save()"`. Use `addEventListener` in the module.

## Key points

- **No [[iife|IIFE]] needed:** a module already has its own [[scope|scope]].
- **`'use strict'` is not needed** in modules.
- **Typing in the browser console** can't see the variables of your modules. Use a breakpoint, or put them on `window` for a moment.

## Remember

- Module: private scope, strict, `this` is `undefined`.
- Script: `var` lands on `window`.
