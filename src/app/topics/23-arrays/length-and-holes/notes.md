## Definition

An array's **`length`** is always **one more than its highest index**, not a count of stored values. It's writable: setting it smaller **deletes** items from the end, and setting it larger (or assigning far past the end) creates **holes**. A **sparse array** has holes: indexes that don't exist at all, which is different from an index holding `undefined`. Methods treat holes inconsistently, so it's best to avoid creating them.

## Example

```js run
const titans = ['Eren', 'Armin'];
titans[5] = 'Ymir'; // indexes 2–4 don't exist

console.log(titans.length, titans);
console.log(2 in titans, titans[2]); // a hole reads as undefined but doesn't exist

const filled = [undefined, undefined];
console.log(0 in filled, filled.length);

titans.length = 1; // truncate
console.log(titans);
```

```output
6 ['Eren', 'Armin', empty × 3, 'Ymir']
false undefined
true 2
['Eren']
```

## How it works

**`length` follows the highest index.** Writing `arr[99] = x` makes `length` 100, however many items there really are. Setting `length = 0` is a fast way to empty an array **in place** (everyone holding a reference sees it empty, Topic 17).

**Hole vs `undefined`.** Reading a hole gives `undefined`, but `i in arr` is `false`, `Object.keys` skips it, and many methods skip it too:

| Treats holes as…           | Methods                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------- |
| skipped                    | `forEach`, `filter`, `reduce`, `some`, `every`, `for...in`, `Object.keys`                   |
| skipped, but kept as holes | `map`                                                                                       |
| `undefined`                | `for...of`, spread, `Array.from`, `find`, `findIndex`, `includes`, `at`, `toSorted`, `with` |
| empty string               | `join`, `toString`                                                                          |
| removed                    | `flat`                                                                                      |
| moved to the end           | `sort`                                                                                      |

```js run
const sparse = [1, , 3];
console.log(
  sparse.length,
  sparse.map((x) => x * 2),
);
console.log([...sparse], sparse.join('-'));

let visits = 0;
sparse.forEach(() => visits++);
console.log(visits, sparse.includes(undefined), sparse.indexOf(undefined));
```

```output
3 [2, empty, 6]
[1, undefined, 3] 1--3
2 true -1
```

**How holes get created:** `new Array(n)`, literals with double commas (`[1, , 3]`), assigning past the end, increasing `length`, and `delete arr[i]` (Topic 16). Engines also store sparse arrays more slowly than packed ones.

**How to avoid them:** build with `Array.from({ length: n }, …)` or `fill`, add with `push`, remove with `splice`/`filter`/`toSpliced`, and never `delete` array items.

## Key points

- **`length` = highest index + 1**, not the number of values.
- **Setting `length`** truncates (smaller) or adds holes (larger).
- **A hole doesn't exist** (`i in arr` is `false`); `undefined` is a real value.
- **Methods disagree on holes:** `forEach`/`filter` skip, `map` keeps, `for...of` sees `undefined`.
- **Avoid holes:** no `delete`, no writing past the end, no `new Array(n)` without `fill`.

## Remember

- `[1, , 3].length` is 3, but only two values exist.
- `arr.length = 0` empties the array in place.
