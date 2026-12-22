## Definition

A **mixin** adds reusable methods to a [[class|class]], so it can get abilities from more than one place.

The common way is a **subclass factory**: a function that takes a base class and returns a new class that extends it.

## Example

```js run
class Character {
  constructor(name) {
    this.name = name;
  }
}

const Swimmer = (Base) =>
  class extends Base {
    swim() {
      return `${this.name} swims`;
    }
  };

const Cook = (Base) =>
  class extends Base {
    cook(dish) {
      return `${this.name} cooks ${dish}`;
    }
  };

class Sanji extends Cook(Swimmer(Character)) {
  kick() {
    return 'Diable Jambe!';
  }
}

const sanji = new Sanji('Sanji');
console.log(sanji.swim(), '|', sanji.cook('seafood risotto'), '|', sanji.kick());
console.log(sanji instanceof Character);
```

```output
Sanji swims | Sanji cooks seafood risotto | Diable Jambe!
true
```

## How it works

JavaScript classes can only `extends` one class. A mixin gets around that: `const Swimmer = (Base) => class extends Base { … }`. Stacking them, `class Hero extends Flyer(Swimmer(Character))`, combines several abilities into one chain.

Each mixin call creates a **new anonymous class** between your class and its base. The chain above is `Sanji → Cook(…) → Swimmer(…) → Character`. Because they're real classes in a real [[prototype-chain|prototype chain]]:

- `super` works inside mixin methods, so mixins can **cooperate**: each one's `describe()` can call `super.describe()` and add to it.
- The **outermost** mixin wins when two define the same method (it's found first).
- Constructors chain normally; a mixin constructor must pass arguments on with `super(...args)`.

The older alternative copies methods onto the prototype:

```js
const canCook = {
  cook(dish) {
    return `${this.name} cooks ${dish}`;
  },
};
Object.assign(Sanji.prototype, canCook);
```

That's simpler, but the copied methods become **[[enumerable|enumerable]]**, [[accessor-property|getters]] are flattened into values, `super` doesn't work, and later copies silently overwrite earlier ones.

**When to use what:**

- **Inheritance** for a real "is a" relationship (a `Captain` is a `Pirate`).
- **Mixins** for "can do" abilities shared by unrelated classes (swim, serialize, emit events).
- **Composition** (keep a helper object in a field and delegate to it) when behaviour needs its own state or should be swappable. It's often the simplest of the three: "favour composition over inheritance".

## Key points

- **Subclass-factory mixin:** `const M = (Base) => class extends Base { … }`.
- **Stack them:** `class X extends A(B(Base))`; the outermost wins on name clashes.
- **`super` works,** so mixins can extend each other's methods.
- **`Object.assign` mixins** are simpler but lose `super`, accessors and non-enumerability.
- **Inheritance for "is a", mixins for "can do", composition for swappable parts.**

## Remember

- A mixin is a function from a class to a subclass.
- One parent class, as many abilities as you like.
