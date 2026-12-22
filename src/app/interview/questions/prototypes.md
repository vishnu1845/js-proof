## Remember

Every object has a hidden link to its **prototype**. JavaScript inherits by **linking**, not by copying.

## Answer

When a property isn't found on the object, JavaScript looks at the prototype, then at the prototype of that one, until the chain ends at `null`. This is how all arrays share one `map` method. Classes use the same thing with nicer syntax.

## Add this

- `prototype` is a property of functions: it becomes the prototype of objects made with `new`. `Object.getPrototypeOf(obj)` reads the link of an object.
- Writing never goes up the chain: `obj.x = 1` creates `x` on the object itself (unless there is a setter or a read-only property above).

## Proof

```js run
const human = {
  walk() {
    return `${this.name} walks`;
  },
};
const naruto = Object.create(human);
naruto.name = 'Naruto';

console.log(naruto.walk());
console.log(Object.hasOwn(naruto, 'walk'), 'walk' in naruto);
console.log(Object.getPrototypeOf([]) === Array.prototype);
```

```output
Naruto walks
false true
true
```

## Trap

Mixing up `__proto__` and `prototype`. In short: `naruto.__proto__ === Ninja.prototype`. The first is the link of an object, the second belongs to the constructor.

## Follow-ups

### Why shouldn't you add methods to Array.prototype?

It changes every array in the app and can clash with a future built-in or another library.

### How do you make an object without a prototype?

`Object.create(null)`. It has no `toString` and no surprises, which is good for a plain dictionary. A `Map` is usually even better.
