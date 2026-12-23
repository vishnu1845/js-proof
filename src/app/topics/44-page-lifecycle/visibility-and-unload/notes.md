## Definition

**`visibilitychange`** fires when the user switches the tab, minimizes the window or goes to another app. It's the **last moment you can count on** to save something.

`unload` and `beforeunload` often don't fire on phones.

## Example

```js
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    saveDraft();
    navigator.sendBeacon('/analytics', JSON.stringify(stats));
  }
});
```

## How it works

On a phone, users don't close tabs. They go to the home screen, and later the system ends the browser without telling anyone. So **save when the page becomes hidden**, not when it closes.

| Event                   | When                        | Use it for                       |
| ----------------------- | --------------------------- | -------------------------------- |
| `visibilitychange`      | tab hidden or visible again | save, stop videos and timers     |
| `pagehide` / `pageshow` | page is left / shown again  | clean up, notice the back button |
| `beforeunload`          | before closing              | only "You have unsaved changes"  |
| `unload`                | –                           | don't use it any more            |

**`sendBeacon(url, data)`** sends a small request that also survives the end of the page. `fetch` with `keepalive: true` does the same.

**Save energy:** nobody sees a hidden page. So stop polling and animations:

```js run dom
let timer = null;

function update() {
  const visible = document.visibilityState === 'visible';
  if (visible && timer === null) timer = setInterval(() => {}, 5000);
  if (!visible && timer !== null) {
    clearInterval(timer);
    timer = null;
  }
  console.log(visible ? 'polling' : 'paused');
}

update();
Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); // we play "switch the tab"
document.addEventListener('visibilitychange', update);
document.dispatchEvent(new Event('visibilitychange'));
```

```output
polling
paused
```

**The back button and the bfcache.** Browsers often keep the whole page in memory. When the user comes back, it continues where it was, and no script runs again. You notice it like this:

```js
window.addEventListener('pageshow', (event) => {
  if (event.persisted) refreshPrices(); // the page came from the cache
});
```

## Key points

- **An `unload` listener** can switch this fast cache off. One more reason not to use it.
- **`beforeunload`:** only add it while there are unsaved changes, and remove it afterwards. You can't choose the text.
- **Timers in hidden tabs** run slower anyway, at most once per second or even once per minute.
- **`requestAnimationFrame` stops** completely in hidden tabs.

## Remember

- Save when `visibilityState` is `'hidden'`.
- Send the last data with `sendBeacon`.
