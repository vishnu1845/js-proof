## Definition

An object's **own properties** are the ones stored on the object itself; **inherited** ones are found through its [[prototype-chain|prototype chain]]. When you **assign** a property that exists further up the chain, JavaScript creates a new own property that **[[shadowing|shadows]]** (hides) the inherited one; the prototype stays unchanged. Reading walks the chain, writing doesn't.

## Example

```js run
const defaults = { theme: 'dark', lang: 'en' };
const settings = Object.create(defaults);

settings.theme = 'light'; // creates an own property on settings

console.log(settings.theme, defaults.theme);
console.log(Object.hasOwn(settings, 'theme'), Object.hasOwn(settings, 'lang'));
console.log('lang' in settings);

delete settings.theme; // removes the own one: the inherited one shows again
console.log(settings.theme);
```

```output
light dark
true false
true
dark
```

## How it works

**Checking where a property is:**

| Check                                                   | Own            | Inherited      |
| ------------------------------------------------------- | -------------- | -------------- |
| `Object.hasOwn(obj, key)` (ES2022)                      | ✓              | ✗              |
| `key in obj`                                            | ✓              | ✓              |
| `Object.keys(obj)`, `Object.entries`, spread `{...obj}` | ✓ (enumerable) | ✗              |
| `for...in`                                              | ✓ (enumerable) | ✓ (enumerable) |

`Object.hasOwn` replaces the older `obj.hasOwnProperty(key)`, which fails on `Object.create(null)` objects and when an object has its own `hasOwnProperty` key.

**Writing** usually creates an own property, but two kinds of inherited property change that:

- **A setter** on the prototype runs instead: the assignment calls it, and no own property is created.
- **A read-only (non-writable) property** on the prototype blocks the assignment: ignored in sloppy code, a `TypeError` in strict code. This "override mistake" bites when a prototype is frozen:

```js run
const base = Object.freeze({ rank: 'Genin' });
const lee = Object.create(base);

try {
  lee.rank = 'Jonin'; // blocked by the read-only inherited rank
} catch (error) {
  console.log(error.name);
}

Object.defineProperty(lee, 'rank', { value: 'Jonin', enumerable: true }); // this works
console.log(lee.rank, base.rank);
```

```output
TypeError
Jonin Genin
```

`Object.defineProperty` always works on the object itself, so it can shadow even a read-only inherited property.

Shadowing methods is how a subclass **overrides** a parent method: the child's version on `Child.prototype` is found first, and `super.method()` reaches the parent's.

## Key points

- **Own** = on the object; **inherited** = found through the chain.
- **Assigning creates an own property** that shadows the inherited one.
- **`delete` removes only own properties;** the inherited one shows again.
- **`Object.hasOwn`** for own checks; **`in`** checks the whole chain.
- **`Object.keys` / spread: own only;** `for...in`: own and inherited (enumerable).
- **Inherited setters and read-only properties** change what assignment does; `defineProperty` always defines on the object.

## Remember

- Reading walks the chain, writing creates an own property.
- `Object.hasOwn(obj, key)` asks "is it really mine?".
