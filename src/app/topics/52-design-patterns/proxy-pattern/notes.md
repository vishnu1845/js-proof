## Definition

A **[[proxy|proxy]]** stands **in front of** an object and controls the access: it can check, count, load later or forbid.

JavaScript has it built in: **`new Proxy(target, handler)`**.

## Example

```js run
const settings = { volume: 50 };

const safe = new Proxy(settings, {
  set(target, key, value) {
    if (key === 'volume' && !(value >= 0 && value <= 100)) throw new RangeError('0 to 100');
    return Reflect.set(target, key, value);
  },
});

safe.volume = 80;
try {
  safe.volume = 500;
} catch (error) {
  console.log(error.message);
}
console.log(settings.volume);
```

```output
0 to 100
80
```

## How it works

**What is it used for?**

| Kind         | Example                                                 |
| ------------ | ------------------------------------------------------- |
| checks       | validation, as above                                    |
| reactivity   | Vue: "somebody has changed this value, update the page" |
| lazy loading | create the expensive object at the first access         |
| caching      | remember the results of calls                           |
| protection   | read only, or no access to `_private`                   |

**The idea works without `Proxy`,** too. A function in front of another one is enough:

```js run
function cachedApi(api) {
  const cache = new Map();
  return {
    getUser(id) {
      if (!cache.has(id)) cache.set(id, api.getUser(id));
      return cache.get(id);
    },
  };
}

let requests = 0;
const api = { getUser: (id) => (requests++, { id }) };
const users = cachedApi(api);

users.getUser(1);
users.getUser(1);
console.log(requests);
```

```output
1
```

**A small reactive system** in a few lines. That's the core idea of Vue:

```js run
function reactive(object, onChange) {
  return new Proxy(object, {
    set(target, key, value, receiver) {
      const old = target[key];
      const ok = Reflect.set(target, key, value, receiver);
      if (!Object.is(old, value)) onChange(key, value);
      return ok;
    },
  });
}

const state = reactive({ count: 0 }, (key, value) => console.log(`render: ${key} = ${value}`));
state.count++;
state.count = 1; // no change, no render
```

```output
render: count = 1
```

## Key points

- **Proxy or decorator?** A decorator **adds** something. A proxy **controls** the access. In code they look nearly the same.
- **Always use `Reflect`** in the handler, and return its result from `set`.
- **It costs some speed.** Don't use it in hot loops.
- **Nested objects** aren't covered automatically. The `get` trap must wrap them, too.
- **More about `Proxy`** in Topic 22.

## Remember

- It stands in front and controls.
- `new Proxy(target, { get, set })` with `Reflect`.
