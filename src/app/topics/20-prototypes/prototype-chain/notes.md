## Definition

A prototype is an object too, so it has its own prototype, and so on. This series of links is the **prototype chain**. Reading a property walks it: the object itself, then its prototype, then that prototype's prototype, until the property is found or the chain ends at `null`. If it's never found, the result is `undefined`.

## Example

```js run
const living = { breathes: true };
const animal = Object.create(living);
animal.eats = true;
const dog = Object.create(animal);
dog.barks = true;

// dog → animal → living → Object.prototype → null
console.log(dog.barks, dog.eats, dog.breathes);
console.log(dog.flies);
console.log(typeof dog.toString); // all the way up on Object.prototype
```

```output
true true true
undefined
function
```

## How it works

For `dog.breathes`, the engine checks `dog` (no), `animal` (no), `living` (yes): `true`. For `dog.flies`, it reaches `Object.prototype`, then `null`, and gives up: `undefined`. Calling a missing method is different: `dog.fly()` reads `undefined` and then tries to call it, which throws a `TypeError`.

Built-in objects have chains too. Most end at `Object.prototype`, whose prototype is `null`:

```js run
const scores = [90, 85];

console.log(Object.getPrototypeOf(scores) === Array.prototype);
console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype);
console.log(Object.getPrototypeOf(Object.prototype));
```

```output
true
true
null
```

- Array: `arr → Array.prototype → Object.prototype → null`
- Function: `fn → Function.prototype → Object.prototype → null`
- Plain object: `obj → Object.prototype → null`
- Class instance: `instance → Class.prototype → Parent.prototype → … → Object.prototype → null`

Not every chain reaches `Object.prototype`: an object made with `Object.create(null)` has no prototype at all (lesson 6).

A few rules keep the chain sane:

- **Reading walks the chain; writing doesn't.** `dog.eats = false` creates an [[own-property|own property]] on `dog` and leaves `animal` alone (lesson 9).
- **No loops.** Setting a prototype that would make a cycle throws a `TypeError`.
- **Lookup is fast but not free.** Engines cache it well, but changing an existing object's prototype with `Object.setPrototypeOf` makes them throw away those optimisations.

## Key points

- **The prototype chain** is the series of `[[Prototype]]` links from an object up to `null`.
- **Property reads walk the chain** and stop at the first match.
- **Not found anywhere: `undefined`;** calling a missing method throws a `TypeError`.
- **`Object.prototype` is the top** of most chains; its prototype is `null`.
- **Writes don't walk the chain:** they create own properties.
- **No cycles,** and avoid changing prototypes after creation.

## Remember

- Lookup goes object → prototype → prototype's prototype → … → `null`.
- The first match wins; no match means `undefined`.
