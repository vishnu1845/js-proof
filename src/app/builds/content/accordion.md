## Task

Write `createAccordion(root)`. A click on a question opens its answer. Only one answer is open at a time.

## Rules

- At the start, all answers are closed.
- A click on a question opens its answer and closes the others. A second click closes it again.
- An answer is hidden with the `hidden` attribute.
- `aria-expanded` on the button is always `true` or `false`, and always right.

## Ask first

- **Can more than one be open?** Not here. In other versions, yes: ask.
- **Can all of them be closed?** Yes, a second click closes the open one.

## HTML

```html
<div class="accordion">
  <h3><button type="button" aria-controls="a1">What is a closure?</button></h3>
  <p id="a1">A function together with the variables around it.</p>

  <h3><button type="button" aria-controls="a2">What is hoisting?</button></h3>
  <p id="a2">Declarations are known before the code runs.</p>

  <h3><button type="button" aria-controls="a3">What is the event loop?</button></h3>
  <p id="a3">It moves waiting work to the empty call stack.</p>
</div>
```

## CSS

```css
.accordion {
  max-width: 28rem;
  border: 1px solid #d0d7de;
  border-radius: 8px;
  overflow: hidden;
}
.accordion h3 {
  margin: 0;
  font-size: 1rem;
}
.accordion button {
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 0.75rem 1rem;
  border: 0;
  border-top: 1px solid #d0d7de;
  background: #f6f8fa;
  font-weight: 600;
  text-align: left;
}
.accordion h3:first-child button {
  border-top: 0;
}
.accordion button::after {
  content: '+';
}
.accordion button[aria-expanded='true']::after {
  content: '−';
}
.accordion p {
  margin: 0;
  padding: 0.75rem 1rem;
}
```

## Hints

1. The state is one value: which button is open, or `null`.
2. `aria-controls` on the button holds the id of its answer: `document.getElementById(button.getAttribute('aria-controls'))`.
3. `draw()` goes over all buttons. For each one, `const isOpen = button === open`, then set `aria-expanded` and the answer's `hidden`.

## Starter

```js
function createAccordion(root) {
  const buttons = root.querySelectorAll('button');

  // Your code here
}

createAccordion(document.querySelector('.accordion'));
```

## Tests

```js
const fresh = () => {
  document.body.innerHTML = pageHtml;
  const root = document.querySelector('.accordion');
  createAccordion(root);
  const buttons = [...root.querySelectorAll('button')];
  const answers = [...root.querySelectorAll('p')];
  return {
    buttons,
    shown: () => answers.map((answer) => !answer.hidden),
    expanded: () => buttons.map((button) => button.getAttribute('aria-expanded')),
  };
};
test('everything is closed at the start', () => {
  const { shown, expanded } = fresh();
  expect(shown()).toEqual([false, false, false]);
  expect(expanded()).toEqual(['false', 'false', 'false']);
});
test('a click opens the answer', () => {
  const { buttons, shown, expanded } = fresh();
  buttons[1].click();
  expect(shown()).toEqual([false, true, false]);
  expect(expanded()).toEqual(['false', 'true', 'false']);
});
test('opening one closes the others', () => {
  const { buttons, shown, expanded } = fresh();
  buttons[0].click();
  buttons[2].click();
  expect(shown()).toEqual([false, false, true]);
  expect(expanded()).toEqual(['false', 'false', 'true']);
});
test('a second click closes it again', () => {
  const { buttons, shown, expanded } = fresh();
  buttons[0].click();
  buttons[0].click();
  expect(shown()).toEqual([false, false, false]);
  expect(expanded()).toEqual(['false', 'false', 'false']);
});
```

## Solution

```js
function createAccordion(root) {
  const buttons = root.querySelectorAll('button');
  let open = null;

  function draw() {
    for (const button of buttons) {
      const isOpen = button === open;
      const answer = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-expanded', isOpen);
      answer.hidden = !isOpen;
    }
  }

  root.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    open = button === open ? null : button;
    draw();
  });
  draw();
}

createAccordion(document.querySelector('.accordion'));
```

## Why

"Only one is open" is not a rule you check, it is the shape of the state: `open` holds one button or nothing, so two open answers can't happen. `aria-expanded` tells screen readers what the plus sign tells your eyes, and the CSS uses it too, so there is no extra class to keep in step.

## Remember

Choose a state that **can't be wrong**: one `open` value instead of three booleans. And a thing you click is a `<button>`, never a `<div>`.

## Mistakes

- A click listener on a `<div>`. The keyboard can't reach it and it doesn't answer to Enter.
- Toggling only the clicked answer and then closing "the others" by hand. It works, but one forgotten line leaves two open.
- Changing `hidden` and forgetting `aria-expanded`.

## Follow-ups

### Can the browser do this without JavaScript?

Yes: `<details name="faq">` with a `<summary>`. Items with the same `name` close each other. Say this in an interview, then build it by hand when they ask you to.

### How would you animate it?

`hidden` can't be animated. A common way is a grid: the answer's wrapper goes from `grid-template-rows: 0fr` to `1fr` with a transition. Closed content must still be out of reach for the keyboard, so use `inert` or `visibility: hidden` too.

### How do you allow more than one open answer?

The state becomes a `Set` of open buttons. A click adds or removes one, and `draw()` asks `open.has(button)`.
