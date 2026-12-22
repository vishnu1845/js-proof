## Remember

**`const`** can't be reassigned, **`let`** can, and both are block scoped. **`var`** is function scoped and is the old way.

## Answer

`var` can be declared twice, and before its line it is `undefined`. `let` and `const` throw an error before their line. I use `const` by default, `let` when the value must change, and never `var` in new code.

## Add this

- `const` protects the variable, not the value. The object inside can still change.
- At the top of a classic script, `var` creates a property on `window`. `let` and `const` don't.

## Proof

```js run
if (true) {
  var a = 1;
  let b = 2;
}
console.log(typeof a, typeof b);

const hero = { name: 'Goku' };
hero.name = 'Vegeta'; // allowed: the object changes, not the variable
console.log(hero.name);
```

```output
number undefined
Vegeta
```

## Trap

Saying "`const` means the value can't change". Say "the variable can't be assigned again". For a value that can't change, use `Object.freeze`, and it only protects the first level.

## Follow-ups

### Why do we need let if const is safer?

For values that really change: counters, loop variables, a running total. `const` tells the reader that nothing will be assigned later.

### Are let and const hoisted?

Yes. The engine knows them from the start of the block, but reading them before their line throws a `ReferenceError`. That time is the temporal dead zone.
