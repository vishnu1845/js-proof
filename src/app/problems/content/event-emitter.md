## Problem

Write a class `EventEmitter` with `on(event, listener)`, `off(event, listener)`, `once(event, listener)` and `emit(event, ...args)`. Listeners run in the order they were added.

## Usage

```js
const emitter = new EventEmitter();
const greet = (name) => console.log('Hi', name);

emitter.on('join', greet);
emitter.emit('join', 'Luffy'); // Hi Luffy
emitter.off('join', greet);
emitter.emit('join', 'Zoro'); // nothing
```

## Ask first

- **What happens when nobody listens?** Nothing, no error.
- **Can the same listener be added twice?** Here once is enough, so a Set fits.
- **What does `on` return?** Here a function that unsubscribes. It is handy and modern.

## Hints

1. Store the listeners in a `Map`: event name → `Set` of functions.
2. `emit` gets the Set and calls each function with the arguments. Nobody listening is fine: use `?.` or `?? []`.
3. `once` can use `on`: wrap the listener in a function that first removes itself, then calls the listener.

## Starter

```js
class EventEmitter {
  on(event, listener) {
    // Your code here
  }

  off(event, listener) {}

  once(event, listener) {}

  emit(event, ...args) {}
}

const emitter = new EventEmitter();
emitter.on('join', (name) => console.log('Hi', name));
emitter.emit('join', 'Luffy'); // Hi Luffy
```

## Tests

```js
test('on and emit, with arguments', () => {
  const emitter = new EventEmitter();
  const seen = [];
  emitter.on('a', (...args) => seen.push(args));
  emitter.emit('a', 1, 2);
  expect(seen).toEqual([[1, 2]]);
});
test('listeners run in order', () => {
  const emitter = new EventEmitter();
  const seen = [];
  emitter.on('a', () => seen.push('first'));
  emitter.on('a', () => seen.push('second'));
  emitter.emit('a');
  expect(seen).toEqual(['first', 'second']);
});
test('off removes only that listener', () => {
  const emitter = new EventEmitter();
  const seen = [];
  const one = () => seen.push(1);
  emitter.on('a', one);
  emitter.on('a', () => seen.push(2));
  emitter.off('a', one);
  emitter.emit('a');
  expect(seen).toEqual([2]);
});
test('once runs one time', () => {
  const emitter = new EventEmitter();
  let calls = 0;
  emitter.once('a', () => calls++);
  emitter.emit('a');
  emitter.emit('a');
  expect(calls).toBe(1);
});
test('a once listener can be removed with off', () => {
  const emitter = new EventEmitter();
  let calls = 0;
  const listener = () => calls++;
  emitter.once('a', listener);
  emitter.off('a', listener);
  emitter.emit('a');
  expect(calls).toBe(0);
});
test('no listeners is fine', () => {
  new EventEmitter().emit('nobody');
  expect(true).toBe(true);
});
test('removing during emit does not skip the next listener', () => {
  const emitter = new EventEmitter();
  const seen = [];
  const one = () => {
    seen.push(1);
    emitter.off('a', one);
  };
  emitter.on('a', one);
  emitter.on('a', () => seen.push(2));
  emitter.emit('a');
  expect(seen).toEqual([1, 2]);
});
```

## Approach: A Map of Sets

Time O(n), space O(n)

One Set of listeners per event. `emit` loops over a copy, so a listener may add or remove others while it runs. For `once`, the wrapper keeps a link to the original function, so `off` can find it. `n` is the number of listeners of the event.

```js
class EventEmitter {
  #listeners = new Map();

  on(event, listener) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, new Set());
    this.#listeners.get(event).add(listener);
    return () => this.off(event, listener);
  }

  off(event, listener) {
    const set = this.#listeners.get(event);
    for (const known of set ?? []) {
      if (known === listener || known.original === listener) set.delete(known);
    }
  }

  once(event, listener) {
    const wrapper = (...args) => {
      this.off(event, wrapper);
      listener(...args);
    };
    wrapper.original = listener;
    return this.on(event, wrapper);
  }

  emit(event, ...args) {
    for (const listener of [...(this.#listeners.get(event) ?? [])]) {
      listener(...args);
    }
  }
}
```

## Watch

```js
const emitter = new EventEmitter();
emitter.once('join', (name) => console.log('Welcome', name));
emitter.on('join', (name) => console.log('Hi', name));
emitter.emit('join', 'Luffy');
emitter.emit('join', 'Zoro');
```

## Remember

The one who emits doesn't know who listens. That is the observer pattern, the idea behind `addEventListener`, Node streams, RxJS and stores.

## Mistakes

- Looping over the live array while a listener removes itself: the next listener is skipped.
- `off` with a new arrow function: `off('a', () => run())` never matches. It must be the same function.
- Never unsubscribing. Forgotten listeners are a common memory leak.

## Follow-ups

### One listener throws. What should happen to the others?

In this version they don't run. To protect them, wrap each call in `try/catch` and report the error, for example with `reportError(error)`.

### How is this different from pub/sub?

Here the listener knows the emitter. In pub/sub both sides know only a channel or broker in the middle, never each other.
