## Definition

**`import()`** loads a module only when you need it. So the user downloads less at the start, and the page is usable earlier.

Good places: other pages of the app, dialogs, editors, charts, and everything that few users open.

## Example

```js
button.addEventListener('click', async () => {
  const { openEditor } = await import('./editor.js'); // loaded at the first click
  openEditor();
});
```

## How it works

JavaScript is the most expensive part of a page: it must be loaded, parsed **and** run. 200 KB of script cost much more than a 200 KB image.

A bundler makes a separate file from every `import()`. That's called **code splitting**. The module is loaded once and then stays in memory:

```js run
const code = 'export const loadedAt = Math.random(); export const draw = () => "chart";';
const url = 'data:text/javascript,' + encodeURIComponent(code); // stands for './chart.js'

const first = await import(url);
const second = await import(url);
console.log(first.draw(), first.loadedAt === second.loadedAt);
```

```output
chart true
```

**Load it a bit earlier,** so the user doesn't wait after the click. The mouse over the button is a good sign:

```js
button.addEventListener('pointerenter', () => import('./editor.js'), { once: true });
```

**Handle errors.** The network can fail. And after a new version of your site, old files may be gone:

```js run
async function loadModule(load, fallback) {
  try {
    return await load();
  } catch {
    return fallback; // or: ask the user to reload
  }
}

const chart = await loadModule(() => import('data:text/javascript,throw 1'), {
  draw: () => 'no chart',
});
console.log(chart.draw());
```

```output
no chart
```

**In frameworks:** Angular has `loadComponent` for routes and `@defer` in templates, React has `lazy`. Under the hood it's always `import()`.

## Key points

- **Don't split too small.** Fifty tiny files are slower than three.
- **Never lazy what's visible at once.**
- **Show something while it loads** if it takes longer than a moment.
- **See what's inside your bundle** with a bundle analyzer. Often one big library is the problem.

## Remember

- `import()` = load on demand.
- Lazy: other pages, dialogs, big libraries.
