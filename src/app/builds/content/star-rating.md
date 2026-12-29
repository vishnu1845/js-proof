## Task

Write `createRating(root, onChange)`. It puts five star buttons into `root`. Hovering shows a preview, a click sets the rating.

## Rules

- Five buttons, with the labels `1 star`, `2 stars` … `5 stars` (`aria-label`).
- A click on star 3 turns on the first three: they have the class `is-on`. `onChange` is called with `3`.
- Hovering over star 4 turns on four stars. When the mouse leaves, the real rating is back.
- A click on the star that is already the rating clears it: 0 stars, `onChange(0)`.

## Ask first

- **Half stars?** Not here.
- **Can the reader take the rating back?** Yes, by clicking the same star again.

## HTML

```html
<div class="rating" role="group" aria-label="Your rating"></div>
<p id="answer">No rating yet</p>
```

## CSS

```css
.rating {
  display: inline-flex;
}
.rating button {
  padding: 0 0.15rem;
  border: 0;
  background: none;
  color: #d0d7de;
  font-size: 2.25rem;
  line-height: 1;
}
.rating button.is-on {
  color: #e3a008;
}
```

## Hints

1. There are two values: `rating` (clicked) and `hovered` (0 when the mouse is outside).
2. How many stars are on? `hovered || rating`. One `draw()` uses that for all five.
3. Mouse events bubble as `mouseover`, so one listener on `root` is enough. `mouseleave` on `root` ends the preview.

## Starter

```js
function createRating(root, onChange) {
  for (let i = 1; i <= 5; i++) {
    const star = document.createElement('button');
    star.type = 'button';
    star.textContent = '★';
    root.append(star);
  }

  // Your code here
}

createRating(document.querySelector('.rating'), (rating) => {
  document.querySelector('#answer').textContent = `You gave ${rating} of 5`;
});
```

## Tests

```js
const send = (target, type, bubbles) =>
  target.dispatchEvent(new MouseEvent(type, { bubbles, relatedTarget: document.body }));
const fresh = () => {
  document.body.innerHTML = pageHtml;
  const root = document.querySelector('.rating');
  const calls = [];
  createRating(root, (rating) => calls.push(rating));
  const stars = [...root.querySelectorAll('button')];
  return {
    stars,
    calls,
    on: () => stars.filter((star) => star.classList.contains('is-on')).length,
    lit: () => stars.map((star) => star.classList.contains('is-on')),
    hover: (star) => {
      for (const kind of ['pointer', 'mouse']) {
        send(star, `${kind}over`, true);
        send(star, `${kind}enter`, false);
      }
    },
    leave: (star) => {
      for (const kind of ['pointer', 'mouse']) {
        send(star, `${kind}out`, true);
        send(star, `${kind}leave`, false);
        send(root, `${kind}leave`, false);
      }
    },
  };
};
test('five stars, each with a label', () => {
  const { stars, on } = fresh();
  expect(stars.map((star) => star.getAttribute('aria-label'))).toEqual([
    '1 star',
    '2 stars',
    '3 stars',
    '4 stars',
    '5 stars',
  ]);
  expect(on()).toBe(0);
});
test('a click sets the rating', () => {
  const { stars, calls, lit } = fresh();
  stars[2].click();
  expect(lit()).toEqual([true, true, true, false, false]);
  stars[0].click();
  expect(lit()).toEqual([true, false, false, false, false]);
  expect(calls).toEqual([3, 1]);
});
test('hovering is only a preview', () => {
  const { stars, calls, on, hover, leave } = fresh();
  stars[1].click();
  hover(stars[3]);
  expect(on()).toBe(4);
  leave(stars[3]);
  expect(on()).toBe(2);
  expect(calls).toEqual([2]);
});
test('the same star again clears the rating', () => {
  const { stars, calls, on, leave } = fresh();
  stars[3].click();
  stars[3].click();
  leave(stars[3]);
  expect(on()).toBe(0);
  expect(calls).toEqual([4, 0]);
});
```

## Solution

```js
function createRating(root, onChange) {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    const star = document.createElement('button');
    star.type = 'button';
    star.textContent = '★';
    star.setAttribute('aria-label', i === 1 ? '1 star' : `${i} stars`);
    stars.push(star);
  }
  root.append(...stars);

  let rating = 0;
  let hovered = 0;

  function draw() {
    const count = hovered || rating;
    stars.forEach((star, i) => star.classList.toggle('is-on', i < count));
  }

  root.addEventListener('mouseover', (event) => {
    hovered = stars.indexOf(event.target) + 1; // -1 + 1: not on a star
    draw();
  });
  root.addEventListener('mouseleave', () => {
    hovered = 0;
    draw();
  });
  root.addEventListener('click', (event) => {
    const clicked = stars.indexOf(event.target) + 1;
    if (!clicked) return;
    rating = clicked === rating ? 0 : clicked;
    hovered = 0;
    draw();
    onChange(rating);
  });
}

createRating(document.querySelector('.rating'), (rating) => {
  document.querySelector('#answer').textContent = `You gave ${rating} of 5`;
});
```

## Why

The preview and the rating are two different facts, so they are two variables. With only one, leaving the stars can't bring the old rating back. `classList.toggle(name, condition)` sets the class when the condition is true and removes it when it is false: one line for on and off.

## Remember

**Hover is a second state**, not a change of the first one. What you draw is `hovered || rating`.

## Mistakes

- Saving the hovered star in `rating`. Moving the mouse now changes the answer.
- `mouseout` on `root` to end the preview. It also fires between two stars, so the stars flicker. `mouseleave` fires only when the mouse really leaves.
- Stars as `<span>`: no keyboard, no label, no role.

## Follow-ups

### What would a form need?

Radio buttons: five `<input type="radio">` with labels, styled as stars. You get arrow keys, a value that is sent with the form, and "one of five" for free. That is the most accessible version.

### How do you show the average, like 4.3?

It isn't a control, so no buttons. Put a full row of stars over an empty row and cut it with `width: 86%`. Give it one text for screen readers: "4.3 of 5".

### Why does hover not matter on a phone?

A phone has no mouse. The tap goes straight to `click`, so everything important must work without the hover.
