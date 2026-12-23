## Definition

A **[[callback|callback]]** is a function passed as an argument to another function, which calls it. A **sync** callback runs right now, an **async** one runs later.

`map` and `forEach` call it right away. `setTimeout` and `addEventListener` call it when something has happened.

## Example

```js run
console.log('start');

[1, 2].forEach((n) => console.log('sync', n));
setTimeout(() => console.log('async'), 0);

console.log('end');
```

```output
start
sync 1
sync 2
end
async
```

## How it works

You can't see the difference in the code: both look like `doSomething(() => …)`. You have to know which kind of function you are calling.

**Why it matters: the order.** An async callback runs after all the current code, so its result isn't there yet on the next line:

```js run
let user;

function loadUser(callback) {
  setTimeout(() => callback({ name: 'Hinata' }), 5); // like a network call
}

loadUser((result) => {
  user = result;
  console.log('inside:', user.name);
});
console.log('outside:', user); // too early
```

```output
outside: undefined
inside: Hinata
```

You can't `return` a value out of an async callback either. When it runs, the outer function has returned long ago. Use the value inside the callback, or use a [[promise|promise]].

**Never mix both in one function.** If a callback is sometimes sync and sometimes async, the caller gets different orders:

```js run
const cache = { 1: 'Naruto' };

function getName(id, callback) {
  if (cache[id])
    callback(cache[id]); // sync!
  else setTimeout(callback, 5, 'loaded name'); // async
}

getName(1, (name) => console.log(name));
console.log('after call 1');
getName(2, (name) => console.log(name));
console.log('after call 2');
```

```output
Naruto
after call 1
after call 2
loaded name
```

Promises solve this: `then` callbacks are always async.

## Key points

- **Sync:** `map`, `filter`, `sort`, `replace`, `new Promise(fn)`.
- **Async:** timers, events, `then`, `queueMicrotask`, `requestAnimationFrame`.
- **Pass the function, don't call it:** `setTimeout(save, 100)`, not `setTimeout(save(), 100)`.
- **`try/catch` around the call** catches errors of sync callbacks only.

## Remember

- Sync = now, async = later. The code looks the same.
- An async result exists only inside the callback.
