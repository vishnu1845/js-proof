## Definition

An **own** property is on the object itself. An **[[enumerable|enumerable]]** property shows up in `for...in` and `Object.keys`.

`for...in` also shows inherited properties, `Object.keys` and spread only own ones. That's why they can give different answers.

## Example

```js run
const base = { inherited: 'from proto' };
const ninja = Object.create(base);
ninja.name = 'Hinata';
Object.defineProperty(ninja, 'secret', { value: 'Byakugan', enumerable: false });
ninja[Symbol('id')] = 1;

const forIn = [];
for (const key in ninja) forIn.push(key);

console.log(forIn);
console.log(Object.keys(ninja));
console.log(Object.getOwnPropertyNames(ninja));
console.log(Reflect.ownKeys(ninja).map(String));
console.log(
  'inherited' in ninja,
  Object.hasOwn(ninja, 'inherited'),
  ninja.propertyIsEnumerable('secret'),
);
```

```output
['name', 'inherited']
['name']
['name', 'secret']
['name', 'secret', 'Symbol(id)']
true false false
```

## How it works

A third detail matters too: is the key a **string or a [[symbol|symbol]]**? Each API, also `Reflect.ownKeys`, picks a different combination.

| API                                  | Own | Inherited      | Non-enumerable | Symbols      |
| ------------------------------------ | --- | -------------- | -------------- | ------------ |
| `for...in`                           | ✓   | ✓ (enumerable) | ✗              | ✗            |
| `Object.keys` / `values` / `entries` | ✓   | ✗              | ✗              | ✗            |
| `JSON.stringify`                     | ✓   | ✗              | ✗              | ✗            |
| `{ ...obj }`, `Object.assign`        | ✓   | ✗              | ✗              | ✓            |
| `Object.getOwnPropertyNames`         | ✓   | ✗              | ✓              | ✗            |
| `Object.getOwnPropertySymbols`       | ✓   | ✗              | ✓              | only symbols |
| `Reflect.ownKeys`                    | ✓   | ✗              | ✓              | ✓            |
| `key in obj`                         | ✓   | ✓              | ✓              | ✓            |
| `Object.hasOwn(obj, key)`            | ✓   | ✗              | ✓              | ✓            |

Why the defaults are the way they are:

- **Built-in methods are non-enumerable,** so `for...in` over `{}` doesn't list `toString`, and over an array it doesn't list `map`.
- **Class methods are non-enumerable** and live on the prototype; **class fields** are own and enumerable. So `Object.keys(instance)` shows only data, and spreading an instance drops its methods.
- **Symbols** are skipped by string-key APIs on purpose: they're for "meta" keys (`Symbol.iterator`) that shouldn't show up as data. Spread does copy them.
- **Adding enumerable properties to a prototype** (an old [[polyfill|polyfill]] mistake) makes them appear in every `for...in` loop, so polyfills use `defineProperty` with `enumerable: false`.

Picking the right one: `Object.keys`/`entries` for data; `Reflect.ownKeys` for "everything this object owns" (cloning, freezing, debugging); `Object.hasOwn` for "is this key mine?"; and `for...in` only when you really want inherited keys too (rare).

## Key points

- **Own vs inherited, enumerable vs hidden, string vs symbol:** each API picks a mix.
- **`Object.keys` family and JSON:** own, enumerable, string keys.
- **`Reflect.ownKeys`:** every own key, hidden and symbol ones included.
- **`for...in`:** also enumerable inherited keys.
- **Class methods are hidden;** class fields are own and enumerable.

## Remember

- Data listing → `Object.keys`. Everything owned → `Reflect.ownKeys`.
- Membership: `in` (anywhere) vs `Object.hasOwn` (mine).
