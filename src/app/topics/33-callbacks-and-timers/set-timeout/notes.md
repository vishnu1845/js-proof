## Definition

**`setTimeout(fn, ms)`** calls a function once, after **at least** `ms` milliseconds. It returns an id, and `clearTimeout(id)` cancels it.

It isn't exact: the [[callback|callback]] has to wait until the current code and all [[microtask|microtasks]] are done.

## Example

```js run
const id = setTimeout(() => console.log('never'), 5);
clearTimeout(id);

setTimeout((name, n) => console.log(name, n), 2, 'Zoro', 3); // extra values are passed on
console.log('first');
```

```output
first
Zoro 3
```

## How it works

The browser counts the time. When it's over, the callback goes into the task queue. If your code is busy, it waits there:

```js run
const start = performance.now();
setTimeout(() => {
  const waited = performance.now() - start;
  console.log('asked for 5 ms, waited at least 40:', waited >= 40);
}, 5);

while (performance.now() - start < 40) {} // busy code blocks everything
console.log('loop is over');
```

```output
loop is over
asked for 5 ms, waited at least 40: true
```

**A delay of 0 doesn't mean "now".** It means "as soon as the current code is done". Microtasks still go first:

```js run
setTimeout(() => console.log('timeout 0'), 0);
Promise.resolve().then(() => console.log('promise'));
console.log('sync');
```

```output
sync
promise
timeout 0
```

**The browser can make it longer (clamping):**

- When timers are nested more than about 5 levels deep, the shortest delay is **4 ms**.
- In a tab in the background, timers run at most about **once per second**, sometimes even less.

So never use a timer to measure time. Compare `performance.now()` values.

**The lost `this`:** a method loses its object when you pass it on its own. Wrap it:

```js run
const hero = {
  name: 'Levi',
  shout() {
    console.log(this?.name ?? 'who am I?');
  },
};
const { shout } = hero;
setTimeout(() => shout.call(undefined), 1);
setTimeout(() => hero.shout(), 2);
```

```output
who am I?
Levi
```

**A [[promise|promise]] version** is one line, and you'll use it all the time:

```js
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
await sleep(500);
```

## Key points

- **`ms` is the minimum,** never a guarantee.
- **Clear timers** when a component goes away, or the callback runs on something that no longer exists.
- **Never pass a text:** `setTimeout('save()', 100)` works like `eval`.
- **The biggest delay** is about 24.8 days (2³¹ − 1 ms). More than that runs at once.

## Remember

- At least `ms`, after the current code and all microtasks.
- `const id = setTimeout(…)` and `clearTimeout(id)` belong together.
