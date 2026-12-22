## Definition

Three ES5 functions lock a whole object, each stronger than the last. **`Object.preventExtensions(obj)`** stops **new** properties. **`Object.seal(obj)`** also makes every property non-configurable: no adding, no deleting, but values can still change. **`Object.freeze(obj)`** also makes every data property non-writable: nothing can be added, deleted or changed. Check with `Object.isExtensible`, `Object.isSealed` and `Object.isFrozen`. All three are **shallow** and **permanent**.

## Example

```js run
const frozen = Object.freeze({ name: 'Sasuke', clan: 'Uchiha' });
const sealed = Object.seal({ name: 'Sakura', rank: 'genin' });

const attempt = (label, action) => {
  try {
    action();
    console.log(label, 'ok');
  } catch (error) {
    console.log(label, error.name);
  }
};

attempt('frozen: change', () => {
  frozen.name = 'Itachi';
});
attempt('sealed: change', () => {
  sealed.rank = 'chunin';
});
attempt('sealed: add', () => {
  sealed.village = 'Leaf';
});
attempt('sealed: delete', () => {
  delete sealed.name;
});

console.log(frozen.name, sealed.rank, Object.isFrozen(frozen), Object.isSealed(sealed));
```

```output
frozen: change TypeError
sealed: change ok
sealed: add TypeError
sealed: delete TypeError
Sasuke chunin true true
```

## How it works

|                     | add | delete | change value | change flags |
| ------------------- | --- | ------ | ------------ | ------------ |
| normal object       | ✓   | ✓      | ✓            | ✓            |
| `preventExtensions` | ✗   | ✓      | ✓            | ✓            |
| `seal`              | ✗   | ✗      | ✓            | ✗            |
| `freeze`            | ✗   | ✗      | ✗            | ✗            |

**Silent vs loud.** In sloppy scripts, blocked operations are silently ignored, which hides bugs. In strict code (modules, classes, `'use strict'`) they throw a `TypeError`, as above. Array methods always throw: `Object.freeze(list); list.push(1)` is a `TypeError` even in sloppy code.

**There's no undo.** You can't unfreeze, unseal or make an object extensible again; make a copy instead (`{ ...frozen }` gives a normal object).

**What freezing does not cover:**

- **Nested objects** stay mutable (shallow, lesson 5).
- **Accessors still run:** a frozen object's setter can still change state stored elsewhere (in a [[closure|closure]] or private field).
- **Internal data** of Maps, Sets and Dates isn't made of properties, so `Object.freeze(map)` doesn't stop `map.set(…)`.
- **The prototype** isn't frozen, so inherited methods can still be changed.

Freezing a [[primitive|primitive]] just returns it (`Object.freeze(42)` is `42`). And an empty object with extensions prevented counts as both sealed and frozen, since it has no properties left to change.

Use freezing for **constants and config** (`export const COLORS = Object.freeze({...})`), for enum-like objects, and in development to catch accidental mutations of shared state.

## Key points

- **`preventExtensions` < `seal` < `freeze`:** no add · + no delete · + no change.
- **Strict code throws a `TypeError`;** sloppy code silently ignores.
- **Shallow and permanent;** copy to get a mutable version.
- **Maps, Sets and Dates** keep working when frozen (internal data).
- **Good for constants, config and enum objects.**

## Remember

- Seal = fixed keys, changeable values. Freeze = nothing changes.
- Frozen means one level deep.
