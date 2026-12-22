## Definition

Object properties have a **defined order**, and every built-in that lists keys (`Object.keys`, `Object.entries`, `for...in`, `JSON.stringify`, spread) follows it: first **integer-like keys** (`'0'`, `'2'`, `'10'`) in **ascending numeric** order, then **other string keys** in the order they were **added**, then **[[symbol|symbol]] keys** in the order they were added (only `Reflect.ownKeys` and `Object.getOwnPropertySymbols` show those).

## Example

```js run
const obj = { b: 'b', 2: 'two', a: 'a', 1: 'one' };
console.log(Object.keys(obj));

obj.z = 'z';
obj[0] = 'zero';
console.log(Object.keys(obj));
console.log(JSON.stringify(obj));
```

```output
['1', '2', 'b', 'a']
['0', '1', '2', 'b', 'a', 'z']
{"0":"zero","1":"one","2":"two","b":"b","a":"a","z":"z"}
```

## How it works

"Integer-like" means a string that is exactly the canonical form of a whole number from 0 up to 2³² − 2 (the array-index range): `'0'`, `'7'`, `'42'`. These are **not** integer-like, so they keep insertion order with the other strings:

- `'01'` (leading zero), `'-1'` (negative), `'1.5'` (decimal), `'1e3'`, and anything with letters.

```js run
const keys = { 10: 'a', '01': 'b', '-1': 'c', 2: 'd', 1.5: 'e', x: 'f' };
console.log(Object.keys(keys));

const sym = Symbol('secret');
const mixed = { [sym]: 1, b: 2, 1: 3 };
console.log(Reflect.ownKeys(mixed).map(String));
```

```output
['2', '10', '01', '-1', '1.5', 'x']
['1', 'b', 'Symbol(secret)']
```

Why this matters in practice:

- **Numeric IDs as object keys get re-sorted.** If an API gives you items in a specific order and you index them by numeric ID in an object, iterating the object gives ID order, not the original order. Use an array or a **`Map`** (Topic 25), which always keeps insertion order for every key type.
- **Don't rely on order for meaning** in data you send around; JSON consumers in other languages may not keep it.
- **Re-adding a key** after deleting it moves it to the end (of its group); changing a value doesn't.

## Key points

- **Order: integer-like keys ascending, then strings by insertion, then symbols by insertion.**
- **Integer-like = canonical array index:** `'01'`, `'-1'`, `'1.5'` aren't.
- **`Object.keys`, `entries`, `for...in`, `JSON.stringify` all follow it.**
- **Numeric-ID keys lose your order;** use a `Map` or an array.
- **Symbols only appear in `Reflect.ownKeys`** and `getOwnPropertySymbols`.

## Remember

- Numbers first (sorted), then strings (as added), then symbols.
- Need insertion order for numeric keys? Use a `Map`.
