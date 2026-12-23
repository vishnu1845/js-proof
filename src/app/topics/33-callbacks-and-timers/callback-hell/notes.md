## Definition

**Callback hell** is code where each async step sits inside the [[callback|callback]] of the one before, so it grows to the right and gets hard to read.

The deeper problem is **inversion of control**: you hand your function to somebody else and trust them to call it correctly.

## Example

```js run
const step = (name, callback) => setTimeout(callback, 2, `${name} done`);

step('login', (a) => {
  console.log(a);
  step('load cart', (b) => {
    console.log(b);
    step('pay', (c) => {
      console.log(c);
    });
  });
});
```

```output
login done
load cart done
pay done
```

## How it works

The shape is the small problem. The bigger ones are:

- **Errors:** every level needs its own error check. `try/catch` doesn't work across them.
- **Order:** running two steps in parallel and waiting for both needs counters.
- **Trust:** the other code could call your callback twice, never, or too early.

This is what broken trust looks like. The payment library calls back twice:

```js run
function badPayLibrary(amount, callback) {
  callback(amount);
  callback(amount); // a bug, and not in your code
}

let paid = 0;
badPayLibrary(100, (amount) => (paid += amount));
console.log('with a callback:', paid);

paid = 0;
const payment = new Promise((resolve) => badPayLibrary(100, resolve));
await payment.then((amount) => (paid += amount));
console.log('with a promise:', paid);
```

```output
with a callback: 200
with a promise: 100
```

A [[promise|promise]] settles only once. So **you** are in control again: you get an object, and you decide what to do with it.

**The same three steps with `async/await`:**

```js run
const step = (name) => new Promise((resolve) => setTimeout(resolve, 2, `${name} done`));

console.log(await step('login'));
console.log(await step('load cart'));
console.log(await step('pay'));
```

```output
login done
load cart done
pay done
```

## Key points

- **Named functions help a little:** they make the code flat, but the trust and error problems stay.
- **Promises fix the trust:** once, always async, and errors travel to one `catch`.
- **Callbacks are still fine** for events and for `map`, `sort` and friends. The problem is a _chain_ of async steps.
- **In an interview,** don't stop at "it looks like a pyramid". Say _inversion of control_.

## Remember

- Callback hell = nested steps + error checks at every level + lost control.
- The fix: promises and `async/await`.
