## Definition

The **module pattern** hides details and shows only a small public part. A **singleton** is something that exists **only once** in the whole app, like a store or a connection.

In modern JavaScript an [[es-module|ES module]] is both.

## Example

```js run
// Without modules: a function that runs once and returns the public part
const cart = (() => {
  const items = []; // private

  return {
    add: (item) => items.push(item),
    count: () => items.length,
  };
})();

cart.add('Ramen');
console.log(cart.count(), cart.items);
```

```output
1 undefined
```

## How it works

**Today a file does the same.** What isn't exported is private:

```js
// cart.js
const items = [];

export const add = (item) => items.push(item);
export const count = () => items.length;
```

**And it's a singleton for free.** A module runs only once, no matter how many files import it. All get the same `items`:

```js
// a.js            import { add } from './cart.js';   add('Ramen');
// b.js            import { count } from './cart.js'; count(); // 1
```

**The [[class|class]] version,** as it's often asked in interviews:

```js run
class Settings {
  static #instance = null;
  theme = 'light';

  static get() {
    return (Settings.#instance ??= new Settings());
  }
}

Settings.get().theme = 'dark';
console.log(Settings.get().theme, Settings.get() === Settings.get());
```

```output
dark true
```

**Why some people don't like singletons:** they're global variables with a nicer name. Tests influence each other, and you don't see from outside who uses them. Better: create the object **once** at the start and **pass it on** (dependency injection). Angular does it for you with `providedIn: 'root'`.

## Key points

- **Good for:** configuration, a logger, a cache, one connection.
- **Bad for:** everything that could exist twice tomorrow, like "the user" or "the cart".
- **On a server** a singleton is shared by **all users**. Never keep data of one user in there!

## Remember

- Module: private inside, small outside.
- Singleton: only one. In JavaScript simply a module.
