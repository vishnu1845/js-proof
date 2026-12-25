## Remember

**Object.freeze** locks an object completely. **Object.seal** still lets you change the existing values. **const** only locks the variable.

## Answer

Freeze: no adding, no deleting, no changing. Seal: no adding and no deleting, but I can change values. Both are shallow: an object inside is still open. `const` is something else: the variable can't point to another value, but the object itself can change.

## Add this

- In strict mode a forbidden write throws a `TypeError`. In old scripts it fails silently.
- In daily work I rarely freeze. I make a copy with the change: `{ ...user, name: 'Zoro' }`.

## Proof

```js run
const frozen = Object.freeze({ name: 'Luffy', crew: { size: 9 } });
const sealed = Object.seal({ name: 'Zoro' });

sealed.name = 'Sanji'; // allowed
frozen.crew.size = 10; // allowed: freeze is shallow
try {
  frozen.name = 'Nami';
} catch (error) {
  console.log(error.name);
}
console.log(sealed.name, frozen.crew.size, Object.isFrozen(frozen));
```

```output
TypeError
Sanji 10 true
```

## Trap

"`const` makes an object immutable." You can still write `user.name = 'x'`. Only `user = {}` fails.

## Follow-ups

### How do you freeze the nested objects, too?

With a recursive `deepFreeze`: freeze every value that is an object, then the object itself. Watch out for cycles.

### What does `Object.preventExtensions` do?

The weakest of the three: no new properties, but you can still change and delete the old ones.
