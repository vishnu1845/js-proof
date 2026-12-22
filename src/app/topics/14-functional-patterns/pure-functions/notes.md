## Definition

A **pure function** (1) always returns the **same output for the same input**, and (2) has **no side effects**: it doesn't change anything outside itself (variables, arguments, the DOM, storage, the network) and doesn't read anything that can change (the time, random numbers, global state). An **impure** function breaks either rule.

## Example

```js run
// pure: depends only on its inputs, changes nothing
const addTax = (price, rate) => price + price * rate;

// impure: reads and changes outside state
let total = 0;
function addToTotal(amount) {
  total += amount;
  return total;
}

console.log(addTax(100, 0.18), addTax(100, 0.18)); // always the same
console.log(addToTotal(10), addToTotal(10)); // same input, different output
```

```output
118 118
10 20
```

## How it works

**Common side effects** (things that make a function impure):

- changing a variable outside the function, or a property of an argument (`cart.push(item)`);
- reading something that changes: `Date.now()`, `Math.random()`, a global, `localStorage`;
- I/O: `console.log`, `fetch`, writing to the DOM, timers.

**Why prefer pure functions:**

- **Easy to test:** give inputs, check the output; no setup, no mocks.
- **Easy to reason about:** the result depends only on what you see in the call.
- **Safe to cache** ([[memoization|memoization]], lesson 6) and to run in any order.
- **No surprises for callers:** their data isn't changed behind their back.

A real program needs side effects (otherwise it can't show anything). The usual approach is a **pure core, impure edges**: keep calculations and data transformations pure, and do the I/O at the boundaries (event handlers, API calls). React components, Redux reducers and Angular `computed` signals all expect pure functions for this reason.

A sneaky impurity is **mutating an argument**: the function looks pure, but changes the caller's object.

```js run
function addItemImpure(cart, item) {
  cart.items.push(item); // changes the caller's cart
  return cart;
}

function addItemPure(cart, item) {
  return { ...cart, items: [...cart.items, item] }; // a new cart
}

const cart = { owner: 'Naruto', items: ['ramen'] };
const next = addItemPure(cart, 'kunai');
console.log(cart.items, next.items, cart === next);
```

```output
['ramen'] ['ramen', 'kunai'] false
```

## Key points

- **Pure = same input → same output, and no side effects.**
- **Side effects:** mutating outside state or arguments, I/O, reading time/random/globals.
- **Pure functions are easy to test, cache and reason about.**
- **Pure core, impure edges:** keep logic pure, do I/O at the boundaries.
- **Return new objects** instead of changing arguments.

## Remember

- A pure function only looks at its inputs and only produces its return value.
- Don't change the arguments you were given.
