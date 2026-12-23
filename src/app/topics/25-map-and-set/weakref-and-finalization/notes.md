## Definition

A **`WeakRef`** points to an object without keeping it alive. **`FinalizationRegistry`** can call a function after an object was removed from memory.

Both came with ES2021. They are tools for library authors: in normal app code you almost never need them.

## Example

```js run
const ref = new WeakRef({ name: 'Obito' });

const hero = ref.deref(); // the object, or undefined if it is gone
console.log(hero?.name ?? 'gone');
```

```output
Obito
```

## How it works

A normal variable holds an object strongly: it stays in memory. A `WeakRef` doesn't count. To use the object, call `deref()` and always check the result, because it can be `undefined`.

**The object can't disappear in the middle of your code.** After you create a `WeakRef` or call `deref()`, the object is safe until the current piece of code has finished:

```js run
const ref = new WeakRef({ hp: 100 });

console.log(ref.deref() === ref.deref()); // the same object, for sure
```

```output
true
```

**A cache that may forget.** Big images stay in the cache while someone uses them. If memory gets tight, they can go, and you load them again:

```js run
const cache = new Map();

function getImage(url) {
  const cached = cache.get(url)?.deref();
  if (cached) return `${cached.url} from cache`;

  const image = { url }; // think of a big image
  cache.set(url, new WeakRef(image));
  return `${image.url} loaded`;
}

console.log(getImage('/zoro.png'));
console.log(getImage('/zoro.png'));
```

```output
/zoro.png loaded
/zoro.png from cache
```

The keys of that `Map` stay, although the images are gone. Cleaning them up is a job for `FinalizationRegistry`:

```js run
const registry = new FinalizationRegistry((url) => {
  console.log('cleaned up', url); // maybe later, maybe never
});

const image = { url: '/zoro.png' };
registry.register(image, image.url);

console.log('registered');
```

```output
registered
```

You don't see "cleaned up" here, and that's the point: nobody promises when the [[callback|callback]] runs, or that it runs at all.

## Key points

- **Always check `deref()`:** it returns `undefined` when the object is gone.
- **Never put important work in a `FinalizationRegistry`** callback, like saving data or closing a file. Do that with `try/finally`.
- **Engines behave differently,** and so do versions of the same engine. A test that waits for cleanup is not reliable.
- **First choice is a `WeakMap`.** It solves most "don't keep it alive" problems, and it's much simpler.
- **In an interview:** say what they do, and that you avoid them.

## Remember

- `WeakRef`: `deref()` gives the object or `undefined`.
- Cleanup callbacks are not guaranteed, so never depend on them.
