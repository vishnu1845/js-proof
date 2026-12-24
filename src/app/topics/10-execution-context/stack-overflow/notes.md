## Definition

A **stack overflow** happens when too many calls wait for each other, usually because a recursion never stops.

The engine then throws an error instead of crashing: a `RangeError` ("Maximum [[call-stack|call stack]] size exceeded") in Chrome, Edge and Safari, and an `InternalError` ("too much recursion") in Firefox.

## Example

A recursive function with no base case calls itself forever:

```js run
function forever() {
  return 1 + forever(); // no way out: every call waits for the next one
}

try {
  forever();
} catch (error) {
  console.log(error.name);
}
```

```output
RangeError
```

```output firefox
InternalError
```

## How it works

Every call pushes a context, and a context needs memory. The engine reserves a fixed amount for the stack, so after some thousands of nested calls (the exact number depends on the engine, the device and how big each context is) the next push fails and the engine throws.

The error is catchable, and as it unwinds, every context is popped, so the program can carry on. But a stack overflow almost always means a bug: a missing or unreachable base case.

```js run
function countdown(n) {
  if (n <= 0) return 'liftoff'; // base case
  return countdown(n - 1); // each call moves towards it
}

console.log(countdown(5));
```

```output
liftoff
```

A recursive function needs two things: a **base case** that returns without recursing, and a **step** that always gets closer to it. `countdown(-1)` above still works because the base case uses `<=`; with `=== 0`, a negative start would never stop.

For work that is genuinely deep (walking a long linked list, a huge tree), turn the recursion into a loop with your own stack array. Loops don't add contexts.

## Key points

- **The call stack has a limit;** going past it throws instead of crashing.
- **Chrome/Safari: `RangeError`; Firefox: `InternalError`.** Catch errors by behaviour, not by name, if you must catch this one.
- **The limit varies:** engine, device, and how many variables each call holds. Never depend on an exact number.
- **Usual cause:** a recursive function with a missing or unreachable base case.
- **Fix:** a correct base case, a step that always approaches it, or a loop instead of deep recursion.
- **Not guaranteed in JavaScript today:** proper tail calls (ES2015) are only implemented by Safari, so don't count on tail recursion to save the stack. There, a plain `return forever()` never overflows: it runs forever, like an endless loop.

## Remember

- No base case = infinite recursion = stack overflow.
- The error is `RangeError` in most browsers, `InternalError` in Firefox; the depth limit varies.
