## Definition

**Composition** builds a new function out of smaller ones, feeding each one's output into the next. **`pipe(f, g, h)`** runs them **left to right**: `h(g(f(x)))`. **`compose(f, g, h)`** runs them **right to left**: `f(g(h(x)))`, the order used in maths. Both are one-line [[higher-order-function|higher-order functions]] built on `reduce`.

## Example

```js run
const pipe =
  (...fns) =>
  (x) =>
    fns.reduce((value, fn) => fn(value), x);
const compose =
  (...fns) =>
  (x) =>
    fns.reduceRight((value, fn) => fn(value), x);

const trim = (s) => s.trim();
const lower = (s) => s.toLowerCase();
const dashes = (s) => s.replaceAll(' ', '-');

const slugify = pipe(trim, lower, dashes); // read left to right
const slugify2 = compose(dashes, lower, trim); // read right to left

console.log(slugify('  Hidden Leaf Village '));
console.log(slugify2('  Hidden Leaf Village '));
```

```output
hidden-leaf-village
hidden-leaf-village
```

## How it works

Composition only works smoothly when every function takes **one** argument and returns **one** value: the output of each step is the input of the next. That's why it pairs with [[currying|currying]] (lesson 4): `pipe(filter(isActive), map(pluck('name')), join(', '))`, where each curried helper has its settings filled in and waits for the data.

**Which one to use?** `pipe` reads in the order things happen, so most JavaScript code prefers it. `compose` matches mathematical notation (f ∘ g) and appears in older libraries like Redux's `compose`.

Style tips:

- **Name the steps:** small, well-named functions make a pipeline read like a sentence.
- **Keep steps pure** (lesson 2) so the pipeline is predictable.
- **Debug with a tap:** `const tap = (label) => (x) => (console.log(label, x), x)` slots into any pipeline without changing the value.
- **Async steps** need an async pipe, where each step is awaited (see the exercise).

JavaScript doesn't have a pipeline operator yet: a `|>` proposal has been discussed at [[tc39|TC39]] for years but isn't part of the language, so `pipe` stays a helper function.

## Key points

- **`pipe`:** left to right; **`compose`:** right to left.
- **Both are `reduce` / `reduceRight`** over a list of functions.
- **Steps should take one argument and return one value.**
- **Currying makes multi-argument functions fit** into pipelines.
- **No `|>` operator in JavaScript (yet):** use a helper.

## Remember

- `pipe(a, b, c)(x)` = `c(b(a(x)))`.
- Small pure steps + `pipe` = readable data transformations.
