## Definition

Two names, two different things. **`obj.__proto__`** is an old accessor for an object's own `[[Prototype]]` link: "who is **my** parent?". **`Fn.prototype`** is a normal property that regular functions and classes have: the object that will become the `[[Prototype]]` of objects created with `new Fn()`: "who will **my children's** parent be?".

## Example

```js run
function Ninja(name) {
  this.name = name;
}

const naruto = new Ninja('Naruto');

console.log(Object.getPrototypeOf(naruto) === Ninja.prototype); // naruto's parent
console.log(naruto.__proto__ === Ninja.prototype); // the same, the old way
console.log(Ninja.prototype.constructor === Ninja); // points back
console.log(naruto.prototype); // instances don't have .prototype
console.log(Object.getPrototypeOf(Ninja) === Function.prototype); // Ninja's own parent
```

```output
true
true
true
undefined
true
```

## How it works

**`.prototype`** is just a property on a function, created automatically with one entry, `constructor`, pointing back to the function. It does nothing until you use `new`: then the new object's `[[Prototype]]` is set to it. That's why methods are added to `Ninja.prototype`: every instance links to it.

Not every function has one. Arrow functions, `async` functions and methods written with the shorthand syntax have no `.prototype`, because they can't be used with `new`.

**`__proto__`** is a getter/setter that lives on `Object.prototype`. Every object that inherits from `Object.prototype` can use it to read or change its own `[[Prototype]]`. It was never in the original language, browsers added it, and ES2015 standardised it only for compatibility. Prefer `Object.getPrototypeOf` and `Object.setPrototypeOf` (or `Object.create`), because:

- objects with no prototype (`Object.create(null)`) don't have the `__proto__` accessor at all;
- a property literally named `"__proto__"` (for example from user input) behaves strangely, a source of security bugs (lesson 7).

One place `__proto__` is fine: inside an **object literal**, `{ __proto__: base }` is real syntax that sets the prototype of the new object.

Keep them apart:

|            | `obj.__proto__`                      | `Fn.prototype`                              |
| ---------- | ------------------------------------ | ------------------------------------------- |
| Who has it | objects (through `Object.prototype`) | regular functions and classes               |
| What it is | this object's own prototype          | the prototype for future `new Fn()` objects |
| Modern way | `Object.getPrototypeOf(obj)`         | same, still `Fn.prototype`                  |

## Key points

- **`Fn.prototype`** becomes the `[[Prototype]]` of objects made with `new Fn()`.
- **`obj.__proto__`** reads or sets `obj`'s own `[[Prototype]]`; it's a legacy accessor.
- **`Fn.prototype.constructor === Fn`** by default.
- **Instances don't have `.prototype`;** [[arrow-function|arrow functions]] and shorthand methods don't either.
- **Use `Object.getPrototypeOf` / `setPrototypeOf`,** not `__proto__`.
- **`{ __proto__: base }` in a literal** is fine: it's syntax, not the accessor.

## Remember

- `__proto__`: my parent. `.prototype`: my children's parent.
- In code, use `Object.getPrototypeOf(obj)` instead of `obj.__proto__`.
