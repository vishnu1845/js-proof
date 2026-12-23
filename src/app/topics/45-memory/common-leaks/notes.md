## Definition

A **memory leak** is memory that you don't need any more, but that is **still reachable**. So the [[garbage-collection|garbage collector]] can't free it.

The usual reasons: **forgotten timers, listeners, caches that only grow, and global variables**.

## Example

```js run
const cache = {}; // grows and never forgets

function getUser(id) {
  cache[id] ??= { id, photo: 'x'.repeat(1000) };
  return cache[id];
}

for (let id = 0; id < 5000; id++) getUser(id);
console.log(Object.keys(cache).length, 'users in memory, forever');
```

```output
5000 users in memory, forever
```

## How it works

| Leak                                       | Fix                                        |
| ------------------------------------------ | ------------------------------------------ |
| `setInterval` that never stops             | `clearInterval` when you're done           |
| listeners on `window` or `document`        | `removeEventListener`, or `{ signal }`     |
| a cache without a limit                    | a maximum size, or a `WeakMap`             |
| a global array that collects things        | keep it local, or clean it                 |
| open connections, observers, subscriptions | `close()`, `disconnect()`, `unsubscribe()` |

**A timer keeps everything alive** that its function uses, also a whole component that's long gone from the page:

```js run
class Widget {
  data = new Array(1000).fill('big');

  start() {
    this.timer = setInterval(() => this.data.length, 5);
  }
  destroy() {
    clearInterval(this.timer); // without this line the widget never dies
  }
}

const widget = new Widget();
widget.start();
widget.destroy();
console.log('clean');
```

```output
clean
```

**One signal for the whole cleanup:**

```js
class Menu {
  #cleanup = new AbortController();

  start() {
    const { signal } = this.#cleanup;
    window.addEventListener('resize', this.#onResize, { signal });
    document.addEventListener('keydown', this.#onKey, { signal });
    fetch('/menu.json', { signal }).then(this.#show);
  }
  destroy() {
    this.#cleanup.abort(); // everything at once
  }
}
```

**A cache for objects: `WeakMap`.** When the object disappears, the entry disappears with it (Topic 25).

## Key points

- **The rule for everything:** what you start, you must stop. Write both at the same time.
- **In frameworks** the place is `ngOnDestroy`, `takeUntilDestroyed()`, or the function you return from `useEffect`.
- **Single-page apps** suffer most. The page is never reloaded, so a small leak grows all day.
- **`console.log(object)`** also keeps the object alive while the DevTools are open.

## Remember

- Leak = still reachable, but not needed.
- Timers, listeners, caches, globals.
