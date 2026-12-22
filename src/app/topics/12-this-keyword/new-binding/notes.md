## Definition

**`new` binding** is the rule for `new Fn(...)`. The engine creates a **brand-new empty object**, links it to `Fn.prototype`, and calls `Fn` with `this` = that new object. Unless `Fn` returns an object of its own, `new` returns the new object. Functions used this way are called **constructor functions**; classes (ES2015) work the same way underneath.

## Example

```js run
function Ninja(name, village) {
  this.name = name; // this = the brand-new object
  this.village = village;
  this.hp = 100;
}

const naruto = new Ninja('Naruto', 'Leaf');
const gaara = new Ninja('Gaara', 'Sand');

console.log(naruto.name, naruto.village, naruto.hp);
console.log(gaara.name, gaara.village);
console.log(naruto instanceof Ninja);
```

```output
Naruto Leaf 100
Gaara Sand
true
```

## How it works

`new Ninja('Naruto', 'Leaf')` does four steps:

1. Create an empty object.
2. Set its prototype to `Ninja.prototype`, so it can use the methods there (Topic 20).
3. Call `Ninja` with `this` = the new object, passing the arguments.
4. If `Ninja` returned an **object**, return that. Otherwise return the new object.

Step 4 has a surprise: a constructor can replace the result with another object, but returning a [[primitive|primitive]] is ignored:

```js run
function Replaced() {
  this.a = 1;
  return { b: 2 }; // an object: new returns this instead
}

function Ignored() {
  this.a = 1;
  return 5; // a primitive: ignored
}

console.log(new Replaced());
console.log(new Ignored());
```

```output
{b: 2}
Ignored {a: 1}
```

Forgetting `new` turns it into a plain call. In strict code, `this` is `undefined` and the first `this.name = ...` throws. (In sloppy code it silently creates globals, which is worse.) Classes protect you: calling a class without `new` always throws a `TypeError`.

Not every function can be used with `new`. Arrow functions and methods written with the shorthand syntax (`{ greet() {} }`) aren't built to be constructors, so `new` on them throws a `TypeError`.

## Key points

- **`new Fn()` creates a new object and calls `Fn` with `this` = that object.**
- **The new object's prototype is `Fn.prototype`.**
- **Returning an object replaces the result;** returning a primitive is ignored.
- **Forgetting `new`:** a `TypeError` in strict code, silent globals in sloppy code.
- **Classes must be called with `new`;** [[arrow-function|arrow functions]] and shorthand methods can't be.
- **Convention:** constructor names start with a capital letter.

## Remember

- `new` makes a fresh object, links its prototype, and runs the function with `this` = that object.
- It returns the new object unless the function returns another object.
