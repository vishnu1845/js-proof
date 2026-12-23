## Definition

**`classList`** adds and removes CSS classes, **`style`** sets single CSS values, and **`dataset`** reads your own `data-…` attributes.

The rule: change the look with **classes**, and use `style` only for values that you calculate.

## Example

```js run dom
document.body.innerHTML = '<div class="card" data-user-id="42">Nami</div>';
const card = document.querySelector('.card');

card.classList.add('active', 'big');
card.classList.remove('card');
console.log(card.className);
console.log(card.classList.contains('active'), card.dataset.userId);
```

```output
active big
true 42
```

## How it works

**`toggle` switches a class.** It returns whether the class is there now. With a second argument you decide yourself, which saves an `if`:

```js run dom
const menu = document.createElement('nav');

console.log(menu.classList.toggle('open'), menu.classList.toggle('open'));

const itemsInCart = 3;
menu.classList.toggle('has-items', itemsInCart > 0);
console.log(menu.className);
```

```output
true false
has-items
```

**`style` sees only inline styles,** not your CSS file. For the real, final value use `getComputedStyle`:

```js run dom
document.body.innerHTML = '<style>p { color: rgb(255, 0, 0); }</style><p>Hi</p>';
const p = document.querySelector('p');

console.log(p.style.color === '');
console.log(getComputedStyle(p).color);

p.style.backgroundColor = 'gold'; // camelCase
p.style.setProperty('--size', '20px'); // a CSS variable
console.log(p.getAttribute('style'));
```

```output
true
rgb(255, 0, 0)
background-color: gold; --size: 20px;
```

**`dataset`: small information in the HTML.** `data-user-id` becomes `dataset.userId`. The value is always text:

```js run dom
document.body.innerHTML = '<button data-price="120" data-in-stock="false">Buy</button>';
const { price, inStock } = document.querySelector('button').dataset;

console.log(price + 1, Number(price) + 1);
console.log(inStock, Boolean(inStock)); // careful!
```

```output
1201 121
false true
```

## Key points

- **`element.className = 'x'`** throws away all other classes. `classList` doesn't.
- **Don't forget the unit:** `style.width = 100` does nothing, `'100px'` works.
- **CSS variables** are the best bridge: JavaScript sets `--progress`, the CSS decides what to do with it.
- **`dataset` isn't for secrets or big data.** Everybody can see it.

## Remember

- Look → classes. Calculated value → `style` or a CSS variable. Own data → `dataset`.
- `dataset` values are text.
