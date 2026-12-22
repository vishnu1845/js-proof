## Definition

**`slice(start, end)`** returns a **new array** with the items from `start` up to but **not including** `end`; the original is untouched. **`splice(start, deleteCount, ...items)`** **changes the array in place**: it removes `deleteCount` items at `start`, inserts `items` there, and returns an array of the **removed** items. **`toSpliced`** (ES2023) does the same as `splice` but returns a new array instead.

## Example

```js run
const crew = ['Luffy', 'Zoro', 'Nami', 'Usopp', 'Sanji'];

console.log(crew.slice(1, 3), crew.slice(-2), crew.slice()); // copies
console.log(crew.length); // unchanged

const removed = crew.splice(1, 2, 'Robin'); // remove 2 at index 1, insert Robin
console.log(removed, crew);

const updated = crew.toSpliced(0, 1); // same idea, new array
console.log(updated, crew.length);
```

```output
['Zoro', 'Nami'] ['Usopp', 'Sanji'] ['Luffy', 'Zoro', 'Nami', 'Usopp', 'Sanji']
5
['Zoro', 'Nami'] ['Luffy', 'Robin', 'Usopp', 'Sanji']
['Robin', 'Usopp', 'Sanji'] 4
```

## How it works

|                   | `slice(start, end)`   | `splice(start, count, ...items)` | `toSpliced(...)`   |
| ----------------- | --------------------- | -------------------------------- | ------------------ |
| Changes the array | no                    | **yes**                          | no                 |
| Returns           | the selected items    | the **removed** items            | the new array      |
| 2nd argument      | end index (exclusive) | how many to remove               | how many to remove |

Shared rules:

- **Negative indexes count from the end:** `slice(-2)` is the last two items; `splice(-1, 1)` removes the last one.
- **Missing end/count means "to the end":** `slice(2)` and `splice(2)`.
- **Indexes are clamped:** out-of-range values don't throw; `slice(10)` is `[]`.
- **`slice()` with no arguments** is a quick [[shallow-copy|shallow copy]] (like `[...arr]`).

**Common `splice` recipes:**

- Remove one item: `arr.splice(i, 1)`.
- Insert without removing: `arr.splice(i, 0, item)`.
- Replace one: `arr.splice(i, 1, newItem)` (or the immutable `arr.with(i, newItem)`, ES2023).
- Empty the array, keeping the removed items: `const all = arr.splice(0)`.

The names are easy to mix up. One way to remember: spl**i**ce **i**nserts (and changes things); slice just cuts out a copy.

## Key points

- **`slice`:** copy a range, end exclusive, no [[mutation|mutation]].
- **`splice`:** remove/insert in place, returns removed items.
- **`toSpliced`** (ES2023): `splice` without mutation.
- **Negative indexes and missing ends** work in all three.
- **`slice()`** is a shallow copy.

## Remember

- slice = select (safe); splice = surgery (mutates).
- `splice` returns what it removed, not the array.
