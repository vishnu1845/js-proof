## Remember

The browser turns HTML into the **DOM** and CSS into the **CSSOM**, joins them into the render tree, then does **layout** and **paint**.

## Answer

Layout, also called reflow, computes the size and position of everything. Paint fills in the pixels. After a change the browser repeats only what it must. Changing a width needs layout and paint. A color needs only paint. `transform` and `opacity` usually need neither, so I animate those.

## Add this

- CSS blocks rendering, and a normal script blocks the parser. That is why we use `defer` and keep the CSS small.
- Reading `offsetHeight` right after a style change forces a layout at once. In a loop this is "layout thrashing".

## Proof

```js run dom
const box = document.createElement('div');
document.body.append(box);

box.style.width = '100px';
console.log(box.offsetWidth); // reading forces the layout right now

box.style.transform = 'scale(2)';
console.log(box.offsetWidth); // the layout size didn't change
```

```output
100
100
```

## Trap

Saying that reflow and repaint are the same. A reflow always leads to a repaint, but a repaint can happen without a reflow.

## Follow-ups

### How do you avoid layout thrashing?

First read everything, then write everything. For animations, write inside `requestAnimationFrame`.

### `display: none` or `visibility: hidden`?

`display: none` takes the element out of the layout, so the page moves. `visibility: hidden` keeps its space.
