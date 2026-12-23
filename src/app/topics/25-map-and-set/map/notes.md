## Definition

A **`Map`** is a collection of key-value pairs where a key can be of any type.

It keeps the order in which you added the entries and knows its `size`. A plain object can use only strings and [[symbol|symbols]] as keys.

## Example

```js run
const scores = new Map([
  ['Naruto', 90],
  ['Sasuke', 95],
]);

scores.set('Sakura', 85);
scores.set('Naruto', 99); // same key: the value is replaced

console.log(scores.get('Naruto'), scores.size);
console.log(scores.has('Kakashi'), scores.get('Kakashi'));
scores.delete('Sasuke');
console.log([...scores.keys()]);
```

```output
99 3
false undefined
['Naruto', 'Sakura']
```

## How it works

The five things you need: `set(key, value)`, `get(key)`, `has(key)`, `delete(key)` and `size`. `clear()` removes everything.

**Any key works, and keys are not converted.** An object turns every key into text, a `Map` doesn't:

```js run
const goku = { name: 'Goku' };
const vegeta = { name: 'Vegeta' };

const object = {};
object[goku] = 1;
object[vegeta] = 2; // the same key again: '[object Object]'
console.log(object);

const map = new Map();
map.set(goku, 1).set(vegeta, 2);
console.log(map.get(goku), map.get(vegeta), map.size);
console.log(map.get({ name: 'Goku' })); // another object, so not found
```

```output
{'[object Object]': 2}
1 2 2
undefined
```

Object keys are compared [[reference|by reference]], so you need the same object to find the value again.

**Loop with `for...of`.** Each entry is a `[key, value]` pair, in the order you added them:

```js run
const prices = new Map([
  ['ramen', 120],
  ['dango', 40],
]);

for (const [name, price] of prices) {
  console.log(`${name}: ₹${price}`);
}
console.log([...prices.values()]);
console.log([...prices].toSorted((a, b) => a[1] - b[1]));
```

```output
ramen: ₹120
dango: ₹40
[120, 40]
[['dango', 40], ['ramen', 120]]
```

**Convert to an object and back** with `Object.fromEntries` and `Object.entries`. You need that for JSON, because `JSON.stringify` sees no entries in a `Map`:

```js run
const settings = new Map([['theme', 'dark']]);

console.log(JSON.stringify(settings));
console.log(JSON.stringify(Object.fromEntries(settings)));
console.log(new Map(Object.entries({ theme: 'light' })).get('theme'));
```

```output
{}
{"theme":"dark"}
light
```

## Map or object?

|                | `Map`                 | Plain object                       |
| -------------- | --------------------- | ---------------------------------- |
| Keys           | any type              | strings and symbols                |
| Order          | as added              | whole numbers first, then as added |
| Size           | `map.size`            | `Object.keys(obj).length`          |
| Loop           | `for...of` directly   | through `Object.entries`           |
| Inherited keys | none                  | `toString` and others              |
| JSON           | convert it first      | works directly                     |
| Best for       | keys that come and go | a fixed set of known fields        |

## Key points

- **Use `set` and `get`.** `map.score = 1` or `map['score']` makes a normal property, not an entry: `size` stays `0`.
- **`get` gives `undefined`** for a missing key. If `undefined` can be a real value, ask `has`.
- **`NaN` works as a key.** Keys are compared with [[same-value-zero|SameValueZero]].
- **`map.forEach((value, key) => …)`:** the value comes first.
- **Counting, caching, looking up by id:** that's what a `Map` is made for.

## Remember

- `Map`: any key, in order, with `size`.
- Fixed fields → object. Keys that come and go → `Map`.
