## Task

Write `createModal(openButton, dialog)`. The button opens the window over the page. Use the `<dialog>` element.

## Rules

- A click on the button opens it as a **modal**: nothing behind it can be used.
- It closes with its close button, with `Esc`, and with a click outside of it.
- A click inside doesn't close it.
- After closing, the focus is back on the button that opened it.

## Ask first

- **May I use `<dialog>`?** Yes. All browsers have had it since 2022. If they say no, look at the first follow-up.
- **Does a click outside always close it?** Here yes. For a long form it's better not to, because the text would be lost.

## HTML

```html
<button type="button" id="open">Delete account</button>

<dialog aria-labelledby="title">
  <div class="box">
    <h2 id="title">Are you sure?</h2>
    <p>Naruto would never give up.</p>
    <button type="button" class="close">Keep it</button>
  </div>
</dialog>
```

## CSS

```css
#open,
.close {
  padding: 0.5rem 1rem;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  background: #fff;
}
dialog {
  max-width: 18rem;
  padding: 0;
  border: 0;
  border-radius: 12px;
  box-shadow: 0 8px 30px #0004;
}
dialog::backdrop {
  background: #1f2328aa;
}
.box {
  padding: 1.25rem;
}
.box h2 {
  margin: 0;
  font-size: 1.15rem;
}
```

## Hints

1. `dialog.showModal()` does most of the work: the backdrop, `Esc`, and keeping the focus inside. `dialog.show()` does not.
2. The dark area belongs to the dialog. When you click it, `event.target` is the `<dialog>` itself.
3. All of the visible area is covered by `.box`, because the dialog has no padding. So a click inside always has another target.

## Starter

```js
function createModal(openButton, dialog) {
  const closeButton = dialog.querySelector('.close');

  // Your code here
}

createModal(document.querySelector('#open'), document.querySelector('dialog'));
```

## Tests

```js
const fresh = () => {
  document.body.innerHTML = pageHtml;
  const open = document.querySelector('#open');
  const dialog = document.querySelector('dialog');
  createModal(open, dialog);
  return { open, dialog, close: dialog.querySelector('.close') };
};
const clickAt = (target, clientX, clientY) =>
  target.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX, clientY }));
test('is closed at the start', () => {
  const { dialog } = fresh();
  expect(dialog.open).toBe(false);
});
test('opens as a modal', () => {
  const { open, dialog } = fresh();
  open.click();
  expect(dialog.open).toBe(true);
  expect(dialog.matches(':modal')).toBe(true);
});
test('the close button closes it', () => {
  const { open, dialog, close } = fresh();
  open.click();
  close.click();
  expect(dialog.open).toBe(false);
});
test('a click outside closes it', () => {
  const { open, dialog } = fresh();
  open.click();
  clickAt(dialog, 1, 1);
  expect(dialog.open).toBe(false);
});
test('a click inside does not', () => {
  const { open, dialog } = fresh();
  open.click();
  const heading = dialog.querySelector('h2');
  const { left, top } = heading.getBoundingClientRect();
  clickAt(heading, left + 5, top + 5);
  expect(dialog.open).toBe(true);
});
test('opens again, and gives the focus back', () => {
  const { open, dialog, close } = fresh();
  for (let i = 0; i < 2; i++) {
    open.focus();
    open.click();
    expect(dialog.contains(document.activeElement)).toBe(true);
    close.click();
    expect(document.activeElement).toBe(open);
  }
});
```

## Solution

```js
function createModal(openButton, dialog) {
  const closeButton = dialog.querySelector('.close');

  openButton.addEventListener('click', () => dialog.showModal());
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close(); // the backdrop, not the box
  });
}

createModal(document.querySelector('#open'), document.querySelector('dialog'));
```

## Why

`showModal()` gives you what used to be a library: the window is above everything (the "top layer", so no `z-index`), the page behind it is inert, `Esc` closes it, and `close()` puts the focus back where it was. You only add what is special for your app.

## Remember

**`<dialog>` + `showModal()`**. A click on the backdrop has the dialog itself as its `target`.

## Mistakes

- `dialog.show()` or the `open` attribute: the window is visible, but the page behind still works and `Esc` does nothing.
- Padding on the `<dialog>`. A click on the padding looks like a click inside, but the target is the dialog, so it closes.
- A `<div>` with a high `z-index`. The Tab key walks into the page behind it.

## Follow-ups

### Build it without dialog. What do you need?

`role="dialog"` and `aria-modal="true"`, a dark layer, `inert` on the rest of the page, a listener for `Esc`, the focus moved into the window and, at the end, back to the button. This list is the real question behind this task.

### The page behind still scrolls. How do you stop it?

With CSS: `html:has(dialog[open]) { overflow: hidden }`.

### How do you know which button the user pressed?

Put `<form method="dialog">` inside with `<button value="yes">`. The button closes the dialog, and `dialog.returnValue` is `'yes'`.

### Modal or popover?

A modal needs an answer before you go on. A menu or a hint doesn't: use the `popover` attribute, which leaves the page usable.
