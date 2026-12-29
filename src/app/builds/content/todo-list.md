## Task

Write `createTodo(root)`. The reader adds tasks, ticks them off and deletes them. A line below shows how many are left.

## Rules

- Submitting the form adds the task at the end and empties the input. Spaces around the text are cut, and an empty text adds nothing.
- Every task is an `<li>` with a checkbox, its text and a delete button.
- Ticking the checkbox marks the task as done, and the count changes: `2 left`.
- The delete button removes only its own task.
- The text is shown as text. `<b>hi</b>` appears exactly like that.

## Ask first

- **Do they stay after a reload?** Not in this version. It is the first follow-up.
- **Can two tasks have the same text?** Yes. So the text can't be the id.

## HTML

```html
<div class="todo">
  <form>
    <input name="task" aria-label="New task" placeholder="What is next?" autocomplete="off" />
    <button type="submit">Add</button>
  </form>
  <ul></ul>
  <p class="left" role="status">0 left</p>
</div>
```

## CSS

```css
.todo {
  max-width: 26rem;
}
.todo form {
  display: flex;
  gap: 0.5rem;
}
.todo form input {
  flex: 1;
  min-width: 0;
}
.todo input:not([type]),
.todo button {
  padding: 0.5rem 0.75rem;
  border: 1px solid #d0d7de;
  border-radius: 6px;
  background: #fff;
}
.todo ul {
  margin: 1rem 0;
  padding: 0;
  list-style: none;
}
.todo li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0;
  border-bottom: 1px solid #eaeef2;
}
.todo li span {
  flex: 1;
  overflow-wrap: anywhere;
}
.todo li:has(:checked) span {
  color: #6e7781;
  text-decoration: line-through;
}
.left {
  color: #57606a;
}
```

## Hints

1. Listen to `submit` on the form, not to `click` on the button. Then Enter works too. Call `event.preventDefault()`.
2. Put one `click` or `change` listener on the `<ul>`. It also works for tasks that are added later. `event.target.closest('li')` is the task.
3. Set the text with `textContent`, never with `innerHTML`. For the count: `list.querySelectorAll('input:not(:checked)').length`.

## Starter

```js
function createTodo(root) {
  const form = root.querySelector('form');
  const list = root.querySelector('ul');
  const left = root.querySelector('.left');

  // Your code here
}

createTodo(document.querySelector('.todo'));
```

## Tests

```js
const fresh = (...tasks) => {
  document.body.innerHTML = pageHtml;
  const root = document.querySelector('.todo');
  createTodo(root);
  const form = root.querySelector('form');
  const input = form.querySelector('input');
  const items = () => [...root.querySelectorAll('li')];
  const add = (text) => {
    input.value = text;
    form.requestSubmit();
  };
  tasks.forEach(add);
  return {
    add,
    input,
    items,
    texts: () => items().map((item) => item.textContent),
    left: () => root.querySelector('.left').textContent.trim(),
    tick: (i) => items()[i].querySelector('input').click(),
    remove: (i) => items()[i].querySelector('button').click(),
  };
};
test('adds tasks at the end and empties the input', () => {
  const { input, items, texts, left } = fresh('Learn closures', '  Train with Kakashi ');
  expect(items()).toHaveLength(2);
  expect(texts()[0]).toContain('Learn closures');
  expect(texts()[1]).toContain('Train with Kakashi');
  expect(input.value).toBe('');
  expect(left()).toBe('2 left');
});
test('an empty text adds nothing', () => {
  const { items } = fresh('', '   ');
  expect(items()).toHaveLength(0);
});
test('ticking changes the count, both ways', () => {
  const { tick, left } = fresh('one', 'two');
  tick(0);
  expect(left()).toBe('1 left');
  tick(0);
  expect(left()).toBe('2 left');
});
test('deletes only its own task', () => {
  const { items, texts, tick, remove, left } = fresh('same', 'other', 'same');
  tick(1);
  remove(0);
  expect(items()).toHaveLength(2);
  expect(texts()[0]).toContain('other');
  expect(items()[0].querySelector('input').checked).toBe(true);
  expect(left()).toBe('1 left');
});
test('shows HTML as text', () => {
  const { items, texts } = fresh('<b class="evil">hi</b>');
  expect(items()[0].querySelector('.evil')).toBeNull();
  expect(texts()[0]).toContain('<b class="evil">hi</b>');
});
```

## Solution

```js
function createTodo(root) {
  const form = root.querySelector('form');
  const list = root.querySelector('ul');
  const left = root.querySelector('.left');

  function add(text) {
    const item = document.createElement('li');
    item.innerHTML =
      '<label><input type="checkbox" /></label><span></span><button type="button">Delete</button>';
    item.querySelector('span').textContent = text;
    item.querySelector('input').ariaLabel = `Done: ${text}`;
    item.querySelector('button').ariaLabel = `Delete: ${text}`;
    list.append(item);
  }

  function count() {
    left.textContent = `${list.querySelectorAll('input:not(:checked)').length} left`;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = form.elements.task.value.trim();
    if (!text) return;
    add(text);
    form.reset();
    count();
  });
  list.addEventListener('click', (event) => {
    if (event.target.closest('button')) event.target.closest('li').remove();
    count();
  });
}

createTodo(document.querySelector('.todo'));
```

## Why

One listener on the list handles every task, today's and tomorrow's: that is event delegation. The fixed HTML may come from a string, but what the reader typed goes in with `textContent`, so it can never become code. Here the page itself holds the tasks, which is fine for a list this small. When they ask you to save or filter, move the tasks into an array and draw from it.

## Remember

`submit` on the form, **one listener on the list**, and `textContent` for everything a person typed.

## Mistakes

- `` list.innerHTML += `<li>${text}</li>` ``. It is an XSS hole, and it also rebuilds the whole list: every tick mark is lost.
- A listener on every delete button. You must remember to add it for each new task.
- `click` on the Add button instead of `submit`: Enter then reloads the page.
- Finding the task by its text when deleting. Two tasks can have the same text.

## Follow-ups

### How do you keep the tasks after a reload?

Keep an array of `{ id, text, done }`. After every change, save it with `localStorage.setItem('tasks', JSON.stringify(tasks))`, and read it at the start. Give each task an `id`, for example with `crypto.randomUUID()`.

### How would you add the filters All, Active and Done?

The filter is one more piece of state. Draw `tasks.filter(…)`; never delete from the array to filter.

### What if there are 10,000 tasks?

Don't draw them all. Draw only the rows that are visible (virtual scrolling), or load them in pages.
