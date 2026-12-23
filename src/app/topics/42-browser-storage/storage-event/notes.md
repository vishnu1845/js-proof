## Definition

The **`storage` event** tells a page that **another tab** of the same site has changed `localStorage`.

The tab that made the change doesn't get the event itself.

## Example

```js
window.addEventListener('storage', (event) => {
  if (event.key === 'theme') applyTheme(event.newValue);
});
```

Open the site in two tabs, switch the theme in one, and the other follows immediately.

## How it works

| Property         | Contains                           |
| ---------------- | ---------------------------------- |
| `event.key`      | the key, or `null` after `clear()` |
| `event.oldValue` | the text before                    |
| `event.newValue` | the text now, or `null` if removed |
| `event.url`      | the page that made the change      |

We have only one page here, so we play the other tab ourselves:

```js run dom
window.addEventListener('storage', (event) => {
  if (event.key === 'user' && event.newValue === null) console.log('logged out in another tab');
  else console.log(`${event.key}: ${event.oldValue} → ${event.newValue}`);
});

const fromOtherTab = (init) => window.dispatchEvent(new StorageEvent('storage', init));
fromOtherTab({ key: 'theme', oldValue: 'light', newValue: 'dark' });
fromOtherTab({ key: 'user', oldValue: 'Nami', newValue: null });
```

```output
theme: light → dark
logged out in another tab
```

**Logging out everywhere** is the classic use: one tab removes the user, all others notice it and show the login page.

**For real messages there's something better:** `BroadcastChannel`. It sends objects, and nothing is stored:

```js run dom
const tabA = new BroadcastChannel('cart');
const tabB = new BroadcastChannel('cart');

const received = new Promise((resolve) => (tabB.onmessage = (event) => resolve(event.data)));
tabA.postMessage({ type: 'added', id: 7 });

console.log(await received);
tabA.close();
tabB.close();
```

```output
{type: 'added', id: 7}
```

## Key points

- **Only when the value really changes.** Writing the same text again sends nothing.
- **Your own tab:** call your update function yourself.
- **`sessionStorage`** isn't shared between tabs, so it's of no use here.
- **`BroadcastChannel` also reaches workers.**

## Remember

- `storage` = "another tab changed something".
- For messages: `BroadcastChannel`.
