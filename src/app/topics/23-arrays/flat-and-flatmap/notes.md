## Definition

**`flat(depth = 1)`** (ES2019) returns a new array with nested arrays **merged into it**, up to `depth` levels (`Infinity` for all). **`flatMap(fn)`** (ES2019) maps every item with `fn` and then flattens the result **one level**: it's `map(fn).flat()` in a single, faster pass. Because `fn` can return an array of any length, `flatMap` can turn one item into **zero, one or many** items.

## Example

```js run
const nested = ['Goku', ['Gohan', ['Pan']], [['Bardock']]];

console.log(nested.flat()); // one level
console.log(nested.flat(2));
console.log(nested.flat(Infinity));

const sentences = ['Kame Hame', 'Ha'];
console.log(sentences.map((s) => s.split(' '))); // nested
console.log(sentences.flatMap((s) => s.split(' '))); // flat
```

```output
['Goku', 'Gohan', ['Pan'], ['Bardock']]
['Goku', 'Gohan', 'Pan', 'Bardock']
['Goku', 'Gohan', 'Pan', 'Bardock']
[['Kame', 'Hame'], ['Ha']]
['Kame', 'Hame', 'Ha']
```

## How it works

**`flatMap` as filter + map in one pass.** Return `[]` to drop an item, `[x]` to keep one value, or `[a, b]` to expand into several:

```js run
const orders = [
  { item: 'Senzu Bean', qty: 2 },
  { item: 'Dragon Ball', qty: 0 },
  { item: 'Capsule', qty: 1 },
];

const lines = orders.flatMap(({ item, qty }) => (qty === 0 ? [] : Array(qty).fill(item)));
console.log(lines);
```

```output
['Senzu Bean', 'Senzu Bean', 'Capsule']
```

Details worth knowing:

- **`flatMap` only flattens one level,** and only arrays returned by `fn`; to go deeper, call `flat(n)` afterwards.
- **Non-array return values** are kept as single items: `[1, 2].flatMap((x) => x * 2)` is `[2, 4]`.
- **`flat` removes [[sparse-array|holes]]:** `[1, , 3].flat()` is `[1, 3]`.
- **Only real arrays are flattened,** not strings or other iterables: `['ab'].flat()` stays `['ab']`.
- **Both return new arrays;** the original is never changed.

Before ES2019, people wrote `[].concat(...nested)` for one level, or a recursive function for full depth. That recursive version is still a classic interview question (see the exercise).

## Key points

- **`flat(depth)`** merges nested arrays; default 1, `Infinity` for all.
- **`flatMap(fn)`** = `map(fn).flat(1)`, in one pass.
- **Return `[]` / `[x]` / `[a, b]`** from `flatMap` to drop / keep / expand.
- **`flat` removes holes;** strings aren't flattened.
- **No [[mutation|mutation]]:** both return new arrays.

## Remember

- Nested results from `map`? Use `flatMap`.
- `flat(Infinity)` flattens everything.
