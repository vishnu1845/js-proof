## Definition

A **tail call** is a call that is the very last thing a function does: `return f(x)`.

In theory an engine can reuse the stack frame, so the recursion never overflows. In practice only Safari does, so you can't rely on it.

## Example

The same sum, not tail-recursive and tail-recursive:

```js run
// not a tail call: after sumTo(n - 1) returns, we still have to add n
function sumTo(n) {
  if (n === 0) return 0;
  return n + sumTo(n - 1);
}

// tail call: the recursive call IS the return value; the running total travels along
function sumToTail(n, total = 0) {
  if (n === 0) return total;
  return sumToTail(n - 1, total + n);
}

console.log(sumTo(100), sumToTail(100));
```

```output
5050 5050
```

## How it works

ES2015 specified **proper tail calls** (PTC): in strict code, an engine should reuse the current stack frame for a tail call. **Only Safari's JavaScriptCore** implements it; V8 (Chrome, Edge, Node) and SpiderMonkey (Firefox) don't.

In `sumTo`, each call has to stay on the stack, waiting to add its `n` to the result. In `sumToTail`, nothing is left to do after the recursive call, so the current frame isn't needed anymore. With PTC, the engine can throw it away, and the [[recursion|recursion]] runs in constant stack space, like a loop.

Why most engines skipped it: dropping frames removes them from **stack traces** (harder debugging), it conflicts with some engine optimisations, and the proposal to mark tail calls explicitly never landed. So the same deep tail-recursive call succeeds in Safari and overflows in Chrome and Firefox. Write code that works everywhere:

- **Use a loop** (lesson 3): tail recursion turns into a loop almost mechanically.
- **Use a trampoline:** the function returns a **thunk** (a function describing the next step) instead of calling itself, and a small loop keeps calling thunks until it gets a real value. The stack never grows.

```js run
const trampoline =
  (fn) =>
  (...args) => {
    let result = fn(...args);
    while (typeof result === 'function') result = result(); // run steps in a loop
    return result;
  };

const sumSteps = (n, total = 0) => (n === 0 ? total : () => sumSteps(n - 1, total + n));
const sumBig = trampoline(sumSteps);

console.log(sumBig(1_000_000)); // no deep recursion: works in every engine
```

```output
500000500000
```

## Key points

- **Tail call:** `return f(…)` with nothing left to do afterwards.
- **ES2015 specifies proper tail calls** in strict code.
- **Only Safari implements them;** Chrome, Edge, Node and Firefox don't.
- **Don't rely on tail-call optimisation** for deep recursion.
- **Use a loop or a trampoline** for portable deep recursion.

## Remember

- Tail recursion is written like recursion but can run like a loop, only if the engine helps.
- Portable code: turn it into a loop, or trampoline it.
