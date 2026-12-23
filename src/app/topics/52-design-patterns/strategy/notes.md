## Definition

**Strategy** means: several ways to do the same thing, all **with the same form**, and you choose one at run time.

In JavaScript that's simply **an object with functions** instead of a long `if` or `switch`.

## Example

```js run
const shipping = {
  standard: (weight) => 40 + weight * 5,
  express: (weight) => 100 + weight * 10,
  pickup: () => 0,
};

const cost = (method, weight) => shipping[method](weight);

console.log(cost('standard', 2), cost('express', 2), cost('pickup', 2));
```

```output
50 120 0
```

## How it works

**Before: a chain that grows and grows.** Every new way changes this function, and somebody breaks an old one:

```js
function cost(method, weight) {
  if (method === 'standard') return 40 + weight * 5;
  else if (method === 'express') return 100 + weight * 10;
  else if (method === 'pickup') return 0;
  // … and next month?
}
```

**After:** a new way is a new entry. The rest stays as it is, and each strategy can be tested alone.

**You know this pattern:** the function that you give to `sort` is a strategy. `sort` does the work, you decide how to compare:

```js run
const by = {
  price: (a, b) => a.price - b.price,
  name: (a, b) => a.name.localeCompare(b.name, 'en'),
};

const menu = [
  { name: 'Sushi', price: 90 },
  { name: 'Dango', price: 40 },
  { name: 'Ramen', price: 60 },
];
console.log(menu.toSorted(by.name).map((dish) => dish.name));
console.log(menu.toSorted(by.price)[0].name);
```

```output
['Dango', 'Ramen', 'Sushi']
Dango
```

**Handle unknown names.** `shipping['drone']` is `undefined`, and the error would be unclear. And `shipping['toString']` even exists, on the prototype! So check with `Object.hasOwn`, or use a `Map`.

## Key points

- **All strategies need the same parameters and the same kind of result.** Otherwise the caller needs `if`s again.
- **Two cases that never grow?** A simple `if` is better.
- **Other uses:** payment methods, validation rules, discounts, export formats.

## Remember

- Same form, different way, chosen at run time.
- An object with functions instead of `switch`.
