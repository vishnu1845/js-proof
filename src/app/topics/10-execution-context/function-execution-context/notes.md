## Definition

Every time a function is **called**, the engine creates a new **function [[execution-context|execution context]]** for that call. It holds the call's parameters and local variables, the `arguments` object (for regular functions), the `this` value for this call, and a link to the environment where the function was **defined**. When the function returns, its context is removed from the [[call-stack|call stack]].

## Example

The same function, three calls, three separate contexts:

```js run
function power(level) {
  const multiplier = 1000;
  return level * multiplier;
}

console.log(power(1), power(9), power(0.5));
```

```output
1000 9000 500
```

## How it works

When `power(9)` is called:

1. **Creation phase:** a new environment is made. `level` gets the argument `9`, `multiplier` is created (uninitialised, it's a `const`), `this` is decided by **how** the function was called (Topic 12), and the outer link points to where `power` was **written** (not where it was called).
2. **Execution phase:** the body runs. `return` produces the value.
3. **Pop:** the context leaves the call stack. Its variables are gone, unless a [[closure|closure]] still needs them (Topic 11).

Regular functions also get an `arguments` object with every value passed, even extras that have no parameter:

```js run
function listArgs(a, b) {
  console.log(a, b, arguments.length);
}

listArgs('Goku'); // missing argument: undefined
listArgs('Goku', 'Vegeta', 'Gohan'); // extra argument: only in arguments
```

```output
Goku undefined 1
Goku Vegeta 3
```

Arrow functions don't create their own `this` or `arguments`: they use the ones of the context they were written in. Prefer rest parameters (`...args`) to `arguments` in modern code.

Recursion is the clearest proof that each call has its own context: the same function is on the stack several times at once, each with its own `n`:

```js run
function countdown(n) {
  if (n === 0) return;
  console.log(n);
  countdown(n - 1); // a new context with a smaller n
}

countdown(3);
```

```output
3
2
1
```

## Key points

- **New context per call:** parameters, locals, `this`, `arguments`, outer link.
- **Parameters are local variables** filled with the arguments (missing ones are `undefined`).
- **`this` depends on the call**, the outer link depends on the definition.
- **Arrow functions** have no own `this` or `arguments`.
- **When the function returns,** its context is popped; its variables survive only if a closure keeps them.
- **Recursion** = the same function with many contexts on the stack at once.

## Remember

- Each call gets its own execution context: its own parameters and locals.
- `this` comes from how it's called; the outer [[scope|scope]] comes from where it's written.
