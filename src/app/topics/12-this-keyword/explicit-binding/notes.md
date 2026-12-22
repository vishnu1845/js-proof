## Definition

**Explicit binding** means you choose `this` yourself, with three methods every function has. `fn.call(thisArg, a, b)` calls it now, with arguments one by one. `fn.apply(thisArg, [a, b])` calls it now, with arguments in an array. `fn.bind(thisArg, a)` doesn't call it: it returns a **new function** whose `this` (and any given arguments) are fixed forever.

## Example

```js run
function introduce(village, rank) {
  return `${this.name} of the ${village}, ${rank}`;
}

const kakashi = { name: 'Kakashi' };

console.log(introduce.call(kakashi, 'Leaf', 'Jonin'));
console.log(introduce.apply(kakashi, ['Leaf', 'Jonin']));

const leafIntro = introduce.bind(kakashi, 'Leaf'); // this and the first argument fixed
console.log(leafIntro('Hokage'));
```

```output
Kakashi of the Leaf, Jonin
Kakashi of the Leaf, Jonin
Kakashi of the Leaf, Hokage
```

## How it works

`call` and `apply` do the same thing; only the way you pass the arguments differs (a trick to remember: **a**pply takes an **a**rray). Today, `fn.call(obj, ...args)` with spread covers what `apply` was used for.

`bind` returns a **bound function**. Whenever it's called, however it's called, it calls the original with the saved `this` and the saved arguments first. So it's the standard fix for callbacks (lesson 4). Its binding is permanent:

```js run
function who() {
  return this.name;
}

const itachi = { name: 'Itachi' };
const sasuke = { name: 'Sasuke' };
const bound = who.bind(itachi);

console.log(bound());
console.log(bound.call(sasuke)); // call can't change a bound this
console.log(bound.bind(sasuke)()); // nor can a second bind
```

```output
Itachi
Itachi
Itachi
```

Only `new` can override a bound `this` (lesson 9), and [[arrow-function|arrow functions]] ignore all three, because they have no own `this` (lesson 7).

In sloppy mode, `call(null)` or `call(undefined)` gives the [[global-object|global object]], and a [[primitive|primitive]] like `call(5)` is wrapped in an object (`Number {5}`). In strict code, `this` is exactly what you pass.

A classic use, "method borrowing", calls one object's method on another object:

```js run
const scroll = { 0: 'Fire', 1: 'Water', length: 2 }; // array-like, not an array
console.log(Array.prototype.map.call(scroll, (style) => style + ' Style'));
```

```output
['Fire Style', 'Water Style']
```

## Key points

- **`call(thisArg, ...args)`:** call now, arguments listed.
- **`apply(thisArg, argsArray)`:** call now, arguments in an array.
- **`bind(thisArg, ...args)`:** returns a new function with `this` (and leading arguments) fixed.
- **A bound `this` is permanent:** `call`, `apply` and another `bind` can't change it; only `new` can.
- **Arrow functions ignore** `call`/`apply`/`bind` for `this`.
- **Strict mode passes `this` as-is;** sloppy mode turns `null`/`undefined` into the global object and wraps primitives.

## Remember

- `call` and `apply` run it now; `bind` makes a new function for later.
- Bound once, bound for good (except against `new`).
