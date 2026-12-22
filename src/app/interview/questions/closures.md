## Remember

A **closure** is a function that remembers the variables from the place where it was created, even after the outer function has returned.

## Answer

Every function in JavaScript does this. We use it for private data, for functions that keep a setting, and for debounce, memoize and event handlers.

## Add this

- It keeps the variable itself, not a copy of its value. If the variable changes later, the function sees the new value.
- Every call of the outer function creates new variables, so two counters don't disturb each other.

## Proof

```js run
function makeCounter() {
  let count = 0;
  return () => ++count;
}

const goals = makeCounter();
const shots = makeCounter();
console.log(goals(), goals(), shots());
```

```output
1 2 1
```

## Trap

Reciting "a function inside a function". That is not enough. The point is that `count` stays alive after `makeCounter` has returned. Nobody else can reach it.

## Follow-ups

### Where have you used one in real work?

Have one ready: "a debounced search box: the timer id lives in the closure, so each key press can cancel the one before".

### Can closures cause a memory leak?

Yes. As long as the function is reachable, its variables are too. A forgotten event listener that uses a big object keeps that object in memory.
