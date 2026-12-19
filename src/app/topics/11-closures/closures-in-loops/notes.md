## Definition

A function created inside a loop closes over the loop variable. With `var`, the whole loop has **one** variable, so every function sees its final value. With `let` (or `const`) in the loop header, JavaScript makes a **new** variable for every round, so each function keeps the value from its own round.

## Example

The classic interview question. The timers run after the loop has finished:

```js run
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

```output
3
3
3
```

Change one word, and each callback remembers its own round:

```js run
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

```output
0
1
2
```

## How it works

`var i` belongs to the whole function (or module), not to the loop. All three arrow functions close over that same `i`. By the time they run, the loop has pushed it to `3`.

With `let i` in the header, each round gets a fresh copy of `i`. After a round ends, JavaScript makes the next round's `i`, copies the current value into it, and only then runs `i++` on the new copy. The arrow function from round 0 keeps round 0's `i` forever.

It isn't about timers. Any function that runs later shows the same thing:

```js run
const getters = [];
for (var i = 0; i < 3; i++) {
  getters.push(() => i);
}

console.log(getters.map((get) => get()));
```

```output
[3, 3, 3]
```

The fresh copy only happens for a `let` **in the loop header**. A `let` declared before the loop is still one shared variable:

```js run
let i = 0;
for (; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

```output
3
3
3
```

Before ES2015 there was no `let`, so people made a new [[scope|scope]] per round with an [[iife|IIFE]] (a function called right away) and passed `i` in:

```js run
for (var i = 0; i < 3; i++) {
  ((round) => {
    setTimeout(() => console.log(round), 0);
  })(i);
}
```

```output
0
1
2
```

## Key points

- **`var` in a loop = one variable** shared by every callback; they all see the last value.
- **`let` in the header = one variable per round**, copied forward before `i++` runs (ES2015).
- **Declared outside the loop = shared again**, even with `let`.
- **`for...of` and `forEach` are safe too:** `for (const item of items)` gives each round its own `item`, and `forEach` calls a new function per item.
- **Old code:** an IIFE or `setTimeout(fn, 0, i)` passed the value in. Today, just use `let`.

## Remember

- `var` in a loop: one variable, last value wins. `let` in the header: a new variable every round.
- It's not about timers: any function that runs after the loop shows the difference.
