## Remember

**`var`** makes one variable for the whole loop. **`let`** makes a new one for each round.

## Answer

So with `var` all callbacks share one variable. When they run, the loop is over, and all print the last value. With `let` each callback keeps its own number. Changing `var` to `let` is the fix.

## Add this

- Before ES2015 the fix was a function call per round, an IIFE: `(function (i) { … })(i)`.
- `setTimeout` can also pass the value itself: `setTimeout(console.log, 0, i)`.

## Proof

```js run
for (var i = 0; i < 3; i++) setTimeout(() => console.log('var', i));
for (let j = 0; j < 3; j++) setTimeout(() => console.log('let', j));
```

```output
var 3
var 3
var 3
let 0
let 1
let 2
```

## Trap

Blaming `setTimeout`. The delay isn't the reason, and a delay of 0 doesn't help. The callbacks run after the loop, and they all look at the same `i`.

## Follow-ups

### Why is the last value 3 and not 2?

The loop stops when `i < 3` is false. That happens when `i` is already 3.

### How does let work inside, if there is only one let in the code?

At the start of each round the engine makes a new `j` and copies the value from the round before. Each callback holds the `j` of its own round.
