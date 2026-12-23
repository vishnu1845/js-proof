## Definition

**Iterator helpers** are methods like `map`, `filter`, `take` and `drop` directly on iterators. They work lazily, one value at a time, without making arrays in between.

They came with ES2025.

## Example

```js run
const names = new Set(['Naruto', 'Sasuke', 'Sakura', 'Kakashi']);

const result = names
  .values()
  .filter((name) => name.startsWith('S'))
  .map((name) => name.toUpperCase())
  .toArray();

console.log(result);
```

```output
['SASUKE', 'SAKURA']
```

## How it works

Start with an iterator: `list.values()`, `map.entries()`, a generator, or `Iterator.from(anything)`.

| Method                                       | Gives you                      |
| -------------------------------------------- | ------------------------------ |
| `map`, `filter`, `flatMap`                   | a new lazy iterator            |
| `take(n)`                                    | the first `n` values           |
| `drop(n)`                                    | everything after the first `n` |
| `some`, `every`, `find`, `reduce`, `forEach` | a result, like in arrays       |
| `toArray()`                                  | a real array                   |

**Lazy: nothing happens until you ask.** And each value goes through the whole chain before the next one starts:

```js run
const chain = [1, 2, 3]
  .values()
  .map((n) => {
    console.log('map', n);
    return n * 10;
  })
  .filter((n) => n > 10);

console.log('nothing yet');
console.log(chain.next().value);
```

```output
nothing yet
map 1
map 2
20
```

**Paging is one line:** skip some, take some.

```js run
const items = Array.from({ length: 50 }, (_, i) => `item ${i + 1}`);
const page = (n, size) =>
  items
    .values()
    .drop((n - 1) * size)
    .take(size)
    .toArray();

console.log(page(3, 4));
```

```output
['item 9', 'item 10', 'item 11', 'item 12']
```

**Maps finally get `map` and `filter`** without a detour through an array:

```js run
const prices = new Map([
  ['ramen', 120],
  ['katana', 4500],
]);
const cheap = new Map(prices.entries().filter(([, price]) => price < 1000));

console.log([...cheap]);
```

```output
[['ramen', 120]]
```

## Key points

- **No `sort`, no `length`, no index access.** For those you need all values: `toArray()` first.
- **Used up after one pass,** like every iterator.
- **For small arrays** the normal array methods are fine and often faster.
- **Best for** big data, endless sequences, and when you stop early.
- **`Iterator.from(x)`** turns an iterable, or an object with only `next()`, into a full iterator.

## Remember

- `.values()` first, `.toArray()` last.
- One value at a time, only when asked.
