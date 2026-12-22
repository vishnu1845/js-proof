## Remember

**`map`** changes every item, **`filter`** selects items, **`reduce`** makes one value, and **`forEach`** just loops.

## Answer

`map` and `filter` return a new array and don't change the original one. `forEach` returns nothing: it is only for side effects. I use `reduce` for a total, or to build an object from a list.

## Add this

- `find` returns the first match or `undefined`, `some` and `every` return a boolean, and all three stop early.
- You can't leave a `forEach` early. Use `for...of` with `break`.

## Proof

```js run
const prices = [10, 25, 40];

console.log(prices.map((price) => price * 2));
console.log(prices.filter((price) => price > 20));
console.log(prices.reduce((sum, price) => sum + price, 0));
console.log(prices.forEach((price) => price * 2));
console.log(['1', '2', '3'].map(parseInt));
```

```output
[20, 50, 80]
[25, 40]
75
undefined
[1, NaN, NaN]
```

## Trap

`['1', '2', '3'].map(parseInt)`: `map` also passes the index, and `parseInt` takes it as the number base. Use `map(Number)`.

## Follow-ups

### Can you await inside forEach?

It doesn't wait: `forEach` ignores the promises. Use `for...of` to go one by one, or `Promise.all(list.map(…))` to go in parallel.

### When is reduce a bad choice?

When a loop or `filter` plus `map` is easier to read. Building a new object with spread in every round is also slow: O(n²).
