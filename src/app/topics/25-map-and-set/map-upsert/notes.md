## Definition

**`getOrInsert(key, value)`** gives you the value of a key, and adds your default first if the key is missing.

It came with ES2026, for `Map` and `WeakMap`. **`getOrInsertComputed(key, fn)`** does the same, but calls a function to make the default, only when it's needed.

## Example

```js run
const heroes = [
  { name: 'Goku', team: 'Z' },
  { name: 'Luffy', team: 'Straw Hat' },
  { name: 'Gohan', team: 'Z' },
];
const byTeam = new Map();

for (const hero of heroes) {
  byTeam.getOrInsert(hero.team, []).push(hero.name);
}

console.log(byTeam.get('Z'));
console.log(byTeam.size);
```

```output
['Goku', 'Gohan']
2
```

## How it works

Before ES2026 you had to write "check, create, then use" yourself:

```js run
const byTeam = new Map();

function add(team, name) {
  if (!byTeam.has(team)) byTeam.set(team, []);
  byTeam.get(team).push(name);
}
add('Z', 'Goku');
add('Z', 'Gohan');

console.log(byTeam.get('Z'));
```

```output
['Goku', 'Gohan']
```

This check-create-use pattern is often called an "upsert": update or insert.

**Use the computed version when the default costs something.** The function runs only if the key is missing, and it gets the key:

```js run
const cache = new Map();
const load = (id) => {
  console.log('loading', id);
  return { id };
};

cache.getOrInsertComputed(7, load);
cache.getOrInsertComputed(7, load); // already there: load doesn't run

cache.getOrInsert(7, load(7)); // load runs first, for nothing
```

```output
loading 7
loading 7
```

**It checks if the key exists, not if the value is [[truthy|truthy]].** So `0`, `''` and even `undefined` count as "already there":

```js run
const stock = new Map([['kunai', 0]]);

console.log(stock.getOrInsert('kunai', 10)); // keeps the 0
console.log(stock.get('kunai') || 10); // the old trick gets it wrong
```

```output
0
10
```

**Counting** still needs a `set`, because a number can't be changed in place:

```js run
const count = new Map();

for (const letter of 'banana') {
  count.set(letter, (count.get(letter) ?? 0) + 1);
}
console.log([...count]);
```

```output
[['b', 1], ['a', 3], ['n', 2]]
```

## Key points

- **Best with arrays, Sets and Maps as values:** get the group and add to it in one line.
- **`getOrInsert`** for cheap defaults like `[]`, **`getOrInsertComputed`** for expensive ones.
- **New:** all major browsers have it since February 2026. For older ones use the `has` + `set` version.
- **Only for `Map` and `WeakMap`.** For objects there is `obj[key] ??= []`.
- **Grouping a whole list?** `Map.groupBy(list, fn)` is shorter (Topic 24).

## Remember

- `map.getOrInsert(key, []).push(item)` replaces the `if (!map.has(key))` lines.
- It asks "is the key there?", not "is the value truthy?".
