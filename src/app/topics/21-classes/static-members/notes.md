## Definition

**Static** members belong to the [[class|class]] itself, not to its instances.

You use them on the class: `Pirate.create()`. Inside a static method, `this` is the class.

## Example

```js run
class Pirate {
  static #registry = new Map();
  static count = 0;

  static {
    // runs once, when the class is defined
    for (const name of ['Shanks', 'Kaido']) Pirate.#registry.set(name, 'Emperor');
  }

  constructor(name) {
    this.name = name;
    Pirate.count++;
  }

  static fromString(text) {
    // a factory: another way to create instances
    const [name, rank = 'Rookie'] = text.split(':');
    Pirate.#registry.set(name, rank);
    return new this(name); // this = the class it was called on
  }

  static rankOf(name) {
    return Pirate.#registry.get(name) ?? 'unknown';
  }
}

const law = Pirate.fromString('Law:Supernova');
console.log(law.name, Pirate.count, Pirate.rankOf('Law'), Pirate.rankOf('Shanks'));
console.log(typeof law.fromString, typeof Pirate.fromString);
```

```output
Law 1 Supernova Emperor
undefined function
```

## How it works

Methods, fields and private members can all be static: `static create()`, `static count = 0`, `static #registry`. **Static initialization blocks** (`static { … }`) run once when the class is defined, for setup that needs more than one expression or access to private static fields. Static methods are ES2015; static fields and blocks are ES2022.

Use static members for things that are about the **class as a whole**:

- **Factory methods:** `Date.now()`, `Array.from()`, `Promise.resolve()`, `Pirate.fromString()`. They give alternative ways to construct instances, with names that explain the input.
- **Utilities that don't need an instance:** `Number.isInteger()`, `Object.keys()`.
- **Shared state and constants:** counters, caches, registries, `static MAX_CREW = 10`.

**Static members are inherited.** A subclass's [[constructor-function|constructor function]] has the parent constructor as its prototype, so `Child.fromString()` works, and with `new this(…)` it creates a **Child**:

```js run
class Pirate {
  constructor(name) {
    this.name = name;
  }
  static create(name) {
    return new this(name); // this is whichever class the call was made on
  }
}
class Marine extends Pirate {}

const smoker = Marine.create('Smoker');
console.log(smoker instanceof Marine, Object.getPrototypeOf(Marine) === Pirate);
```

```output
true true
```

Things to watch:

- **Instances can't see statics:** `law.count` is `undefined`; use `Pirate.count` or `this.constructor.count`.
- **Static fields are per class:** `Marine.count++` creates `Marine`'s own `count` instead of changing `Pirate`'s, because assignment creates an [[own-property|own property]] on `Marine`.
- **`this` in a static method** is the class only when called as `Class.method()`; detaching it loses `this` like any method.
- **Static blocks** can read and write private static fields and run arbitrary statements; a class can have several, run in order with the static fields.

## Key points

- **`static`** members live on the class, not on instances.
- **Factories** (`static from…()`) give named ways to build instances.
- **Inside a static method, `this` is the class;** `new this()` respects subclasses.
- **Statics are inherited** through the constructor's [[prototype-chain|prototype chain]].
- **`static { … }`** runs once at class definition (ES2022).

## Remember

- Instance stuff on `this`; class-wide stuff on `static`.
- `new this(...)` in a static factory builds the right subclass.
