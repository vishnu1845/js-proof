## Definition

A **`MutationObserver`** tells you when the **DOM changes**: elements are added or removed, attributes or text change.

You need it when code that isn't yours changes the page, for example a widget, an editor or a browser extension.

## Example

```js run dom
document.body.innerHTML = '<ul></ul>';
const list = document.querySelector('ul');

const observer = new MutationObserver((mutations) => {
  for (const mutation of mutations) {
    console.log(mutation.type, mutation.addedNodes.length);
  }
});
observer.observe(list, { childList: true });

list.append(document.createElement('li'), document.createElement('li'));
list.append(document.createElement('li'));
await null; // the callback runs as a microtask
observer.disconnect();
```

```output
childList 2
childList 1
```

## How it works

You say **what** you want to know. At least one of the first three is needed:

| Option              | Watches                                                 |
| ------------------- | ------------------------------------------------------- |
| `childList`         | elements added or removed                               |
| `attributes`        | attributes (`attributeFilter: ['class']` for only some) |
| `characterData`     | text inside text nodes                                  |
| `subtree`           | also everything deeper inside                           |
| `attributeOldValue` | also give the old value                                 |

**It collects.** The [[callback|callback]] doesn't run for each change, but once after your code, with a list of all changes. It's a [[microtask|microtask]], like a [[promise|promise]] callback:

```js run dom
const box = document.createElement('div');
new MutationObserver((list) => console.log('callback with', list.length)).observe(box, {
  attributes: true,
});

box.id = 'a';
box.title = 'b';
console.log('my code is done');
await null;
```

```output
my code is done
callback with 2
```

**Be careful with endless loops.** If the callback changes what it watches, it calls itself again. Check first if a change is really needed, or `disconnect()` before you change something.

## Key points

- **For your own code you don't need it.** You know when you change something, so just call a function.
- **`subtree: true` on `document.body`** can be a lot of work on big pages.
- **`takeRecords()`** gives you what's collected but not delivered yet.
- **A classic interview use:** wait until an element appears (see the exercise).

## Remember

- "Tell me when the DOM changes", for foreign code.
- The changes come together, as a microtask.
