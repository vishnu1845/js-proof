## Definition

`const` means the **variable** can't be pointed at another value. It doesn't make the **value** unchangeable. A `const` object or array can still be changed inside: add properties, push items, edit fields. To stop changes to the object itself, use `Object.freeze()`.

## Example

```js run
const team = ['Naruto'];
team.push('Sasuke'); // changing the array: allowed
console.log(team);

try {
  team = ['Sakura']; // pointing the name at a new array: not allowed
} catch (error) {
  console.log(error.name);
}
```

```output
['Naruto', 'Sasuke']
TypeError
```

## How it works

A variable holding an object holds a **reference** to it (Topic 02). `const` locks the reference: `team` will always point at the same array. What's inside that array is a separate question, and `const` doesn't answer it.

For [[primitive|primitives]], `const` does feel immutable, because primitives can't change anyway: a `const` number can only stay that number.

To lock an object's own properties, freeze it. In strict code (every module), writing to a frozen object throws:

```js run
const config = Object.freeze({ theme: 'dark', fontSize: 16 });

try {
  config.theme = 'light';
} catch (error) {
  console.log(error.name);
}
console.log(config.theme, Object.isFrozen(config));
```

```output
TypeError
dark true
```

`Object.freeze` is **shallow**: objects nested inside are still changeable.

```js run
const squad = Object.freeze({ name: 'Team 7', members: ['Naruto'] });
squad.members.push('Sasuke'); // the inner array isn't frozen

console.log(squad.members);
console.log(Object.isFrozen(squad), Object.isFrozen(squad.members));
```

```output
['Naruto', 'Sasuke']
true false
```

For a deep freeze, freeze every nested object too (see Practice). Often a simpler habit works better: don't change shared objects at all, and build new ones with spread (`{ ...config, theme: 'light' }`).

## Key points

- **`const` locks the binding, not the value.** `team.push()` works; `team = []` throws.
- **Primitives in a `const` never change** because primitives are immutable anyway.
- **`Object.freeze(obj)`** stops adding, removing and changing its own properties (silently in sloppy code, `TypeError` in strict code).
- **Freeze is shallow:** nested objects stay changeable unless you freeze them too.
- **Prefer making new objects** with spread over changing shared ones.

## Remember

- `const` = the name always points at the same value; the value can still change inside.
- `Object.freeze` locks one level; nested objects need their own freeze.
