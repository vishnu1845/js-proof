## Definition

**`import.meta`** is an object with information about the current module. The most useful part is **`import.meta.url`**: the address of this file.

The environment decides what else is in it, so browsers, Node and build tools add different things.

## Example

```js run
console.log(typeof import.meta);
console.log(typeof import.meta.url);
```

```output
object
string
```

## How it works

**Find a file next to your module.** A path like `'./logo.png'` in `fetch` is relative to the _page_, not to your file. With `import.meta.url` it's relative to the module:

```js
const url = new URL('./logo.png', import.meta.url);
image.src = url.href;

const worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
```

Build tools like Vite and the Angular CLI know this pattern and copy the file into the build.

**`new URL(path, base)` does the joining,** and you can try it anywhere:

```js run
const moduleUrl = 'https://jsproof.dev/js/app/main.js';

console.log(new URL('./worker.js', moduleUrl).href);
console.log(new URL('../img/logo.png', moduleUrl).pathname);
```

```output
https://jsproof.dev/js/app/worker.js
/js/img/logo.png
```

**`import.meta.resolve('lib')`** gives the full address that an import would use, without loading it.

**In Node,** `__dirname` and `__filename` don't exist in [[es-module|ES modules]]. Use these:

```js
import.meta.dirname; // the folder of this file
import.meta.filename; // the full path of this file
```

**Vite adds `import.meta.env`:** `import.meta.env.PROD` or `import.meta.env.VITE_API_URL`. That's Vite, not JavaScript, so it doesn't exist elsewhere.

## Key points

- **Only in modules.** In a classic script it's a syntax error.
- **Everything in `import.meta.env` ends up in your public code.** Never put a secret there.
- **Each module has its own** `import.meta`.

## Remember

- `new URL('./file', import.meta.url)`: a file next to this module.
- `.env` comes from Vite, `.dirname` from Node.
