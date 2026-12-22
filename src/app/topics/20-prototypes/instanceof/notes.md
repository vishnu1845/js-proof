## Definition

`obj instanceof Fn` checks whether **`Fn.prototype` appears anywhere in `obj`'s [[prototype-chain|prototype chain]]**. It doesn't check who created the object or whether the constructor ever ran, only the chain. A class can change this check with a static **`Symbol.hasInstance`** method (ES2015).

## Example

```js run
class Shinobi {}
class Jonin extends Shinobi {}

const kakashi = new Jonin();

console.log(kakashi instanceof Jonin);
console.log(kakashi instanceof Shinobi); // Shinobi.prototype is further up the chain
console.log(kakashi instanceof Object);
console.log([] instanceof Array, [] instanceof Object);
```

```output
true
true
true
true true
```

## How it works

For `kakashi instanceof Shinobi`, the engine takes `Shinobi.prototype` and walks `kakashi`'s chain: `Jonin.prototype` (no), `Shinobi.prototype` (yes) → `true`. If it reaches `null` first, the answer is `false`.

Because only the chain matters, some results surprise people:

```js run
function Hero() {
  throw new Error('never runs');
}

const fake = Object.create(Hero.prototype); // the constructor never ran
const bare = Object.create(null); // no chain at all

console.log(fake instanceof Hero);
console.log(bare instanceof Object);
console.log('Goku' instanceof String); // primitives have no chain of their own
```

```output
true
false
false
```

More limits:

- **Primitives are never `instanceof` anything.** Use `typeof` for them.
- **Replacing `Fn.prototype`** makes older instances fail the test (lesson 5).
- **Different realms.** An array from an iframe or another worker has that window's `Array.prototype`, so `instanceof Array` is `false` there. Use **`Array.isArray(value)`**, which works across realms.
- **The right side must be callable,** or `instanceof` throws a `TypeError`.

`Fn.prototype.isPrototypeOf(obj)` asks the same question the other way round. And `Symbol.hasInstance` lets a class decide for itself:

```js run
class Even {
  static [Symbol.hasInstance](value) {
    return Number.isInteger(value) && value % 2 === 0;
  }
}

console.log(4 instanceof Even, 3 instanceof Even);
```

```output
true false
```

## Key points

- **`obj instanceof Fn`** = "is `Fn.prototype` in `obj`'s chain?"
- **It checks the chain, not the constructor call:** `Object.create(Fn.prototype)` passes.
- **Primitives always give `false`;** use `typeof`.
- **`Object.create(null)` objects aren't `instanceof Object`.**
- **Across iframes/workers it fails;** use `Array.isArray` for arrays.
- **`Symbol.hasInstance`** lets a class customise the check.

## Remember

- `instanceof` walks the prototype chain looking for `Fn.prototype`.
- Use `Array.isArray` for arrays and `typeof` for [[primitive|primitives]].
