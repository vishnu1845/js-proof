## Definition

**`DOMContentLoaded`** fires when the HTML is read and the DOM is ready. **`load`** fires later, when **everything** is there: images, styles and iframes too.

For most code, "the DOM is ready" is enough.

## Example

```js
document.addEventListener('DOMContentLoaded', () => {
  console.log('I can use every element now');
});

window.addEventListener('load', () => {
  console.log('images have their size now');
});
```

## How it works

**`document.readyState`** tells you where you are:

| State           | Means                            | Event                   |
| --------------- | -------------------------------- | ----------------------- |
| `'loading'`     | HTML is still being read         |                         |
| `'interactive'` | DOM ready, images may be missing | then `DOMContentLoaded` |
| `'complete'`    | everything loaded                | then `load`             |

**The famous bug:** a script in the `<head>` without `defer` looks for an element that doesn't exist yet:

```html
<head>
  <script>
    document.querySelector('#buy').addEventListener('click', buy); // TypeError: null
  </script>
</head>
<body>
  <button id="buy">Buy</button>
</body>
```

**Fixes, from good to old:** `type="module"` or `defer` (then the DOM is always ready), or wait for the event.

**But the event can be over already!** If your code runs late, `DOMContentLoaded` never comes again. This helper is safe in both cases:

```js run dom
function ready(callback) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', callback, { once: true });
  } else {
    callback();
  }
}

ready(() => console.log('ready!'));
console.log(document.readyState === 'loading');
```

```output
ready!
false
```

## Key points

- **`defer` scripts run before `DOMContentLoaded`,** and the event waits for them. `async` scripts aren't waited for.
- **In modules you don't need the event:** they run after the HTML is read.
- **You need `load`** when you must know the size of images.
- **For a single image:** `await image.decode()`.
- **CSS can delay scripts,** because a script could ask for styles.

## Remember

- `DOMContentLoaded` = HTML ready. `load` = everything ready.
- With `defer` or a module you don't have to wait.
