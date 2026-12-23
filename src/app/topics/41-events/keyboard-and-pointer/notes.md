## Definition

**Pointer events** (`pointerdown`, `pointermove`, `pointerup`) handle mouse, finger and pen with one set of events. For keys you use **`keydown`** and read `event.key`.

For a simple "the user chose this", use `click`: it also works with the keyboard and with screen readers.

## Example

```js run dom
document.body.innerHTML = '<input>';
const input = document.querySelector('input');

input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') console.log('search now');
  if (event.key === 'Escape') console.log('clear');
});

for (const key of ['a', 'Enter', 'Escape']) {
  input.dispatchEvent(new KeyboardEvent('keydown', { key }));
}
```

```output
search now
clear
```

## How it works

**`key` or `code`?** `event.key` is the letter that comes out, `event.code` is the place on the keyboard:

|              | You press Z on a German keyboard |
| ------------ | -------------------------------- |
| `event.key`  | `'z'`                            |
| `event.code` | `'KeyY'`                         |

Use `key` for text and shortcuts, `code` for games (WASD should be in the same place everywhere).

**Order of a click:** `pointerdown` → `mousedown` → `pointerup` → `mouseup` → `click`.

**Dragging with pointer events.** `setPointerCapture` keeps the events coming, also when the finger leaves the element:

```js
box.addEventListener('pointerdown', (event) => {
  box.setPointerCapture(event.pointerId);
  const startX = event.clientX - box.offsetLeft;

  const move = (e) => (box.style.left = `${e.clientX - startX}px`);
  box.addEventListener('pointermove', move);
  box.addEventListener('pointerup', () => box.removeEventListener('pointermove', move), {
    once: true,
  });
});
```

Also set `touch-action: none` in CSS for that element, or the browser scrolls while you drag.

**Typing in other languages:** while somebody builds a Japanese or Hindi word, `event.isComposing` is `true`. Don't react to Enter then:

```js run dom
const input = document.createElement('input');
input.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.isComposing) return;
  console.log('send');
});

input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true }));
input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
```

```output
send
```

## Key points

- **A `div` with `click` isn't a button.** It gets no focus and no Enter key. Use `<button>`.
- **Held-down keys repeat:** check `event.repeat`.
- **`keypress` is old.** Use `keydown`.
- **`mouseenter` / `mouseleave`** don't fire for children, `mouseover` / `mouseout` do.
- **Never put something only on hover.** Phones have no hover.

## Remember

- `click` for actions, pointer events for dragging and drawing, `keydown` + `key` for the keyboard.
- `<button>` gives you keyboard support for free.
