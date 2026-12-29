## Task

Write `createSearch(root, search)`. While the reader types, it asks `search(text)` and shows the answers in a list. `search` returns a promise of an array of names, and it can be slow.

## Rules

- It waits until nobody has typed for 200 ms, then it searches once.
- An empty text shows no list, and doesn't search.
- Answers can come back in the wrong order. Only the answer to the **latest** text is shown.
- `ArrowDown` and `ArrowUp` move through the list: the active option has `aria-selected="true"`. `Enter` or a click puts it into the input and closes the list. `Escape` closes the list.
- A name is shown as text, never as HTML.

## Ask first

- **How long should I wait?** 200 ms here. Between 150 and 300 is usual.
- **What if nothing is found?** The list stays hidden. In a real app, say "No results".
- **What if the search fails?** Same as nothing found, and the next key tries again.

## HTML

```html
<div class="search">
  <label for="hero">Find a hero</label>
  <input
    id="hero"
    role="combobox"
    aria-expanded="false"
    aria-controls="heroes"
    aria-autocomplete="list"
    autocomplete="off"
    placeholder="Try na, go or mi"
  />
  <ul id="heroes" role="listbox" aria-label="Heroes" hidden></ul>
</div>
```

## CSS

```css
.search {
  position: relative;
  max-width: 22rem;
}
.search label {
  display: block;
  margin-bottom: 0.35rem;
  font-weight: 600;
}
.search input {
  box-sizing: border-box;
  width: 100%;
  padding: 0.6rem 0.75rem;
  border: 1px solid #8c959f;
  border-radius: 8px;
}
.search ul {
  position: absolute;
  inset-inline: 0;
  margin: 0.25rem 0 0;
  padding: 0.25rem;
  border: 1px solid #d0d7de;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 6px 20px #0002;
  list-style: none;
}
.search li {
  padding: 0.45rem 0.6rem;
  border-radius: 6px;
  cursor: pointer;
}
.search li:hover {
  background: #f6f8fa;
}
.search li[aria-selected='true'] {
  background: #dbeafe;
}
```

## Hints

1. Debounce: in every `input` event, `clearTimeout(timer)`, then plan the search again.
2. Race: when the answer arrives, compare. If `input.value.trim()` is no longer the text you asked for, throw the answer away.
3. The keyboard: keep `active` (an index, `-1` for none). The focus stays in the input all the time; only `aria-selected` moves.
4. Use `mousedown` with `preventDefault()` on the list if a click makes the input lose its focus.

## Starter

```js
function createSearch(root, search) {
  const input = root.querySelector('input');
  const list = root.querySelector('ul');

  // Your code here
}

// A fake server: slow, and not always in the right order
const HEROES = ['Naruto', 'Nami', 'Nanami', 'Goku', 'Gohan', 'Mikasa', 'Mina', 'Luffy', 'Levi'];
async function searchHeroes(text) {
  await new Promise((resolve) => setTimeout(resolve, Math.random() * 500));
  return HEROES.filter((name) => name.toLowerCase().startsWith(text.toLowerCase()));
}

createSearch(document.querySelector('.search'), searchHeroes);
```

## Tests

```js
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const PAUSE = 260; // the 200 ms, and a little more
const fresh = (search) => {
  document.body.innerHTML = pageHtml;
  const root = document.querySelector('.search');
  const asked = [];
  createSearch(root, (text) => {
    asked.push(text);
    return search(text);
  });
  const input = root.querySelector('input');
  const list = root.querySelector('ul');
  return {
    input,
    list,
    asked,
    type: (text) => {
      input.value = text;
      input.dispatchEvent(new InputEvent('input', { bubbles: true }));
    },
    press: (key) =>
      input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })),
    names: () => (list.hidden ? [] : [...list.children].map((item) => item.textContent.trim())),
    active: () => list.querySelector('[aria-selected="true"]')?.textContent.trim(),
  };
};
const heroes = async () => ['Naruto', 'Nami', 'Nanami'];
test('waits for a pause, then searches once', async () => {
  const { type, asked, names } = fresh(heroes);
  type('n');
  await wait(50);
  type('na');
  expect(asked).toEqual([]);
  await wait(PAUSE);
  expect(asked).toEqual(['na']);
  expect(names()).toEqual(['Naruto', 'Nami', 'Nanami']);
});
test('an empty text shows nothing and asks nothing', async () => {
  const { type, asked, names } = fresh(heroes);
  type('na');
  await wait(PAUSE);
  type('');
  await wait(PAUSE);
  expect(names()).toEqual([]);
  expect(asked).toEqual(['na']);
});
test('a late answer to an old text is ignored', async () => {
  const { type, names } = fresh(async (text) => {
    await wait(text === 'g' ? 450 : 10);
    return [`answer to ${text}`];
  });
  type('g');
  await wait(PAUSE);
  type('go');
  await wait(600);
  expect(names()).toEqual(['answer to go']);
});
test('an answer after the input was emptied is ignored', async () => {
  const { type, names } = fresh(async () => {
    await wait(150);
    return ['late'];
  });
  type('g');
  await wait(PAUSE);
  type('');
  await wait(250);
  expect(names()).toEqual([]);
});
test('arrow keys and Enter', async () => {
  const { input, type, press, active, names } = fresh(heroes);
  type('na');
  await wait(PAUSE);
  press('ArrowDown');
  expect(active()).toBe('Naruto');
  press('ArrowDown');
  expect(active()).toBe('Nami');
  press('ArrowUp');
  expect(active()).toBe('Naruto');
  press('Enter');
  expect(input.value).toBe('Naruto');
  expect(names()).toEqual([]);
});
test('a click picks a name, Escape closes the list', async () => {
  const { input, list, type, press, names } = fresh(heroes);
  type('na');
  await wait(PAUSE);
  list.children[1].click();
  expect(input.value).toBe('Nami');
  expect(names()).toEqual([]);
  type('nar');
  await wait(PAUSE);
  expect(names()).toHaveLength(3);
  press('Escape');
  expect(names()).toEqual([]);
});
test('a failed search shows nothing, and the next one works', async () => {
  let works = false;
  const { type, names } = fresh(async () => {
    if (!works) throw new Error('offline');
    return ['Goku'];
  });
  type('g');
  await wait(PAUSE);
  expect(names()).toEqual([]);
  works = true;
  type('go');
  await wait(PAUSE);
  expect(names()).toEqual(['Goku']);
});
test('names are text, not HTML', async () => {
  const { type, list, names } = fresh(async () => ['<b>Goku</b>']);
  type('g');
  await wait(PAUSE);
  expect(names()).toEqual(['<b>Goku</b>']);
  expect(list.querySelector('b')).toBeNull();
});
```

