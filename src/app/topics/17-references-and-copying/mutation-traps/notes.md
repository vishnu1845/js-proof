## Definition

A **mutation trap** is a bug where code changes an object that **other code also holds a reference to**, so the change shows up somewhere unexpected. Common sources: shared default objects, arrays filled with the same object, mutating function arguments, and sorting or reversing an array someone else is still using.

## Example

```js run
const grid = Array(3).fill([]); // ONE array, referenced three times
grid[0].push('Zoro');
console.log(grid);

const fixed = Array.from({ length: 3 }, () => []); // a new array per row
fixed[0].push('Zoro');
console.log(fixed);
```

```output
[['Zoro'], ['Zoro'], ['Zoro']]
[['Zoro'], [], []]
```

## How it works

`fill(value)` puts the **same** value in every slot; when the value is an object, every slot is a reference to one object. `Array.from({ length }, () => [])` calls the function once per slot, so each row is new.

The other traps follow the same pattern: one object, several references.

```js run
const DEFAULTS = { crew: [] };

function makeShip(name) {
  const ship = Object.assign({ name }, DEFAULTS); // copies the reference to crew
  return ship;
}

const sunny = makeShip('Sunny');
const merry = makeShip('Merry');
sunny.crew.push('Luffy');
console.log(merry.crew, DEFAULTS.crew);
```

```output
['Luffy'] ['Luffy']
```

Where it bites, and the fix:

- **Shared defaults:** a nested array or object in a defaults object is shared by every copy. Create defaults with a function (`() => ({ crew: [] })`) or [[deep-copy|deep copy]] them.
- **`fill` / repeated objects:** use `Array.from({ length }, () => …)`.
- **Mutating arguments:** `function addTag(user, tag) { user.tags.push(tag) }` changes the caller's data. Return a new object instead (Topic 14, Immutability).
- **In-place array methods:** `sort`, `reverse`, `splice` change the array. Use `toSorted`, `toReversed`, `toSpliced` (ES2023) on data you don't own.
- **Caching and [[memoization|memoization]]:** returning a cached object lets callers mutate your cache; return a copy or freeze it.
- **Framework state** (Angular signals, React): updates are detected by **new references**. Mutating in place keeps the same reference, so the UI may not update.

## Key points

- **Every mutation is visible through every reference** to that object.
- **`Array(n).fill({})` / `fill([])`** shares one object; use `Array.from`.
- **Shared nested defaults** leak between copies; make them with a function.
- **Don't mutate data you were given;** return a new version.
- **Prefer `toSorted` / `toReversed`** over `sort` / `reverse` on others' arrays.

## Remember

- One object, many names: change it once, everyone sees it.
- New rows, new defaults, new versions: create them per use.
