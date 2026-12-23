## Definition

**`map`** changes every item with a function and returns the results in a new array of the same length.

The original array stays the same. Whatever your function returns becomes the new item, at the same position.

## Example

```js run
const heroes = [
  { name: 'Naruto', power: 90 },
  { name: 'Hinata', power: 75 },
];

const names = heroes.map((hero) => hero.name);
const labels = heroes.map((hero, i) => `${i + 1}. ${hero.name}`);

console.log(names);
console.log(labels);
console.log(heroes.length);
```

```output
['Naruto', 'Hinata']
['1. Naruto', '2. Hinata']
2
```

## How it works

`map` makes a new array, calls your function with `(item, index, array)`, and puts each result at the same index. Three items in, three items out. Always.

**Forgot to return? You get `undefined`.** With `{ }` you need `return`. And to return an object from a short [[arrow-function|arrow function]], wrap it in `( )`:

```js run
const prices = [100, 250];

console.log(
  prices.map((p) => {
    p * 2;
  }),
); // no return
console.log(prices.map((p) => p * 2));
console.log(prices.map((p) => ({ price: p })));
```

```output
[undefined, undefined]
[200, 500]
[{price: 100}, {price: 250}]
```

**The new array is new, but the objects inside are the same.** So changing an item inside `map` also changes the original. Make a copy with spread:

```js run
const team = [{ name: 'Goku', level: 1 }];

const wrong = team.map((h) => {
  h.level = 99; // changes the original object
  return h;
});
console.log(team[0].level, wrong[0] === team[0]);

const right = team.map((h) => ({ ...h, level: 5 }));
console.log(team[0].level, right[0].level);
```

```output
99 true
99 5
```

**Change one item, keep the rest** is a pattern you'll write often in Angular and React:

```js run
const cart = [
  { id: 1, qty: 1 },
  { id: 2, qty: 1 },
];
const next = cart.map((item) => (item.id === 2 ? { ...item, qty: 5 } : item));

console.log(next);
console.log(next[0] === cart[0]); // the unchanged item is reused
```

```output
[{id: 1, qty: 1}, {id: 2, qty: 5}]
true
```

## Key points

- **Same length, new array.** To drop items use `filter`; to do both in one step use `flatMap`.
- **Every path must return.** A missing `return` gives `undefined`.
- **Returning an object:** `(x) => ({ … })`.
- **Not a [[deep-copy|deep copy]]:** objects are shared until you copy them.
- **Don't use `map` as a loop.** If you ignore its result, you want `forEach` or `for...of`.

## Remember

- `map`: same length, new values.
- `( )` around `{ }` when an arrow function returns an object.
