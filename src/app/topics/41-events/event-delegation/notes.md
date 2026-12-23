## Definition

**Event delegation** means putting one listener on a parent instead of one on every child. Because events bubble, the parent hears them all.

It also works for children that are added later.

## Example

```js run dom
document.body.innerHTML = `
  <ul>
    <li data-id="1">Naruto <button>x</button></li>
    <li data-id="2">Sasuke <button>x</button></li>
  </ul>`;

document.querySelector('ul').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return; // the click was somewhere else
  console.log('delete', button.closest('li').dataset.id);
});

document.querySelectorAll('button')[1].click();
document.querySelector('li').click(); // not a button: ignored
```

```output
delete 2
```

## How it works

Three steps, always the same:

1. Listen on the parent.
2. `event.target.closest(selector)` finds the element you care about, also when an icon inside was hit.
3. Stop if there is none.

**New items work at once:**

```js run dom
document.body.innerHTML = '<ul></ul>';
const list = document.querySelector('ul');

list.addEventListener('click', (event) => {
  const item = event.target.closest('li');
  if (item) console.log('clicked', item.textContent);
});

list.insertAdjacentHTML('beforeend', '<li>Gohan</li>'); // added after the listener
list.lastElementChild.click();
```

```output
clicked Gohan
```

**Different actions with `data-action`:** one listener for a whole toolbar or table:

```js run dom
document.body.innerHTML = `
  <div id="bar">
    <button data-action="save">Save</button>
    <button data-action="print">Print</button>
  </div>`;

const actions = {
  save: () => console.log('saving'),
  print: () => console.log('printing'),
};
document.querySelector('#bar').addEventListener('click', (event) => {
  actions[event.target.closest('[data-action]')?.dataset.action]?.();
});

document.querySelector('[data-action="print"]').click();
```

```output
printing
```

## Key points

- **`closest` can go too far:** it may find an element outside your list. If that can happen, also check `list.contains(button)`.
- **Less memory and less work** for long lists: one listener, not 1,000.
- **Doesn't work for events that don't bubble,** like `focus`. Use `focusin`.
- **A child that calls `stopPropagation()`** breaks it.
- **Not needed in frameworks** for normal lists. They handle it.

## Remember

- One listener on the parent + `closest` + "none? return".
- Works for items that don't exist yet.
