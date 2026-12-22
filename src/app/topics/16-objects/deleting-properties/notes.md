## Definition

`delete obj.key` removes an **own** property from an object and returns `true` (it also returns `true` if the property didn't exist). It can't delete properties that are non-configurable (frozen objects, many built-ins): that returns `false` in sloppy code and throws a `TypeError` in strict code. It never deletes variables, and on arrays it leaves a **hole** instead of shifting items.

## Example

```js run
const ninja = { name: 'Neji', clan: 'Hyuga', seal: 'caged bird' };

console.log(delete ninja.seal, ninja); // removed
console.log(delete ninja.missing); // true, even though nothing was there
console.log('seal' in ninja);

const team = ['Neji', 'Lee', 'Tenten'];
delete team[1];
console.log(team, team.length); // a hole; the length stays 3
```

```output
true {name: 'Neji', clan: 'Hyuga'}
true
false
['Neji', empty, 'Tenten'] 3
```

## How it works

**Delete vs `undefined`:** `obj.key = undefined` keeps the key (`in` is still `true`, `Object.keys` still lists it, `JSON.stringify` skips it); `delete` removes it completely.

**The traps:**

- **Arrays:** `delete arr[i]` leaves a hole and doesn't change `length`. Use `splice(i, 1)`, `toSpliced(i, 1)` or `filter`.
- **Only [[own-property|own properties]]:** deleting an inherited property does nothing (the prototype keeps it).
- **Non-configurable properties:** `delete Object.prototype` or deleting from a frozen object fails, with a `TypeError` in strict code (modules, classes).
- **Variables:** `delete x` on a declared variable doesn't work (and is a `SyntaxError` in strict code).
- **Performance:** engines optimise objects by their "shape"; deleting properties in hot code can make them slower. Usually irrelevant, but it's one reason immutable updates prefer creating a new object.

**Removing keys immutably** (without touching the original) uses rest destructuring (ES2018), covered fully in Topic 18:

```js run
const ninja = { name: 'Neji', clan: 'Hyuga', seal: 'caged bird' };
const { seal, ...free } = ninja; // everything except seal

console.log(free, ninja.seal);
```

```output
{name: 'Neji', clan: 'Hyuga'} caged bird
```

## Key points

- **`delete obj.key`** removes an own property; returns `true` even if it was missing.
- **Non-configurable properties** can't be deleted (`TypeError` in strict code).
- **Arrays:** `delete` leaves holes; use `splice`, `toSpliced` or `filter`.
- **Setting `undefined` keeps the key;** `delete` removes it.
- **Immutable removal:** `const { key, ...rest } = obj`.

## Remember

- `delete` is for object keys, not array items or variables.
- To drop a key without mutating, destructure it out.
