## Definition

`class Child extends Parent` (ES2015) makes `Child` inherit from `Parent`: instances get the parent's methods through the [[prototype-chain|prototype chain]], and `Child` itself inherits the parent's static members. Inside the child, **`super(...)`** calls the parent constructor, and **`super.method()`** calls the parent's version of a method. In a child constructor, `super()` must run **before** any use of `this`.

## Example

```js run
class Pirate {
  constructor(name) {
    this.name = name;
  }
  attack() {
    return `${this.name} attacks`;
  }
  static species() {
    return 'human';
  }
}

class Captain extends Pirate {
  constructor(name, ship) {
    super(name); // runs Pirate's constructor on this
    this.ship = ship;
  }
  attack() {
    return `${super.attack()} and commands the ${this.ship}`; // extend, don't replace
  }
}

const luffy = new Captain('Luffy', 'Sunny');
console.log(luffy.attack());
console.log(luffy instanceof Pirate, Captain.species(), Object.keys(luffy));
```

```output
Luffy attacks and commands the Sunny
true human ['name', 'ship']
```

## How it works

`extends` sets up **two** prototype links (Topic 20):

- `Captain.prototype` → `Pirate.prototype`, so instances find parent methods.
- `Captain` → `Pirate`, so static methods are inherited (`Captain.species()`).

**Why `super()` comes first.** In a derived [[class|class]], the **parent** constructor creates the object. Until `super()` returns, there is no `this`, and touching it throws a `ReferenceError`. Then the child's fields are added, then the rest of the child constructor runs.

```js run
class Marine extends Pirate {
  constructor(name) {
    try {
      this.rank = 'captain'; // too early
    } catch (error) {
      console.log(error.name);
    }
    super(name);
  }
}

function Pirate(name) {
  this.name = name;
}
console.log(new Marine('Smoker').name);
```

```output
ReferenceError
Smoker
```

(That also shows `extends` works with old-style [[constructor-function|constructor functions]], or any expression that gives a constructor.)

Rules:

- **No constructor in the child?** The default is `constructor(...args) { super(...args); }`, so arguments pass straight through.
- **A child constructor must call `super()`** (or return an object); otherwise `new` throws a `ReferenceError`.
- **`super.method()`** works in any method, including static ones and object-literal methods. It looks up the method on the parent's prototype but keeps `this` as the current object.
- **Override to extend:** call `super.method()` inside the override when you want to add behaviour, not replace it.
- **Prefer shallow hierarchies.** Deep inheritance trees are hard to change; [[mixin|mixins]] (lesson 10) and composition are often simpler.

## Key points

- **`extends`** links both the prototypes and the constructors (statics).
- **`super(...)`** runs the parent constructor; required before `this` in a child constructor.
- **`super.method()`** calls the parent's method with the current `this`.
- **Default child constructor** forwards all arguments.
- **Child fields are created right after `super()` returns.**

## Remember

- In a child constructor: `super()` first, `this` second.
- Override and call `super.method()` to extend behaviour.
