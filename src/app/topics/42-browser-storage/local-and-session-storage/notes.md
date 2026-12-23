## Definition

**`localStorage`** and **`sessionStorage`** keep small texts in the browser, as key and value. `localStorage` stays until somebody deletes it, `sessionStorage` only until the **tab** is closed.

Both belong to one origin: other websites can't read them.

## Example

```js run dom
localStorage.setItem('theme', 'dark');

console.log(localStorage.getItem('theme'));
console.log(localStorage.getItem('language'));

localStorage.removeItem('theme');
console.log(localStorage.length);
```

```output
dark
null
0
```

## How it works

|          | `localStorage`            | `sessionStorage`                 |
| -------- | ------------------------- | -------------------------------- |
| Lives    | until deleted             | until the tab is closed          |
| Shared   | by all tabs of the origin | only this tab                    |
| Size     | about 5 MB                | about 5 MB                       |
| Good for | theme, language, drafts   | steps of a form, scroll position |

A reload doesn't delete `sessionStorage`. Only closing the tab does.

**Everything becomes text.** That's the most common surprise:

```js run dom
localStorage.setItem('count', 5);
localStorage.setItem('admin', false);
localStorage.setItem('user', { name: 'Nami' });

console.log(localStorage.getItem('count') + 1);
console.log(Boolean(localStorage.getItem('admin')));
console.log(localStorage.getItem('user'));
```

```output
51
true
[object Object]
```

For objects you need JSON (next lesson).

**It can fail.** In some private modes, when the user blocks storage, or when it's full, the calls throw. So a setting that is only nice to have goes into `try`:

```js run dom
function readTheme() {
  try {
    return localStorage.getItem('theme') ?? 'light';
  } catch {
    return 'light'; // not allowed: use the default
  }
}
console.log(readTheme());
```

```output
light
```

## Key points

- **It's synchronous:** the page waits. Fine for small values, bad for megabytes.
- **Every script on the page can read it.** After an XSS attack everything in there is stolen. So no passwords, and better no tokens.
- **It isn't sent to the server.** Cookies are.
- **The user can change it.** Never trust it for prices or rights.
- **Not in [[web-worker|Web Workers]].** There you use IndexedDB.

## Remember

- local = stays, session = this tab.
- Only text, about 5 MB, readable by every script.
