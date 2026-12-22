## Definition

To check whether an array contains a **value**, use **`includes(value)`** (ES2016), which returns `true`/`false`. To get **where** it is, use **`indexOf(value)`** (first position, or `-1`) and **`lastIndexOf(value)`**. They compare differently: `indexOf` uses [[strict-equality|strict equality]] (`===`), so it **can't find `NaN`**; `includes` uses **SameValueZero**, which treats `NaN` as equal to itself. To search by a **condition** instead of a value, use `find`, `findIndex`, `findLast` and `findLastIndex` (ES2023).

## Example

```js run
const readings = [9001, NaN, 0, -0, 9001];

console.log(readings.indexOf(NaN), readings.includes(NaN)); // the NaN trap
console.log(readings.indexOf(9001), readings.lastIndexOf(9001), readings.indexOf(42));
console.log(readings.indexOf(-0), readings.includes(-0)); // 0 and -0 count as equal

const fighters = [{ name: 'Goku' }, { name: 'Vegeta' }];
console.log(fighters.includes({ name: 'Goku' })); // a different object
console.log(
  fighters.find((f) => f.name === 'Vegeta'),
  fighters.findIndex((f) => f.name === 'Krillin'),
);
```

```output
-1 true
0 4 -1
2 true
false
{name: 'Vegeta'} -1
```

## How it works

| Method                                | Returns                 | Compares with | Finds `NaN`             |
| ------------------------------------- | ----------------------- | ------------- | ----------------------- |
| `includes(v)`                         | `true` / `false`        | SameValueZero | ✓                       |
| `indexOf(v)`                          | first index or `-1`     | `===`         | ✗                       |
| `lastIndexOf(v)`                      | last index or `-1`      | `===`         | ✗                       |
| `find(fn)` / `findLast(fn)`           | the item or `undefined` | your function | ✓ (with `Number.isNaN`) |
| `findIndex(fn)` / `findLastIndex(fn)` | index or `-1`           | your function | ✓                       |

**Pick by the question you're asking:**

- "Is it there?" → `includes` (clearer than `indexOf(x) !== -1`, and handles `NaN`).
- "Where is it?" → `indexOf`, or `findIndex` for a condition.
- "Give me the matching item" → `find` (`findLast` to search from the end).
- "Are there any / all?" → `some` / `every` (Topic 24).

**Objects are compared [[reference|by reference]]** (Topic 17): `includes({ name: 'Goku' })` looks for that exact object, so use `find`/`some` with a condition to search by contents.

**Both take a start position:** `indexOf(x, fromIndex)` and `includes(x, fromIndex)`; negative values count from the end. Watch the classic bug `if (arr.indexOf(x))`: it's [[falsy|falsy]] when `x` is at index `0` and [[truthy|truthy]] (`-1`) when it's missing.

**Speed:** all of these scan the array (O(n)). For many lookups in a big list, build a `Set` (for membership) or a `Map` (for lookup by key) once (Topic 25).

## Key points

- **`includes`** for "is it there?"; it finds `NaN`.
- **`indexOf` uses `===`:** never finds `NaN`; returns `-1` when missing.
- **`0` and `-0`** match each other in both.
- **Objects match by reference;** search by contents with `find`/`findIndex`.
- **`findLast` / `findLastIndex`** (ES2023) search from the end.

## Remember

- `if (arr.indexOf(x))` is a bug; use `includes` or compare with `-1`.
- Many lookups? Build a `Set` or `Map` once.
