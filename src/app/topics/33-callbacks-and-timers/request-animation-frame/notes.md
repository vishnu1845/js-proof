## Definition

**`requestAnimationFrame(fn)`** calls your function right before the browser draws the next frame. It's the right tool for animations.

The browser draws about 60 times per second on most screens, on some 120 times or more.

## Example

```js run dom
let frames = 0;

function step() {
  frames++;
  console.log('frame', frames);
  if (frames < 3) requestAnimationFrame(step); // ask again for the next one
}
requestAnimationFrame(step);
console.log('asked for a frame');
```

```output
asked for a frame
frame 1
frame 2
frame 3
```

## How it works

It runs **once**. For an animation, you ask again inside the function. To stop, simply don't ask again, or call `cancelAnimationFrame(id)`.

**Why not `setInterval`?** A timer doesn't know when the browser draws. Some frames get two updates, others none, and it looks jerky. `requestAnimationFrame` fits exactly, and it pauses in a background tab, which saves battery.

**Use the time, not the number of frames.** Your function gets a time stamp. With it, the animation has the same speed on a 60 Hz and on a 120 Hz screen:

```js
function move(element, distance, duration) {
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1); // from 0 to 1
    element.style.transform = `translateX(${distance * progress}px)`;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

move(box, 300, 500); // 300 px in half a second
```

**It's also a throttle for free.** Many scroll events, one update per frame:

```js run dom
let planned = false;
let updates = 0;

function onScroll() {
  if (planned) return;
  planned = true;
  requestAnimationFrame(() => {
    planned = false;
    console.log('updates:', ++updates);
  });
}
onScroll();
onScroll();
onScroll(); // three events, one update
```

```output
updates: 1
```

**Try CSS first.** Simple movements are easier and smoother with `transition`, `animation` or `element.animate()`.

## Key points

- **Before drawing, after [[microtask|microtasks]].** Changes you make in it are visible in the same frame.
- **Keep it short:** at 60 frames per second you have about 16 ms for everything.
- **Animate `transform` and `opacity`.** Changing `width` or `top` makes the browser compute the layout again.
- **Cancel it** when the element goes away.
- **Only in browsers,** not in Node or in normal workers.

## Remember

- One call = one frame. Ask again to go on.
- Compute the position from the time, not from the number of frames.
