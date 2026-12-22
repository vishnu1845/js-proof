## Remember

**Debounce** runs after the calls stop. **Throttle** runs at most once per interval.

## Answer

Both make a function run less often. I use debounce for a search box or for saving a draft, and throttle for scrolling or dragging. Debounce asks "are you finished?", throttle says "not so fast".

## Add this

- Both are closures around a timer, so be ready to write them.
- For search, also cancel the old request with an `AbortController`, because an old answer can arrive last.

## Proof

```js run
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
function throttle(fn, interval) {
  let waiting = false;
  return (...args) => {
    if (waiting) return;
    fn(...args);
    waiting = true;
    setTimeout(() => (waiting = false), interval);
  };
}

const search = debounce((text) => console.log('debounce', text), 50);
const scroll = throttle((y) => console.log('throttle', y), 50);
for (const n of [1, 2, 3]) {
  search(n);
  scroll(n);
}
await wait(100);
```

```output
throttle 1
debounce 3
```

## Trap

Only giving the definitions. Say which one you pick for a given case and why. "Resize: debounce, I only need the final size."

## Follow-ups

### Which one for a Submit button?

Neither is the real fix. Disable the button while the request runs, and make the server safe against a double request.

### Why is debounce wrong for scroll tracking?

While the user keeps scrolling, it never runs. Throttle gives updates on the way.
