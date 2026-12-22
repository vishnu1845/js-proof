## Definition

Two **symbols** are never equal, even with the same description. That makes them safe property keys.

The exception is `Symbol.for(key)`: it gives the same shared [[symbol|symbol]] for the same key.

## Example

```js run
const id = Symbol('id');
const otherId = Symbol('id'); // same description, different symbol

const titan = { name: 'Eren', [id]: 104 };
titan[otherId] = 'another value, no clash';

console.log(typeof id, id === otherId, id.description);
console.log(titan[id], Object.keys(titan), JSON.stringify(titan));
console.log(Object.getOwnPropertySymbols(titan).length);

console.log(Symbol.for('scout') === Symbol.for('scout'), Symbol.keyFor(Symbol.for('scout')));
```

```output
symbol false id
104 ['name'] {"name":"Eren"}
2
true scout
```

## How it works

Two symbols are different even with the same description, and symbol keys stay out of normal key listings. `Symbol.for(key)` is the exception: it returns a **shared** symbol from a global registry, the same one everywhere for the same key.

**Unique keys without collisions.** Two libraries can both attach "id" data to the same object using their own symbols, and neither can overwrite the other by accident. That's how the language itself adds hooks to objects (`Symbol.iterator`, lesson 2) without breaking code that already uses string keys like `"iterator"`.

**Hidden, but not private.** Symbol keys are skipped by `Object.keys`, `for...in` and `JSON.stringify`, so they don't show up as data. But `Object.getOwnPropertySymbols` and `Reflect.ownKeys` list them, and spread and `Object.assign` copy them. For real privacy use `#private` fields (Topic 21).

**Symbols don't convert to strings by themselves:**

```js run
const sym = Symbol('levi');

console.log(String(sym), sym.toString(), sym.description); // explicit is fine
try {
  console.log(`${sym}`); // implicit conversion
} catch (error) {
  console.log(error.name);
}
```

```output
Symbol(levi) Symbol(levi) levi
TypeError
```

That's deliberate: silently turning a key into the string `"Symbol(levi)"` would hide bugs.

More rules:

- **`new Symbol()` is a `TypeError`:** symbols are primitives, created by calling `Symbol()`.
- **`Symbol.for(key)`** finds or creates a symbol in the **global registry**, shared across modules and even iframes; `Symbol.keyFor(sym)` returns its key (or `undefined` for non-registered symbols).
- **`description`** (ES2019) is a read-only label for debugging; it doesn't affect identity.
- **Non-registered symbols can be `WeakMap` keys** (ES2023), since they're unique and can be garbage collected.

## Key points

- **Every `Symbol()` is unique;** the description is only a label.
- **Symbol keys never collide** with strings or other symbols.
- **Hidden from `Object.keys`, `for...in`, JSON;** visible to `getOwnPropertySymbols`, `Reflect.ownKeys`, spread.
- **Not private:** use `#fields` for privacy.
- **`Symbol.for`** shares one symbol per key through a global registry.
- **No implicit string conversion** (`${sym}` throws); use `String(sym)` or `.description`.

## Remember

- Symbol = a unique key that stays out of the way.
- `Symbol()` is always new; `Symbol.for()` is shared.
