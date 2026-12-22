## Definition

`Promise.withResolvers()` (ES2024) returns an object `{ promise, resolve, reject }`: a new pending [[promise|promise]] **plus** the functions that settle it. It's for when the code that creates the promise and the code that settles it live in **different places**, so passing an executor to `new Promise` would be awkward.

## Example

```js run
const { promise, resolve } = Promise.withResolvers();

promise.then((signal) => console.log('the team moves on:', signal));

console.log('waiting for the signal...');
setTimeout(() => resolve('green flare'), 10); // settled from somewhere else
```

```output
waiting for the signal...
the team moves on: green flare
```

## How it works

Before ES2024, everyone wrote the same few lines to get the functions out of the executor (often called a **deferred**):

```js
let resolve, reject;
const promise = new Promise((res, rej) => {
  resolve = res;
  reject = rej;
});
```

`Promise.withResolvers()` does exactly that in one call. Typical uses:

- **Waiting for an event:** resolve in the listener, return the promise.
- **Queues and locks:** store `resolve` in a list and call it when it's someone's turn.
- **Request/response matching:** keep `{ resolve, reject }` by request id and settle it when the reply arrives (workers, WebSockets).

```js run
function nextMessage(target) {
  const { promise, resolve } = Promise.withResolvers();
  target.addEventListener('message', (event) => resolve(event.data), { once: true });
  return promise;
}

const radio = new EventTarget();
nextMessage(radio).then((text) => console.log('received:', text));

const event = new Event('message');
event.data = 'Mission at dawn';
radio.dispatchEvent(event);
```

```output
received: Mission at dawn
```

The usual promise rules still hold: only the first `resolve`/`reject` counts, and a promise that nobody ever settles stays pending forever, so make sure every path calls one of them (or a timeout does).

## Key points

- **`Promise.withResolvers()` → `{ promise, resolve, reject }`** (ES2024).
- **Use it when settling happens far from creation:** events, queues, request ids.
- **It replaces the hand-written "deferred"** pattern.
- **Same rules:** settles once; make sure something always settles it.

## Remember

- `const { promise, resolve, reject } = Promise.withResolvers();`
- Handy when you need to resolve a promise from outside its executor.
