## Definition

The **critical rendering path** is what the browser does from HTML to pixels: **DOM + CSSOM → render tree → layout → paint**.

The less it must wait for at the start, the faster the user sees something.

## Example

```text
HTML ──► DOM ────┐
                 ├─► render tree ─► layout ─► paint ─► composite
CSS ───► CSSOM ──┘
             ▲
      JavaScript can change both, and stops the HTML
```

## How it works

1. **DOM:** the HTML becomes a tree.
2. **CSSOM:** the CSS becomes a tree, too.
3. **Render tree:** both together, only with what's visible. `display: none` isn't in it.
4. **Layout:** where is everything, and how big?
5. **Paint:** draw the pixels in layers.
6. **Composite:** put the layers together, on the graphics card.

**What blocks?**

|                            | Stops reading the HTML          | Stops painting |
| -------------------------- | ------------------------------- | -------------- |
| CSS in the `<head>`        | no                              | **yes**        |
| `<script>` without `defer` | **yes**                         | yes            |
| `defer`, `async`, module   | no (`async` only while it runs) | no             |
| images, fonts              | no                              | no             |

**CSS stops the painting on purpose:** otherwise you'd see the page without styles for a moment.

**How to make the first picture faster:**

- Scripts with `defer` or as modules, and less JavaScript.
- Small CSS. Load rare parts later: `media="print"`, or CSS per page.
- The most important image early: `<img fetchpriority="high">`, not lazy.
- `<link rel="preconnect" href="https://cdn.site.dev">` for other servers, `rel="preload"` for fonts.
- Send ready HTML from the server (SSR or static pages, like this site).

**How it's measured, the Core Web Vitals:**

| Name    | Question                          | Good         |
| ------- | --------------------------------- | ------------ |
| **LCP** | when is the biggest part visible? | under 2.5 s  |
| **INP** | how fast does it react to clicks? | under 200 ms |
| **CLS** | does the page jump?               | under 0.1    |

```js run
const rate = (name, value) => {
  const limits = { LCP: [2500, 4000], INP: [200, 500], CLS: [0.1, 0.25] };
  const [good, poor] = limits[name];
  if (value <= good) return 'good';
  return value <= poor ? 'needs work' : 'poor';
};

console.log(rate('LCP', 1900), '|', rate('INP', 350), '|', rate('CLS', 0.4));
```

```output
good | needs work | poor
```

## Key points

- **Say it in an interview:** DOM, CSSOM, render tree, layout, paint, composite. And: CSS blocks rendering, scripts block parsing.
- **After the first time** the same steps run for every change, but only the needed ones.
- **Lighthouse** and the Performance panel in Chrome show you what blocks.

## Remember

- CSS blocks the painting, normal scripts block the reading.
- LCP, INP, CLS.
