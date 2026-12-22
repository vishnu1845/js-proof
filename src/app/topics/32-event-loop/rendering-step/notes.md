## Definition

In a browser, the same [[event-loop|event loop]] that runs your JavaScript also **draws the page**. After a task and its [[microtask|microtasks]] finish, the browser may run a **rendering step**: `requestAnimationFrame` callbacks, then style, layout and paint. It happens only between tasks, at most once per screen refresh (about every 16.7 ms on a 60 Hz screen). While your code runs, the screen can't change.

## Example

The DOM changes at once in memory, but the screen only shows the final state, after your code finishes:

```js run dom
const status = document.createElement('p');
document.body.append(status);

status.textContent = 'Loading...';
console.log(status.textContent);

status.textContent = 'Done'; // the user never sees "Loading..."
console.log(status.textContent);
```

```output
Loading...
Done
```

## How it works

One turn of the browser's loop looks like this:

```text
1. run one task (a script, a timer, an event…)
2. run all microtasks
3. if it's time for a new frame:
     run requestAnimationFrame callbacks
     recalculate styles, lay out, paint
4. back to 1
```

What follows from it:

- **Changes in one task appear together.** Setting text 100 times in a loop paints once, with the last value. That's also why a "Loading..." message set right before heavy synchronous work never shows up: the work finishes before the browser gets a chance to paint.
- **Long tasks and long microtask chains delay painting**, which users feel as jank. Browsers report tasks over 50 ms as "long tasks".
- **`requestAnimationFrame(callback)`** runs `callback` right before the next paint. It's the right place for visual updates and animations, because it's in step with the screen (and paused in background tabs).
- **Reading layout** (`offsetHeight`, `getBoundingClientRect()`) right after changing styles forces the browser to calculate layout **now**, in the middle of your code. Doing that in a loop ("layout thrashing") is slow: read everything first, then write.

```js
function animate(box) {
  let x = 0;
  function frame() {
    x += 2;
    box.style.transform = `translateX(${x}px)`;
    if (x < 300) requestAnimationFrame(frame); // next frame, in step with the screen
  }
  requestAnimationFrame(frame);
}
```

`MutationObserver` callbacks are **microtasks**: they run after your code, before rendering, with every change batched into one call.

## Key points

- **Rendering is a step of the event loop,** between tasks, after microtasks.
- **At most once per frame** (~16.7 ms at 60 Hz), and never while your code runs.
- **Everything changed in one task is painted together.**
- **Long tasks (over 50 ms) delay painting** and make the page feel stuck.
- **`requestAnimationFrame`** runs just before paint: use it for animation.
- **Don't mix layout reads and style writes in a loop.**

## Remember

- The browser paints only between tasks, after the microtasks.
- Visual updates go in `requestAnimationFrame`; heavy work must leave gaps for painting.
