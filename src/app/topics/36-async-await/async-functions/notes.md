## Definition

**`async`/`await`** makes async code look like normal code. An **async function** always returns a [[promise|promise]], and lets you use `await` inside.

What you `return` becomes the value of that promise. What you `throw` becomes its error.

## Example

```js run
async function getHero() {
  return 'Naruto';
}

const result = getHero();
console.log(result instanceof Promise);
console.log(await result);
```

```output
true
Naruto
```

## How it works

`async` in front of a function does two things: it wraps the result in a promise, and it allows `await`. These two functions do the same:

```js run
async function one() {
  return 1;
}
function two() {
  return Promise.resolve(1);
}
console.log((await one()) === (await two()));
```

```output
true
```

**A `throw` becomes a rejection.** The caller has to catch it like any other failed promise:

```js run
async function load(id) {
  if (id < 0) throw new Error('bad id');
  return `user ${id}`;
}

load(-1).catch((error) => console.log('caught:', error.message));
console.log(await load(7));
```

```output
caught: bad id
user 7
```

**Returning a promise doesn't wrap it twice.** The caller waits for the inner one:

```js run
const inner = () => new Promise((resolve) => setTimeout(resolve, 5, 'ready'));
const outer = async () => inner(); // no await needed here

console.log(await outer());
```

```output
ready
```

**All kinds of functions can be async:** `async () => {}`, methods in objects and [[class|classes]], and function expressions. Constructors, [[accessor-property|getters]] and setters can't.

**The code before the first `await` runs at once,** like in a normal function:

```js run
async function start() {
  console.log('1: inside');
  await null;
  console.log('3: after await');
}
start();
console.log('2: outside');
```

```output
1: inside
2: outside
3: after await
```

## Key points

- **Always a promise,** also when you return nothing: then it's a promise of `undefined`.
- **Forgot `await` at the call?** You get a promise, not the value. `if (isAdmin())` is then always true.
- **`async` doesn't make slow code fast** and doesn't move it to another thread. A long loop still blocks the page.
- **Don't mark a function `async`** if it has nothing to wait for.

## Remember

- `return` → fulfilled, `throw` → rejected.
- A forgotten `await` gives you a promise, and a promise is always [[truthy|truthy]].
