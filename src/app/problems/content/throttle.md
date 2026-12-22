## Problem

Write `throttle(fn, interval)`: it returns a new function. The first call runs `fn` at once. Calls in the next `interval` milliseconds are ignored. After that, the next call runs again.

## Usage

```js
const track = throttle((y) => console.log('scrolled to', y), 200);

track(10); // runs now
track(40); // ignored
track(90); // ignored
// 200 ms later the next call runs again
```

## Ask first

- **What happens with the last call of a burst?** Here it is dropped. Many libraries also run it at the end (trailing).

## Hints

1. Remember in the closure whether you are still waiting.
2. If you are waiting, return. If not, run `fn` and start waiting.
3. After `interval` milliseconds, stop waiting. A `setTimeout` can do that.

## Starter

```js
function throttle(fn, interval) {
  // Your code here
  return fn;
}

const track = throttle((y) => console.log('scrolled to', y), 100);
track(10); // should run
track(40); // should be ignored
```

## Tests

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
test('the first call runs at once', () => {
  let calls = 0;
  throttle(() => calls++, 50)();
  expect(calls).toBe(1);
});
test('ignores calls during the interval', () => {
  const seen = [];
  const run = throttle((value) => seen.push(value), 50);
  run('a');
  run('b');
  run('c');
  expect(seen).toEqual(['a']);
});
test('runs again after the interval', async () => {
  const seen = [];
  const run = throttle((value) => seen.push(value), 20);
  run('a');
  run('b');
  await wait(80);
  run('c');
  expect(seen).toEqual(['a', 'c']);
});
test('passes this and all arguments', () => {
  const hero = {
    name: 'Mikasa',
    log: [],
    hit: throttle(function (...args) {
      this.log.push([this.name, ...args]);
    }, 20),
  };
  hero.hit(1, 2);
  expect(hero.log).toEqual([['Mikasa', 1, 2]]);
});
```

## Approach: A waiting flag

Time O(1), space O(1)

`waiting` closes the door after each run, and a timer opens it again.

```js
function throttle(fn, interval) {
  let waiting = false;

  return function (...args) {
    if (waiting) return;

    fn.apply(this, args);
    waiting = true;
    setTimeout(() => (waiting = false), interval);
  };
}
```

## Approach: Compare the time

Time O(1), space O(1)

No timer at all: remember when `fn` last ran and check if enough time has passed.

```js
function throttle(fn, interval) {
  let lastRun = -Infinity;

  return function (...args) {
    const now = performance.now();
    if (now - lastRun < interval) return;

    lastRun = now;
    fn.apply(this, args);
  };
}
```

## Watch

```js
const track = throttle((y) => console.log('scrolled to', y), 100);
track(10);
track(40);
track(90);
```

## Remember

Throttle is a door that closes for a moment after each person. Debounce is a lift that waits until nobody else comes in.

## Mistakes

- Mixing it up with debounce: if you clear the timer on every call, a long scroll never runs anything.
- Starting `lastRun` at 0 with `performance.now()`: a call right after page load can be ignored.
- Dropping the last value when it matters, for example the final scroll position.

## Follow-ups

### Also run the last call of a burst.

Save the ignored arguments. When the interval ends and there are saved arguments, run `fn` with them and wait again.

### What would you use for work on every scroll frame?

`requestAnimationFrame`: it runs once before each paint. To know when an element comes into view, use `IntersectionObserver` and no scroll handler at all.
