## Definition

An **attribute** is what is written in the HTML, always as text. A **property** is a value on the DOM object, of any type.

Many are linked, like `id`. But for inputs, the attribute is only the **start value**, and the property is the **current** one.

## Example

```js run dom
document.body.innerHTML = '<input value="Goku">';
const input = document.querySelector('input');

input.value = 'Vegeta'; // like typing
console.log(input.value); // property: now
console.log(input.getAttribute('value')); // attribute: at the start
```

```output
Vegeta
Goku
```

## How it works

|       | Attribute                 | Property                      |
| ----- | ------------------------- | ----------------------------- |
| Where | in the HTML               | on the object                 |
| Type  | text                      | text, boolean, number, object |
| Read  | `getAttribute('href')`    | `link.href`                   |
| Write | `setAttribute('href', x)` | `link.href = x`               |

**They can look different:**

```js run dom
document.body.innerHTML = '<a href="/menu">Menu</a><input type="checkbox" checked>';
const [link, box] = document.body.children;

console.log(link.getAttribute('href'));
console.log(link.href.endsWith('/menu'), link.href.length > '/menu'.length); // the full address
console.log(box.getAttribute('checked') === '', box.checked);
```

```output
/menu
true true
true true
```

**Boolean attributes** are on when they exist, no matter which text they have. `disabled="false"` is still disabled! Use the property, or `toggleAttribute`:

```js run dom
document.body.innerHTML = '<button>Save</button>';
const button = document.querySelector('button');

button.setAttribute('disabled', 'false');
console.log(button.disabled);
button.disabled = false;
console.log(button.hasAttribute('disabled'));
```

```output
true
false
```

**Two names are different,** because the words are reserved in JavaScript: `class` → `className`, `for` → `htmlFor`.

## Key points

- **Normally use the property:** `input.value`, `button.disabled`, `img.src`.
- **Use attributes** for `aria-…`, `data-…` (or `dataset`), SVG, and when you need exactly what's in the HTML.
- **A reset button** puts the attribute value back.
- **CSS selectors look at attributes:** `[value="Goku"]` doesn't see what the user typed.

## Remember

- Attribute = start, as text. Property = now, with a type.
- Boolean attribute: present = true.
