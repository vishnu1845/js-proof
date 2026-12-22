## Definition

**Arrow functions** (ES2015) don't have their own `this`. Inside an arrow, `this` is simply the `this` of the code **around** it, where the arrow was written, looked up like any outer variable. None of the four rules apply to it: not a method call, not `call`/`apply`/`bind`, not `new`.

## Example

The arrow inside the method uses the method's `this`:

```js run
const student = {
  name: 'Alice',
  subjects: ['Maths', 'Art'],
  list() {
    // list's this = student; the arrow borrows it
    return this.subjects.map((subject) => `${this.name}: ${subject}`);
  },
};

console.log(student.list());
```

```output
['Alice: Maths', 'Alice: Art']
```

## How it works

When an arrow function runs and meets `this`, it doesn't get one from the call. It looks outwards, through the [[lexical-environment|lexical environments]], to the nearest regular function (or the top level) and uses **its** `this`. That's why arrows are the go-to fix for callbacks inside methods: the callback can't lose `this`, because it never had one.

Before ES2015, people wrote `const self = this;` and used `self` in the callback. An arrow does the same thing for you.

The flip side: **don't use an arrow as an object method.** An object literal `{ ... }` is not a function and doesn't create a `this`, so an arrow written there sees the `this` of the code around the object: `undefined` at the top of a module.

```js run
const sakura = {
  name: 'Sakura',
  regular() {
    return this.name;
  },
  arrow: () => this, // the this around the object literal
};

console.log(sakura.regular());
console.log(sakura.arrow());
console.log(sakura.arrow.call(sakura)); // call can't give an arrow a this
```

```output
Sakura
undefined
undefined
```

Arrows also have no `arguments` object, no `prototype`, and can't be used with `new`, all for the same reason: they're meant to be light functions that borrow from their surroundings.

Choosing:

- **Method on an object or class prototype:** regular function (or method shorthand). It needs its own `this`.
- **Callback inside a method** (`map`, `setTimeout`, promise `.then`): arrow function. It should share the method's `this`.
- **Function that must be passed around but always keep its object:** an arrow class field (lesson 8) or `bind`.

## Key points

- **Arrows have no own `this`;** they use the `this` of the code where they're written.
- **Method calls, `call`, `apply`, `bind` and `new` can't change an arrow's `this`.**
- **Great for callbacks inside methods:** they can't lose `this`.
- **Bad as object methods:** the object literal doesn't provide a `this`.
- **Arrows also have no `arguments`** and can't be constructors.
- **`const self = this`** is the old way to do what arrows do.

## Remember

- An arrow's `this` is the `this` around it, fixed where it's written.
- Regular functions for methods, arrows for callbacks inside them.
