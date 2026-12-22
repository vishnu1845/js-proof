## Definition

`Object.freeze` is **shallow**: it locks the object's [[own-property|own properties]], but any object stored in them (nested objects, arrays) stays fully mutable. A **deep freeze** walks the whole structure and freezes every nested object too. There's no built-in one; it's a short recursive function, and it should handle **circular references** and leave **[[primitive|primitives]]** alone.

## Example

```js run
const config = Object.freeze({
  village: 'Leaf',
  hokage: { name: 'Tsunade', number: 5 },
});

config.hokage.name = 'Kakashi'; // allowed: the nested object isn't frozen
console.log(config.hokage.name, Object.isFrozen(config), Object.isFrozen(config.hokage));
```

```output
Kakashi true false
```

## How it works

A deep freeze freezes the object, then recurses into each own property value that is an object (or function):

```js
function deepFreeze(value) {
  if (value === null || (typeof value !== 'object' && typeof value !== 'function')) return value;
  if (Object.isFrozen(value)) return value; // already done (also stops cycles)

  Object.freeze(value); // freeze first, so a cycle back to it stops above
  for (const key of Reflect.ownKeys(value)) {
    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    if ('value' in descriptor) deepFreeze(descriptor.value); // skip getters: don't run them
  }
  return value;
}
```

Why each choice:

- **`Reflect.ownKeys`** includes [[symbol|symbol]] and non-[[enumerable|enumerable]] keys, which `Object.keys` would skip.
- **Freezing before recursing** plus the `isFrozen` check means a cycle (`a.self = a`) stops instead of recursing forever.
- **Reading [[property-descriptor|descriptors]]** instead of `value[key]` avoids running [[accessor-property|getters]].

A shorter version in action. The `push` throws because the nested array is [[frozen-object|frozen]] too and this page runs in [[strict-mode|strict mode]]:

```js run
function deepFreeze(value) {
  if (value === null || typeof value !== 'object' || Object.isFrozen(value)) return value;
  Object.freeze(value);
  for (const key of Reflect.ownKeys(value)) deepFreeze(value[key]);
  return value;
}

const settings = deepFreeze({ theme: { colors: ['orange', 'black'] } });
try {
  settings.theme.colors.push('blue');
} catch (error) {
  console.log(error.name, settings.theme.colors.length);
}
```

```output
TypeError 2
```

**Things to watch:**

- **Shared objects:** deep freezing walks into anything reachable, including objects other code still expects to change. Freeze data you own.
- **The `isFrozen` shortcut** skips objects that were already frozen shallowly, leaving their children unfrozen. If that matters, track visited objects in a `WeakSet` instead.
- **Maps, Sets, Dates** keep working after freezing (internal data); wrap them or convert them if you need them read-only.
- **Cost:** it touches every object once; fine for config and constants, wasteful for large data on every update.
- **TypeScript's `readonly` / `as const`** only checks at compile time; freezing is enforced at runtime.

## Key points

- **`Object.freeze` is one level deep.**
- **Deep freeze = freeze, then recurse into object values.**
- **Guard cycles** (freeze first + `isFrozen`, or a `WeakSet`).
- **Use `Reflect.ownKeys`** to cover symbols and hidden keys.
- **Maps/Sets/Dates and shared objects** need extra thought.

## Remember

- Frozen at the top doesn't mean frozen inside.
- Deep freeze your constants, not other people's objects.
