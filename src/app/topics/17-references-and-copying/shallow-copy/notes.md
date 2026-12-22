## Definition

A **shallow copy** creates a new outer object (or array) with the same top-level properties. **Primitive values are copied; nested objects are not:** the copy holds references to the **same** nested objects as the original. Tools: object spread `{ ...obj }` (ES2018), `Object.assign({}, obj)` (ES2015), and for arrays `[...arr]`, `arr.slice()`, `Array.from(arr)`.

## Example

```js run
const luffy = { name: 'Luffy', crew: ['Zoro'], ship: { name: 'Merry' } };
const copy = { ...luffy };

copy.name = 'Lucy'; // top level: only the copy changes
copy.crew.push('Nami'); // nested: shared with the original
copy.ship = { name: 'Sunny' }; // replacing a nested object: only the copy changes

console.log(luffy.name, luffy.crew, luffy.ship.name);
console.log(copy === luffy, copy.crew === luffy.crew);
```

```output
Luffy ['Zoro', 'Nami'] Merry
false true
```

## How it works

A shallow copy is one level deep. **Changing** a top-level property of the copy is safe; **reaching into** a nested object and mutating it changes the object both share. **Replacing** a nested property with a new object is safe, which is exactly how immutable updates work: copy every level you change, share the rest.

```js run
const state = { user: { name: 'Nami', address: { city: 'Cocoyasi' } }, items: ['map'] };

// update one nested field without mutating anything
const next = {
  ...state,
  user: { ...state.user, address: { ...state.user.address, city: 'Water 7' } },
};

console.log(state.user.address.city, next.user.address.city);
console.log(next.items === state.items); // untouched parts are shared, which is fine
```

```output
Cocoyasi Water 7
true
```

**Spread vs `Object.assign`:**

- `{ ...a, ...b }` always creates a **new** object; later properties win.
- `Object.assign(target, ...sources)` **mutates** `target` and returns it. `Object.assign({}, a)` is a copy; `Object.assign(a, b)` changes `a`.
- `Object.assign` uses **setters** on the target; spread **defines** plain properties.
- Both copy only **own [[enumerable|enumerable]]** properties (including [[symbol|symbol]] keys), read [[accessor-property|getters]] as values, and drop the prototype (a class instance becomes a plain object).

## Key points

- **Shallow = one level:** nested objects stay shared.
- **Mutating nested data in a copy** changes the original too.
- **Replace, don't mutate:** copy each level you change.
- **Spread makes a new object; `Object.assign` mutates its first argument.**
- **Prototypes, getters and non-enumerable properties** are not kept.

## Remember

- `{ ...obj }` and `[...arr]` copy the top level only.
- Immutable nested update = spread at every level on the path.
