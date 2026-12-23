## Definition

**Observer:** an object keeps a list of functions and calls them all when something happens. The object doesn't have to know who listens.

**Pub/sub** is the same with a **messenger in the middle**: sender and receiver don't know each other at all.

## Example

```js run
function createStore(value) {
  const listeners = new Set();

  return {
    get: () => value,
    set(next) {
      value = next;
      listeners.forEach((listener) => listener(value));
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener); // unsubscribe
    },
  };
}

const score = createStore(0);
const stop = score.subscribe((value) => console.log('score:', value));

score.set(10);
stop();
score.set(20); // nobody listens any more
```

```output
score: 10
```

## How it works

**You know it already:** `addEventListener`, Node's `EventEmitter`, RxJS, signals, and every state library are built on this idea.

**Pub/sub with topics:**

```js run
const bus = {
  topics: new Map(),
  on(topic, fn) {
    if (!this.topics.has(topic)) this.topics.set(topic, new Set());
    this.topics.get(topic).add(fn);
  },
  emit(topic, data) {
    this.topics.get(topic)?.forEach((fn) => fn(data));
  },
};

bus.on('order', (order) => console.log('kitchen cooks', order.dish));
bus.on('order', (order) => console.log('cashier takes', order.price));
bus.emit('order', { dish: 'Ramen', price: 120 }); // the sender knows neither of them
```

```output
kitchen cooks Ramen
cashier takes 120
```

**The browser has it built in.** Every `EventTarget` is one, also without the DOM:

```js run
const events = new EventTarget();
events.addEventListener('levelup', (event) => console.log('level', event.detail));

events.dispatchEvent(new CustomEvent('levelup', { detail: 5 }));
```

```output
level 5
```

## Key points

- **Always give back an unsubscribe function.** Forgotten listeners are the number one memory leak.
- **Decide what happens with errors:** should one broken listener stop the others?
- **Copy the list before calling** if listeners may add or remove others while it runs.
- **The disadvantage:** you can't see any more who reacts to what. Use it between parts of the app, not everywhere.
- **Practice more:** [Event Emitter](/problems/event-emitter) in the problems section.

## Remember

- Observer: a list of functions, call them all.
- Pub/sub: with a messenger and topics in the middle.
