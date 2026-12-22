## Definition

**Public [[class|class]] fields** (ES2022) declare instance properties directly in the class body: `bounty = 0;`. Each instance gets its **own** property, created with that initial value **before the constructor body runs** (in a subclass: right after `super()` returns). The initializer can use `this` and earlier fields. **Static fields** (`static count = 0`) do the same for the class itself (lesson 6).

## Example

```js run
let created = 0;

class Pirate {
  id = ++created; // runs once per instance
  name = 'Unknown';
  crew = []; // a new array for every instance
  title = `${this.name} the pirate`; // can use earlier fields

  constructor(name) {
    console.log('in constructor, name is', this.name); // fields already exist
    this.name = name;
  }
}

const zoro = new Pirate('Zoro');
const nami = new Pirate('Nami');
zoro.crew.push('Luffy');

console.log(zoro.id, nami.id, nami.crew.length, zoro.title);
console.log(Object.keys(zoro));
```

```output
in constructor, name is Unknown
in constructor, name is Unknown
1 2 0 Unknown the pirate
['id', 'name', 'crew', 'title']
```

## How it works

Fields are a clearer way to write `this.x = …` at the top of the constructor. They make the shape of the object visible at a glance, and each initializer runs **per instance**, so `crew = []` gives every pirate its own array (unlike a property on the prototype, which would be shared).

**Arrow-function fields** are a common pattern for [[callback|callbacks]]: the arrow captures the instance's `this`, so the method can be passed around without losing it:

```js run
class Counter {
  count = 0;
  increment = () => {
    this.count++; // this is always the instance
  };
}

const counter = new Counter();
const { increment } = counter; // detached, still works
increment();
increment();
console.log(counter.count, Object.hasOwn(counter, 'increment'));
```

```output
2 true
```

The cost: each instance gets its **own copy** of the function (not shared on the prototype), and subclasses can't override it with a normal method or call it with `super`.

**Two subtle rules:**

- **Fields are defined, not assigned.** A field creates an own data property directly; it does **not** call a setter with the same name inherited from a parent class. A child's `name = 'Zoro'` field hides the parent's `set name()`.
- **Timing in subclasses:** a parent constructor runs **before** the child's fields exist. If the parent calls an overridden method that reads a child field, it sees `undefined` (see the exercise).

## Key points

- **`field = value`** creates an [[own-property|own property]] on every instance (ES2022).
- **Initialized before the constructor body** (after `super()` in subclasses).
- **Each initializer runs per instance:** `list = []` isn't shared.
- **Arrow-function fields keep `this`,** at the cost of a copy per instance.
- **Fields define properties;** they don't trigger inherited setters.

## Remember

- Fields describe the instance's shape; the constructor fills in arguments.
- Parent constructors can't see child fields yet.
