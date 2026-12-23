## Definition

**`find`** returns the first item that passes a test, or `undefined`. **`findIndex`** returns its position, or `-1`.

Both stop at the first match. `findLast` and `findLastIndex` (ES2023) do the same from the end.

## Example

```js run
const logins = [
  { user: 'Kakashi', day: 1 },
  { user: 'Sakura', day: 2 },
  { user: 'Kakashi', day: 5 },
];
const isKakashi = (login) => login.user === 'Kakashi';

console.log(logins.find(isKakashi));
console.log(logins.findLast(isKakashi));
console.log(logins.findIndex(isKakashi), logins.findLastIndex(isKakashi));
console.log(logins.find((l) => l.user === 'Itachi'));
```

```output
{user: 'Kakashi', day: 1}
{user: 'Kakashi', day: 5}
0 2
undefined
```

## How it works

| Method          | Gives you      | Nothing found |
| --------------- | -------------- | ------------- |
| `find`          | the first item | `undefined`   |
| `findIndex`     | its index      | `-1`          |
| `findLast`      | the last item  | `undefined`   |
| `findLastIndex` | its index      | `-1`          |
| `filter`        | all matches    | `[]`          |

**They stop early.** `filter` checks every item, `find` doesn't:

```js run
const list = [1, 2, 3, 4, 5];
let checks = 0;

list.find((n) => {
  checks++;
  return n === 2;
});
console.log('find:', checks);

checks = 0;
list.filter((n) => {
  checks++;
  return n === 2;
});
console.log('filter:', checks);
```

```output
find: 2
filter: 5
```

**"Not found" needs a check.** Reading a property of `undefined` throws, so use `?.` or test it first:

```js run
const users = [{ id: 1, name: 'Mikasa' }];

const user = users.find((u) => u.id === 7);
console.log(user?.name ?? 'Guest');

const index = users.findIndex((u) => u.id === 7);
console.log(index, index === -1 ? 'not found' : 'found');
```

```output
Guest
-1 not found
```

**The found item is the real one, not a copy.** Change it, and the array sees the change:

```js run
const crew = [{ name: 'Usopp', bounty: 30 }];

const usopp = crew.find((member) => member.name === 'Usopp');
usopp.bounty = 500;

console.log(crew);
```

```output
[{name: 'Usopp', bounty: 500}]
```

## Key points

- **`find` for objects, `includes`/`indexOf` for simple values** (Topic 23).
- **Check `-1` before you use an index:** `splice(-1, 1)` removes the **last** item.
- **A found `0`, `''` or `false`** is [[falsy|falsy]]. Test with `!== undefined`, or use `some`.
- **`findLast`** saves you from `[...list].reverse().find(…)`.

## Remember

- `find` gives the item or `undefined`; `findIndex` gives the index or `-1`.
- `find` stops at the first match, `filter` never stops.
