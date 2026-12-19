## Definition

A [[closure]] keeps the variables it uses alive for as long as the function itself can still be reached. That's how state survives between calls. It also means memory you no longer need stays in use until every function that can reach it is gone. Then the [[garbage-collection|garbage collector]] frees it.

## Example

`rows` is only needed to count the rows, but the returned function keeps the whole array alive:

```js run
function makeReport() {
  const rows = new Array(100_000).fill('row'); // a lot of data
  return () => `${rows.length} rows`;
}

const report = makeReport();
console.log(report());
```

```output
100000 rows
```

Keep only what the function needs. Now nothing holds on to the big array after `makeReport` returns:

```js run
function makeReport() {
  const rows = new Array(100_000).fill('row');
  const count = rows.length; // the only thing we need later
  return () => `${count} rows`;
}

const report = makeReport();
console.log(report());
```

```output
100000 rows
```

## How it works

JavaScript frees memory that nothing can **reach** any more. Your code reaches a function through a variable, an object property, a timer, an event listener and so on. While a function is reachable, so is every variable it closes over.

So a closure lives as long as whatever holds it. To let it go, drop the last reference: set the variable to `null`, remove the item from the array or map, clear the timer, remove the listener.

Timers and listeners are the common leaks, because they hold their callback (and its closure) until you stop them. Stop a repeating timer when you're done:

```js run
let ticks = 0;

const id = setInterval(() => {
  ticks += 1;
  console.log(`tick ${ticks}`);
  if (ticks === 3) clearInterval(id); // the callback and its closure can be freed now
}, 10);
```

```output
tick 1
tick 2
tick 3
```

For listeners, an `AbortController` removes everything it was passed to with one `abort()`:

```js run dom
const button = document.createElement('button');
document.body.append(button);

const controller = new AbortController();
let clicks = 0;

button.addEventListener('click', () => (clicks += 1), { signal: controller.signal });

button.click();
controller.abort(); // removes the listener, so its closure can be freed
button.click();

console.log(clicks);
```

```output
1
```

A cache in a closure grows forever unless you limit it. When the keys are objects, a `WeakMap` lets each entry go as soon as its key object is gone:

```js run
function memoizeByObject(fn) {
  const cache = new WeakMap(); // doesn't keep the key objects alive

  return (obj) => {
    if (!cache.has(obj)) cache.set(obj, fn(obj));
    return cache.get(obj);
  };
}

let runs = 0;
const describe = memoizeByObject((ninja) => {
  runs += 1;
  return `${ninja.name} (${ninja.rank})`;
});

const kakashi = { name: 'Kakashi', rank: 'Jonin' };
console.log(describe(kakashi), describe(kakashi));
console.log(`worked out ${runs} time`);
```

```output
Kakashi (Jonin) Kakashi (Jonin)
worked out 1 time
```

## Key points

- **Reachable = alive:** a closure's variables live while the function can be reached, and are freed some time after it can't.
- **Keep closures small:** copy out what you need (`count`), don't capture big data you won't use. Engines may free variables no function uses, but you can't rely on it.
- **Stop what holds callbacks:** `clearInterval`, `clearTimeout`, `removeEventListener` or `AbortController`, unsubscribe from observers.
- **Limit caches:** cap the size (drop the oldest entry), or use `WeakMap` when the keys are objects.
- **`WeakRef` and `FinalizationRegistry` (ES2021)** exist, but MDN advises avoiding them where possible: when (or whether) garbage collection runs is up to the engine.
- **Find leaks** with the browser's Memory panel: take a heap snapshot, look for objects that should be gone and follow their retainers, often a `(closure)`.

## Remember

- A closure keeps its variables alive as long as the function is reachable.
- Clear timers, remove listeners and limit caches, so closures you no longer need can be freed.
