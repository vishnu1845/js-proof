## Remember

Both load in parallel. **`defer`** runs after the HTML, in order. **`async`** runs as soon as it is ready.

## Answer

A normal `<script>` stops the page: the browser loads and runs it before it reads on. With `defer` and `async`, the browser keeps reading while the script loads, but `async` scripts can run in any order. `type="module"` is deferred by default. I use `defer` for the app and `async` for analytics.

## Add this

- `DOMContentLoaded` waits for deferred scripts. It fires when the HTML is read. `load` also waits for images and styles.
- `import()` loads code only when it is needed, for example on a click.

## Proof

```js run
const scripts = [
  { name: 'app.js', kind: 'defer', ready: 30 },
  { name: 'analytics.js', kind: 'async', ready: 10 },
  { name: 'menu.js', kind: 'defer', ready: 5 },
];
const htmlRead = 20;

const order = scripts
  .map(({ name, kind, ready }) => ({ name, at: kind === 'async' ? ready : htmlRead }))
  .toSorted((a, b) => a.at - b.at)
  .map(({ name }) => name);
console.log(order); // a small model of the rule: async when ready, defer after the HTML, in order
```

```output
['analytics.js', 'app.js', 'menu.js']
```

## Trap

Using `async` for scripts that need each other. The smaller file often wins, and then the library isn't there yet.

## Follow-ups

### Do defer and async work on inline scripts?

Not on classic ones: they are ignored without `src`. An inline module is deferred, and `async` works on it.

### Is it still useful to put scripts at the end of the body?

With `defer` it isn't needed. A script in the head with `defer` is found earlier, so it starts loading earlier.
