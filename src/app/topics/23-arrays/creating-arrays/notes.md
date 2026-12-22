## Definition

An **array** is an ordered list of values, with indexes that start at `0`.

The usual way to make one is a **literal**: `[a, b]`. Others are **`Array.of(...items)`**, **`Array.from(source, mapFn)`** and spread, `[...iterable]`.

## Example

```js run
const crew = ['Goku', 'Vegeta']; // literal
const scores = Array.of(7); // [7]: one item
const slots = new Array(3); // three empty slots, not [3]
const letters = Array.from('Kai'); // from an iterable
const squares = Array.from({ length: 4 }, (_, i) => i * i); // from a length + map
const zeros = new Array(3).fill(0);

console.log(crew, scores, slots, letters);
console.log(squares, zeros, Array.isArray(crew), typeof crew);
```

```output
['Goku', 'Vegeta'] [7] [empty × 3] ['K', 'a', 'i']
[0, 1, 4, 9] [0, 0, 0] true object
```

## How it works

Arrays are objects (`typeof [] === 'object'`; use `Array.isArray` to check) with a special `length` and many built-in methods. `Array.of` and `Array.from` came with ES2015. The old `new Array(n)` constructor has a trap: a single number means **length**, not an item.

**`new Array(...)` changes meaning with its arguments:**

| Call                              | Result                  |
| --------------------------------- | ----------------------- |
| `new Array(3)`                    | `[empty × 3]`, length 3 |
| `new Array(3, 4)`                 | `[3, 4]`                |
| `new Array('3')`                  | `['3']`                 |
| `new Array(-1)`, `new Array(1.5)` | `RangeError`            |

`Array.of(...items)` was added to always mean "these items", so `Array.of(3)` is `[3]`. In practice, use literals, and `Array.from` when you need to **build** an array.

**`Array.from(source, mapFn)`** accepts anything **iterable** (strings, Sets, Maps, generators) or **[[array-like|array-like]]** (an object with `length`, lesson 8), and runs the optional `mapFn(value, index)` on each item. The `{ length: n }` trick turns it into a "make n items" tool:

- `Array.from({ length: 5 }, (_, i) => i + 1)` → `[1, 2, 3, 4, 5]`
- `Array.from({ length: 3 }, () => [])` → three **different** empty arrays (Topic 17 explains why `fill([])` would share one).
- `Array.from(new Set(list))` → de-duplicated copy.

**Spread** `[...source]` does the same as `Array.from(source)` for iterables, but can't handle array-likes or map in one step.

Arrays can hold mixed types (`[1, 'two', { three: 3 }]`), but keeping one type per array makes code easier to read and faster for engines to optimise.

## Key points

- **Literal `[...]`** is the everyday way.
- **`new Array(3)`** makes 3 empty slots; `new Array(3, 4)` makes `[3, 4]`: avoid it.
- **`Array.of(x)`** always means "an array containing x".
- **`Array.from(source, mapFn)`** builds from iterables, array-likes or `{ length }`.
- **`Array.isArray`**, not `typeof`, to check for arrays.

## Remember

- Build n items: `Array.from({ length: n }, (_, i) => …)`.
- One number in `new Array(n)` is a length, not an item.
