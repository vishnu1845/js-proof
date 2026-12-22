## Definition

A **class** (ES2015) is a template for creating objects that share the same structure and methods. Under the hood it's built on the same machinery as [[constructor-function|constructor functions]] and prototypes (Topic 20): a class **is a function**, and its methods live on `ClassName.prototype`. That's why people call it "syntactic sugar", but it's **mostly** sugar: classes add real rules and features that functions don't have (lesson 11).

## Example

```js run
class Pirate {
  constructor(name, bounty) {
    this.name = name;
    this.bounty = bounty;
  }

  introduce() {
    return `I'm ${this.name}, bounty ${this.bounty}`;
  }
}

const luffy = new Pirate('Luffy', 3000000000);

console.log(luffy.introduce());
console.log(typeof Pirate, Object.getPrototypeOf(luffy) === Pirate.prototype);
console.log(Object.hasOwn(luffy, 'introduce'), Object.getOwnPropertyNames(Pirate.prototype));
```

```output
I'm Luffy, bounty 3000000000
function true
false ['constructor', 'introduce']
```

## How it works

`new Pirate('Luffy', …)` does what `new` always does: it creates an object whose prototype is `Pirate.prototype`, runs the `constructor` with `this` set to it, and returns it. Data set with `this.x = …` becomes **own** properties of each instance; methods are stored **once** on the prototype and found through the [[prototype-chain|prototype chain]].

Roughly the same thing written the old way:

```js
function Pirate(name, bounty) {
  this.name = name;
  this.bounty = bounty;
}
Pirate.prototype.introduce = function () {
  return `I'm ${this.name}, bounty ${this.bounty}`;
};
```

What the class version adds even in this small example:

- **It must be called with `new`:** `Pirate('Luffy')` throws a `TypeError`. A function would run and set properties on the wrong `this`.
- **The body is always [[strict-mode|strict mode]].**
- **Methods are non-[[enumerable|enumerable]],** so `for...in` over an instance shows only data.
- **Declarations aren't usable before the line they're on** (they're in the TDZ like `let`), unlike function declarations.

Classes can also be **expressions**: `const Ship = class { … }`, or passed straight to a function. Like functions, they're values.

## Key points

- **A class is a function;** methods go on `Class.prototype`.
- **`new`** creates the instance, links its prototype and runs `constructor`.
- **Data on the instance, methods on the prototype** (shared).
- **Classes require `new`,** run in strict mode and have non-enumerable methods.
- **"Mostly" sugar:** there are real differences (lesson 11).

## Remember

- `typeof SomeClass` is `'function'`.
- Instances own their data; they borrow methods from the prototype.
