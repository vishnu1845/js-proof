## Definition

A **method** is a function stored as an object property and called through the object: `ninja.attack()`. The **method shorthand** (ES2015) writes it as `attack() { … }` instead of `attack: function () { … }`. Inside a method called as `obj.method()`, `this` is `obj` (Topic 12). Objects can also have **getters and setters** (`get fullName()`, `set fullName(v)`): methods that run when a property is read or assigned.

## Example

```js run
const ninja = {
  first: 'Shikamaru',
  last: 'Nara',
  moves: ['Shadow Possession'],
  learn(move) {
    // method shorthand
    this.moves.push(move);
    return this; // allows chaining
  },
  get fullName() {
    // a getter: read like a property
    return `${this.first} ${this.last}`;
  },
  set fullName(value) {
    // a setter: runs on assignment
    [this.first, this.last] = value.split(' ');
  },
};

ninja.learn('Shadow Strangle').learn('Shadow Sewing');
console.log(ninja.moves.length, ninja.fullName);

ninja.fullName = 'Shikaku Nara';
console.log(ninja.first);
```

```output
3 Shikamaru Nara
Shikaku
```

## How it works

**Method shorthand vs function property vs arrow:**

| Form                    | Own `this`        | `new`-able | Notes                                |
| ----------------------- | ----------------- | ---------- | ------------------------------------ |
| `greet() {}`            | ✓ (from the call) | ✗          | can use `super`; the preferred style |
| `greet: function () {}` | ✓                 | ✓          | older style                          |
| `greet: () => {}`       | ✗ (outer `this`)  | ✗          | wrong for methods that use `this`    |

**Getters and setters** make computed values look like plain properties: `ninja.fullName`, not `ninja.getFullName()`. Use them for values derived from other properties, or to validate on assignment. Keep them cheap and side-effect free: readers don't expect `obj.x` to do heavy work. A getter without a setter makes the property read-only (assigning throws in strict code). Topic 19 covers them in depth, with property descriptors.

**Computed method names** work too: `{ [`on${event}`]() {} }`, and [[symbol|symbol]]-named methods like `[Symbol.iterator]() {}` (Topic 37).

**Methods are just properties holding functions**, so the usual rules apply: they're listed by `Object.keys` (in object literals), they can be copied to other objects, and taking one out of its object loses `this` (Topic 12, lesson 4).

## Key points

- **Method = function property called through its object.**
- **Shorthand `name() {}`** is the modern form; it gets `this` from the call.
- **Arrow functions don't work as methods** that need `this`.
- **Getters/setters** run on read/assign: `get x()`, `set x(v)`.
- **Getter only = read-only property.**
- **Return `this`** to allow chaining.

## Remember

- Write methods as `name() { … }`, never as arrows if they use `this`.
- `get` makes a computed property; `set` runs code on assignment.
