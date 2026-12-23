## Definition

**ES2027** comes in June 2027. Already finished for it: **`Temporal`** (dates done right), **`using`**, and more iterator methods: **`Iterator.zip`**, **`chunks`**, **`windows`**, `join` and `includes`.

## Example

```js
const names = ['Goku', 'Vegeta', 'Gohan'];
const powers = [9001, 8500, 2800];

for (const [name, power] of Iterator.zip([names, powers])) {
  console.log(name, power);
}

[1, 2, 3, 4, 5].values().chunks(2).toArray(); // [[1, 2], [3, 4], [5]]
[1, 2, 3, 4].values().windows(2).toArray(); // [[1, 2], [2, 3], [3, 4]]
```

## How it works

| New                                                | What it does                               |
| -------------------------------------------------- | ------------------------------------------ |
| `Temporal`                                         | the new API for dates and times (Topic 28) |
| `using`, `await using`                             | automatic cleanup                          |
| `Iterator.zip([a, b])`                             | first with first, second with second, …    |
| `Iterator.zipKeyed({ a, b })`                      | the same, but gives objects                |
| `iterator.chunks(n)`                               | packets of `n`                             |
| `iterator.windows(n)`                              | a window that moves on by one              |
| `iterator.join(', ')`, `iterator.includes(x)`      | like the array methods                     |
| `import text from './a.txt' with { type: 'text' }` | text files as modules                      |

(As of December 2026. Other proposals can still be finished before the edition closes.)

**You don't have to wait.** A generator does the same today:

```js run
function* zip(...lists) {
  const length = Math.min(...lists.map((list) => list.length));
  for (let i = 0; i < length; i++) yield lists.map((list) => list[i]);
}

for (const [name, power] of zip(['Goku', 'Vegeta', 'Gohan'], [9001, 8500])) {
  console.log(name, power);
}
```

```output
Goku 9001
Vegeta 8500
```

By default the shortest list decides, here as well as in `Iterator.zip`.

**What are windows good for?** To compare neighbors, for example for a trend:

```js run
function* windows(list, size) {
  for (let i = 0; i + size <= list.length; i++) yield list.slice(i, i + size);
}

const temperatures = [21, 24, 23, 28];
console.log([...windows(temperatures, 2)].map(([a, b]) => b - a));
```

```output
[3, -1, 5]
```

## Key points

- **"Finished" isn't "in every browser".** Check MDN before you use it without a build step.
- **Stage 4 needs two real implementations.** So usually at least two browsers have it at that moment, or will have it very soon.
- **`chunks` and `windows` are methods of iterators,** so for an array write `list.values().chunks(2)`.

## Remember

- ES2027: `Temporal`, `using`, `zip`, `chunks`, `windows`.
