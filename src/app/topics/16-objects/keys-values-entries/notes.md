## Definition

`Object.keys(obj)`, `Object.values(obj)` and `Object.entries(obj)` (ES2017) return **arrays** of an object's **own enumerable string-keyed** properties: the keys, the values, or `[key, value]` pairs. `Object.fromEntries(pairs)` (ES2019) does the reverse, building an object from pairs. Together they let you use array methods (`map`, `filter`, `reduce`, `sort`) on objects.

## Example

```js run
const scores = { Naruto: 70, Sasuke: 95, Sakura: 88 };

console.log(Object.keys(scores));
console.log(Object.values(scores));
console.log(Object.entries(scores));

for (const [name, score] of Object.entries(scores)) {
  if (score > 80) console.log(`${name}: ${score}`);
}
```

```output
['Naruto', 'Sasuke', 'Sakura']
[70, 95, 88]
[['Naruto', 70], ['Sasuke', 95], ['Sakura', 88]]
Sasuke: 95
Sakura: 88
```

## How it works

The **entries → array methods → fromEntries** pattern transforms objects the way `map` and `filter` transform arrays:

```js run
const scores = { Naruto: 70, Sasuke: 95, Sakura: 88 };

const curved = Object.fromEntries(Object.entries(scores).map(([name, s]) => [name, s + 5]));
const passing = Object.fromEntries(Object.entries(scores).filter(([, s]) => s >= 80));
const total = Object.values(scores).reduce((sum, s) => sum + s, 0);

console.log(curved, passing, total);
```

```output
{Naruto: 75, Sasuke: 100, Sakura: 93} {Sasuke: 95, Sakura: 88} 253
```

`Object.fromEntries` accepts **any iterable** of pairs, so it also converts a `Map` to an object (`Object.fromEntries(map)`) and `URLSearchParams` to an object. The reverse, `new Map(Object.entries(obj))`, turns an object into a `Map`.

What they include and skip:

- **Own** properties only (not inherited), unlike `for...in`.
- **Enumerable** ones only (not those defined as non-enumerable, like array `length` or class methods).
- **String keys only:** [[symbol|symbol]] keys are skipped (use `Reflect.ownKeys`).
- **Order** follows the property-order rules (lesson 5).

They return **new arrays** each call (a snapshot), so changing the object afterwards doesn't affect an array you already have. With strings and arrays they work on indexes: `Object.entries('ab')` is `[['0', 'a'], ['1', 'b']]`.

## Key points

- **`keys` / `values` / `entries`:** arrays of own enumerable string-keyed properties.
- **`fromEntries`:** pairs (any iterable, incl. `Map`) → object.
- **entries → `map`/`filter` → fromEntries** transforms objects.
- **Skips inherited, non-enumerable and symbol keys.**
- **A snapshot:** later changes to the object aren't reflected.

## Remember

- Need array methods on an object? Go through `Object.entries` and back with `Object.fromEntries`.
- `for (const [key, value] of Object.entries(obj))` is the clean object loop.
