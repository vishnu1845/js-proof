## Definition

The **module pattern** wraps code in an [[iife]] (a function that is called right away) to make a private [[scope]], and returns an object with only the public parts: its API. Everything else stays hidden in the [[closure]]. Before ES modules (ES2015), it was the standard way to organise and hide code.

## Example

The IIFE runs once. `count` lives on in its scope, but only `increment` and `value` can reach it:

```js run
const counter = (() => {
  let count = 0;

  return {
    increment: () => ++count,
    value: () => count,
  };
})();

counter.increment();
counter.increment();

console.log(counter.value());
console.log(typeof count);
```

```output
2
undefined
```

## How it works

`(() => { … })()` defines a function and calls it in the same breath. Its variables become private to whatever it returns. Because it runs only once, you get exactly one object: a **singleton**, like one shopping cart for the whole page.

A popular style, the **revealing module pattern**, writes every function as a normal private function and then "reveals" the public ones by name at the end:

```js run
const cart = (() => {
  const items = [];

  function add(name, price) {
    items.push({ name, price });
  }

  function total() {
    return items.reduce((sum, item) => sum + item.price, 0);
  }

  function count() {
    return items.length;
  }

  return { add, total, count };
})();

cart.add('Ramen', 250);
cart.add('Dango', 120);
console.log(cart.count(), cart.total());
```

```output
2 370
```

Watch out for one trap: putting a **value** in the returned object copies it once. It won't follow later changes. Expose a function instead:

```js run
const store = (() => {
  let visits = 0;

  return {
    visits, // a copy of 0, made once
    visit() {
      visits += 1;
    },
    getVisits: () => visits,
  };
})();

store.visit();
store.visit();
console.log(store.visits);
console.log(store.getVisits());
```

```output
0
2
```

Today each file can simply be an ES module. A module has its own scope, so its top-level variables are private unless you `export` them. That's the module pattern built into the language:

```js
// cart.js
const items = []; // private to this file

export function add(name, price) {
  items.push({ name, price });
}

export function count() {
  return items.length;
}
```

## Key points

- **IIFE + returned object:** the IIFE's variables are private; the object is the public API.
- **One instance:** the IIFE runs once, so the module is a singleton. Need many? Use a factory function instead (no `()` at the end, call it as often as you like).
- **Values are copied, functions are live:** return getters, not raw values that change.
- **ES modules replaced it:** every module file has its own scope and `export` picks the public parts (ES2015). You'll still meet IIFEs in old code, browser snippets and bundler output.
- **Interview classic:** "What is an IIFE, and why use one?" A function called right away, to create a private scope without leaking globals.

## Remember

- Module pattern = IIFE for privacy + returned object for the API.
- Return functions for anything that changes; returned values are snapshots.
