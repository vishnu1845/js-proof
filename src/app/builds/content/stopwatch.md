## Task

Write `createStopwatch(root)`. One button starts and pauses, the other one resets. The time shows minutes, seconds and tenths.

## Rules

- The time starts at `00:00.0`. After 65.4 seconds it shows `01:05.4`.
- The first button says `Start`, and `Pause` while it runs. After a pause, it goes on from the same time.
- `Reset` stops the watch and shows `00:00.0`.
- The time is right even if the page was busy and some ticks came late.

## Ask first

- **How exact must the display be?** Tenths of a second. So ten updates per second are enough.
- **Does it run on in a background tab?** Yes, it must be right when you come back.

## HTML

```html
<div class="stopwatch">
  <output>00:00.0</output>
  <div>
    <button type="button" class="toggle">Start</button>
    <button type="button" class="reset">Reset</button>
  </div>
</div>
```

## CSS

```css
.stopwatch {
  display: inline-grid;
  gap: 1rem;
  justify-items: center;
}
.stopwatch output {
  font:
    700 3rem/1 ui-monospace,
    monospace;
  font-variant-numeric: tabular-nums;
}
.stopwatch button {
  min-width: 5.5rem;
  padding: 0.5rem 1rem;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  background: #fff;
}
```

## Hints

1. A timer doesn't tick exactly. Don't add 100 ms per tick; ask the clock: `performance.now() - startedAt`.
2. Two values are enough: `saved` (the time before the last pause) and `startedAt` (when it was started). The total is `saved + performance.now() - startedAt`.
3. Is it running? Keep the id of `setInterval`, and set it to `null` when you stop it.

## Starter

```js
function createStopwatch(root) {
  const time = root.querySelector('output');
  const toggle = root.querySelector('.toggle');
  const reset = root.querySelector('.reset');

  // Your code here
}

createStopwatch(document.querySelector('.stopwatch'));
```

## Tests

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const fresh = () => {
  document.body.innerHTML = pageHtml;
  const root = document.querySelector('.stopwatch');
  createStopwatch(root);
  const text = () => root.querySelector('output').textContent.trim();
  return {
    toggle: root.querySelector('.toggle'),
    reset: root.querySelector('.reset'),
    text,
    seconds: () => Number(text().slice(0, 2)) * 60 + Number(text().slice(3)),
  };
};
test('starts at 00:00.0 and changes the button', () => {
  const { toggle, reset, text } = fresh();
  expect(text()).toBe('00:00.0');
  expect(toggle.textContent.trim()).toBe('Start');
  toggle.click();
  expect(toggle.textContent.trim()).toBe('Pause');
  reset.click();
  expect(toggle.textContent.trim()).toBe('Start');
});
test('counts, and stops when paused', async () => {
  const { toggle, text, seconds } = fresh();
  toggle.click();
  await wait(350);
  toggle.click();
  const paused = text();
  expect(seconds()).toBeGreaterThan(0.1);
  await wait(250);
  expect(text()).toBe(paused);
});
test('goes on from the same time', async () => {
  const { toggle, reset, seconds } = fresh();
  toggle.click();
  await wait(300);
  toggle.click();
  const paused = seconds();
  await wait(300);
  toggle.click();
  await wait(150);
  expect(seconds()).toBeLessThan(paused + 0.3);
  await wait(200);
  expect(seconds()).toBeGreaterThan(paused);
  reset.click();
});
test('is right after the page was busy', async () => {
  const { toggle, reset, seconds } = fresh();
  toggle.click();
  const end = performance.now() + 700;
  while (performance.now() < end); // no tick can run now
  await wait(150);
  expect(seconds()).toBeGreaterThan(0.6);
  reset.click();
});
test('reset stops it and shows zero', async () => {
  const { toggle, reset, text } = fresh();
  toggle.click();
  await wait(200);
  reset.click();
  expect(text()).toBe('00:00.0');
  await wait(200);
  expect(text()).toBe('00:00.0');
});
test('shows minutes', async () => {
  const { toggle, reset, text } = fresh();
  const realNow = performance.now.bind(performance);
  const realDate = Date.now;
  toggle.click();
  performance.now = () => realNow() + 65_400;
  Date.now = () => realDate() + 65_400;
  await wait(150);
  const shown = text();
  performance.now = realNow;
  Date.now = realDate;
  reset.click();
  expect(shown.slice(0, 4)).toBe('01:0');
});
```

## Solution

```js
function format(ms) {
  const tenths = Math.floor(ms / 100);
  const minutes = String(Math.floor(tenths / 600)).padStart(2, '0');
  const seconds = String(Math.floor(tenths / 10) % 60).padStart(2, '0');
  return `${minutes}:${seconds}.${tenths % 10}`;
}

function createStopwatch(root) {
  const time = root.querySelector('output');
  const toggle = root.querySelector('.toggle');
  const reset = root.querySelector('.reset');

  let saved = 0; // the time before the last pause
  let startedAt = 0;
  let timer = null;

  const elapsed = () => (timer ? saved + performance.now() - startedAt : saved);

  function draw() {
    time.textContent = format(elapsed());
    toggle.textContent = timer ? 'Pause' : 'Start';
  }

  function pause() {
    saved = elapsed();
    clearInterval(timer);
    timer = null;
  }

  toggle.addEventListener('click', () => {
    if (timer) {
      pause();
    } else {
      startedAt = performance.now();
      timer = setInterval(draw, 100);
    }
    draw();
  });
  reset.addEventListener('click', () => {
    pause();
    saved = 0;
    draw();
  });
}

createStopwatch(document.querySelector('.stopwatch'));
```

## Why

The interval only says **when to draw**. How much time has passed comes from the clock. So late ticks, a busy page or a sleeping tab can't make it wrong. `performance.now()` is better than `Date.now()` here, because it never jumps when the computer corrects its clock.

## Remember

**A timer is not a clock.** `setInterval` tells you to look; `performance.now()` tells you the time.

## Mistakes

- `time += 100` in every tick. Ticks come late, and in a background tab only about once a second. The watch falls behind.
- Starting twice makes two intervals. Then nobody can stop the first one.
- Formatting with `%` on numbers with decimals: `1.1 % 1` is not `0.1`. Round to whole tenths first.

## Follow-ups

### Why not requestAnimationFrame?

It works too, and is the right choice for a smooth hand on a dial. For tenths of a second it draws six times more than needed, and it stops completely in a background tab. The time would still be right, because it comes from the clock.

### How do you turn it into a countdown?

Save when it ends: `endsAt = performance.now() + total`. Show `Math.max(0, endsAt - performance.now())`, and stop at 0.

### How do you add laps?

Keep an array, and push `elapsed()` on every click on "Lap". Draw the list from the array.
