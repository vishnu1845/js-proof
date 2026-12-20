## Definition

You can run JavaScript in three everyday places: the **browser's console** (in DevTools), a **web page** (with a `<script>` tag), and **Node.js** (from a terminal). On this site there's a fourth: every example and exercise runs in a sandbox in your browser. Wherever the code runs, `console.log()` is how you see what a value is.

## Example

`console.log` takes any number of values and prints them on one line, separated by spaces:

```js run
const ninja = { name: 'Kakashi', rank: 'Jonin' };

console.log('Hello', 42, true, null, ninja);
```

```output
Hello 42 true null {name: 'Kakashi', rank: 'Jonin'}
```

## How it works

The `console` object has more than `log`. `table` shows a list of objects as a table, `warn` and `error` stand out in yellow and red, `count` counts calls, and `group` indents what's inside it:

```js run
console.table([
  { name: 'Naruto', rank: 'Genin' },
  { name: 'Kakashi', rank: 'Jonin' },
]);
console.warn('Low chakra');
console.error('Out of chakra');
console.count('jutsu');
console.count('jutsu');
console.group('Team 7');
console.log('Naruto');
console.groupEnd();
```

```output
(index) │ name      │ rank
────────┼───────────┼────────
0       │ 'Naruto'  │ 'Genin'
1       │ 'Kakashi' │ 'Jonin'
Low chakra
Out of chakra
jutsu: 1
jutsu: 2
Team 7
  Naruto
```

**In a browser:** open DevTools (F12 or Ctrl + Shift + I on Windows and Linux, Cmd + Option + I on a Mac; Safari first needs its developer features turned on in Settings), go to the **Console** tab, type code and press Enter. It runs inside the page you have open.

**In a web page:** put the code in a file and load it with a script tag:

```html
<script src="app.js" defer></script>
```

**In Node.js:** save the code as `hello.js` and run it from a terminal. Node.js has no page, so there's no `document`, but it can read files and start servers:

```bash
node hello.js
```

**On JSProof:** press **Run**. The code runs in a fresh, isolated Web Worker (or a sandboxed frame for DOM lessons), so it can't break the page, and an endless loop gets stopped.

## Key points

- **`console.log(a, b, c)`** prints several values on one line, separated by spaces.
- **Strings print without quotes at the top level,** but with quotes inside arrays and objects (`['Goku']`).
- **`console.table`** for lists of objects, **`warn` / `error`** for problems, **`group`** to indent.
- **DevTools console:** great for quick tests; it shows live objects you can expand.
- **Node.js** runs JavaScript outside the browser: same language, different APIs.

## Remember

- `console.log` is your window into what code does: use it freely while learning.
- Same language everywhere; the console, a page, Node.js and this site just give it different surroundings.
