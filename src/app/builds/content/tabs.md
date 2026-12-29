## Task

Write `createTabs(root)`. A click on a tab shows its panel. The arrow keys work too, as in the tabs of your system settings.

## Rules

- At the start, the first tab is selected and only its panel is visible.
- A click selects a tab: `aria-selected="true"` on that tab, `false` on the others. Only its panel is not `hidden`.
- The right and left arrow keys select the next and the previous tab and move the focus there. After the last comes the first.
- `Home` selects the first tab, `End` the last.
- Only the selected tab can be reached with the Tab key: `tabindex` is `0` there and `-1` on the others.

## Ask first

- **Does an arrow key select the tab, or only move the focus?** It selects, because the panels are already there. If a panel must load first, moving only the focus is better.
- **Should the URL change?** Not here. It is a good follow-up.

## HTML

```html
<div class="tabs">
  <div role="tablist" aria-label="Heroes">
    <button type="button" role="tab" id="t1" aria-controls="p1">Naruto</button>
    <button type="button" role="tab" id="t2" aria-controls="p2">Goku</button>
    <button type="button" role="tab" id="t3" aria-controls="p3">Mikasa</button>
  </div>
  <section role="tabpanel" id="p1" aria-labelledby="t1">Never gives up. Loves ramen.</section>
  <section role="tabpanel" id="p2" aria-labelledby="t2">Trains all day. Eats all night.</section>
  <section role="tabpanel" id="p3" aria-labelledby="t3">
    Calm, fast, and never without her scarf.
  </section>
</div>
```

## CSS

```css
.tabs {
  max-width: 28rem;
}
[role='tablist'] {
  display: flex;
  border-bottom: 1px solid #d0d7de;
}
[role='tab'] {
  padding: 0.6rem 1rem;
  border: 0;
  border-bottom: 3px solid transparent;
  background: none;
  color: #57606a;
}
[role='tab'][aria-selected='true'] {
  border-color: #2563eb;
  color: #1f2328;
  font-weight: 600;
}
[role='tabpanel'] {
  padding: 1rem;
}
```

## Hints

1. Write one function `select(index)` that sets `aria-selected`, `tabIndex` and `hidden` for every tab. Everything else only calls it.
2. The next index with a jump from the last to the first: `(index + 1) % tabs.length`. For the previous one, add the length first, so it never gets negative.
3. In `keydown`, find the new index from `event.key`. When there is one: `event.preventDefault()`, `select(next)`, `tabs[next].focus()`.

## Starter

```js
function createTabs(root) {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];

  // Your code here
}

createTabs(document.querySelector('.tabs'));
```

## Tests

```js
const fresh = () => {
  document.body.innerHTML = pageHtml;
  const root = document.querySelector('.tabs');
  createTabs(root);
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];
  return {
    tabs,
    state: () => ({
      selected: tabs.map((tab) => tab.getAttribute('aria-selected')).indexOf('true'),
      visible: panels.map((panel) => !panel.hidden),
    }),
    tabIndexes: () => tabs.map((tab) => tab.tabIndex),
    press: (key) =>
      (tabs.includes(document.activeElement) ? document.activeElement : tabs[0]).dispatchEvent(
        new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
      ),
  };
};
test('the first tab is selected at the start', () => {
  const { tabs, state } = fresh();
  expect(state()).toEqual({ selected: 0, visible: [true, false, false] });
  expect(tabs[1].getAttribute('aria-selected')).toBe('false');
});
test('a click selects a tab and shows only its panel', () => {
  const { tabs, state } = fresh();
  tabs[2].click();
  expect(state()).toEqual({ selected: 2, visible: [false, false, true] });
  tabs[1].click();
  expect(state()).toEqual({ selected: 1, visible: [false, true, false] });
});
test('the arrow keys move the selection and the focus', () => {
  const { tabs, state, press } = fresh();
  tabs[0].focus();
  press('ArrowRight');
  expect(state().selected).toBe(1);
  expect(document.activeElement).toBe(tabs[1]);
  press('ArrowLeft');
  expect(state().selected).toBe(0);
});
test('the arrow keys go around the ends', () => {
  const { tabs, state, press } = fresh();
  tabs[0].focus();
  press('ArrowLeft');
  expect(state().selected).toBe(2);
  press('ArrowRight');
  expect(state().selected).toBe(0);
});
test('Home and End', () => {
  const { tabs, state, press } = fresh();
  tabs[0].focus();
  press('End');
  expect(state().selected).toBe(2);
  press('Home');
  expect(state().selected).toBe(0);
});
test('only the selected tab is in the Tab order', () => {
  const { tabs, tabIndexes } = fresh();
  expect(tabIndexes()).toEqual([0, -1, -1]);
  tabs[1].click();
  expect(tabIndexes()).toEqual([-1, 0, -1]);
});
```

## Solution

```js
function createTabs(root) {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];

  function select(index) {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', i === index);
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
  }

  root.addEventListener('click', (event) => {
    const index = tabs.indexOf(event.target.closest('[role="tab"]'));
    if (index !== -1) select(index);
  });

  root.addEventListener('keydown', (event) => {
    const index = tabs.indexOf(event.target);
    if (index === -1) return;
    const next = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault(); // Home and End would scroll the page
    select(next);
    tabs[next].focus();
  });

  select(0);
}

createTabs(document.querySelector('.tabs'));
```

## Why

Click and keyboard end in the same `select()`, so they can't behave differently. The small object turns "which key" into "which index" without a chain of `if`. The `tabindex` trick has a name, **roving tabindex**: a group of controls is one stop for the Tab key, and the arrows move inside the group.

## Remember

One `select(index)` for everything. The Tab key goes **to** the group, the arrow keys move **inside** it.

## Mistakes

- Checking `if (next)`: index 0 is falsy, so `Home` does nothing.
- `(index - 1) % length` gives `-1` in JavaScript, not the last index.
- Only the mouse works. For many interviewers, the keyboard is the real test of this task.

## Follow-ups

### How do you make a tab linkable?

Put its id in the URL with `history.replaceState(null, '', '#p2')`, and select it at the start from `location.hash`. With `pushState`, the Back button goes through the tabs, which is rarely what people want.

### The content of a panel is heavy. What do you do?

Load it when its tab is first selected, and keep it. Remember which panels are loaded, for example in a `Set`.

### Tabs or accordion?

They do the same job. Tabs need width; on a phone, an accordion is easier to use.
