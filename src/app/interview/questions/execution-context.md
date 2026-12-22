## Remember

An **execution context** is the environment where code runs. The **call stack** keeps track of which one is running.

## Answer

A context holds the variables, the link to the outer scope, and `this`. The engine makes one for the global code or module and a new one for each function call. The top one on the stack is running. When a function returns, its context is removed.

## Add this

- Each context has two phases. First the names are created: that is hoisting. Then the code runs line by line.
- Too many calls without a return fill the stack: `RangeError: Maximum call stack size exceeded`.

## Proof

```js run
function first() {
  console.log('first starts');
  second();
  console.log('first ends');
}
function second() {
  console.log('second runs');
}
first();
```

```output
first starts
second runs
first ends
```

## Trap

Mixing up scope and context. Scope is where a variable can be seen, and it is fixed when you write the code. Context is made when a function is called.

## Follow-ups

### What is the scope chain?

When a name isn't found here, the engine looks in the outer scope, then the next one, up to the global scope. Not found there: `ReferenceError`.

### If the context is removed, how can a closure still read its variables?

Only the context leaves the stack. The variables live in a lexical environment in memory, and they stay as long as a function points to it.
