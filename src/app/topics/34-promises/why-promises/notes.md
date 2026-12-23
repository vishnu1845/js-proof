## Definition

A **promise** is an object that represents the eventual completion or failure of an async operation.

In short: a result that comes later, a value or an error. Instead of passing a callback into the work, you get a promise back right away and attach handlers to it with `then` and `catch`. Promises arrived in ES2015 and are the base of `async`/`await`.

## Example

The same three steps with callbacks, then with promises:

```js run
// callbacks: each step nests inside the last
function loadNinja(name, done) {
  setTimeout(() => done(null, { name, village: 'Leaf' }), 10);
}
loadNinja('Naruto', (error, ninja) => {
  if (error) return console.log('failed');
  loadNinja(ninja.name + "'s teacher", (error2, teacher) => {
    if (error2) return console.log('failed');
    console.log('callbacks:', teacher.name);
  });
});

// promises: a flat chain, one place for errors
const loadNinjaAsync = (name) =>
  new Promise((resolve) => setTimeout(() => resolve({ name, village: 'Leaf' }), 20));

loadNinjaAsync('Naruto')
  .then((ninja) => loadNinjaAsync(ninja.name + "'s teacher"))
  .then((teacher) => console.log('promises:', teacher.name))
  .catch(() => console.log('failed'));
```

```output
callbacks: Naruto's teacher
promises: Naruto's teacher
```

## How it works

Callbacks have three problems that promises fix:

- **Nesting ("callback hell").** Each dependent step goes one level deeper. With promises, each step returns a promise and the chain stays flat.
- **Error handling everywhere.** Every callback has to check its own `error`. A promise chain sends any failure down to one `.catch`.
- **Trust ("inversion of control").** With a callback, you hand your code to someone else and hope they call it exactly once, not twice, not never, not synchronously one day and async the next. A promise settles **once**, and its handlers are **always** called asynchronously.

A promise is also a **value**: you can store it, return it, pass it around, and attach handlers at any time, even after it has already settled. The handler still runs, with the stored result.

`async`/`await` (Topic 36) is built on promises: `await` just waits for one.

## Key points

- **A promise represents a future result** (a value or an error).
- **You get it immediately** and attach handlers with `then`/`catch`.
- **Flat chains** instead of nested callbacks.
- **One `.catch`** can handle errors from the whole chain.
- **Settles once; handlers always run async,** even if added after settling.
- **The base of `async`/`await`,** `fetch` and most modern APIs.

## Remember

- A promise is a placeholder for a result that arrives later.
- It fixes callback nesting, scattered error handling and trust problems.
