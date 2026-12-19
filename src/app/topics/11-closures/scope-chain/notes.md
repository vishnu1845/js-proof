## Definition

When code uses a variable, JavaScript looks for it in the current [[scope]], then in the scope around that, and so on, out to the global scope. That list of scopes is the **scope chain**. The first match wins. If no scope has the name, reading it throws a `ReferenceError`.

## Example

`inner` has no `level` of its own, so the lookup moves out one scope and finds `outer`'s:

```js run
const level = 'global';

function outer() {
  const level = 'outer';

  function inner() {
    console.log(level);
  }

  inner();
}

outer();
```

```output
outer
```

## How it works

The search always starts where the code is and goes **outwards**, one scope at a time. It stops at the first scope that has the name. Because the chain follows how the code is written ([[lexical scope]]), you can find the answer just by reading.

When an inner scope declares the same name, it **shadows** the outer one: inside, the inner variable wins; outside, the outer one is untouched.

```js run
const power = 9000;

function goSuper() {
  const power = 9001;
  console.log(power);
}

goSuper();
console.log(power);
```

```output
9001
9000
```

Assigning walks the same chain. `addPoint` has no `score`, so `score += 1` changes the outer variable:

```js run
let score = 0;

function addPoint() {
  score += 1;
}

addPoint();
addPoint();
console.log(score);
```

```output
2
```

If the chain has no such name, what happens depends on the mode. In old sloppy-mode scripts, assigning to a name nobody declared silently creates a **global** variable:

```js run script
function setHero() {
  hero = 'Zoro'; // no let, const or var
}

setHero();
console.log(hero);
console.log(globalThis.hero);
```

```output
Zoro
Zoro
```

Strict mode (on in every module and class) turns that typo into an error instead:

```js run error
function setHero() {
  hero = 'Zoro';
}

setHero();
```

```output
Uncaught ReferenceError: hero is not defined  (line 2)
```

```output firefox
Uncaught ReferenceError: assignment to undeclared variable hero  (line 2)
```

```output webkit
Uncaught ReferenceError: Can't find variable: hero  (line 2)
```

## Key points

- **Inside out:** lookup starts in the current scope and moves outwards to the global scope.
- **First match wins:** a nearer variable with the same name **shadows** the outer one.
- **Reads and writes both walk the chain:** `x = 1` in a function changes the nearest `x` it finds.
- **Not found:** reading throws `ReferenceError`; writing throws in strict mode, but creates a global in sloppy scripts.
- **Use modules or `'use strict'`:** they catch the accidental-global typo. Every JSProof example runs as a module unless it says `script`.

## Remember

- JavaScript searches for a name from the inside out; the first match wins.
- A missing `let`/`const` in sloppy code makes a global by accident.
