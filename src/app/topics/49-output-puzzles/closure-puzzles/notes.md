## Definition

In [[closure|closure]] puzzles, ask: **which variable does the function see, and what's its value when the function runs?** A closure keeps the variable itself, not a copy of the value.

## Example

```js run
let name = 'Luffy';
const greet = () => `Hi ${name}`;

name = 'Zoro';
console.log(greet()); // the value now, not at the time of creation
```

```output
Hi Zoro
```

## How it works

**The three questions:**

1. Where was the function **created**? (Not: where is it called?)
2. **How many variables** are there? One for all, or a new one each time?
3. **When** does the function run, and what's the value then?

**The most famous puzzle of all:**

```js run
const result = [];
for (var i = 0; i < 3; i++) setTimeout(() => result.push(i));
for (let j = 0; j < 3; j++) setTimeout(() => result.push(j));

setTimeout(() => console.log(result), 5);
```

```output
[3, 3, 3, 0, 1, 2]
```

`var i`: only one variable for all rounds. When the timers run, the loop is over and it's 3. `let j`: a new variable in each round.

**Every call makes a new world:**

```js run
const createCounter = () => {
  let count = 0;
  return () => ++count;
};

const a = createCounter();
const b = createCounter();
console.log(a(), a(), b());
```

```output
1 2 1
```

## Key points

- **Three fixes for the `var` loop:** `let`, a function call that gets `i` as an argument, or the third argument of `setTimeout`.
- **An object in a closure** is shared, too: changes are visible.
- **Default parameters** have their own [[scope|scope]] and are calculated at each call.

## Remember

- The closure keeps the variable, not the value.
- `var` in a loop: one for all. `let`: a new one each round.
