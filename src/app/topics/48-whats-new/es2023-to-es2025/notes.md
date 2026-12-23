## Definition

The theme of these years: **array methods that don't change the original** (ES2023), **grouping** (ES2024), and **iterator helpers plus `Set` methods** (ES2025).

## Example

```js run
const scores = [30, 10, 20];

console.log(
  scores.toSorted((a, b) => a - b),
  scores,
); // ES2023: the original stays
console.log(Object.groupBy(scores, (n) => (n > 15 ? 'high' : 'low'))); // ES2024
console.log(new Set([1, 2, 3]).intersection(new Set([2, 3, 4]))); // ES2025
```

```output
[10, 20, 30] [30, 10, 20]
[Object: null prototype] {high: [30, 20], low: [10]}
Set(2) {2, 3}
```

## How it works

| Year       | New                                                                                                                     |
| ---------- | ----------------------------------------------------------------------------------------------------------------------- |
| **ES2023** | `toSorted`, `toReversed`, `toSpliced`, `with`, `findLast`, `findLastIndex`                                              |
| **ES2024** | `Object.groupBy`, `Map.groupBy`, `Promise.withResolvers`, regex `v` flag, resizable `ArrayBuffer`, `isWellFormed`       |
| **ES2025** | iterator helpers, `Set` methods, `Promise.try`, `RegExp.escape`, JSON modules, regex modifiers `(?i:…)`, `Float16Array` |

**Iterator helpers are lazy.** They take only as many values as needed. So they even work with endless lists:

```js run
function* naturals() {
  for (let n = 1; ; n++) yield n;
}

const result = naturals()
  .filter((n) => n % 3 === 0)
  .map((n) => n * n)
  .take(4)
  .toArray();
console.log(result);
```

```output
[9, 36, 81, 144]
```

**`Promise.withResolvers`** gives you the [[promise|promise]] and its two buttons separately. Handy when the answer comes from an event:

```js run
const { promise, resolve } = Promise.withResolvers();
setTimeout(resolve, 5, 'the event came');

console.log(await promise);
```

```output
the event came
```

**JSON modules:**

```js
import config from './config.json' with { type: 'json' };
```

## Key points

- **The four copy methods** pair with the old ones: `sort` → `toSorted`, `reverse` → `toReversed`, `splice` → `toSpliced`, `list[i] = x` → `with(i, x)`.
- **`Object.groupBy`** isn't an array method: `Object.groupBy(list, fn)`.
- **Set methods:** `union`, `intersection`, `difference`, `symmetricDifference`, `isSubsetOf`, `isSupersetOf`, `isDisjointFrom`.

## Remember

- 2023: copies instead of changes. 2024: `groupBy`. 2025: iterators and sets.
