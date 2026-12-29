## Task

Write `createTree(root, items)`. It draws a tree of checkboxes, as deep as the data goes. An item is `{ label, children? }`.

## Rules

- Every item is an `<li>` with a checkbox in a `<label>`. Children are in a `<ul>` inside that `<li>`.
- Ticking a parent ticks everything below it. Unticking it unticks everything below it.
- A parent is ticked when all its children are ticked.
- When only some are ticked, the parent is not ticked but `indeterminate` (the dash). That goes all the way up.

## Ask first

- **How deep can it be?** Any depth. So the drawing must be recursive.
- **What does a click on a dash do?** It ticks everything. The browser does that by itself.

## HTML

```html
<div class="tree"></div>
```

## CSS

```css
.tree ul {
  margin: 0;
  padding-left: 1.6rem;
  list-style: none;
}
.tree > ul {
  padding-left: 0;
}
.tree label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.2rem 0;
}
.tree input {
  width: 1rem;
  height: 1rem;
}
```

## Hints

1. Drawing: a function `list(items)` makes a `<ul>`. For an item with children, it calls itself and puts the result into the `<li>`.
2. Down: everything below a checkbox is `box.closest('li').querySelectorAll('input')`.
3. Up: from the `<li>`, go to the `<li>` around it with `item.parentElement.closest('li')`, look at its **direct** children, and repeat until there is none.
4. Direct children only: `parent.querySelectorAll(':scope > ul > li > label > input')`.

## Starter

```js
function createTree(root, items) {
  // Your code here
}

createTree(document.querySelector('.tree'), [
  {
    label: 'Frontend',
    children: [
      { label: 'HTML' },
      { label: 'CSS' },
      { label: 'JavaScript', children: [{ label: 'Closures' }, { label: 'Promises' }] },
    ],
  },
  { label: 'Ramen' },
]);
```

## Tests

```js
const DATA = [
  {
    label: 'Frontend',
    children: [
      { label: 'HTML' },
      { label: 'JavaScript', children: [{ label: 'Closures' }, { label: 'Promises' }] },
    ],
  },
  { label: 'Ramen' },
];
const fresh = (data = DATA) => {
  document.body.innerHTML = pageHtml;
  const root = document.querySelector('.tree');
  createTree(root, data);
  const box = (label) => {
    const found = [...root.querySelectorAll('label')].find(
      (one) => one.textContent.trim() === label,
    );
    if (!found) throw new Error(`There is no label "${label}"`);
    return found.querySelector('input');
  };
  return {
    root,
    click: (label) => box(label).click(),
    state: (...labels) =>
      labels
        .map(box)
        .map((one) => (one.indeterminate ? '-' : one.checked ? 'x' : '.'))
        .join(''),
  };
};
const ALL = ['Frontend', 'HTML', 'JavaScript', 'Closures', 'Promises', 'Ramen'];
test('draws the whole tree, nothing ticked', () => {
  const { root, state } = fresh();
  expect(root.querySelectorAll('li input[type="checkbox"]')).toHaveLength(6);
  expect(root.querySelectorAll('li li li')).toHaveLength(2);
  expect(state(...ALL)).toBe('......');
});
test('a parent ticks everything below it, and only that', () => {
  const { click, state } = fresh();
  click('Frontend');
  expect(state(...ALL)).toBe('xxxxx.');
  click('Frontend');
  expect(state(...ALL)).toBe('......');
});
test('one child: a dash all the way up', () => {
  const { click, state } = fresh();
  click('Closures');
  expect(state(...ALL)).toBe('-.-x..');
});
test('all children: the parent is ticked', () => {
  const { click, state } = fresh();
  click('Closures');
  click('Promises');
  expect(state(...ALL)).toBe('-.xxx.');
  click('HTML');
  expect(state(...ALL)).toBe('xxxxx.');
});
test('unticking a child of a ticked parent', () => {
  const { click, state } = fresh();
  click('Frontend');
  click('Promises');
  expect(state(...ALL)).toBe('-x-x..');
  click('Closures');
  expect(state(...ALL)).toBe('-x....');
});
test('a click on a dash ticks everything', () => {
  const { click, state } = fresh();
  click('Closures');
  click('JavaScript');
  expect(state(...ALL)).toBe('-.xxx.');
});
test('any depth', () => {
  const { click, state } = fresh([
    {
      label: 'a',
      children: [{ label: 'b', children: [{ label: 'c', children: [{ label: 'd' }] }] }],
    },
  ]);
  click('d');
  expect(state('a', 'b', 'c', 'd')).toBe('xxxx');
});
```

## Solution

```js
function createTree(root, items) {
  function list(items) {
    const ul = document.createElement('ul');
    for (const { label, children } of items) {
      const box = document.createElement('input');
      box.type = 'checkbox';
      const text = document.createElement('label');
      text.append(box, label);
      const li = document.createElement('li');
      li.append(text);
      if (children) li.append(list(children));
      ul.append(li);
    }
    return ul;
  }

  root.append(list(items));

  root.addEventListener('change', ({ target }) => {
    // DOWN: everything below gets the same value
    for (const box of target.closest('li').querySelectorAll('input')) {
      box.checked = target.checked;
      box.indeterminate = false;
    }

    // UP: every parent looks at its direct children
    let parent = target.closest('li').parentElement.closest('li');
    while (parent) {
      const box = parent.querySelector('input');
      const below = [...parent.querySelectorAll(':scope > ul > li > label > input')];
      box.checked = below.every((one) => one.checked);
      box.indeterminate = !box.checked && below.some((one) => one.checked || one.indeterminate);
      parent = parent.parentElement.closest('li');
    }
  });
}

createTree(document.querySelector('.tree'), [
  {
    label: 'Frontend',
    children: [
      { label: 'HTML' },
      { label: 'CSS' },
      { label: 'JavaScript', children: [{ label: 'Closures' }, { label: 'Promises' }] },
    ],
  },
  { label: 'Ramen' },
]);
```

## Why

A change goes two ways, and each way is short. **Down** is easy: everything below gets the same value. **Up** goes step by step, from the nearest parent to the top, because each parent needs the finished answer of the level below. Setting `checked` in code doesn't fire `change`, so this can't start a loop.

## Remember

**Down all at once, up one level at a time.** A parent looks only at its direct children, and `indeterminate` counts as "some".

## Mistakes

- Forgetting `one.indeterminate` in `some`. The dash then stops after one level.
- Looking for an HTML attribute `indeterminate`. There is none; it is only a property.
- Setting `checked` on a parent and leaving its old `indeterminate`. The dash hides the tick.

## Follow-ups

### How do you send the result to a server?

Only the leaves matter; the parents can be worked out. Give every item an `id` and collect the ticked boxes that have no `<ul>` in their `<li>`.

### How would you do it in Angular or React?

Keep only the ids of the ticked leaves, in a `Set`. A parent's state is worked out while drawing: all, some or none of its leaves. Then there is nothing to keep in step.

### What if the tree has 50,000 items?

Draw children only when their parent is opened, and keep a count per parent instead of asking all children again.
