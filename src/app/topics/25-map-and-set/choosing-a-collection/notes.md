## Definition

Use an **array** for an ordered list, an **object** for fixed fields, a **`Map`** to look things up by key, and a **`Set`** for unique values.

`WeakMap` and `WeakSet` are for extra data about objects that you don't want to keep alive.

## Example

```js run
const crew = ['Luffy', 'Zoro', 'Nami']; // ordered list
const captain = { name: 'Luffy', age: 19 }; // fixed fields
const bounty = new Map([['Luffy', 3000]]); // look up by key
const visited = new Set(['Wano']); // unique values

console.log(crew[0], captain.name, bounty.get('Luffy'), visited.has('Wano'));
```

```output
Luffy Luffy 3000 true
```

## How it works

Ask these questions, in this order:

| Question                                                | Yes →     |
| ------------------------------------------------------- | --------- |
| Do I know all the field names while writing the code?   | object    |
| Do I look things up by an id or a key?                  | `Map`     |
| Do I only ask "is it in there?", or need unique values? | `Set`     |
| Is the key an object, and it should be free to go?      | `WeakMap` |
| Is it simply a list?                                    | array     |

**Speed for big lists:**

|                   | array                    | `Set` / `Map`         |
| ----------------- | ------------------------ | --------------------- |
| Is it inside?     | O(n): `includes`, `find` | O(1): `has`, `get`    |
| Add at the end    | O(1): `push`             | O(1): `add`, `set`    |
| Delete one value  | O(n): `splice`           | O(1): `delete`        |
| Get item number 5 | O(1): `list[5]`          | not possible directly |

O(1) here means "about the same time, no matter how big it is".

**Build a `Map` once, then look up many times.** `find` inside a loop reads the list again and again. This is one of the most useful speed fixes in real apps:

```js run
const users = [
  { id: 1, name: 'Tanjiro' },
  { id: 2, name: 'Nezuko' },
];
const orders = [
  { userId: 2, total: 500 },
  { userId: 1, total: 300 },
];

const userById = new Map(users.map((user) => [user.id, user]));
const rows = orders.map((o) => `${userById.get(o.userId).name}: ₹${o.total}`);

console.log(rows);
```

```output
['Nezuko: ₹500', 'Tanjiro: ₹300']
```

**Change between them** when you need to. `Map` and `Set` are easy to turn into arrays:

```js run
const map = new Map([
  ['a', 1],
  ['b', 2],
]);

console.log([...map]);
console.log(Object.fromEntries(map));
console.log([...new Set([1, 1, 2])]);
```

```output
[['a', 1], ['b', 2]]
{a: 1, b: 2}
[1, 2]
```

## Key points

- **Start with arrays and objects.** Take a `Map` or `Set` when you look things up, count, or need unique values.
- **Data for an API:** arrays and objects, because JSON doesn't know `Map` and `Set`.
- **Keys from users** (names, words, search terms): a `Map` is safer than an object, because `toString` or `__proto__` are normal keys there.
- **Small lists:** speed doesn't matter. Pick what is easiest to read.
- **Say the reason in an interview:** "I use a Map, so each lookup is O(1) and the whole thing is O(n)."

## Remember

- List → array, fields → object, lookup → `Map`, unique → `Set`.
- `find` inside a loop? Build a `Map` first.
