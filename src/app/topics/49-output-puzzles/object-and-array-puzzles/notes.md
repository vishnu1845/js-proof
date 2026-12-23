## Definition

Here one question solves nearly everything: **is it the same object, or a copy?** `=` never copies an object, and spread copies only the **first level**.

Also know the order of object keys and the [[sparse-array|holes]] in arrays.

## Example

```js run
const original = { name: 'Goku', stats: { hp: 100 } };
const copy = { ...original };

copy.name = 'Gohan';
copy.stats.hp = 1; // same inner object!

console.log(original.name, original.stats.hp);
```

```output
Goku 1
```

## How it works

**What copies, and how deep?**

| Code                                           | Copy?                |
| ---------------------------------------------- | -------------------- |
| `b = a`, a function argument                   | no, the same object  |
| `{ ...a }`, `[...a]`, `Object.assign`, `slice` | only the first level |
| `structuredClone(a)`                           | everything           |

**Keys are always text** (or [[symbol|symbols]]). An object as a key becomes `'[object Object]'`:

```js run
const a = { id: 1 };
const b = { id: 2 };
const store = {};
store[a] = 'first';
store[b] = 'second'; // the same key!

console.log(store[a], Object.keys(store));
```

```output
second ['[object Object]']
```

**The order of keys:** whole numbers first, in ascending order. Then the texts in the order they were added:

```js run
const object = { b: 1, 2: 2, a: 3, 1: 4 };

console.log(Object.keys(object).join());
```

```output
1,2,b,a
```

**`length` is the highest index plus one,** not the number of items:

```js run
const list = [1, 2, 3];
list[5] = 6;
console.log(list.length, list[4], 4 in list);

list.length = 1;
console.log(list);
```

```output
6 undefined false
[1]
```

## Key points

- **`fill([])` puts the same array into every place.** `Array.from({ length: 3 }, () => [])` makes new ones.
- **`const`** doesn't protect the content of an object.
- **`sort`, `reverse`, `splice`** change the original and return it (or the removed items).
- **`delete list[1]`** makes a hole, the length stays.

## Remember

- Same object or copy? How deep?
- Number keys come first.
