## Definition

**`document.createElement(tag)`** makes a new element. It's not on the page until you **insert** it, for example with `append`. **`remove()`** takes it away again.

An element can only be in one place. If you insert it again, it **moves**.

## Example

```js run dom
const list = document.createElement('ul');

for (const name of ['Luffy', 'Zoro']) {
  const item = document.createElement('li');
  item.textContent = name;
  list.append(item);
}
document.body.append(list);

console.log(list.outerHTML);
```

```output
<ul><li>Luffy</li><li>Zoro</li></ul>
```

## How it works

| Method                       | Where it goes                |
| ---------------------------- | ---------------------------- |
| `parent.append(x)`           | inside, at the end           |
| `parent.prepend(x)`          | inside, at the start         |
| `element.before(x)`          | in front of it               |
| `element.after(x)`           | behind it                    |
| `element.replaceWith(x)`     | instead of it                |
| `parent.replaceChildren(…x)` | instead of everything inside |

All of them take several arguments, and also plain text:

```js run dom
document.body.innerHTML = '<b>2</b>';
const two = document.querySelector('b');

two.before('1 ');
two.after(' 3 ', document.createElement('hr'));
console.log(document.body.innerHTML);
```

```output
1 <b>2</b> 3 <hr>
```

**Moving instead of copying:**

```js run dom
document.body.innerHTML = '<p id="a"><i>x</i></p><p id="b"></p>';
const [a, b] = document.querySelectorAll('p');

b.append(a.firstElementChild);
console.log(a.innerHTML === '', b.innerHTML);

a.append(b.firstElementChild.cloneNode(true)); // a copy
console.log(a.innerHTML, b.innerHTML);
```

```output
true <i>x</i>
<i>x</i> <i>x</i>
```

`cloneNode(true)` copies the element with everything inside. Event listeners aren't copied.

**Empty an element** with `element.replaceChildren()`. That's clearer than `innerHTML = ''`.

## Key points

- **`append` vs `appendChild`:** `append` is newer, takes many things and text. `appendChild` takes one node and returns it.
- **Put the element together first, then insert it.** So the page changes only once.
- **`append(...items)`** inserts a whole array.
- **Watch the ids** when you clone. They'd be there twice.

## Remember

- Create, fill, insert.
- Inserting an existing element moves it.
