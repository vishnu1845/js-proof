## Definition

**Reflow** (or layout) means the browser calculates sizes and positions. **Repaint** means it draws the pixels. Reflow is the expensive one.

**Layout thrashing** is when your code forces many reflows by reading and writing again and again in a loop.

## Example

```js run dom
document.body.innerHTML = '<div style="width: 100px">box</div>';
const box = document.querySelector('div');

box.style.width = '200px'; // write: the layout is old now
console.log(box.offsetWidth); // read: the browser must calculate it right now
```

```output
200
```

## How it works

Normally the browser is lazy: it collects your changes and calculates once, just before it draws. But if you **read** a size after a **write**, it must calculate immediately, to give you the right number.

```js
// Bad: read, write, read, write … → one reflow for every item
for (const item of items) {
  item.style.width = `${container.offsetWidth / 2}px`;
}

// Good: read once, then write everything
const width = container.offsetWidth / 2;
for (const item of items) {
  item.style.width = `${width}px`;
}
```

**The rule: first all reads, then all writes.**

**What costs how much?**

| Change                                              | Work                                       |
| --------------------------------------------------- | ------------------------------------------ |
| `width`, `height`, `top`, `margin`, font size, text | layout + paint                             |
| `color`, `background`, `box-shadow`                 | paint                                      |
| `transform`, `opacity`                              | almost nothing (the graphics card does it) |

So move things with `transform: translateX(…)`, not with `left`.

**These reads force a layout:** `offsetWidth`, `offsetTop`, `clientHeight`, `scrollTop`, `getBoundingClientRect()`, `getComputedStyle(…).width`.

**Animate with `requestAnimationFrame`.** It runs once before each frame, so you never do more work than the screen can show:

```js run dom
document.body.innerHTML = '<div>box</div>';
const box = document.querySelector('div');

let x = 0;
await new Promise((resolve) => {
  function step() {
    x += 10;
    box.style.transform = `translateX(${x}px)`;
    if (x < 50) requestAnimationFrame(step);
    else resolve();
  }
  requestAnimationFrame(step);
});
console.log(box.style.transform);
```

```output
translateX(50px)
```

## Key points

- **`display: none` causes a reflow, `visibility: hidden` only a repaint.** The hidden one keeps its place.
- **Long lists:** `content-visibility: auto` in the CSS, or show only what is visible (virtual scrolling).
- **`IntersectionObserver` and `ResizeObserver`** give you sizes without forcing anything.
- **To find it:** the Performance panel shows "Forced reflow".

## Remember

- Read first, then write.
- Animate `transform` and `opacity`.
