## Definition

`new Fn(...args)` builds an object in four steps: it **creates** an empty object, **links** its `[[Prototype]]` to `Fn.prototype`, **runs** `Fn` with `this` set to the new object, and **returns** it (unless `Fn` returns an object of its own). Topic 12 covered the `this` part; this lesson is about the prototype link.

## Example

The link is made when the object is created, and it's live:

```js run
function Hero(name) {
  this.name = name;
}

const goku = new Hero('Goku');

// added AFTER goku was created
Hero.prototype.power = function () {
  return `${this.name} powers up`;
};

console.log(goku.power()); // goku is linked to Hero.prototype, so it sees it
```

```output
Goku powers up
```

## How it works

In step 2, `new` reads `Fn.prototype` **at that moment** and links the new object to that object. Two things follow:

- **Adding to `Fn.prototype` later** reaches every existing instance, because they all link to the same object.
- **Replacing `Fn.prototype` with a new object** later does **not** move existing instances: they stay linked to the old object. Only new instances use the new one.

If `Fn.prototype` isn't an object when `new` runs (say you set it to `null`), the new object links to `Object.prototype` instead.

Inside a function, **`new.target`** (ES2015) tells you how it was called: it's the function itself with `new`, and `undefined` for a plain call. That lets a constructor detect a missing `new`:

```js run
function Ninja(name) {
  if (!new.target) {
    return new Ninja(name); // called without new: do it properly
  }
  this.name = name;
}

const a = new Ninja('Sakura');
const b = Ninja('Ino'); // forgot new, still works

console.log(a.name, b.name, b instanceof Ninja);
```

```output
Sakura Ino true
```

Classes do this check for you: calling a class without `new` throws a `TypeError`. With `extends`, `new.target` is the class actually being created, which is how a parent constructor knows which child it's building.

## Key points

- **Four steps:** create, link to `Fn.prototype`, run with `this`, return.
- **The link is set once, at creation,** to whatever `Fn.prototype` is then.
- **Adding methods to `Fn.prototype` later** reaches existing instances.
- **Replacing `Fn.prototype` later** doesn't affect existing instances.
- **`new.target`** is `undefined` in a plain call: use it to catch a missing `new`.
- **Classes throw** when called without `new`.

## Remember

- `new` links the object to the function's `.prototype` at creation time.
- Change the prototype object and everyone sees it; replace it and only new objects do.
