## Definition

A **[[transpiler|transpiler]]** (Babel, SWC, TypeScript) rewrites new **syntax** into older syntax. A **[[polyfill|polyfill]]** adds missing **functions** while the program runs.

New syntax can't be polyfilled, because an old browser can't even read the file.

## Example

```js run
// New syntax → must be translated
const user = { address: null };
console.log(user.address?.city ?? 'unknown');

// The same after a transpiler
const old = user.address === null || user.address === void 0 ? void 0 : user.address.city;
console.log(old !== null && old !== void 0 ? old : 'unknown');
```

```output
unknown
unknown
```

## How it works

|                  | Syntax                                   | Function or class                            |
| ---------------- | ---------------------------------------- | -------------------------------------------- |
| Examples         | `?.`, `class`, `=>`, `#private`, `using` | `Promise`, `array.at()`, `fetch`, `Temporal` |
| Old browser says | `SyntaxError`, nothing runs              | `TypeError: … is not a function`             |
| Solution         | **transpiler**, when building            | **polyfill**, when loading                   |

**A polyfill checks first,** then fills the hole:

```js run
if (!Array.prototype.last2) {
  Object.defineProperty(Array.prototype, 'last2', {
    value() {
      return this.slice(-2);
    },
  });
}

console.log([1, 2, 3, 4].last2());
```

```output
[3, 4]
```

**You tell the tools which browsers you want** (`browserslist`), and they do only what's needed:

```json
"browserslist": ["last 2 versions", "not dead", "> 0.5%"]
```

**Less is more.** Many old projects still translate everything to ES5. The files get bigger and slower, for browsers that nobody uses. Today ES2020 or newer is a good target for most sites.

**[[baseline|Baseline]]** is a simple help on MDN: "newly available" means all current browsers have it, "widely available" means for 30 months already.

## Key points

- **Some things can't be done by either:** `Proxy`, or real weak references.
- **Libraries shouldn't bring polyfills.** That's the decision of the app.
- **A "ponyfill"** exports the function instead of changing global objects. Safer.
- **TypeScript only translates syntax.** `target` doesn't add `Promise` or `at()`.

## Remember

- Syntax → transpiler (build). Function → polyfill (run time).
- First set your target browsers.
