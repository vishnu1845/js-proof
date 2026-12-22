## Definition

`#field in obj` (ES2022) is a **brand check**: it returns `true` if `obj` has that [[private-field|private field]], which means it was really created by (or initialized through) that [[class|class]]. Unlike reading `obj.#field`, it never throws for objects without the field, so it's the safe way to ask "is this one of mine?" before using private data.

## Example

```js run
class DevilFruit {
  #power;

  constructor(power) {
    this.#power = power;
  }

  static isFruit(value) {
    return #power in value; // brand check: true only for real DevilFruit objects
  }

  static compare(a, b) {
    if (!DevilFruit.isFruit(a) || !DevilFruit.isFruit(b)) return 'not comparable';
    return a.#power === b.#power ? 'same power' : 'different powers';
  }
}

const gomu = new DevilFruit('rubber');
const fake = Object.create(DevilFruit.prototype); // passes instanceof, has no #power

console.log(DevilFruit.isFruit(gomu), DevilFruit.isFruit(fake), fake instanceof DevilFruit);
console.log(DevilFruit.compare(gomu, new DevilFruit('rubber')), DevilFruit.compare(gomu, fake));
```

```output
true false true
same power not comparable
```

## How it works

Reading a private field from an object that doesn't have it is a `TypeError`. Before ES2022, the only safe check was a `try`/`catch` around the read. `#field in obj` does the check directly.

**Why not `instanceof`?** `instanceof` only looks at the [[prototype-chain|prototype chain]], which anyone can fake (`Object.create(DevilFruit.prototype)`) or change (`Object.setPrototypeOf`), and it fails for objects from another realm (an iframe). A brand check looks at what the object really **is**: only the class constructor can install its private fields.

Rules:

- **The left side must be a private name declared in the enclosing class:** `#power in value` only works inside `DevilFruit`'s body.
- **The right side must be an object:** `#power in 42` throws a `TypeError`, so guard [[primitive|primitives]] first if they're possible (`typeof value === 'object' && value !== null && #power in value`).
- **Subclass instances pass** the parent's check, because the parent constructor installs the field during `super()`.
- **Private methods and accessors** can be checked too: `#validate in obj`.

Typical uses: static `isX(value)` helpers, `equals(other)` / `compare(a, b)` methods that read another object's private state, and APIs that accept "one of our objects" from user code.

## Key points

- **`#field in obj`** returns `true`/`false`, never throws for missing fields (ES2022).
- **A true brand check:** only the class can add its private fields.
- **Stronger than `instanceof`,** which can be faked and fails across realms.
- **The right side must be an object** (primitives throw).
- **Use it before reading another object's `#fields`.**

## Remember

- `obj.#x` on the wrong object throws; `#x in obj` asks first.
- `instanceof` checks the prototype; `#x in` checks the real brand.
