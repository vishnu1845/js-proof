## Definition

The **DOM** (Document Object Model) is the web page as a tree of objects. JavaScript uses it to read and change the HTML and CSS, and to handle events.

The browser builds it from your HTML. Change the tree, and the browser changes what you see.

## Example

```js run dom
document.body.innerHTML = `
  <h1>Ramen shop</h1>
  <ul><li>Shoyu</li><li>Miso</li></ul>
`;

const list = document.body.lastElementChild;
console.log(list.tagName, list.children.length);

list.firstElementChild.textContent = 'Tonkotsu'; // the page changes
console.log(list.textContent);
```

```output
UL 2
TonkotsuMiso
```

## How it works

```text
document
└─ html
   ├─ head
   └─ body
      ├─ h1 ── "Ramen shop"
      └─ ul
         ├─ li ── "Shoyu"
         └─ li ── "Miso"
```

Everything in the tree is a **node**. The tags are **elements**, but text and comments are nodes too:

```js run dom
document.body.innerHTML = '<p>Hi <b>Goku</b><!-- note --></p>';
const p = document.querySelector('p');

console.log([...p.childNodes].map((node) => node.nodeName));
console.log([...p.children].map((element) => element.tagName));
```

```output
['#text', 'B', '#comment']
['B']
```

**The DOM isn't your HTML file.** The browser repairs mistakes and adds missing parts, and scripts change it later. "View page source" shows the file, the Elements panel shows the DOM:

```js run dom
document.body.innerHTML = '<table><tr><td>1</td></tr></table>';

console.log(document.querySelector('table').innerHTML);
```

```output
<tbody><tr><td>1</td></tr></tbody>
```

**DOM or JavaScript?** The DOM isn't part of the language. It comes from the browser (it's a Web API). That's why `document` doesn't exist in Node.

## Key points

- **`document.documentElement`** is `<html>`, **`document.body`** is `<body>`.
- **Every element is an object** with a class: a `<div>` is an `HTMLDivElement`, which is an `HTMLElement`, an `Element`, a `Node`.
- **Tag names are in capital letters** in HTML pages.
- **Changing the DOM costs time,** because the browser may have to calculate the layout again.

## Remember

- HTML is the text, the DOM is the living tree.
- Node = everything, element = the tags.
