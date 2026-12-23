## Definition

**`sort`** puts the items of an array in order and changes the original array. Without a compare function, it sorts them as **text**.

That's why `[10, 1, 2].sort()` gives `[1, 10, 2]`. For numbers, pass a compare function: `(a, b) => a - b`.

## Example

```js run
const scores = [10, 1, 5, 2];

console.log(scores.sort()); // as text: '10' comes before '2'
console.log(scores.sort((a, b) => a - b)); // small to big
console.log(scores.sort((a, b) => b - a)); // big to small
```

```output
[1, 10, 2, 5]
[1, 2, 5, 10]
[10, 5, 2, 1]
```

## How it works

The compare function gets two items and returns a number:

| Returns  | Meaning                 |
| -------- | ----------------------- |
| negative | `a` comes first         |
| positive | `b` comes first         |
| `0`      | equal: keep their order |

So `a - b` is small to big: for 1 and 5 it gives `-4`, and 1 goes first.

**It changes the original and returns the same array.** That's a real bug in app state. Use `toSorted` (ES2023) or copy first:

```js run
const original = [3, 1, 2];
const sorted = original.sort((a, b) => a - b);
console.log(sorted === original, original);

const safe = [3, 1, 2];
console.log(
  safe.toSorted((a, b) => a - b),
  safe,
);
```

```output
true [1, 2, 3]
[1, 2, 3] [3, 1, 2]
```

**Text:** use `localeCompare`. A plain `sort()` puts all capital letters A–Z before the small ones:

```js run
const names = ['zoro', 'Nami', 'Émile', 'luffy'];

console.log(names.toSorted());
console.log(names.toSorted((a, b) => a.localeCompare(b, 'en')));
```

```output
['Nami', 'luffy', 'zoro', 'Émile']
['Émile', 'luffy', 'Nami', 'zoro']
```

**By two things:** `||` moves on to the next rule when the first one gives `0`:

```js run
const players = [
  { name: 'Sasuke', score: 80 },
  { name: 'Naruto', score: 95 },
  { name: 'Lee', score: 80 },
];
players.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'en'));

console.log(players.map((p) => `${p.name} ${p.score}`));
```

```output
['Naruto 95', 'Lee 80', 'Sasuke 80']
```

**Sorting is stable** (guaranteed since ES2019): items that compare as equal keep their order. And `undefined` always goes to the end, without asking your compare function:

```js run
const cards = [
  { suit: 'B', n: 2 },
  { suit: 'A', n: 1 },
  { suit: 'C', n: 1 },
];
console.log(cards.toSorted((a, b) => a.n - b.n).map((c) => c.suit));
console.log([3, undefined, 1].sort((a, b) => b - a));
```

```output
['A', 'C', 'B']
[3, 1, undefined]
```

## Key points

- **Default order is text:** compared by [[utf-16|UTF-16]] code units, also for numbers.
- **Numbers:** `(a, b) => a - b`. **Dates** work the same way.
- **Never return a boolean:** `(a, b) => a > b` gives `true` or `false`, so it can never say "a comes first".
- **Changes the array.** Use `toSorted` for state and for arguments.
- **Shuffling with `sort(() => Math.random() - 0.5)` is wrong:** the rules must stay the same during one sort.

## Remember

- Always pass a compare function for numbers.
- `sort` changes the array, `toSorted` makes a new one.
