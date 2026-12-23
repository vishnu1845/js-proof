## Definition

A **`<template>`** holds HTML that isn't shown, ready to be copied. A **`DocumentFragment`** is an invisible box for nodes.

When you insert a fragment, only its content goes into the page. `template.content` is such a fragment.

## Example

```js run dom
document.body.innerHTML = `
  <template><li><b></b> <span></span></li></template>
  <ul></ul>`;
const template = document.querySelector('template');
const list = document.querySelector('ul');

for (const [name, power] of [
  ['Goku', 9001],
  ['Krillin', 206],
]) {
  const row = template.content.cloneNode(true);
  row.querySelector('b').textContent = name;
  row.querySelector('span').textContent = power;
  list.append(row);
}
console.log(list.innerHTML);
```

```output
<li><b>Goku</b> <span>9001</span></li><li><b>Krillin</b> <span>206</span></li>
```

## How it works

**Why a template?** The HTML stays in the HTML file, where you can read it and style it. You don't need twenty lines of `createElement`. And the values go in as text, so it's safe.

Inside a template nothing is active: images don't load, scripts don't run, and `querySelector` on the page doesn't find it:

```js run dom
document.body.innerHTML = '<template><p class="x">Hi</p></template>';

console.log(document.querySelector('.x'));
console.log(document.querySelector('template').content.querySelector('.x').textContent);
```

```output
null
Hi
```

**A fragment is empty after you insert it.** Its children have moved:

```js run dom
const fragment = document.createDocumentFragment();
for (let i = 1; i <= 3; i++) fragment.append(document.createElement('hr'));

console.log(fragment.children.length);
document.body.append(fragment);
console.log(fragment.children.length, document.body.children.length);
```

```output
3
0 5
```

**Is a fragment still faster?** In old browsers, yes. Today many `append` calls in a row are fine too, because the browser draws only once, after your code has finished. `append(...items)` is often simpler.

## Key points

- **Clone with `true`,** or you get an empty copy.
- **Keep a reference** to the element before you insert the fragment: `const row = copy.firstElementChild`.
- **Templates are the base of Web Components,** together with the shadow DOM.

## Remember

- `template.content.cloneNode(true)`, fill it, insert it.
- A fragment disappears, its children stay.
