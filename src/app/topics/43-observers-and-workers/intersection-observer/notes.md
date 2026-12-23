## Definition

An **`IntersectionObserver`** tells you when an element comes into view or leaves it.

You use it for lazy images, endless lists, "seen" statistics and animations while scrolling. It's much cheaper than a `scroll` listener.

## Example

```js run dom
document.body.innerHTML = '<p>Top</p><div style="height: 5000px"></div><footer>End</footer>';
const footer = document.querySelector('footer');

await new Promise((resolve) => {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) console.log('footer visible:', entry.isIntersecting);
    if (entries.at(-1).isIntersecting) {
      observer.disconnect();
      resolve();
    } else {
      footer.scrollIntoView(); // like a user who scrolls down
    }
  });
  observer.observe(footer);
});
```

```output
footer visible: false
footer visible: true
```

## How it works

You give it a [[callback|callback]] and say what to watch with `observe(element)`. The callback runs **once at the start**, and then every time the state changes. It gets a list of entries:

| Property                  | Means                  |
| ------------------------- | ---------------------- |
| `entry.target`            | the element            |
| `entry.isIntersecting`    | is it visible?         |
| `entry.intersectionRatio` | how much of it, 0 to 1 |

**The options:**

```js
new IntersectionObserver(callback, {
  root: null, // null = the window. Or a box that scrolls
  rootMargin: '200px', // start 200px before it becomes visible
  threshold: 0.5, // half of it must be visible
});
```

**Lazy loading of images** can be done by HTML alone. Try this first:

```html
<img src="ramen.jpg" loading="lazy" width="400" height="300" alt="A bowl of ramen" />
```

You need the observer for other things, like an endless list:

```js
const observer = new IntersectionObserver(
  async ([entry]) => {
    if (entry.isIntersecting) await loadNextPage();
  },
  { rootMargin: '400px' },
);

observer.observe(document.querySelector('#end-of-list'));
```

**Why not a `scroll` listener?** It fires many times per second, and `getBoundingClientRect()` forces the browser to calculate the layout each time. The observer works in the background and only calls you when something changes.

## Key points

- **`unobserve(element)`** when you're done with it. An image needs to load only once.
- **`disconnect()`** when the component goes away.
- **The first screen shouldn't be lazy.** The big image at the top would come later.
- **Give images a width and height,** or the page jumps while loading.

## Remember

- Watch with `observe`, check `isIntersecting`, stop with `unobserve`.
- For images: `loading="lazy"` first.
