## Definition

**`import()`** loads a module while the program is running and gives you a [[promise|promise]] of it.

Use it to load code only when it's needed, or when the path is known only at run time.

## Example

```js
button.addEventListener('click', async () => {
  const { openEditor } = await import('./editor.js'); // loaded on the first click
  openEditor();
});
```

## How it works

A normal `import` stands at the top, has a fixed path, and always loads. `import()` looks like a function call and can stand anywhere: in an `if`, in a function, even in a classic script.

**You get the module object,** with the default export under `default`:

```js run
const file = (code) => URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
const path = file(`export const hi = (name) => 'Hi ' + name; export default 'main thing';`);

const { default: main, hi } = await import(path);
console.log(main);
console.log(hi('Luffy'));
```

```output
main thing
Hi Luffy
```

**It can fail,** for example without internet, or after a new version was deployed and the old file is gone. So catch it:

```js run
try {
  await import('data:text/javascript,this is not code');
} catch (error) {
  console.log('could not load:', error.name);
}
```

```output
could not load: SyntaxError
```

**Real uses:**

- **Lazy routes:** Angular's `loadComponent: () => import('./admin')` and React's `lazy(() => import('./Admin'))` are exactly this.
- **Big libraries:** load the chart code only when the user opens the chart.
- **Languages:** load only the texts that this user needs.
- **Conditions:** a [[polyfill|polyfill]] only for old browsers.

Build tools see `import()` and make a separate file (a "chunk") for it. That's called code splitting.

## Key points

- **The second call is free:** the module is already loaded.
- **Keep part of the path fixed** (`` `./lang/${code}.js` ``), so the build tool knows which files are possible.
- **Never build the path from user input.** That would run any code they like.
- **Preload** what the user will probably need next, for example when the mouse is over the link.

## Remember

- `const { x } = await import('./file.js')`: a promise of the module.
- It's what lazy loading in every framework is built on.
