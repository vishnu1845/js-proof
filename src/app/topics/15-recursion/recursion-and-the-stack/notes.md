## Definition

Every recursive call is a normal function call: it gets its **own [[execution-context|execution context]]** on the [[call-stack|call stack]] (Topic 10), with its own parameters and local variables, and it waits there until the call it made returns. Recursion goes **down** as calls are pushed and comes back **up** as they return. The deeper it goes, the more stack it uses, up to the engine's limit.

## Example

Every call has its own `n`, even though they're all the same function:

```js run
function depth(n) {
  const label = `call with n=${n}`; // a separate variable in each context
  if (n === 0) return [label];
  return [label, ...depth(n - 1)];
}

console.log(depth(3));
```

```output
['call with n=3', 'call with n=2', 'call with n=1', 'call with n=0']
```

## How it works

When `depth(3)` calls `depth(2)`, the first call **pauses** with its `label` still saved. Four contexts sit on the stack at the deepest point; then each returns its array to the one below it.

Two costs come from this:

**Stack depth.** Each pending call uses stack memory. A [[recursion|recursion]] 10 levels deep is nothing; one 100 000 levels deep (say, summing a long list one item per call) overflows the stack in most engines. Linear recursion over big inputs belongs in a loop (lesson 3).

**Repeated work.** "Tree" recursion, where a call makes **two or more** recursive calls, can explode. Naive Fibonacci calls itself twice per step, so `fibonacci(n)` makes roughly 1.6ⁿ calls, recomputing the same values over and over:

```js run
let calls = 0;
function fib(n) {
  calls++;
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
}

console.log(fib(20), calls);
```

```output
6765 21891
```

The fix is to remember results ([[memoization]], Topic 14): each `fib(k)` is computed once, so the number of calls drops from exponential to linear. The stack depth stays about `n`, which is fine for these sizes.

## Key points

- **Each recursive call has its own context** and local variables.
- **Calls stack up on the way down** and return in reverse order.
- **Deep linear recursion can overflow** the stack; prefer loops for long inputs.
- **Tree recursion repeats work:** naive Fibonacci is exponential.
- **Memoization** turns repeated subproblems into one computation each.

## Remember

- Recursion depth = stack usage.
- Two recursive calls per step? Check for repeated work and memoize.
