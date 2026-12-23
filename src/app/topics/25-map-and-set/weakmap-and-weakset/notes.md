## Definition

A **`WeakMap`** is like a `Map`, but its keys are objects that are held **weakly**: when nothing else uses the object, the entry can be removed from memory.

A **`WeakSet`** is the same idea for a set of objects. You can't loop over them, and they have no `size`.

## Example

```js run
const notes = new WeakMap();
let hero = { name: 'Itachi' };

notes.set(hero, 'has a secret');

console.log(notes.get(hero), notes.has(hero));
console.log(notes.size, typeof notes.forEach);

hero = null; // nothing points to the object now: the entry may be cleaned up
```

```output
has a secret true
undefined undefined
```

## How it works

A normal `Map` holds its keys strongly. As long as the `Map` lives, every key object stays in memory, even if you forgot about it. That's a classic memory leak. A `WeakMap` holds the key weakly, so the [[garbage-collection|garbage collector]] may take it.

You can't see **when** that happens. So there is no `size`, no `keys()` and no loop: the answer would change from one moment to the next.

**Use 1: extra data about an object that isn't yours,** like a DOM element or an API result:

```js run
const clicks = new WeakMap();

function click(button) {
  clicks.set(button, (clicks.get(button) ?? 0) + 1);
}

const save = { id: 'save' }; // think of a DOM button
click(save);
click(save);

console.log(clicks.get(save));
console.log(save); // the object itself stays clean
```

```output
2
{id: 'save'}
```

**Use 2: a cache for objects.** When the object is gone, the cached result can go too:

```js run
const cache = new WeakMap();

function total(cart) {
  if (cache.has(cart)) return `${cache.get(cart)} (cached)`;
  const sum = cart.items.reduce((acc, n) => acc + n, 0);
  cache.set(cart, sum);
  return sum;
}

const cart = { items: [100, 250] };
console.log(total(cart));
console.log(total(cart));
```

```output
350
350 (cached)
```

**Use 3: `WeakSet` to mark objects** as "already seen" or "already handled":

```js run
const seen = new WeakSet();

function visit(node) {
  if (seen.has(node)) return 'seen before';
  seen.add(node);
  return 'new';
}

const node = {};
console.log(visit(node), visit(node), visit({}));
```

```output
new seen before new
```

**Keys must be objects.** Text and numbers throw, because they never "go away":

```js run
try {
  new WeakMap().set('name', 1);
} catch (error) {
  console.log(error.name);
}
```

```output
TypeError
```

Since ES2023, [[symbol|symbols]] are allowed too, except the shared ones from `Symbol.for`.

## Key points

- **Only the key is weak.** The value is held normally for as long as the key lives.
- **No loop, no `size`, no `clear`.** If you need a list of the keys, you need a `Map`.
- **Private data** was done with a `WeakMap` before `#private` fields (ES2022). Older libraries still do it.
- **"May be cleaned up"** is the right wording. The engine decides when, and you can't force it.

## Remember

- `WeakMap` = extra data about an object, without keeping the object alive.
- No loop and no `size`, because entries can disappear at any time.
