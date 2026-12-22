## Definition

The **`constructor`** is the special method that runs when you call `new`: it receives the arguments and sets up the new instance (`this`). A [[class|class]] has **at most one** constructor; leave it out and you get an empty default one. **Methods** are the functions defined in the class body; they're shared through the prototype and use `this` to reach the instance they were called on.

## Example

```js run
class Stack {
  constructor(items = []) {
    this.items = [...items]; // own copy, so outside code can't change it
  }

  push(item) {
    this.items.push(item);
    return this; // return this → calls can be chained
  }

  pop() {
    return this.items.pop();
  }

  peek() {
    return this.items.at(-1);
  }

  get size() {
    return this.items.length; // a getter (lesson 7)
  }
}

const plates = new Stack(['Zoro']).push('Sanji').push('Nami');
console.log(plates.pop(), plates.peek(), plates.size);
```

```output
Nami Sanji 2
```

## How it works

**The constructor's job** is to put the instance into a valid starting state: copy arguments, set defaults, validate. Keep heavy work (network calls, timers) out of it; use a static factory method for that (lesson 6).

**Constructor rules:**

- Only one `constructor` per class (two is a `SyntaxError`).
- It shouldn't `return` anything. Returning an **object** replaces the instance (rarely what you want); returning a [[primitive|primitive]] is ignored.
- A class without one behaves as if it had `constructor() {}` (or `constructor(...args) { super(...args); }` in a subclass, lesson 8).

**Methods:**

- Every method is shared by all instances (one function on the prototype).
- `this` is decided by how the method is **called** (Topic 12). Passing `plates.pop` as a [[callback|callback]] loses `this`; and since class bodies are strict, `this` is then `undefined` and `this.items` throws a `TypeError`. Bind it, wrap it in an arrow, or use an arrow-function field (lesson 3).
- Method names can be computed (`[`on${event}`]() {}`), [[symbol|symbols]] (`[Symbol.iterator]() {}`, Topic 26), generators (`*values() {}`) or async (`async load() {}`).
- **Return `this`** from methods that change state to allow chaining, as `push` does above.

## Key points

- **`constructor`** runs on `new` and sets up the instance; one per class.
- **No constructor? A default one is used.**
- **Don't return from a constructor;** an object return replaces the instance.
- **Methods are shared;** `this` depends on the call.
- **Detached methods lose `this`** (and throw, since class code is strict).

## Remember

- Constructor = initial state. Methods = behaviour.
- `return this` makes methods chainable.
