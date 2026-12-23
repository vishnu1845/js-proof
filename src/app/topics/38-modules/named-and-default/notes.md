## Definition

A **named export** is imported by its exact name in `{ }`. A **default export** is the one main thing of a file, and the importer picks the name.

A file can have many named exports, but only one default.

## Example

```js
// hero.js
export const maxPower = 100;
export function train(hero) {}
export default class Hero {}

// app.js
import Hero, { maxPower, train } from './hero.js';
```

## How it works

|          | Named               | Default                |
| -------- | ------------------- | ---------------------- |
| Export   | `export const x`    | `export default x`     |
| Import   | `import { x } from` | `import anything from` |
| Rename   | `import { x as y }` | just use another name  |
| How many | as many as you like | one per file           |

**The default is really just an export called `default`.** You can see it on the module object:

```js run
const file = (code) => URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
const hero = await import(
  file(`
    export const maxPower = 100;
    export default function train() { return 'training'; }
  `)
);

console.log(Object.keys(hero));
console.log(hero.default(), hero.maxPower);
```

```output
['default', 'maxPower']
training 100
```

**Other forms you'll see:**

```js
import * as math from './math.js'; // everything as one object: math.add()
export { add, sub as subtract }; // a list at the end of the file
export { Hero } from './hero.js'; // pass it on ("barrel file")
export * from './utils.js'; // pass on all named exports
import './styles.js'; // only run it, import nothing
```

**Which one is better?** Many teams use only named exports: the name is the same everywhere, the editor imports it for you, and a typo is an error. With a default, one file calls it `Hero`, the next one `hero`, and nobody can search for it. Some frameworks want a default for pages or lazy routes.

## Key points

- **`import { x }` is not [[destructuring|destructuring]].** It looks the same, but nested patterns and defaults don't work there.
- **Wrong name?** A named import that doesn't exist is a `SyntaxError` before anything runs. That's good.
- **`export default` has no `const`:** `export default const x = 1` is a syntax error.
- **Barrel files** (`index.js` that re-exports everything) are handy, but can slow down builds and cause circular imports.

## Remember

- Named: `{ }` and the exact name. Default: no braces, any name.
- If in doubt, use named exports.
