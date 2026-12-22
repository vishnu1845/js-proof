## Definition

The **call stack** is how the engine keeps track of which function is running and where to go back to. It's a **stack** (last in, first out) of [[execution-context|execution contexts]]. Calling a function **pushes** its context on top; returning **pops** it off, and the function below continues where it paused. The global context sits at the bottom. JavaScript has one call stack, so only one thing runs at a time.

## Example

The stack at each step, written next to the code:

```js run
function greet(name) {
  return `Hello, ${name}`; // stack: global → welcome → greet
}

function welcome(name) {
  const text = greet(name); // stack: global → welcome
  return text + '!';
}

console.log(welcome('Mikasa')); // stack: global
```

```output
Hello, Mikasa!
```

## How it works

Step by step for `welcome('Mikasa')`:

1. **global** is running; it calls `welcome` → push. Stack: `global, welcome`.
2. `welcome` calls `greet` → push. Stack: `global, welcome, greet`.
3. `greet` returns `'Hello, Mikasa'` → pop. Stack: `global, welcome`.
4. `welcome` returns `'Hello, Mikasa!'` → pop. Stack: `global`.
5. `console.log` is called (push, pop) with the result.

Errors show you the stack. When something throws, the error's stack trace lists the contexts that were on the stack at that moment, newest first. Open DevTools and you'll see lines like `at greet`, `at welcome`. The browser's debugger also shows the live call stack whenever you pause on a breakpoint.

Because there is **one** stack and only the top context runs, a long-running function blocks everything else: clicks, timers, rendering. Waiting work (timers, network replies) is queued and only runs when the stack is empty again (the [[event-loop|event loop]], Topic 32):

```js run
setTimeout(() => console.log('timer: runs when the stack is empty'), 0);

function busy() {
  console.log('busy: still on the stack');
}

busy();
console.log('global: done');
```

```output
busy: still on the stack
global: done
timer: runs when the stack is empty
```

## Key points

- **LIFO:** the last function called is the first to finish.
- **Push on call, pop on return** (or when an error leaves the function).
- **One call stack, one thing at a time:** JavaScript is single-threaded.
- **Stack traces** in errors and DevTools show the stack at that moment, newest first.
- **Callbacks from timers and events** run only when the stack is empty.
- **Too many nested calls** overflow the stack (next lesson).

## Remember

- The call stack is a pile of execution contexts: call pushes, return pops.
- Only the top one runs; queued callbacks wait until the stack is empty.
