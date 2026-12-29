## Task

Write `createCounter(root)`. The two buttons change the number, and the number stays between 0 and 10.

## Rules

- `+` adds one, `−` takes one away. It starts at 0.
- The number never goes below 0 or above 10.
- At a limit, the button that can't do anything is `disabled`. That is also true at the start.
- Two counters on one page don't share their number.

## Ask first

- **What happens at the limit?** The button is disabled. "Nothing" would also be fine, but you have to ask.
- **More than one counter on the page?** Always assume yes. That is why the function gets a `root`.

## HTML

```html
<div class="counter">
  <button type="button" class="less" aria-label="One less">−</button>
  <output>0</output>
  <button type="button" class="more" aria-label="One more">+</button>
</div>
```

## CSS

```css
.counter {
  display: flex;
  align-items: center;
  gap: 1rem;
}
.counter button {
  width: 3rem;
  height: 3rem;
  border: 1px solid #d0d7de;
  border-radius: 50%;
  background: #fff;
  font-size: 1.5rem;
}
.counter button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.counter output {
  min-width: 3ch;
  font-size: 2rem;
  font-weight: 700;
  text-align: center;
}
```

## Hints

1. Keep the number in a variable. Never read it back from the page.
2. Write one function `draw()` that puts the number and both `disabled` states on the page. Every click changes the variable, then calls `draw()`.
3. Call `draw()` once at the start too, so the first `disabled` is right.

## Starter

```js
function createCounter(root) {
  const less = root.querySelector('.less');
  const number = root.querySelector('output');
  const more = root.querySelector('.more');

  // Your code here
}

createCounter(document.querySelector('.counter'));
```

## Tests

```js
const parts = (root) => ({
  less: root.querySelector('.less'),
  more: root.querySelector('.more'),
  value: () => root.querySelector('output').textContent.trim(),
});
const fresh = () => {
  document.body.innerHTML = pageHtml;
  const root = document.querySelector('.counter');
  createCounter(root);
  return parts(root);
};
const times = (count, action) => {
  for (let i = 0; i < count; i++) action();
};
test('plus and minus change the number by one', () => {
  const { less, more, value } = fresh();
  times(3, () => more.click());
  expect(value()).toBe('3');
  less.click();
  expect(value()).toBe('2');
});
test('minus is disabled at 0, also at the start', () => {
  const { less, more } = fresh();
  expect(less.disabled).toBe(true);
  expect(more.disabled).toBe(false);
  more.click();
  expect(less.disabled).toBe(false);
  less.click();
  expect(less.disabled).toBe(true);
});
test('stops at 10 and disables plus', () => {
  const { more, value } = fresh();
  times(15, () => more.click());
  expect(value()).toBe('10');
  expect(more.disabled).toBe(true);
});
test('two counters count on their own', () => {
  document.body.innerHTML = pageHtml + pageHtml;
  const [first, second] = [...document.querySelectorAll('.counter')].map((root) => {
    createCounter(root);
    return parts(root);
  });
  first.more.click();
  expect(first.value()).toBe('1');
  expect(second.value()).toBe('0');
});
```

## Solution

```js
const MIN = 0;
const MAX = 10;

function createCounter(root) {
  const less = root.querySelector('.less');
  const number = root.querySelector('output');
  const more = root.querySelector('.more');
  let count = 0;

  function draw() {
    number.textContent = count;
    less.disabled = count === MIN;
    more.disabled = count === MAX;
  }

  function change(step) {
    count += step;
    draw();
  }

  less.addEventListener('click', () => change(-1));
  more.addEventListener('click', () => change(1));
  draw();
}

createCounter(document.querySelector('.counter'));
```

## Why

`count` is the only truth, and `draw()` is the only place that touches the page. So the number and the buttons can never disagree. Every build in this list, and every framework, works like this: **change the state, then draw it**.

## Remember

**State → draw.** The event changes a variable, one function shows it. Never read the state back from the page.

## Mistakes

- `number.textContent++` works, but now the page is your data. The next feature (a limit, a second display) gets hard.
- Setting `disabled` inside the click handlers only. Then the first screen is wrong, because nobody clicked yet.
- `document.querySelector('.more')` inside the function. The second counter then controls the first one.

## Follow-ups

### How do you keep the number after a reload?

Save `count` in `localStorage` in `draw()`, and read it at the start with `Number(localStorage.getItem('count') ?? 0)`. Everything in storage is text, so turn it back into a number.

### A disabled button loses the keyboard focus. Is that a problem?

Yes, for people who use the keyboard: they press minus, it gets disabled, and their place on the page is gone. You can use `aria-disabled="true"` and ignore the click instead.

### Why `<output>` and not a `<span>`?

Screen readers read an `<output>` aloud when it changes. With a `<span>` you need `aria-live="polite"`.
