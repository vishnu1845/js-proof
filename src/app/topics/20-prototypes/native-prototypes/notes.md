## Definition

The built-in methods you use every day live on **native prototypes**: `map` and `filter` on `Array.prototype`, `toUpperCase` on `String.prototype`, `call` and `bind` on `Function.prototype`, and so on. Arrays, strings and functions find them through their [[prototype-chain|prototype chain]]. You _can_ add your own methods to these objects, but outside of a correct [[polyfill|polyfill]] you **shouldn't**.

## Example

```js run
const crew = ['Luffy', 'Zoro'];

console.log(Object.hasOwn(crew, 'map')); // not on the array itself
console.log(Object.hasOwn(Array.prototype, 'map')); // on its prototype
console.log('Goku'.toUpperCase === String.prototype.toUpperCase);
console.log(Object.getPrototypeOf(Math.max) === Function.prototype);
```

```output
false
true
true
true
```

## How it works

A string is a [[primitive|primitive]], but `'Goku'.toUpperCase()` still works: the engine looks the method up on `String.prototype` as if the string were wrapped in an object (Topic 02, [[wrapper-object|wrapper objects]]). Every built-in type has its prototype: `Number.prototype`, `Date.prototype`, `Promise.prototype`, `Map.prototype`…

Because the prototypes are ordinary objects, you could add `Array.prototype.last = ...` and every array would get it. This is called **monkey patching**, and it's a bad idea in shared code:

- **Clashes with future JavaScript.** A library once added its own `Array.prototype.flatten`. When the language wanted a real `flatten`, it would have broken many websites, so the standard method was renamed `flat` instead. `includes` was named that, instead of `contains`, for the same reason.
- **Clashes with other code.** Two libraries patching the same name silently overwrite each other.
- **Enumerable by accident.** A plain assignment creates an enumerable property, so it shows up in every `for...in` over arrays.

The one accepted use is a **polyfill**: adding a standard method to old engines that lack it, exactly as the spec describes, and only if it's missing (`if (!Array.prototype.at) { ... }`).

Don't confuse this with **[[prototype-pollution|prototype pollution]]**, a security bug. If code copies untrusted data key by key, a key named `"__proto__"` reaches `Object.prototype` and adds properties to **every** object:

```js run
function merge(target, source) {
  for (const key in source) {
    if (typeof source[key] === 'object') {
      target[key] = merge(target[key] ?? {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

const attack = JSON.parse('{"__proto__": {"isAdmin": true}}');
merge({}, attack);

console.log({}.isAdmin); // every object is now "admin"
delete Object.prototype.isAdmin; // clean up
```

```output
true
```

Defences: skip the keys `__proto__`, `constructor` and `prototype` when merging, build lookup objects with `Object.create(null)` or use a `Map`, and validate input.

## Key points

- **Built-in methods live on native prototypes,** found through the chain.
- **Primitives use their wrapper's prototype** (`String.prototype`, `Number.prototype`).
- **Don't add methods to built-in prototypes** (monkey patching): future clashes, library clashes.
- **Polyfills are the exception:** spec-exact, only when missing, non-enumerable.
- **Prototype pollution** is a security bug: untrusted `__proto__` keys modify `Object.prototype`.
- **Defend merges:** skip `__proto__`/`constructor`/`prototype`, use `Object.create(null)` or `Map`.

## Remember

- `map`, `toUpperCase` and friends come from native prototypes.
- Don't patch them in your own code; only spec-exact polyfills may add to them.