## Solution

```js
function createSearch(root, search) {
  const input = root.querySelector('input');
  const list = root.querySelector('ul');
  let names = [];
  let active = -1;
  let timer;

  function draw() {
    const items = names.map((name, i) => {
      const item = document.createElement('li');
      item.id = `${list.id}-${i}`;
      item.role = 'option';
      item.ariaSelected = String(i === active);
      item.textContent = name;
      return item;
    });
    list.replaceChildren(...items);
    list.hidden = !names.length;
    input.setAttribute('aria-expanded', !list.hidden);
    input.setAttribute('aria-activedescendant', items[active]?.id ?? '');
  }

  function show(found) {
    names = found;
    active = -1;
    draw();
  }

  function pick(name) {
    input.value = name;
    show([]);
  }

  async function ask(text) {
    const found = await search(text).catch(() => []);
    if (text === input.value.trim()) show(found); // else: an old answer
  }

  input.addEventListener('input', () => {
    clearTimeout(timer);
    const text = input.value.trim();
    if (text) timer = setTimeout(ask, 200, text);
    else show([]);
  });

  input.addEventListener('keydown', (event) => {
    if (!names.length) return;
    if (event.key === 'ArrowDown') active = (active + 1) % names.length;
    else if (event.key === 'ArrowUp') active = active > 0 ? active - 1 : names.length - 1;
    else if (event.key === 'Enter' && active >= 0) return pick(names[active]);
    else if (event.key === 'Escape') return show([]);
    else return;
    event.preventDefault(); // the arrows would move the cursor in the text
    draw();
  });

  list.addEventListener('mousedown', (event) => event.preventDefault()); // the input keeps the focus
  list.addEventListener('click', (event) => {
    const item = event.target.closest('li');
    if (item) pick(item.textContent);
  });
}

// A fake server: slow, and not always in the right order
const HEROES = ['Naruto', 'Nami', 'Nanami', 'Goku', 'Gohan', 'Mikasa', 'Mina', 'Luffy', 'Levi'];
async function searchHeroes(text) {
  await new Promise((resolve) => setTimeout(resolve, Math.random() * 500));
  return HEROES.filter((name) => name.toLowerCase().startsWith(text.toLowerCase()));
}

createSearch(document.querySelector('.search'), searchHeroes);
```

## Why

Two different problems look the same here. **Debounce** saves requests: it waits for a pause. It does not fix the order of the answers. The **race** is fixed by one comparison: is this still the text in the input? The focus never leaves the input, so the reader can go on typing; `aria-activedescendant` tells the screen reader which option is active.

## Remember

**Debounce for fewer requests, compare for the right one.** You need both.

## Mistakes

- Only a debounce. A slow answer to "g" can still arrive after the answer to "go" and replace it.
- Showing the names with `innerHTML`: the server's data becomes code.
- Moving the real focus into the list. Then the next letter goes nowhere.

## Follow-ups

### Can you cancel the old request instead?

Yes: `new AbortController()` for each search, pass its `signal` to `fetch`, and call `abort()` before the next one. It saves work, but keep the comparison for searches that can't be cancelled.

### How do you make it faster for the reader?

Remember answers in a `Map` from text to names. Going back from "gok" to "go" then needs no request.

### Is there a native way?

`<input list="…">` with a `<datalist>`. Good for a short, fixed list. You can hardly style it, and it is weak for answers from a server.
