## Definition

Three ways to ask "does this object have that property?": **`key in obj`** checks the object **and its [[prototype-chain|prototype chain]]**; **`obj.hasOwnProperty(key)`** checks only the object's [[own-property|own properties]], but is a method that can be missing or overridden; **`Object.hasOwn(obj, key)`** (ES2022) does the same own-only check safely. Comparing `obj.key !== undefined` is not a reliable check.

## Example

```js run
const ninja = { name: 'Tenten', weapon: undefined };

console.log('name' in ninja, Object.hasOwn(ninja, 'name'));
console.log('toString' in ninja, Object.hasOwn(ninja, 'toString')); // inherited
console.log('weapon' in ninja, ninja.weapon !== undefined); // exists, but holds undefined
console.log('team' in ninja, Object.hasOwn(ninja, 'team'));
```

```output
true true
true false
true false
false false
```

## How it works

| Check                     | Own | Inherited | Property set to `undefined` |
| ------------------------- | --- | --------- | --------------------------- |
| `key in obj`              | ✓   | ✓         | ✓ (exists)                  |
| `Object.hasOwn(obj, key)` | ✓   | ✗         | ✓ (exists)                  |
| `obj.key !== undefined`   | ✓   | ✓         | ✗ (looks missing)           |

**Which to use:**

- "Is this **my** data?" (JSON, records, dictionaries) → `Object.hasOwn`.
- "Can I use this, from anywhere in the chain?" (features, methods) → `in`.
- "Do I have a usable value?" → `obj.key !== undefined` or `obj.key ?? fallback` is fine, when an `undefined` value should count as missing.

**Why `Object.hasOwn` replaced `hasOwnProperty`:**

```js run
const dict = Object.create(null); // no prototype, no methods
dict.ramen = 2;
console.log(Object.hasOwn(dict, 'ramen'));
console.log(typeof dict.hasOwnProperty); // the method isn't there

const tricky = { hasOwnProperty: () => true }; // a data key with that name
console.log(tricky.hasOwnProperty('anything'), Object.hasOwn(tricky, 'anything'));
```

```output
true
undefined
true false
```

Older code wrote `Object.prototype.hasOwnProperty.call(obj, key)` to dodge both problems; `Object.hasOwn` is the short, safe version. For arrays, `in` checks indexes: `1 in ['a', , 'c']` is `false` (a hole).

## Key points

- **`in`:** own or inherited.
- **`Object.hasOwn`** (ES2022): own only, safe for any object.
- **`hasOwnProperty`** fails on null-prototype objects and can be overridden.
- **`!== undefined`** misses properties that exist with the value `undefined`.
- **Pick by the question:** my data → `hasOwn`; usable feature → `in`.

## Remember

- `Object.hasOwn(obj, key)` is the default own-property check.
- `in` looks up the prototype chain too.
