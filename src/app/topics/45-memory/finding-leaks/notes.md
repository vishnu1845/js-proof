## Definition

To find a leak, **repeat the same action several times** and compare the memory. If it grows each time, something isn't freed.

The tools: the **Memory** panel (heap snapshots) and the **Performance** panel (the chart).

## Example

```text
1. Open the page, wait until it's quiet
2. Click on the bin icon (collect garbage), take snapshot 1
3. Open and close the dialog 5 times
4. Collect garbage, take snapshot 2
5. Choose "Comparison": what is there 5 times more?
```

## How it works

**The trick with the number 5.** Choose a number that can't be a coincidence. If you find 5 new `Dialog` objects, you have your leak.

**In the snapshot** you see four important columns:

| Column            | Means                                     |
| ----------------- | ----------------------------------------- |
| Constructor       | the kind of object                        |
| Distance          | how far from the root                     |
| Shallow size      | the object itself                         |
| **Retained size** | everything that would become free with it |

**Retainers** (at the bottom) is the most useful part. It shows **who** still holds the object. Follow it upwards until you see a name from your code, like `cache` or `onResize`.

**Search for "Detached"** to find DOM nodes that aren't on the page.

**A quick look without snapshots:** the Chrome task manager, or the "Performance monitor" with the number of DOM nodes and listeners. Do these numbers go back after closing the dialog?

**You can count things yourself,** also in a test:

```js run
class Dialog {
  static open = new Set(); // only for finding the leak
  constructor() {
    Dialog.open.add(this);
  }
  close() {
    Dialog.open.delete(this);
  }
}

for (let i = 0; i < 5; i++) new Dialog().close();
console.log('still open:', Dialog.open.size);
```

```output
still open: 0
```

## Key points

- **Give your [[class|classes]] and functions names.** `(anonymous)` in a snapshot doesn't help anybody.
- **Use a private window** without extensions. They have their own memory.
- **In Node:** `node --inspect`, then the same tools in Chrome.
- **Say it in an interview:** "I take a snapshot, repeat the action, take another one, compare, and look at the retainers."

## Remember

- Repeat, compare, look at the retainers.
- 5 times the action, 5 new objects → leak.
