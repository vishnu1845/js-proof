## Definition

**Debounce** waits until the calls stop for a moment, and then runs the function once.

The classic use is a search box: don't ask the server for every letter, only when the user pauses.

## Example

```js run
function debounce(fn, ms) {
  let id;
  return function (...args) {
    clearTimeout(id);
    id = setTimeout(() => fn.apply(this, args), ms);
  };
}

const search = debounce((text) => console.log('search for', text), 10);

search('n');
search('na');
search('naruto'); // only this one runs
```

```output
search for naruto
```

## How it works

Three lines do the job. Every call cancels the timer of the call before and starts a new one. So the function runs only when no new call came for `ms` milliseconds.

It needs a [[closure|closure]]: `id` must live between the calls. And it passes on `this` and the arguments, so it works for methods and event handlers too.

**After a pause it runs again:**

```js run
function debounce(fn, ms) {
  let id;
  return function (...args) {
    clearTimeout(id);
    id = setTimeout(() => fn.apply(this, args), ms);
  };
}
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const save = debounce((text) => console.log('saved:', text), 10);

save('He');
save('Hello');
await sleep(40); // the user makes a pause
save('Hello Luffy');
```

```output
saved: Hello
saved: Hello Luffy
```

**Create it once.** This is the most common mistake: a new debounced function for every event has a new `id` each time, so nothing is ever cancelled:

```js
input.addEventListener('input', () => debounce(search, 300)()); // wrong: new one each time
input.addEventListener('input', debounce(search, 300)); // right: one function
```

**Debounce or throttle?** Debounce asks "are you finished?". Throttle says "not so often" (next lesson).

## Key points

- **Use it for:** search while typing, saving a draft, checking a form field, resizing a window.
- **300 ms** is a good start for typing.
- **Leading version:** runs at the first call and then ignores the rest. Good against double clicks.
- **It doesn't fix race conditions:** two slow answers can still come in the wrong order. Cancel the old request.
- **Add a `cancel()`** for when the component goes away.

## Remember

- `clearTimeout`, then `setTimeout`: that's the whole trick.
- Make it once, outside the event handler.
