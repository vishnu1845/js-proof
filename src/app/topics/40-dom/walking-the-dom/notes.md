## Definition

From one element you can walk to others: **up** with `parentElement` and **`closest(css)`**, **down** with `children`, and **to the side** with `nextElementSibling`.

`closest` is the most useful one: it goes up until an element fits the selector.

## Example

```js run dom
document.body.innerHTML = `
  <article data-id="7">
    <h2>Ramen</h2>
    <p><button>Buy</button></p>
  </article>`;

const button = document.querySelector('button');
const card = button.closest('article');

console.log(card.dataset.id);
console.log(card.querySelector('h2').textContent);
```

```output
7
Ramen
```

## How it works

| Direction | Elements only                                       | All nodes                  |
| --------- | --------------------------------------------------- | -------------------------- |
| up        | `parentElement`, `closest(css)`                     | `parentNode`               |
| down      | `children`, `firstElementChild`, `lastElementChild` | `childNodes`, `firstChild` |
| side      | `nextElementSibling`, `previousElementSibling`      | `nextSibling`              |

**`closest` starts at the element itself** and gives `null` if nothing fits:

```js run dom
document.body.innerHTML = '<div class="box"><span class="tag">New</span></div>';
const span = document.querySelector('span');

console.log(span.closest('.tag') === span);
console.log(span.closest('.box').tagName);
console.log(span.closest('ul'));
```

```output
true
DIV
null
```

**Avoid long chains** like `button.parentElement.parentElement.children[0]`. One new `<div>` in the HTML and it breaks. `closest` + `querySelector` survives that.

**Is one element inside another?** `contains` tells you. That's how you close a menu when the user clicks somewhere else:

```js run dom
document.body.innerHTML = '<nav><a>Home</a></nav><main></main>';
const nav = document.querySelector('nav');

console.log(nav.contains(document.querySelector('a')));
console.log(nav.contains(document.querySelector('main')));
console.log(nav.contains(nav));
```

```output
true
false
true
```

## Key points

- **`closest` is the heart of event delegation** (Topic 41): from the clicked icon up to the button.
- **`nextElementSibling` is `null`** at the end.
- **For the whole tree** write a small recursive function.

## Remember

- Up: `closest`. Down: `querySelector`. Side: `nextElementSibling`.
- `closest` includes the element itself.
