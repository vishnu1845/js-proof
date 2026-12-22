## Definition

**Currying** turns a function of several arguments into a chain of functions that each take **one** argument: `add(a, b, c)` becomes `add(a)(b)(c)`. Each call returns a new function that remembers the arguments so far through a [[closure]], until all have arrived and the real work runs. It's a close cousin of [[partial-application|partial application]].

## Example

```js run
const add = (a) => (b) => (c) => a + b + c;

console.log(add(1)(2)(3));

const add10 = add(10); // waiting for b and c
const add10and5 = add10(5); // waiting for c
console.log(add10and5(1), add10and5(100));
```

```output
6
16 115
```

## How it works

Currying is useful when the **settings** of a function are known early and the **data** comes later, which is exactly what [[callback|callbacks]] need:

```js run
const hasRank = (rank) => (ninja) => ninja.rank === rank;
const pluck = (key) => (obj) => obj[key];

const ninjas = [
  { name: 'Kakashi', rank: 'Jonin' },
  { name: 'Naruto', rank: 'Genin' },
  { name: 'Guy', rank: 'Jonin' },
];

console.log(ninjas.filter(hasRank('Jonin')).map(pluck('name')));
```

```output
['Kakashi', 'Guy']
```

Writing every function by hand in curried form is tedious, so libraries (Lodash, Ramda) provide a **`curry(fn)`** helper. It reads `fn.length` to know how many arguments are needed, collects them over one or more calls, and calls `fn` once it has enough. Most `curry` helpers also accept several arguments at once: `curried(1)(2, 3)` and `curried(1, 2)(3)` both work. You'll write one in the exercise.

**Currying vs partial application:** currying always produces one-argument steps (in its strict form); partial application fixes **some** arguments once and returns a function for the rest. A flexible `curry` helper blurs the line.

Trade-offs: curried code is compact and composes well (lesson 5), but deep currying can be harder to read and debug, and it relies on `fn.length`, which ignores default and [[rest-parameter|rest parameters]] (Topic 09).

## Key points

- **Currying:** `f(a, b, c)` → `f(a)(b)(c)`.
- **Each step returns a function** that remembers earlier arguments (closures).
- **Great for callbacks:** settings first, data last.
- **`curry(fn)` helpers** use `fn.length` and accept arguments in any grouping.
- **Related to partial application,** which fixes several arguments at once.

## Remember

- Curried functions take one argument at a time and return functions until they're complete.
- Put the data argument last so the curried function fits `map` and `filter`.
