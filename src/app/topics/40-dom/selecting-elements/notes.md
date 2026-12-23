## Definition

**`querySelector(css)`** gives you the **first** element that fits a CSS selector, or `null`. **`querySelectorAll(css)`** gives you **all** of them as a list.

They work on `document` and on every element, so you can search in just one part of the page.

## Example

```js run dom
document.body.innerHTML = `
  <ul id="team">
    <li class="hero">Naruto</li>
    <li class="hero active">Sasuke</li>
  </ul>`;

console.log(document.querySelector('.hero').textContent);
console.log(document.querySelectorAll('#team .hero').length);
console.log(document.querySelector('.villain'));
```

```output
Naruto
2
null
```

## How it works

| Method                         | Gives you               | Live?   |
| ------------------------------ | ----------------------- | ------- |
| `querySelector(css)`           | first element or `null` | –       |
| `querySelectorAll(css)`        | `NodeList`              | no      |
| `getElementById(id)`           | element or `null`       | –       |
| `getElementsByClassName(name)` | `HTMLCollection`        | **yes** |
| `element.children`             | `HTMLCollection`        | **yes** |

**A live list changes by itself** when the page changes. A static one is a photo:

```js run dom
document.body.innerHTML = '<p class="x">1</p>';

const live = document.getElementsByClassName('x');
const photo = document.querySelectorAll('.x');
document.body.append(Object.assign(document.createElement('p'), { className: 'x' }));

console.log(live.length, photo.length);
```

```output
2 1
```

**The trap:** if you remove elements while you loop over a live list, you skip every second one:

```js run dom
document.body.innerHTML = '<i class="x">1</i><i class="x">2</i><i class="x">3</i>';

for (const element of document.getElementsByClassName('x')) element.remove();
console.log(document.body.textContent); // the 2 is still there
```

```output
2
```

**These lists aren't arrays.** `forEach` works on a `NodeList`, but not `map` or `filter`. Make an array first:

```js run dom
document.body.innerHTML = '<li>Miso</li><li>Shoyu</li>';

const names = [...document.querySelectorAll('li')].map((li) => li.textContent);
console.log(names);
```

```output
['Miso', 'Shoyu']
```

## Key points

- **Always think of `null`.** "Cannot read properties of null" usually means a wrong selector, or the script ran before the element existed.
- **An id or class with special characters:** `CSS.escape(id)`.
- **Keep the element in a variable** if you need it several times.
- **`element.matches(css)`** asks: does this element fit?

## Remember

- `querySelector` one, `querySelectorAll` all (a static list).
- `getElements…` and `children` are live.
