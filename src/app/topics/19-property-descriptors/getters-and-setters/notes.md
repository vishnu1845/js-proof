## Definition

A **[[accessor-property|getter]]** is a function that runs when a property is **read**; a **setter** runs when it is **assigned**. Together they form an **accessor property**: it looks like a plain property from the outside (`temp.celsius = 30`) but runs code inside. You can define them in object literals and classes (`get x()`, `set x(v)`) or with `Object.defineProperty({ get, set })`. Getters and setters are ES5; class private fields (`#x`), often used to store the real value, are ES2022.

## Example

```js run
class Ninja {
  #chakra = 100; // private storage (ES2022)

  get chakra() {
    return this.#chakra;
  }

  set chakra(value) {
    if (value < 0) throw new RangeError('chakra cannot be negative');
    this.#chakra = Math.min(value, 100); // clamp
  }

  get exhausted() {
    return this.#chakra < 10; // computed, read-only
  }
}

const naruto = new Ninja();
naruto.chakra = 250;
console.log(naruto.chakra);

naruto.chakra = 5;
console.log(naruto.exhausted);

try {
  naruto.chakra = -1;
} catch (error) {
  console.log(error.name, error.message);
}
```

```output
100
true
RangeError chakra cannot be negative
```

## How it works

Accessors are the standard tool for three jobs:

- **Validation and normalisation** on assignment (the setter above clamps and rejects).
- **Computed values** that always stay in sync (`exhausted`, `fullName`, `area`).
- **Read-only views:** a getter without a setter. Assigning to it is ignored in sloppy code and throws a `TypeError` in strict code.

**Where to keep the value.** The getter and setter need storage with a **different name**. A `_chakra` property is only a convention: anyone can write `naruto._chakra = -99` and skip the setter. A private field `#chakra` really is unreachable from outside the class.

**The [[recursion|recursion]] trap:** a setter that assigns to its [[own-property|own property]] calls itself forever, until the [[stack-overflow|stack overflows]] (a `RangeError`, or `InternalError` in Firefox):

```js run
const scroll = {
  set title(value) {
    this.title = value; // calls this same setter again…
  },
};

try {
  scroll.title = 'Forbidden';
} catch (error) {
  console.log(error.name); // the stack overflows
}
```

```output
RangeError
```

```output firefox
InternalError
```

More details:

- **Class accessors live on the prototype**, so they're shared and non-[[enumerable|enumerable]]; object-literal accessors are own, enumerable properties.
- **Lazy getters** can replace themselves with a plain value on first read: `Object.defineProperty(this, 'data', { value: computed })` inside the getter.
- **Keep getters cheap and side-effect free;** a property read shouldn't do heavy work or change state.
- **Spread and `JSON.stringify` read getters** and keep only the result (lesson 2).

## Key points

- **Getter runs on read, setter on assign;** together an accessor property.
- **Use them for validation, computed values and read-only views.**
- **Store the value under another name,** ideally a `#private` field.
- **A setter assigning its own property recurses** until the stack overflows.
- **Getter without setter:** assignment throws in strict code.

## Remember

- `get x()` computes; `set x(v)` checks and stores elsewhere.
- Never assign `this.x` inside `set x()`.
