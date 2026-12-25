## Remember

A **callback** is a function you pass to another function, so it can call it later. A **higher-order function** takes or returns a function.

## Answer

This works because functions in JavaScript are values: I can store them, pass them and return them. `map`, `filter` and `addEventListener` are higher-order functions, and what I give them is the callback. Some callbacks run at once, like in `map`. Others run later, like in `setTimeout`.

## Add this

- Many async callbacks inside each other become "callback hell": hard to read, and every level needs its own error handling. Promises and `async/await` fix that.
- Passing a method as a callback loses its `this`: use an arrow function or `bind`.

## Proof

```js run
function repeat(times, callback) {
  for (let i = 1; i <= times; i++) callback(i); // runs now
}

repeat(2, (n) => console.log('training', n));
setTimeout(() => console.log('timer'), 0); // runs later
console.log('end');
```

```output
training 1
training 2
end
timer
```

## Trap

"A callback is always async." No. The callback of `map` or `forEach` runs right now, before the next line.

## Follow-ups

### Callback or promise: what is the difference?

With a callback I give my function away and trust the other code to call it once. A promise gives me an object back. It settles only once, and I can chain it and catch errors in one place.

### What does "first-class functions" mean?

Functions are treated like any other value: they can be stored in a variable, passed as an argument and returned.
