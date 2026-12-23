## Definition

A **`ResizeObserver`** tells you when the **size of an element** changes, no matter why: the window, new text, or another box that opened.

The `resize` event only knows the window.

## Example

```js run dom
document.body.innerHTML = '<div style="width: 300px; height: 50px"></div>';
const box = document.querySelector('div');

await new Promise((resolve) => {
  let calls = 0;
  const observer = new ResizeObserver(([entry]) => {
    console.log('width:', entry.contentRect.width);
    if (++calls === 1) {
      requestAnimationFrame(() => (box.style.width = '120px')); // change it outside the callback
    } else {
      observer.disconnect();
      resolve();
    }
  });
  observer.observe(box);
});
```

```output
width: 300
width: 120
```

## How it works

The [[callback|callback]] runs once at the start and then after every change of size. It runs after the layout and before the paint, so the user never sees a wrong state.

**Typical uses:** draw a chart or canvas again in the right size, show fewer buttons in a narrow toolbar, keep a chat scrolled to the end.

```js
const observer = new ResizeObserver(([entry]) => {
  const { width, height } = entry.contentRect;
  canvas.width = width * devicePixelRatio;
  canvas.height = height * devicePixelRatio;
  draw();
});
observer.observe(canvas.parentElement);
```

**First ask: can CSS do it?** Container queries change the style by the size of the parent, without JavaScript:

```css
.card-list {
  container-type: inline-size;
}

@container (width < 400px) {
  .card {
    flex-direction: column;
  }
}
```

**The three observers together:**

| Observer               | Asks                 |
| ---------------------- | -------------------- |
| `IntersectionObserver` | is it visible?       |
| `MutationObserver`     | did the DOM change?  |
| `ResizeObserver`       | did the size change? |

They all work the same way: `new …Observer(callback)`, `observe(element)`, `disconnect()`.

## Key points

- **Don't change the size of the element you watch** inside the callback, or it runs again and again. The browser then warns: "ResizeObserver loop completed with undelivered notifications".
- **`contentRect`** is the inside, without padding and border.
- **Stop it** when the element goes away.

## Remember

- Size of an element → `ResizeObserver`. Only the look → container queries.
- All observers: `observe`, `disconnect`.
