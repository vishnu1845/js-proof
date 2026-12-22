## Definition

**Immutability** means not changing data once it's created: to "update" something, you make a **new** version with the change and leave the old one as it was. In JavaScript this is a habit, not a language rule: objects and arrays are mutable, `const` only stops reassignment, and you get immutable updates with copying tools like spread, the non-mutating array methods (ES2023) and `structuredClone`.

## Example

```js run
const ninja = { name: 'Sakura', stats: { chakra: 80 }, skills: ['healing'] };

const trained = {
  ...ninja, // copy the top level
  stats: { ...ninja.stats, chakra: 100 }, // copy the part that changes
  skills: [...ninja.skills, 'strength'], // new array with one more item
};

console.log(ninja.stats.chakra, ninja.skills.length); // the original is untouched
console.log(trained.stats.chakra, trained.skills);
console.log(ninja.name === trained.name, ninja.stats === trained.stats);
```

```output
80 1
100 ['healing', 'strength']
true false
```

## How it works

**Spread copies one level** (a _shallow copy_): nested objects are shared, not copied. To update a nested value immutably, copy every level on the path to the change, as above (`stats` is copied because it changes; unchanged parts can be shared safely).

**Non-mutating array methods:**

| Mutates           | Returns a copy                |
| ----------------- | ----------------------------- |
| `push`, `unshift` | `[...arr, x]`, `[x, ...arr]`  |
| `sort()`          | `toSorted()` (ES2023)         |
| `reverse()`       | `toReversed()` (ES2023)       |
| `splice(i, n, …)` | `toSpliced(i, n, …)` (ES2023) |
| `arr[i] = x`      | `with(i, x)` (ES2023)         |
| (removing)        | `filter(...)`                 |

**Deep copies:** `structuredClone(value)` (a Web API, also in Node) copies nested objects, arrays, `Map`s, `Set`s and `Date`s; it can't copy functions or class instances' methods. `JSON.parse(JSON.stringify(x))` is the old trick and loses dates, `undefined`, `Map`s and more.

**Freezing:** `Object.freeze(obj)` makes an object's [[own-property|own properties]] read-only (assignments fail, with a `TypeError` in strict code), but only **one level deep**: nested objects stay mutable.

**Why bother:** shared data can't be changed under your feet, change detection becomes a cheap `===` check (React, Angular `OnPush`, signals), and undo/history is just keeping old versions.

## Key points

- **Immutable update = make a new version, keep the old one.**
- **`const` isn't immutability:** it only blocks reassignment.
- **Spread is shallow:** copy each level that changes.
- **ES2023 copies:** `toSorted`, `toReversed`, `toSpliced`, `with`.
- **`structuredClone`** for deep copies; **`Object.freeze`** is shallow.
- **New references make change detection a simple `===`.**

## Remember

- Copy the path to the change; share the rest.
- `sort` mutates, `toSorted` doesn't.
