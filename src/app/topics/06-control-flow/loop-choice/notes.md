## Definition

JavaScript has many ways to repeat work, and each says something different to the reader. **Choose by what you're doing:** transforming a list, filtering it, searching it, adding it up, or just doing something for each item. The right choice is usually the one that needs the least code and stops as early as possible.

## Example

The same data, different jobs:

```js run
const ninjas = [
  { name: 'Naruto', chakra: 100 },
  { name: 'Sakura', chakra: 60 },
  { name: 'Lee', chakra: 0 },
];

const names = ninjas.map((n) => n.name); // transform each item
const ready = ninjas.filter((n) => n.chakra > 50); // keep some
const lee = ninjas.find((n) => n.name === 'Lee'); // first match, then stop
const anyEmpty = ninjas.some((n) => n.chakra === 0); // stop at the first true
const total = ninjas.reduce((sum, n) => sum + n.chakra, 0); // combine into one

console.log(names, ready.length, lee.chakra, anyEmpty, total);
```

```output
['Naruto', 'Sakura', 'Lee'] 2 0 true 160
```

## How it works

| You want to…                              | Use                             | Stops early? |
| ----------------------------------------- | ------------------------------- | ------------ |
| make a new array from each item           | `map`                           | no           |
| keep only some items                      | `filter`                        | no           |
| find the first match / its index          | `find`, `findIndex`, `findLast` | ✓            |
| check if any / all match                  | `some`, `every`                 | ✓            |
| combine into one value                    | `reduce` (or a simple loop)     | no           |
| do something for each item (side effects) | `for...of` or `forEach`         | `for...of` ✓ |
| need the index or an unusual step         | `for`                           | ✓            |
| repeat until a condition changes          | `while` / `do...while`          | ✓            |
| loop over an object                       | `for...of` + `Object.entries`   | ✓            |

A few rules of thumb:

- **`forEach` can't stop early,** and `return` inside it only skips to the next item. If you might stop, use `for...of`, `some` or `find`.
- **Don't use `map` for side effects** (it builds an array you throw away); use `for...of` or `forEach`.
- **Chains (`filter` → `map`) read well** for small and medium data; for very large data or hot code, one loop does it in one pass.
- **`async` work:** `await` inside `forEach` doesn't wait. Use `for...of` with `await` (one at a time) or `Promise.all` with `map` (all at once), Topic 36.

**Sparse arrays** (with holes) show another difference: array methods skip holes, `for...of` gives `undefined` for them.

## Key points

- **Pick the loop by intent:** transform, filter, search, combine, or act.
- **`find`, `some`, `every` and `for...of` stop early;** `forEach`, `map`, `filter` don't.
- **`return` in `forEach`** only skips the current item.
- **`map` returns a new array;** don't use it just to loop.
- **`for` for index control,** `while` for unknown counts.
- **Never `await` inside `forEach`.**

## Remember

- map transforms, filter keeps, find searches, some/every check, reduce combines.
- Need to stop or `await`? Use `for...of`.
