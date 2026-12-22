## Definition

**Spread** (`...`) expands one value into many: the items of a list, or the properties of an object.

In **array literals and function calls** (ES2015) it spreads any **iterable** into separate items or arguments: `[...a, ...b]`, `Math.max(...nums)`. In **object literals** (ES2018) it copies an object's **own [[enumerable|enumerable]] properties** into the new object: `{ ...defaults, ...options }`, where **later properties win**.

## Example

```js run
const saiyans = ['Goku', 'Vegeta'];
const humans = ['Krillin', 'Yamcha'];

const team = [...saiyans, 'Piccolo', ...humans];
const letters = [...'Kai'];
const strongest = Math.max(...[9001, 18000, 8000]);

const defaults = { theme: 'light', volume: 5, subtitles: false };
const settings = { ...defaults, volume: 9, subtitles: true };

console.log(team.length, letters, strongest);
console.log(settings);
```

```output
5 ['K', 'a', 'i'] 18000
{theme: 'light', volume: 9, subtitles: true}
```

## How it works

**Array and call spread use the iteration protocol** (Topic 26): strings, Sets, Maps, `arguments`, NodeLists and generators all spread. A plain object is **not** iterable, so `[...{}]` throws a `TypeError`. `[...new Set(list)]` is the classic one-line de-duplication.

**Object spread copies own enumerable properties**, in order. It doesn't need an iterable, so it accepts anything: `{ ...null }`, `{ ...undefined }` and `{ ...false }` simply add nothing. That makes **conditional properties** neat: `{ ...base, ...(isAdmin && { role: 'admin' }) }`.

**Order decides who wins.** Spread first, then override, for "defaults + changes"; put the spread **last** to let incoming data override your values:

```js run
const incoming = { name: 'Goku', power: 1 };

const a = { power: 9000, ...incoming }; // incoming wins
const b = { ...incoming, power: 9000 }; // 9000 wins

console.log(a.power, b.power, Object.keys(a));
```

```output
1 9000 ['power', 'name']
```

Keys keep the position of their **first** appearance; only the value is replaced (that's why `power` stays first in `a`).

Things to know:

- **Spread is a [[shallow-copy|shallow copy]]** (Topic 17): nested objects are shared.
- **Getters are run** and their values copied; the prototype is not copied, so `{ ...instance }` is a plain object.
- **Object spread defines properties** on the new object; `Object.assign` uses setters on its target.
- **Huge arrays in calls:** `Math.max(...hugeArray)` can throw a `RangeError` (engines limit the argument count). Use `reduce` or a loop for very large data.
- **Spread vs rest:** the same `...`. Spread **expands** (on the right side, in calls and literals); rest **collects** (in patterns and parameters, lesson 6).

## Key points

- **Arrays and calls:** spread any iterable (`[...set]`, `f(...args)`).
- **Objects:** copies own enumerable properties (ES2018); later keys win.
- **`{ ...null }` is fine;** `[...null]` and `[...{}]` throw.
- **Shallow:** nested objects are shared.
- **Very large arrays** in a call can hit the argument limit.

## Remember

- `{ ...defaults, ...options }`: the right-most value wins.
- Spread expands; rest collects.
