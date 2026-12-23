## Definition

A **detached DOM node** isn't on the page any more, but a variable, a list or a listener still points at it. So it stays in memory.

And since every node knows its parent and children, **one small button can keep a whole page part alive**.

## Example

```js run dom
document.body.innerHTML = '<section><h2>Chat</h2><button>Close</button></section>';

const button = document.querySelector('button'); // we keep this
document.querySelector('section').remove();

console.log(button.isConnected); // not on the page
console.log(button.closest('section').textContent); // but everything is still there
```

```output
false
ChatClose
```

## How it works

You removed the section, but `button` still points into it. From the button you can reach the section, and from there everything else. So nothing can be freed.

**Where it happens:**

- **A list or `Map` of elements** that is never cleaned:

```js run dom
const rows = new Map(); // id → element

function addRow(id) {
  const row = document.createElement('p');
  document.body.append(row);
  rows.set(id, row);
}
function removeRow(id) {
  rows.get(id).remove();
  rows.delete(id); // don't forget this one
}

addRow(1);
addRow(2);
removeRow(1);
console.log(rows.size);
```

```output
1
```

- **A listener on `window`** whose function uses the element.
- **An observer** (`ResizeObserver`, …) that still watches it: `disconnect()`.

**What is fine:** a listener on the removed element itself. If nobody else points at the element, it disappears together with its listeners.

**Extra information for elements** belongs into a `WeakMap`. It doesn't keep the element alive:

```js
const tooltips = new WeakMap();
tooltips.set(button, { text: 'Closes the chat' });
```

## Key points

- **Local variables are no problem.** They disappear with the function.
- **Better than keeping elements:** ask with `querySelector` when you need them, or keep only the id.
- **`element.isConnected`** tells you if it's on the page.
- **In DevTools:** search for "Detached" in a heap snapshot (next lesson).

## Remember

- Off the page isn't out of memory.
- Remove the element **and** every reference to it.
