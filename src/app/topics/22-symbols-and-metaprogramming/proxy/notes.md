## Definition

A **Proxy** (ES2015) wraps a **target** object and lets you intercept the fundamental operations performed on it: reading a property (`get`), writing one (`set`), checking `in` (`has`), deleting (`deleteProperty`), listing keys (`ownKeys`), calling a function (`apply`), `new` (`construct`) and more. `new Proxy(target, handler)` returns the proxy; each method on the `handler` is called a **trap**. Operations without a trap pass straight through to the target.

## Example

```js run
const scout = { name: 'Mikasa', kills: 0 };
const log = [];

const watched = new Proxy(scout, {
  get(target, key) {
    log.push(`get ${String(key)}`);
    return target[key];
  },
  set(target, key, value) {
    log.push(`set ${String(key)}=${value}`);
    target[key] = value;
    return true; // report success
  },
});

watched.kills += 5; // a get, then a set
console.log(watched.name, scout.kills); // the target really changed
console.log(log);
```

```output
Mikasa 5
['get kills', 'set kills=5', 'get name']
```

## How it works

Every operation on an object maps to an internal method (`[[Get]]`, `[[Set]]`, `[[HasProperty]]`…), and every internal method has a matching trap:

| Operation                                    | Trap                                             |
| -------------------------------------------- | ------------------------------------------------ |
| `proxy.x`, `proxy[key]`                      | `get(target, key, receiver)`                     |
| `proxy.x = v`                                | `set(target, key, value, receiver)`              |
| `key in proxy`                               | `has(target, key)`                               |
| `delete proxy.x`                             | `deleteProperty(target, key)`                    |
| `Object.keys`, `for...in`, `Reflect.ownKeys` | `ownKeys(target)` (+ `getOwnPropertyDescriptor`) |
| `Object.defineProperty`                      | `defineProperty(target, key, descriptor)`        |
| `proxy(...args)` (function targets)          | `apply(target, thisArg, args)`                   |
| `new proxy(...args)`                         | `construct(target, args, newTarget)`             |
| `Object.getPrototypeOf`                      | `getPrototypeOf(target)`                         |

**Rules the engine enforces:**

- **`set`, `deleteProperty` and `defineProperty` must return `true`** for success. Returning a [[falsy|falsy]] value means "refused", which throws a `TypeError` in strict code.
- **Invariants:** a trap can't lie about properties the target has locked. If the target has a non-writable, non-configurable property, `get` must return its real value, or the engine throws a `TypeError`.
- **The proxy is a different object:** `proxy !== target`. Code holding the target directly bypasses every trap.

```js run
const sealed = Object.freeze({ rank: 'captain' });
const liar = new Proxy(sealed, { get: () => 'cadet' });

try {
  console.log(liar.rank);
} catch (error) {
  console.log(error.name); // the engine refuses the lie
}
const refuse = new Proxy({}, { set: () => false });
try {
  refuse.x = 1; // strict mode: a refused set throws
} catch (error) {
  console.log(error.name);
}
```

```output
TypeError
TypeError
```

**Watch out for:**

- **Private fields and built-ins with internal slots** (`Map`, `Set`, `Date`, [[class|class]] instances with `#fields`): their methods expect the real object as `this`, so calling them through a proxy throws a `TypeError` unless you bind methods to the target.
- **Performance:** every trapped operation is a function call; avoid proxies in very hot code.
- **`Proxy.revocable(target, handler)`** returns `{ proxy, revoke }`; after `revoke()` every operation on the proxy throws. Useful to hand out temporary access.

## Key points

- **`new Proxy(target, handler)`:** traps intercept fundamental operations.
- **No trap → the operation goes to the target unchanged.**
- **`set` / `deleteProperty` must return `true`;** a falsy result throws in strict code.
- **Invariants** stop traps from lying about locked properties.
- **Internal slots and `#private` fields** don't work through a proxy by default.

## Remember

- A proxy is a stand-in: same shape, your rules.
- Return `true` from `set`, or strict code throws.
