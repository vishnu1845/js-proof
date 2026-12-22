## Definition

A **symbol** (ES2015) is a [[primitive|primitive]] value that is guaranteed to be **unique**. `Symbol('id')` creates a new one every time; the text is only a description for debugging. Symbols are mostly used as **property keys** that can never clash with other keys, and that ordinary loops, `Object.keys` and `JSON.stringify` skip.

## Example

```js run
const a = Symbol('id');
const b = Symbol('id');

console.log(a === b); // same description, different symbols
console.log(typeof a);
console.log(a.description);
```

```output
false
symbol
id
```

## How it works

Use a symbol as a key with square brackets. Only code that has the symbol can read the property, and it stays out of the way of normal property listing:

```js run
const ID = Symbol('id');
const ninja = { name: 'Kakashi', [ID]: 7 };

console.log(ninja[ID]);
console.log(Object.keys(ninja));
console.log(JSON.stringify(ninja));
```

```output
7
['name']
{"name":"Kakashi"}
```

That makes symbols good for attaching extra data to objects you don't own, without breaking code that loops over their keys. The property isn't secret, though: `Object.getOwnPropertySymbols(ninja)` lists it.

`Symbol.for('key')` is different: it looks the symbol up in a **global registry**, so the same key always gives back the same symbol, even across files and iframes:

```js run
console.log(Symbol.for('app.theme') === Symbol.for('app.theme'));
console.log(Symbol('app.theme') === Symbol('app.theme'));
```

```output
true
false
```

JavaScript also has built-in **well-known symbols** that let your objects plug into the language. The most common is `Symbol.iterator`, which makes an object work with `for...of` (Topic 22 and Topic 26).

## Key points

- **Unique:** every `Symbol()` call creates a new value; the description is just a label.
- **Property keys that never clash:** `obj[ID]`, written `{ [ID]: value }` in a literal.
- **Skipped by** `for...in`, `Object.keys`, `Object.entries` and `JSON.stringify`.
- **Not private:** `Object.getOwnPropertySymbols` and `Reflect.ownKeys` still find them. Use `#private` fields or [[closure|closures]] for privacy.
- **`Symbol.for(key)`** shares one symbol per key across the whole program.
- **Well-known symbols** (`Symbol.iterator`, `Symbol.toPrimitive`…) customise how the language treats your objects.
- **No `new`:** `new Symbol()` throws a `TypeError`.

## Remember

- A symbol is a unique primitive, mainly used as a property key that can't clash.
- `Symbol('x') !== Symbol('x')`, but `Symbol.for('x') === Symbol.for('x')`.
