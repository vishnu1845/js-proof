## Definition

**Reactivity** means "when data changes, the things that depend on it update automatically". Frameworks like Vue 3, MobX and Solid's stores build it with Proxies: the `get` trap **tracks** which code read which property, and the `set` trap **triggers** that code again when the property changes. The core fits in about 30 lines, which is a great way to understand both Proxies and modern frontend frameworks.

## Example

```js run
const deps = new WeakMap(); // target → Map(key → Set(effects))
let activeEffect = null;

function track(target, key) {
  if (!activeEffect) return;
  if (!deps.has(target)) deps.set(target, new Map());
  const byKey = deps.get(target);
  if (!byKey.has(key)) byKey.set(key, new Set());
  byKey.get(key).add(activeEffect);
}

function trigger(target, key) {
  deps
    .get(target)
    ?.get(key)
    ?.forEach((effect) => effect());
}

function reactive(target) {
  return new Proxy(target, {
    get(obj, key, receiver) {
      track(obj, key); // who is reading this?
      return Reflect.get(obj, key, receiver);
    },
    set(obj, key, value, receiver) {
      const changed = !Object.is(obj[key], value);
      const ok = Reflect.set(obj, key, value, receiver);
      if (changed) trigger(obj, key); // re-run whoever read it
      return ok;
    },
  });
}

function effect(fn) {
  const run = () => {
    activeEffect = run;
    fn();
    activeEffect = null;
  };
  run();
}

const squad = reactive({ leader: 'Levi', members: 4 });
effect(() => console.log(`${squad.leader} leads ${squad.members}`));

squad.members = 5; // re-runs the effect
squad.leader = 'Hange'; // re-runs again
squad.members = 5; // same value: nothing happens
```

```output
Levi leads 4
Levi leads 5
Hange leads 5
```

## How it works

1. **`effect(fn)`** runs `fn` once with `activeEffect` set, so every property `fn` reads gets recorded.
2. **`get` → `track`:** stores "this effect depends on `squad.members`" in a `WeakMap` → `Map` → `Set` structure. The `WeakMap` lets unused objects be garbage collected.
3. **`set` → `trigger`:** looks up the effects that read that key and re-runs them. Comparing with `Object.is` first skips no-op writes.

That's the same design as Vue 3's `reactive()` and `effect()` (and the idea behind Angular signals, which track reads of `signal()` calls instead of property reads).

What real libraries add on top:

- **Deep reactivity:** wrap nested objects lazily in `get` (return `reactive(value)` for objects), with a cache so the same object always gets the same [[proxy|proxy]].
- **Cleanup:** before re-running an effect, remove it from old dependency sets, so it doesn't run for data it no longer reads.
- **Batching:** queue triggered effects and run them once in a [[microtask|microtask]], instead of once per write.
- **Arrays and collections:** `push` changes both an index and `length`; Maps and Sets need special handling (internal slots, lesson 3).
- **`has`/`ownKeys` tracking** for `in` checks and loops.

A simpler cousin is an **observer**: a proxy that calls `onChange(path, value)` on every write, useful for autosave, undo stacks and dirty-checking forms (see the exercise).

## Key points

- **Reactivity = track reads in `get`, re-run on `set`.**
- **`effect`** sets an "active effect" so reads know who's reading.
- **Store dependencies in `WeakMap → Map → Set`.**
- **Skip writes that don't change the value** (`Object.is`).
- **Real libraries add** deep wrapping, cleanup and batching.

## Remember

- The `get` trap answers "who depends on this?"; the `set` trap answers "who needs to know?".
- Vue's reactivity is a Proxy plus a dependency map.
