## Definition

**Private fields and methods** (ES2022) have names that start with `#`: `#balance`, `#validate()`. They can only be used **inside the [[class|class]] body** that declares them. Code outside can't read, write, list or even detect them by name; trying is a `SyntaxError`. This is real, engine-enforced privacy, unlike the old `_underscore` convention.

## Example

```js run
class BountyBoard {
  #bounties = new Map(); // private field
  static #instances = 0; // private static field

  constructor() {
    BountyBoard.#instances++;
  }

  #validate(amount) {
    // private method
    if (!Number.isInteger(amount) || amount < 0) throw new RangeError('bad amount');
  }

  post(name, amount) {
    this.#validate(amount);
    this.#bounties.set(name, amount);
    return this;
  }

  get total() {
    return [...this.#bounties.values()].reduce((sum, value) => sum + value, 0);
  }

  static get count() {
    return BountyBoard.#instances;
  }
}

const board = new BountyBoard().post('Luffy', 3000).post('Zoro', 1111);
console.log(board.total, BountyBoard.count);
console.log(Object.keys(board), JSON.stringify(board), board.bounties);
```

```output
4111 1
[] {} undefined
```

## How it works

A private name belongs to the **class body** that declares it. Inside that body, `this.#bounties` works on any instance of the class (including **other** instances: `other.#bounties` is allowed in an `equals(other)` method). Outside, `board.#bounties` doesn't even parse.

What private fields are **not** visible to:

- `Object.keys`, `for...in`, `JSON.stringify`, spread, `Reflect.ownKeys` and `structuredClone`.
- Subclasses: a child class can't use its parent's `#fields`; it goes through the parent's public or protected-by-convention methods.
- `Proxy`: private fields are read from the real object, so methods that touch `#fields` break when called through a proxy.

Rules to know:

- **Must be declared** in the class body before use (`#x;` or `#x = value;`); you can't add new private fields later.
- **Can't be deleted**, and there's no `#x` on objects that weren't created by the class: reading `#x` from the wrong object throws a `TypeError` (lesson 5 shows how to check first).
- **Private methods and accessors** (`#helper()`, `get #secret()`) work the same way, and `static #x` is private to the class.
- **Closures** (Topic 11) were the old way to get real privacy; private fields do the same with less code and keep methods on the prototype.

## Key points

- **`#name`** fields and methods are private to the class body (ES2022).
- **Engine-enforced:** outside access is a `SyntaxError`, not a convention.
- **Invisible** to keys, JSON, spread and subclasses.
- **Declare before use;** they can't be added or deleted dynamically.
- **Other instances of the same class** can access each other's private fields.

## Remember

- `_x` is a polite request; `#x` is a locked door.
- Private means private to the class body, not to the instance.
