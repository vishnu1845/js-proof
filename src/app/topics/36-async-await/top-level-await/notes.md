## Definition

**Top-level `await`** means using `await` outside of any function. It works only in [[es-module|ES modules]].

Modules that import this one wait until it has finished.

## Example

```js run
const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));

const config = await wait(5, { theme: 'dark' }); // no async function around it

console.log(config.theme);
```

```output
dark
```

## How it works

Before ES2022 you needed a wrapper, an async [[iife|IIFE]]. You still see it in old code and in classic scripts:

```js run script
(async () => {
  const theme = await Promise.resolve('dark');
  console.log(theme);
})();
```

```output
dark
```

**Good uses:** load something that the whole module needs, or pick a module at run time:

```js
// config.js
const response = await fetch('/config.json');
export const config = await response.json();

// app.js: runs only when config.js is ready
import { config } from './config.js';
```

```js
const lang = navigator.language.startsWith('hi') ? 'hi' : 'en';
const { texts } = await import(`./texts.${lang}.js`);
```

**The price:** everything that imports this module waits. A slow request at the top level makes the whole app start later. If it fails and nobody catches it, the module fails to load, and so does every module that imports it.

## Key points

- **Only in modules:** `<script type="module">`, `.mjs`, or `"type": "module"` in Node. In a classic script it's a syntax error.
- **Modules next to each other still load in parallel.** Only the ones that import the waiting module wait.
- **CommonJS can't do it.** And `require()` of a module with top-level `await` throws in Node.
- **For optional data,** catch the error: `await load().catch(() => defaults)`.

## Remember

- Module → `await` anywhere at the top. Script → async IIFE.
- Everybody who imports you has to wait.
