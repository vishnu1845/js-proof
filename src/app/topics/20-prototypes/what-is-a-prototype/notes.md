## Definition

Every object has a hidden internal link, written **`[[Prototype]]`** in the spec, to another object (or to `null`). That other object is its **prototype**. When you read a property the object doesn't have, JavaScript looks for it on the prototype instead. This is how objects share methods: JavaScript **inherits by linking, not by copying**.

## Example

`Object.create(animal)` makes a new object whose prototype is `animal` (more in lesson 6):

```js run
const animal = {
  eats: true,
  walk() {
    return `${this.name} is walking`;
  },
};

const rabbit = Object.create(animal); // rabbit's [[Prototype]] is animal
rabbit.name = 'Usagi';
rabbit.jumps = true;

console.log(rabbit.jumps, rabbit.eats); // own, then inherited
console.log(rabbit.walk()); // inherited method, this = rabbit
console.log(Object.keys(rabbit)); // only its own properties
console.log(Object.getPrototypeOf(rabbit) === animal);
```

```output
true true
Usagi is walking
['name', 'jumps']
true
```

## How it works

`rabbit` doesn't contain `eats` or `walk`. When you read `rabbit.eats`, the engine checks `rabbit`, doesn't find it, follows the `[[Prototype]]` link to `animal`, and finds it there. Nothing was copied: it's a **live link**. Change the prototype, and every object linked to it sees the change at once:

```js run
const animal = { sound: '...' };
const cat = Object.create(animal);

console.log(cat.sound);
animal.sound = 'meow'; // change the prototype later
console.log(cat.sound);
```

```output
...
meow
```

Inherited methods still get `this` from the call (Topic 12): in `rabbit.walk()`, `this` is `rabbit`, not `animal`. That's what makes sharing work: **one** `walk` function on the prototype serves every object linked to it, each with its own data.

You can't see `[[Prototype]]` as a normal property. Use the standard functions:

- `Object.getPrototypeOf(obj)` reads it.
- `Object.setPrototypeOf(obj, proto)` changes it (slow; set it when creating the object instead).
- `Object.create(proto)` creates an object with it.

You may also see `obj.__proto__`. It's an old accessor that does the same, kept for compatibility (lesson 3).

Every kind of object uses this: arrays get `map` from `Array.prototype`, functions get `call` from `Function.prototype`, and classes are built on prototypes too.

## Key points

- **Every object has a `[[Prototype]]` link** to another object or `null`.
- **Reading a missing property follows the link** to the prototype.
- **Linking, not copying:** changes to the prototype show up in every linked object.
- **Methods are shared** on the prototype; `this` is still the object you called it on.
- **`Object.getPrototypeOf` / `Object.create`** are the standard ways to read and set it.
- **Built-in methods** (`map`, `toUpperCase`, `call`) come from built-in prototypes.

## Remember

- A prototype is the object another object falls back to for missing properties.
- It's a live link: objects share the prototype's properties, they don't copy them.
