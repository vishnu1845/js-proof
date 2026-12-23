## Definition

**Throttle** limits how often a function runs: at most once in every `ms` milliseconds, no matter how often you call it.

It's for things that fire all the time, like scrolling or moving the mouse, where you want steady updates.

## Example

```js run
function throttle(fn, ms) {
  let waiting = false;
  return function (...args) {
    if (waiting) return;
    fn.apply(this, args);
    waiting = true;
    setTimeout(() => (waiting = false), ms);
  };
}

const onScroll = throttle((y) => console.log('scrolled to', y), 20);

onScroll(10); // runs
onScroll(20); // ignored
onScroll(30); // ignored
```

```output
scrolled to 10
```

## How it works

The first call runs at once and closes the door for `ms` milliseconds. Calls in that time are ignored.

**The simple version loses the last call.** The page has stopped at 30, but you only know about 10. The complete version remembers the last arguments and runs once more at the end:

```js run
function throttle(fn, ms) {
  let waiting = false;
  let lastArgs = null;

  return function run(...args) {
    if (waiting) {
      lastArgs = args; // remember it for later
      return;
    }
    fn.apply(this, args);
    waiting = true;
    setTimeout(() => {
      waiting = false;
      if (lastArgs) run.apply(this, lastArgs);
      lastArgs = null;
    }, ms);
  };
}

const onScroll = throttle((y) => console.log('scrolled to', y), 10);
onScroll(10);
onScroll(20);
onScroll(30);
```

```output
scrolled to 10
scrolled to 30
```

**The difference on a time line.** Calls come every 10 ms, for 100 ms, and the limit is 30 ms:

```text
calls:     x x x x x x x x x x
throttle:  x     x     x     x     steady updates
debounce:                        x  once, at the end
```

**For visual work there is something better:** `requestAnimationFrame` runs once per frame (next lesson). And to know if an element is visible, use `IntersectionObserver` instead of a scroll event (Topic 43).

## Key points

- **Use it for:** scroll position, mouse move, drag, a game's fire button, sending progress.
- **First call at once** (leading), last call at the end (trailing). Ask in the interview which one they want.
- **Debounce would be wrong for scrolling:** nothing would happen until the user stops.
- **100 ms** feels smooth enough for most updates that aren't animations.

## Remember

- Throttle = steady rhythm. Debounce = wait for the end.
- The simple version loses the last call; say that you know it.
