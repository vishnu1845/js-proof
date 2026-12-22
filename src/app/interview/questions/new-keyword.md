## Remember

**`new`** makes an empty object, links its prototype, runs the function with `this`, and returns the object.

## Answer

Those are the four steps. The link goes to the function's `prototype`, so the new object can use the shared methods. One exception: if the function returns an object of its own, I get that one instead.

## Add this

- Calling a class without `new` throws a `TypeError`. An old constructor function doesn't, which was a common bug.
- `new.target` tells a function if it was called with `new`.

## Proof

```js run
function Ninja(name) {
  this.name = name;
}
Ninja.prototype.greet = function () {
  return `I am ${this.name}`;
};

function myNew(Constructor, ...args) {
  const object = Object.create(Constructor.prototype);
  const result = Constructor.apply(object, args);
  return result instanceof Object ? result : object;
}

const sasuke = myNew(Ninja, 'Sasuke');
console.log(sasuke.greet(), sasuke instanceof Ninja);
```

```output
I am Sasuke true
```

## Trap

Forgetting the last step. If the constructor returns an object, you get that object. If it returns a primitive, it is ignored.

## Follow-ups

### Does myNew work with a class?

No. A class can't be called without `new`, so `apply` throws. Use `Reflect.construct(Class, args)`.

### What does instanceof check?

It looks for `Constructor.prototype` anywhere in the prototype chain of the object.
