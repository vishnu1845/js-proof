## Definition

These [[polyfill|polyfills]] show that you understand **prototypes**: `Object.create` makes an object with a given prototype, `new` adds the constructor call, and `instanceof` walks up the [[prototype-chain|prototype chain]].

## Example

```js run
function myNew(Constructor, ...args) {
  const object = Object.create(Constructor.prototype); // 1. new object, linked
  const result = Constructor.apply(object, args); // 2. run with this = object
  return Object(result) === result ? result : object; // 3. a returned object wins
}

function Hero(name) {
  this.name = name;
}
Hero.prototype.greet = function () {
  return `I am ${this.name}`;
};

console.log(myNew(Hero, 'Naruto').greet());
```

```output
I am Naruto
```

## How it works

**`Object.create`, the old trick:** an empty function borrows the prototype:

```js run
function myCreate(prototype) {
  function Empty() {}
  Empty.prototype = prototype;
  return new Empty();
}

const animal = { legs: 4 };
const cat = myCreate(animal);
console.log(cat.legs, Object.getPrototypeOf(cat) === animal, Object.keys(cat).length);
```

```output
4 true 0
```

**`instanceof`:** go up until you find it, or until the end:

```js run
function myInstanceof(object, Constructor) {
  let prototype = Object(object) === object ? Object.getPrototypeOf(object) : null;
  while (prototype !== null) {
    if (prototype === Constructor.prototype) return true;
    prototype = Object.getPrototypeOf(prototype);
  }
  return false;
}

console.log(myInstanceof([], Array), myInstanceof([], Object), myInstanceof('text', String));
```

```output
true true false
```

**`Object.assign`** copies the **own, [[enumerable|enumerable]]** properties, also [[symbol|symbols]], from left to right into the target, and returns the target. `null` and `undefined` as a source are ignored.

## Key points

- **`Object(x) === x`** is a short test for "is it an object (or function)?".
- **`Object.create(null)`** can't be made with the old trick. A function's prototype `null` falls back to `Object.prototype`.
- **`Object.assign` calls [[accessor-property|getters]]** and copies only their result.
- **Practice more:** `new` is in Topic 12, `instanceof` in Topic 20.

## Remember

- `new`: create, link, call, return.
- `instanceof`: walk up the chain.
