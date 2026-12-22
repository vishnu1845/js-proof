## Definition

`JSON.parse(JSON.stringify(value))` is an old deep-copy trick. It only works for **plain JSON data**: strings, finite numbers, booleans, `null`, arrays and plain objects. Everything else is **silently changed or dropped** on the way through text, and a few things **throw**. Use `structuredClone` for copying, and JSON for what it's for: sending and storing data.

## Example

```js run
const original = {
  name: 'Sanji',
  skill: undefined,
  cook() {},
  [Symbol('id')]: 3,
  born: new Date('2026-03-02T00:00:00Z'),
  bounty: NaN,
  dishes: new Map([['soup', 1]]),
  favourites: new Set(['Nami']),
  list: [undefined, () => {}, Infinity],
};

const copy = JSON.parse(JSON.stringify(original));
console.log(Object.keys(copy));
console.log(typeof copy.born, copy.bounty, copy.dishes, copy.favourites);
console.log(copy.list);
```

```output
['name', 'born', 'bounty', 'dishes', 'favourites', 'list']
string null {} {}
[null, null, null]
```

## How it works

JSON is a text format with six kinds of values, so anything else has to be converted:

| Value                           | In an object                          | In an array    | Top level                       |
| ------------------------------- | ------------------------------------- | -------------- | ------------------------------- |
| `undefined`, functions, symbols | property **dropped**                  | becomes `null` | `stringify` returns `undefined` |
| `NaN`, `Infinity`, `-Infinity`  | `null`                                | `null`         | `'null'`                        |
| `-0`                            | `0`                                   | `0`            | `'0'`                           |
| `Date`                          | ISO **string** (via `toJSON`)         | string         | string                          |
| `Map`, `Set`, class instances   | `{}` or plain object (prototype lost) | same           | same                            |
| `BigInt`                        | **throws** `TypeError`                | throws         | throws                          |
| circular reference              | **throws** `TypeError`                | throws         | throws                          |

Symbol-keyed and non-[[enumerable|enumerable]] properties are ignored too. Objects can control their output with a `toJSON()` method (that's how `Date` becomes a string).

**When JSON is the right tool:** sending data to a server, saving to `localStorage`, reading config files. Then you restore special types yourself with a **reviver**, the second argument of `JSON.parse`, which can transform each value as it's parsed:

```js run
const saved = JSON.stringify({ name: 'Sanji', born: new Date('2026-03-02T00:00:00Z') });

const loaded = JSON.parse(saved, (key, value) => (key === 'born' ? new Date(value) : value));
console.log(loaded.born instanceof Date, loaded.born.getUTCMonth());
```

```output
true 2
```

**Why people still use the JSON trick:** it's old (works everywhere), and it's fine for data that came from JSON anyway. But `structuredClone` is supported in every modern runtime, keeps Dates, Maps, Sets and cycles, and fails loudly on functions instead of silently dropping them.

## Key points

- **JSON round trips only keep plain JSON data.**
- **Silently lost:** `undefined`, functions, [[symbol|symbols]] (dropped or `null`), `NaN`/`Infinity` (`null`), Map/Set (`{}`), prototypes.
- **Dates become strings;** restore them with a reviver.
- **BigInt and circular references throw** a `TypeError`.
- **Copy with `structuredClone`;** use JSON to send and store.

## Remember

- If it isn't plain JSON data, JSON will change it.
- `JSON.parse(text, reviver)` brings Dates (and other types) back.
