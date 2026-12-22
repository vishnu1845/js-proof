## Definition

Most real [[proxy|Proxy]] uses follow a handful of patterns: **validation** (reject bad writes in `set`), **defaults** (return a fallback for missing keys in `get`), **negative indexes** and other key translations, **logging and tracing** (record operations, then forward them), **read-only views** (refuse every write), and **hiding** internal keys (`has`, `ownKeys`, `get`). Each one is a small handler that does its extra work and then forwards to the target with `Reflect`.

## Example

```js run
function validated(target, rules) {
  return new Proxy(target, {
    set(obj, key, value, receiver) {
      const check = rules[key];
      if (check && !check(value)) throw new TypeError(`invalid ${String(key)}: ${value}`);
      return Reflect.set(obj, key, value, receiver);
    },
  });
}

const soldier = validated(
  { name: 'Jean', age: 19 },
  {
    name: (v) => typeof v === 'string' && v.trim() !== '',
    age: (v) => Number.isInteger(v) && v >= 12,
  },
);

soldier.age = 20; // fine
try {
  soldier.age = 'old';
} catch (error) {
  console.log(error.message);
}
console.log(soldier.age);
```

```output
invalid age: old
20
```

## How it works

**Defaults for missing keys** (like Python's `defaultdict`):

```js run
const withDefault = (target, fallback) =>
  new Proxy(target, {
    get: (obj, key, receiver) => (key in obj ? Reflect.get(obj, key, receiver) : fallback),
  });

const titanKills = withDefault({ Levi: 58 }, 0);
console.log(titanKills.Levi, titanKills.Sasha, titanKills.Sasha + 1);
```

```output
58 0 1
```

**A read-only view** refuses every change, while the owner keeps the real object:

```js run
const readOnly = (target) =>
  new Proxy(target, {
    set: () => false, // false → TypeError in strict code
    deleteProperty: () => false,
    defineProperty: () => false,
  });

const state = { wall: 'Rose' };
const view = readOnly(state);
try {
  view.wall = 'Sina';
} catch (error) {
  console.log(error.name);
}
state.wall = 'Maria'; // the owner can still change it
console.log(view.wall);
```

```output
TypeError
Maria
```

**Hiding internal keys** combines three traps so `_secret` keys vanish from reads, `in` and key listings:

- `get`: return `undefined` for keys starting with `_`.
- `has`: return `false` for them.
- `ownKeys`: filter them out of `Reflect.ownKeys(target)`.

**Logging/tracing** wraps every trap with a log line and forwards with `Reflect`, which is how debugging tools and mocks spy on objects.

**Before reaching for a Proxy,** check whether something simpler works: setters in a [[class|class]] for validation (Topic 21), `??` for defaults, `Object.freeze` for read-only data, `.at(-1)` for negative indexes. Proxies shine when the set of keys is **open-ended** or when you must wrap objects you don't control.

## Key points

- **Validation:** check in `set`, throw or return `false`, else forward.
- **Defaults:** `get` returns a fallback when `!(key in target)`.
- **Read-only views:** `set`/`deleteProperty`/`defineProperty` return `false`.
- **Hiding keys** needs `get`, `has` and `ownKeys` together.
- **Prefer simpler tools** (setters, `??`, `freeze`, `.at()`) when they fit.

## Remember

- Every pattern = extra check + `return Reflect.x(...)`.
- A proxy view protects data from others, not from the target's owner.
