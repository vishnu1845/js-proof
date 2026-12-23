## Definition

**[[es-module|ES modules]]** (ESM) use `import` and `export` and are the standard everywhere. **CommonJS** (CJS) uses `require` and `module.exports` and is the older system of Node.js.

Use ESM for everything new. You need to know CommonJS to read older code and packages.

## Example

```js
// CommonJS
const { format } = require('./money');
module.exports = { total };

// ES modules
import { format } from './money.js';
export { total };
```

## How it works

|                   | ESM                  | CommonJS                     |
| ----------------- | -------------------- | ---------------------------- |
| Syntax            | `import` / `export`  | `require` / `module.exports` |
| When              | before the code runs | while the code runs          |
| You get           | live bindings        | a copy of the values         |
| Loading           | async                | sync                         |
| Top-level `await` | yes                  | no                           |
| `this` at the top | `undefined`          | `module.exports`             |
| Tree shaking      | yes                  | hardly                       |
| Browser           | yes                  | only with a build tool       |

**`require` is a normal function.** Node wraps each file in a function and gives it `module`, `exports` and `require`. In a few lines you can build it yourself:

```js run
const files = {
  './money': `module.exports = { format: (n) => '₹' + n };`,
  './cart': `const { format } = require('./money'); module.exports = 'total: ' + format(120);`,
};
const cache = {};

function require(name) {
  if (cache[name]) return cache[name].exports;
  const module = (cache[name] = { exports: {} });
  const run = new Function('module', 'exports', 'require', files[name]);
  run(module, module.exports, require);
  return module.exports;
}

console.log(require('./cart'));
```

```output
total: ₹120
```

So `require` can stand in an `if`, and its path can be computed. An `import` can't: it's read before anything runs. That's exactly why tools can see what's unused and remove it.

**How does Node know which one a file is?** `.mjs` is ESM, `.cjs` is CommonJS, and for `.js` the `"type"` field in `package.json` decides: `"module"` or `"commonjs"`.

**Mixing them:** ESM can import CommonJS (`module.exports` becomes the default). `require()` of an ES module works in newer Node versions, unless it uses top-level `await`.

## Key points

- **`exports = {…}` doesn't work,** only `module.exports = {…}`. The first one just changes a local variable.
- **`__dirname`, `__filename` and `require`** don't exist in ESM.
- **"Cannot use import statement outside a module"** means: Node thinks this file is CommonJS. Set `"type": "module"`.
- **In ESM the file ending is needed** in Node and browsers: `'./money.js'`.

## Remember

- ESM: static, live, async, the standard. CommonJS: a function call, copies, sync, old Node.
- `import` is read first, `require` runs like any other line.
