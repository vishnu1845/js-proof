## Definition

Classes can define **[[accessor-property|getters]] and setters** with `get name()` and `set name(value)` (Topic 19 covers accessors in general). In a [[class|class]] they're stored on the **prototype**, so all instances share them, and they're non-[[enumerable|enumerable]]. They usually wrap a **[[private-field|private field]]**: the getter exposes it (possibly computed), and the setter validates before storing. `static get` / `static set` work on the class itself.

## Example

```js run
class Swordsman {
  #swords = [];

  constructor(name) {
    this.name = name;
  }

  get style() {
    // computed from the private state
    return ['No-Sword', 'One-Sword', 'Two-Sword', 'Three-Sword'][this.#swords.length];
  }

  get swords() {
    return [...this.#swords]; // a copy: callers can't push into the real array
  }

  set swords(list) {
    if (list.length > 3) throw new RangeError('three swords maximum');
    this.#swords = [...list];
  }
}

const zoro = new Swordsman('Zoro');
zoro.swords = ['Wado Ichimonji', 'Sandai Kitetsu', 'Enma'];
zoro.swords.push('a fourth?'); // changes only the copy

console.log(zoro.style, zoro.swords.length);
console.log(Object.keys(zoro), Object.hasOwn(zoro, 'style'));
```

```output
Three-Sword 3
['name'] false
```

## How it works

From the outside, `zoro.swords = […]` looks like a property assignment, but it runs the setter, which can validate, normalise or reject. The getter can compute (`style`), copy (`swords`), or format. Both live on `Swordsman.prototype`, which is why `Object.keys(zoro)` only shows `name`.

**Return copies of internal collections.** A getter that returns `this.#swords` directly would let callers mutate private state without going through the setter.

**The subclass trap.** A getter and its setter are **one** accessor property. If a subclass defines only `get swords()`, its accessor has **no setter**, and it hides the parent's whole accessor, setter included:

```js run
class Base {
  #value = 1;
  get value() {
    return this.#value;
  }
  set value(v) {
    this.#value = v;
  }
}

class Doubled extends Base {
  get value() {
    return super.value * 2; // overrides only the getter…
  }
}

const item = new Doubled();
try {
  item.value = 5; // …so there's no setter anymore
} catch (error) {
  console.log(error.name, item.value);
}
```

```output
TypeError 2
```

The fix is to override both: `set value(v) { super.value = v; }`.

When to use accessors vs methods: use a getter for cheap, side-effect-free values that feel like properties (`size`, `isEmpty`, `fullName`). Use a method when the work is expensive, takes arguments, or does something (`calculateRoute()`, `save()`).

## Key points

- **`get x()` / `set x(v)`** in classes live on the prototype, non-enumerable.
- **Back them with `#private` fields** for validation and control.
- **Return copies** of private arrays and objects.
- **Overriding only the getter in a subclass removes the setter;** override both.
- **Getters for cheap property-like values,** methods for actions and heavy work.

## Remember

- A getter/setter pair is one property: override it as a pair.
- Don't hand out your private arrays; hand out copies.
