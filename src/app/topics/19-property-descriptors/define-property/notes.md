## Definition

`Object.defineProperty(obj, key, descriptor)` (ES5) creates or changes a property with **exact control over its attributes**. `Object.defineProperties(obj, descriptors)` does several at once, and `Object.getOwnPropertyDescriptors(obj)` (ES2017) reads them all. Any flag you leave out of a **new** property defaults to `false`; for an **existing** property, only the attributes you pass change.

## Example

```js run
const hero = { name: 'Naruto' };

Object.defineProperty(hero, 'id', {
  value: 7,
  writable: false,
  enumerable: false, // hidden from keys, spread and JSON
  configurable: false,
});

Object.defineProperty(hero, 'title', { value: 'Hokage' }); // all flags default to false

console.log(hero.id, hero.title, Object.keys(hero), JSON.stringify(hero));
console.log(Object.getOwnPropertyDescriptor(hero, 'title'));
```

```output
7 Hokage ['name'] {"name":"Naruto"}
{value: 'Hokage', writable: false, enumerable: false, configurable: false}
```

## How it works

A [[property-descriptor|descriptor]] is **either** a data descriptor (`value`, `writable`) **or** an accessor descriptor (`get`, `set`); mixing them (`{ value: 1, get() {} }`) is a `TypeError`. Both kinds can have `enumerable` and `configurable`.

**The defaults trap:** assignment gives `true` flags; `defineProperty` gives `false` flags. So `Object.defineProperty(obj, 'x', { value: 1 })` creates a read-only, hidden, locked property, which surprises people who expected a normal one.

**Copying properties exactly.** Spread and `Object.assign` read [[accessor-property|getters]] and copy plain values, so accessors are lost. To copy **descriptors**, including getters, setters and flags, combine two functions:

```js run
const source = {
  first: 'Minato',
  last: 'Namikaze',
  get full() {
    return `${this.first} ${this.last}`;
  },
};

const spreadCopy = { ...source }; // full becomes a fixed string
const exactCopy = Object.defineProperties({}, Object.getOwnPropertyDescriptors(source));

spreadCopy.first = 'Naruto';
exactCopy.first = 'Naruto';
console.log(spreadCopy.full, '|', exactCopy.full);
```

```output
Minato Namikaze | Naruto Namikaze
```

Add the prototype with `Object.create(Object.getPrototypeOf(source), Object.getOwnPropertyDescriptors(source))` for a full shallow clone that keeps methods, accessors and flags.

Where you meet this in practice: libraries defining hidden or read-only fields, [[polyfill|polyfills]] adding non-[[enumerable|enumerable]] methods to built-in prototypes (so they don't appear in `for...in`), and the `Object.create(proto, descriptors)` form (Topic 20). `Reflect.defineProperty` (Topic 22) does the same but returns `false` instead of throwing.

## Key points

- **`defineProperty`** sets exact attributes; new properties default to `false` flags.
- **Existing property:** only the attributes you pass change (if it's configurable).
- **Data or accessor,** never both: mixing is a `TypeError`.
- **`getOwnPropertyDescriptors` + `defineProperties`** copy getters, setters and flags exactly.
- **Spread / `Object.assign`** flatten accessors into plain values.

## Remember

- `defineProperty(obj, 'x', { value })` makes a hidden, read-only, locked property.
- Copy accessors with descriptors, not spread.
