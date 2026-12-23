## Definition

**`event.target`** is the element where the event started. **`event.currentTarget`** is the element that has the listener.

They're the same only if you hit exactly the element with the listener, and nothing inside it.

## Example

```js run dom
document.body.innerHTML = '<button><span>❤️</span> Like</button>';
const button = document.querySelector('button');

button.addEventListener('click', (event) => {
  console.log('target:', event.target.tagName);
  console.log('currentTarget:', event.currentTarget.tagName);
});

document.querySelector('span').click(); // the user hits the icon
```

```output
target: SPAN
currentTarget: BUTTON
```

## How it works

A click always belongs to the innermost element under the mouse. Then it bubbles up, and `currentTarget` changes at every step, while `target` stays the same:

```js run dom
document.body.innerHTML = '<ul><li><b>Goku</b></li></ul>';

for (const tag of ['b', 'li', 'ul']) {
  document.querySelector(tag).addEventListener('click', (event) => {
    console.log(event.target.tagName, event.currentTarget.tagName);
  });
}
document.querySelector('b').click();
```

```output
B B
B LI
B UL
```

**The classic bug:** you read `event.target.dataset.id`, and it's `undefined` when the user hits the icon inside the button. Use `currentTarget`, or look upwards with `closest`:

```js run dom
document.body.innerHTML = '<button data-id="7"><span>🗑️</span></button>';
const button = document.querySelector('button');

button.addEventListener('click', (event) => {
  console.log(event.target.dataset.id);
  console.log(event.currentTarget.dataset.id);
  console.log(event.target.closest('button').dataset.id);
});
document.querySelector('span').click();
```

```output
undefined
7
7
```

**In a normal function, `this` is `currentTarget`.** In an [[arrow-function|arrow function]] it isn't: there `this` comes from the code around it.

## Key points

- **Listener on the element itself → `currentTarget`.**
- **Listener on a parent → `target.closest('…')`.**
- **"Did they click the background?"** `event.target === event.currentTarget` is true only for the dialog's backdrop itself, not its content.

## Remember

- `target` = where it happened. `currentTarget` = where you listen.
- Icons inside buttons are why this matters.
