## Definition

A **closure** is a function together with the variables of the place where it was written. The function keeps using those variables even after the outer function has returned. In JavaScript, every function is a closure: it remembers its [[lexical scope]], the [[scope]] it was **created** in.

## Example

`makeGreeter` has finished running, but the functions it returned still know their `greeting`:

```js run
function makeGreeter(greeting) {
  return (name) => `${greeting}, ${name}!`;
}

const hello = makeGreeter('Hello');
const namaste = makeGreeter('Namaste');

console.log(hello('Naruto'));
console.log(namaste('Mikasa'));
```

```output
Hello, Naruto!
Namaste, Mikasa!
```

## How it works

When `makeGreeter('Hello')` runs, JavaScript makes a new scope for that call, with `greeting` set to `'Hello'`. The arrow function is created inside that scope, so it keeps a link to it.

Then `makeGreeter` returns. Usually its variables would be thrown away now. But the returned function still points to them, so they stay alive as long as the function does.

Every call makes a **new** scope. That's why `hello` and `namaste` don't share `greeting`.

A closure keeps a link to the **variable**, not a copy of its value. If the variable changes later, the function sees the new value:

```js run
let hero = 'Goku';
const greet = () => `Hi, ${hero}!`;

hero = 'Vegeta';
console.log(greet());
```

```output
Hi, Vegeta!
```

This gives us **private state**. `count` below lives in the closure: the returned function can change it, and each counter has its own:

```js run
function makeCounter() {
  let count = 0;
  return () => {
    count += 1;
    return count;
  };
}

const counterA = makeCounter();
const counterB = makeCounter();

console.log(counterA(), counterA(), counterA());
console.log(counterB());
```

```output
1 2 3
1
```

Code outside can't reach `count` at all. It only exists inside `makeCounter`'s scope:

```js run error
function makeCounter() {
  let count = 0;
  return () => ++count;
}

const next = makeCounter();
console.log(next());
console.log(count);
```

```output
1
Uncaught ReferenceError: count is not defined  (line 8)
```

```output webkit
1
Uncaught ReferenceError: Can't find variable: count  (line 8)
```

## Key points

- **Created, not called:** a function sees the variables around the place where it is written, not the place where it is called.
- **Each call makes new variables:** two greeters (or two counters) never share their state.
- **A link, not a copy:** the function reads the variable's current value every time it runs.
- **Private state without classes:** only the inner functions can reach the variable. Before `#private` class fields (ES2022), this was the main way to hide data.
- **Interview classic:** `var` in a loop with `setTimeout` logs the last value three times, because all callbacks close over one shared `var`. `let` makes a new variable for every round. Try it in Practice below.
- **Memory:** a variable stays alive while a function that uses it is still reachable. Usually that's what we want; don't keep big data in closures you no longer need.

## Remember

- A function remembers where it was **created**, and keeps those variables alive.
- Every call of the outer function makes a fresh, private set of variables.
