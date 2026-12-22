## Remember

**`this`** depends on how a function is called, not where it is written.

## Answer

In a method call, it is the object before the dot. With `new`, it is the new object. With `call`, `apply` or `bind`, it is what you pass. In a plain call it is `undefined` in strict mode. Arrow functions have no own `this`: they use the one around them.

## Add this

- When several rules fit, the order is: `new`, then `call`/`apply`/`bind`, then the object before the dot, then the plain call.
- In sloppy mode a plain call gives `globalThis`, which is `window` in a browser.

## Proof

```js run
const hero = {
  name: 'Mikasa',
  regular() {
    return this?.name;
  },
  arrow: () => typeof this,
};

const { regular } = hero;
console.log(hero.regular(), regular(), hero.arrow());
console.log(regular.call({ name: 'Levi' }));
```

```output
Mikasa undefined undefined
Levi
```

## Trap

The lost `this`: `setTimeout(hero.regular, 100)` passes only the function, not the object. Fix it with `() => hero.regular()` or `hero.regular.bind(hero)`.

## Follow-ups

### What is this in an event listener?

With a normal function it is the element that has the listener, the same as `event.currentTarget`. With an arrow function it is the `this` from outside.

### What is this at the top of a file?

In a module it is `undefined`. In a classic browser script it is `window`.
