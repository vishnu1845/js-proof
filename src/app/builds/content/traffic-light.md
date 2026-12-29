## Task

Write `startLight(root, times)`. The light goes red, green, yellow and red again, forever. Each color has its own time. The function returns `stop`.

## Rules

- It starts with red at once. The order is red → green → yellow → red.
- `times` holds the milliseconds of each color: `{ red: 3000, green: 2000, yellow: 700 }`.
- Exactly one lamp has the class `is-on`.
- The `status` line shows the name of the color.
- After `stop()`, nothing changes any more.

## Ask first

- **Is the order always the same?** Yes. But write it so that a new color is one more line, not one more `if`.
- **Do I have to be able to stop it?** Yes. Anything that repeats needs a way to stop.

## HTML

```html
<div class="light">
  <span class="lamp" data-color="red"></span>
  <span class="lamp" data-color="yellow"></span>
  <span class="lamp" data-color="green"></span>
</div>
<p role="status"></p>
<button type="button" id="stop">Stop</button>
```

## CSS

```css
.light {
  display: inline-grid;
  gap: 0.5rem;
  padding: 0.75rem;
  border-radius: 12px;
  background: #24292f;
}
.lamp {
  width: 3.25rem;
  height: 3.25rem;
  border-radius: 50%;
  background: #57606a;
}
.lamp.is-on[data-color='red'] {
  background: #ef4444;
}
.lamp.is-on[data-color='yellow'] {
  background: #facc15;
}
.lamp.is-on[data-color='green'] {
  background: #22c55e;
}
#stop {
  padding: 0.4rem 1rem;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  background: #fff;
}
```

## Hints

1. Put the order in data: `const next = { red: 'green', green: 'yellow', yellow: 'red' }`.
2. Write `show(color)`: it turns on the lamp and plans the next one with `setTimeout(() => show(next[color]), times[color])`.
3. Keep the id of the last `setTimeout`. `stop` is `() => clearTimeout(timer)`.

## Starter

```js
function startLight(root, times) {
  const lamps = root.querySelectorAll('.lamp');
  const status = root.querySelector('[role="status"]');

  // Your code here
  return function stop() {};
}

const stop = startLight(document.body, { red: 3000, green: 2000, yellow: 700 });
document.querySelector('#stop').addEventListener('click', stop);
```

## Tests

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
if (typeof stop === 'function') stop(); // the light that is already on the page
const fresh = (times) => {
  document.body.innerHTML = pageHtml;
  const end = startLight(document.body, times);
  const on = () =>
    [...document.querySelectorAll('.lamp.is-on')].map((lamp) => lamp.dataset.color).join('+');
  return { end, on, status: () => document.querySelector('[role="status"]').textContent.trim() };
};
/** The colors in the order they appear, for a while. */
const watch = async (on, ms) => {
  const seen = [on()];
  const until = performance.now() + ms;
  while (performance.now() < until) {
    await wait(10);
    if (on() !== seen.at(-1)) seen.push(on());
  }
  return seen;
};
test('starts with red at once', () => {
  const { end, on, status } = fresh({ red: 500, green: 500, yellow: 500 });
  end();
  expect(on()).toBe('red');
  expect(status()).toBe('red');
});
test('goes red, green, yellow, and around again', async () => {
  const { end, on } = fresh({ red: 120, green: 120, yellow: 120 });
  const seen = await watch(on, 700);
  end();
  expect(seen.slice(0, 5)).toEqual(['red', 'green', 'yellow', 'red', 'green']);
});
test('each color has its own time', async () => {
  const { end, on, status } = fresh({ red: 60, green: 900, yellow: 60 });
  await wait(400);
  expect(on()).toBe('green');
  expect(status()).toBe('green');
  end();
});
test('stop really stops it', async () => {
  const { end, on } = fresh({ red: 80, green: 5000, yellow: 80 });
  end();
  await wait(300);
  expect(on()).toBe('red');
});
```

## Solution

```js
const NEXT = { red: 'green', green: 'yellow', yellow: 'red' };

function startLight(root, times) {
  const lamps = root.querySelectorAll('.lamp');
  const status = root.querySelector('[role="status"]');
  let timer;

  function show(color) {
    for (const lamp of lamps) {
      lamp.classList.toggle('is-on', lamp.dataset.color === color);
    }
    status.textContent = color;
    timer = setTimeout(() => show(NEXT[color]), times[color]);
  }

  show('red');
  return function stop() {
    clearTimeout(timer);
  };
}

const stop = startLight(document.body, { red: 3000, green: 2000, yellow: 700 });
document.querySelector('#stop').addEventListener('click', stop);
```

## Why

The order is data, not code: `NEXT` says what follows each color, so there is no `if` at all. `show` plans itself again, which looks like recursion, but the call stack is empty between two colors, so it can run for years. `setInterval` doesn't fit, because every color has a different time.

## Remember

A repeating task with different times: **`setTimeout` that plans the next one**. Put the order in an object, and always return a way to stop.

## Mistakes

- `setInterval` with one time for all colors.
- Three `setTimeout` calls inside each other. It works for one round and is hard to change.
- No way to stop. In an app, the light keeps running after the component is gone: a memory leak.

## Follow-ups

### Write it with async/await.

```js
async function run(show, times, signal) {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  while (!signal.aborted) {
    for (const color of ['red', 'green', 'yellow']) {
      if (signal.aborted) return;
      show(color);
      await wait(times[color]);
    }
  }
}
```

It reads like the task itself. To stop it, call `abort()` on an `AbortController` and pass its `signal`.

### Why doesn't the endless loop freeze the page?

Because of `await`. The function pauses there and gives the thread back, so the browser can draw and answer clicks.

### Can CSS do this alone?

Yes, with `@keyframes` and `animation: … infinite`. But then JavaScript doesn't know which color is on.
