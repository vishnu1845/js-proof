## Definition

A **bundler** (Vite, esbuild, Rollup, webpack) starts at your first file, follows all **`import`s**, and makes a few small files for the browser out of them.

**Tree shaking** means: exports that nobody uses are left out.

## Example

```js
// math.js
export const add = (a, b) => a + b;
export const hugeTable = calculateHugeTable; // nobody imports this → not in the bundle

// main.js
import { add } from './math.js';
console.log(add(1, 2));
```

## How it works

1. **Follow the imports** and build a graph of all files.
2. **Translate:** TypeScript → JavaScript, new syntax → older, if needed.
3. **Tree shaking:** throw away what isn't used.
4. **Split:** one file per `import()` (code splitting).
5. **Minify:** short names, no spaces.
6. **Add a hash to the names:** `main-8f3a2c.js`. So the browser can cache them forever, and a new version gets a new name.

**Following imports is a walk through a graph.** Here's step 1 and 3 in small:

```js run
const files = {
  main: { uses: ['math.add', 'ui.button'] },
  'math.add': { uses: [] },
  'math.hugeTable': { uses: [] },
  'ui.button': { uses: ['ui.styles'] },
  'ui.styles': { uses: [] },
};

function bundle(entry, included = new Set()) {
  if (included.has(entry)) return included;
  included.add(entry);
  files[entry].uses.forEach((name) => bundle(name, included));
  return included;
}

const used = bundle('main');
console.log([...used]);
console.log(
  Object.keys(files).filter((name) => !used.has(name)),
  'is shaken off',
);
```

```output
['main', 'math.add', 'ui.button', 'ui.styles']
['math.hugeTable'] is shaken off
```

**Why only with `import`/`export`?** They stand at the top and are fixed, so the tool can see everything without running the code. `require(name)` can happen anywhere, with any name.

**The dev server is different.** Vite sends your files as real modules and changes only what you edit. That's why it starts at once and updates without a reload (**HMR**).

## Key points

- **Import only what you need:** `import { debounce } from 'lodash-es'`, not the whole `lodash`.
- **`"sideEffects": false`** in a library's `package.json` tells the bundler that it may leave out unused files.
- **Source maps** connect the small file with your original code, for debugging.
- **Are bundlers still needed?** HTTP/2 made many files cheaper, but translating, shaking and minifying are still worth it.

## Remember

- Follow, translate, shake, split, minify, hash.
- Tree shaking needs [[es-module|ES modules]].
