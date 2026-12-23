## Definition

A normal **`<script>`** stops the page until it has run. **`defer`** runs after the HTML is read, in order. **`async`** runs as soon as it's loaded.

With both, the file is loaded in parallel. **`type="module"`** behaves like `defer`.

## Example

```html
<script src="old.js"></script>
<!-- stops the page -->
<script src="app.js" defer></script>
<!-- waits, keeps the order -->
<script src="stats.js" async></script>
<!-- any time, any order -->
<script src="main.js" type="module"></script>
<!-- like defer -->
```

## How it works

```text
            HTML is read ─────────────────────────────►
normal      ███ stop ▒▒ load ▓▓ run ███ go on
defer       ████████▒▒▒▒████████████████ then ▓▓ run
async       ████████▒▒▒▒ stop ▓▓ run ███ go on
```

|          | Loads                         | Runs                                      | Order kept? |
| -------- | ----------------------------- | ----------------------------------------- | ----------- |
| nothing  | the page waits                | immediately                               | yes         |
| `defer`  | in parallel                   | after the HTML, before `DOMContentLoaded` | yes         |
| `async`  | in parallel                   | as soon as it's loaded                    | **no**      |
| `module` | in parallel, with all imports | like `defer`                              | yes         |

**Which one?** For your own code: `type="module"` or `defer` in the `<head>`. For things that nobody waits for, like statistics: `async`.

**Why was the script at the end of the `<body>` in old pages?** To get the same effect as `defer`, before it existed. The difference: the browser discovers the file late, so it loads later.

**A script that you add yourself** is `async` by default:

```js run dom
const load = (code) =>
  new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
    script.onload = resolve;
    document.head.append(script);
    console.log('async by default:', script.async);
  });

await load('window.version = "1.0"');
console.log(window.version);
```

```output
async by default: true
1.0
```

## Key points

- **`defer` and `async` only work with `src`.** Not for code inside the tag.
- **Both `async` and `defer`?** Then `async` wins.
- **Modules run only once,** also if the tag is there twice. And they're always in [[strict-mode|strict mode]].
- **`<link rel="modulepreload">`** tells the browser early which modules it will need.

## Remember

- `defer`: after the HTML, in order. `async`: when it's ready, any order.
- Modules are deferred.
