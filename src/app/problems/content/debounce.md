## Problem

Write `debounce(fn, delay)`: it returns a new function. `fn` runs only when the new function has not been called for `delay` milliseconds, with the arguments and `this` of the last call.

## Usage

```js
const search = debounce((text) => console.log('searching', text), 300);

search('n');
search('na');
search('naruto'); // only this one runs, 300 ms later
```

## Ask first

- **Run at the start or at the end of the burst?** At the end (trailing), unless they ask for leading.
- **Do I need a way to cancel?** Often the first follow-up.

## Hints

1. The returned function must remember a timer between calls. Where can it live? In the closure.
2. Every call cancels the timer before it and starts a new one: `clearTimeout`, then `setTimeout`.
3. Return a normal `function`, not an arrow, so it gets its own `this`. Pass it on with `fn.apply(this, args)`.

## Starter

```js
function debounce(fn, delay) {
  // Your code here
  return fn;
}

const search = debounce((text) => console.log('searching', text), 100);
search('n');
search('naruto'); // only this one should run
```

## Tests

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
test('waits before it runs', async () => {
  let calls = 0;
  const run = debounce(() => calls++, 30);
  run();
  expect(calls).toBe(0);
  await wait(80);
  expect(calls).toBe(1);
});
test('a burst runs once, with the last arguments', async () => {
  const seen = [];
  const run = debounce((...args) => seen.push(args), 30);
  run('a');
  run('b');
  run('c', 1);
  await wait(80);
  expect(seen).toEqual([['c', 1]]);
});
test('can run again after a pause', async () => {
  let calls = 0;
  const run = debounce(() => calls++, 20);
  run();
  await wait(70);
  run();
  await wait(70);
  expect(calls).toBe(2);
});
test('keeps this', async () => {
  const hero = {
    name: 'Goku',
    seen: '',
    save: debounce(function () {
      this.seen = this.name;
    }, 10),
  };
  hero.save();
  await wait(60);
  expect(hero.seen).toBe('Goku');
});
```

## Approach: One timer in a closure

Time O(1), space O(1)

`timer` lives in the closure, so all calls share it. Each call throws away the plan of the call before and makes a new one. Only the last plan survives.

```js
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
```

## Watch

```js
const search = debounce((text) => console.log('searching', text), 100);
search('n');
search('na');
search('naruto');
```

## Remember

Debounce waits for silence: typing, resizing, saving a draft. Throttle keeps a steady rhythm: scrolling, dragging. Say both in one sentence and the interviewer knows you understood.

## Mistakes

- Declaring `timer` inside the returned function: every call gets its own timer, and all of them run.
- Returning an arrow function: `this` is lost when it is used as a method.
- Calling `fn(args)` instead of `fn(...args)`.
- In React or Angular, creating a new debounced function on every render. Create it once.

## Follow-ups

### Add cancel() and flush().

Give the returned function methods. `cancel` clears the timer. `flush` clears it and runs `fn` now with the saved arguments. So save `args` and `this` in the closure too.

### Add a leading option.

If no timer is running, call `fn` at once. Still start the timer, but use it only to know when the burst is over.

### Is it enough to stop old search results from showing?

No. A slow old response can still arrive after a new one. Also cancel the old request with an `AbortController`.
