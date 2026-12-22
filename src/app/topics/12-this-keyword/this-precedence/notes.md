## Definition

When more than one rule could apply to a call, they have a fixed order of priority: **`new`** beats **explicit** (`bind`, `call`, `apply`), which beats **implicit** (`obj.method()`), which beats **default** (plain call). **Arrow functions** sit outside the rules: they always use the outer `this`, whatever the call looks like.

## Example

`new` wins over `bind`:

```js run
function Ninja(name) {
  this.name = name;
}

const target = { name: 'Kakashi' };
const BoundNinja = Ninja.bind(target);

const ninja = new BoundNinja('Mikasa'); // new beats the bound this
console.log(ninja.name, target.name);
console.log(ninja instanceof Ninja);
```

```output
Mikasa Kakashi
true
```

## How it works

To find `this` for any call, ask these questions in order and stop at the first "yes":

1. **Is it an [[arrow-function|arrow function]]?** Use the `this` around it. Done.
2. **Is it called with `new`?** `this` is the brand-new object (even for a [[bound-function|bound function]]).
3. **Is it a bound function, or called with `call`/`apply`?** `this` is the given value.
4. **Is it called as `obj.method()`?** `this` is `obj`.
5. **Otherwise (a plain call):** `undefined` in strict code, the [[global-object|global object]] in sloppy code.

Explicit beats implicit, so `call` can redirect a method call, and a bound function keeps its `this` even when stored on another object:

```js run
function who() {
  return this.name;
}

const goku = { name: 'Goku', who };
const vegeta = { name: 'Vegeta' };

console.log(goku.who.call(vegeta)); // explicit beats implicit

const gohan = { name: 'Gohan', who: who.bind(vegeta) };
console.log(gohan.who()); // a bound function ignores the dot
```

```output
Vegeta
Vegeta
```

Two tricky call shapes look like method calls but aren't, or look different but are:

- `(goku.who)()`: parentheses alone keep the reference, so it's still a method call (`this` = `goku`).
- `(0, goku.who)()` or `(flag && goku.who)()`: an operator produces just the function value, so it's a plain call. Bundlers use `(0, fn)()` on purpose to call imported functions without a `this`.

## Key points

- **Order: `new` > explicit (`bind`/`call`/`apply`) > implicit (`obj.fn()`) > default.**
- **Arrows are outside the order:** always the outer `this`.
- **`new` overrides a bound `this`,** but keeps the bound arguments.
- **A bound function ignores the object before the dot** and `call`'s `thisArg`.
- **`(obj.fn)()` is still a method call;** `(0, obj.fn)()` is a plain call.
- **Find the call site, then walk the five questions.**

## Remember

- Arrow? Outer `this`. Otherwise: `new` > bind/call/apply > `obj.fn()` > plain call.
- Plain call: `undefined` in strict code.
