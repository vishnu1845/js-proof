## Definition

A **recursive function** solves a problem by calling **itself** on a smaller version of the same problem. Every recursive function needs two parts: a **base case**, a simple input it answers directly without recursing, and a **recursive case**, which calls itself with input that moves **closer to the base case**, and combines the result.

## Example

```js run
function factorial(n) {
  if (n <= 1) return 1; // base case
  return n * factorial(n - 1); // recursive case: a smaller problem
}

console.log(factorial(5), factorial(1), factorial(10));
```

```output
120 1 3628800
```

## How it works

Think of it as a promise to yourself: "if `factorial(n - 1)` works, then `factorial(n)` is `n` times that". The base case is where that chain of promises stops:

```text
factorial(4)
= 4 * factorial(3)
= 4 * (3 * factorial(2))
= 4 * (3 * (2 * factorial(1)))
= 4 * (3 * (2 * 1))            ← base case reached
= 24
```

To write a recursive function:

1. **Find the smallest input** you can answer immediately (an empty list, `0`, `1`, a leaf node). That's the base case.
2. **Assume the function already works** for a smaller input.
3. **Build the answer** for the current input from that smaller answer.
4. **Check that every call gets smaller**, so the base case is always reached.

Without a reachable base case, the function calls itself until the [[call-stack|call stack]] overflows (Topic 10). Common mistakes: forgetting the base case, a base case that's skipped (`n === 0` when `n` can be negative or a decimal), or a step that doesn't shrink the input.

Recursion fits problems that are **defined in terms of themselves**: factorials, Fibonacci numbers, nested lists, trees, folders inside folders. The same idea in a sum of a list:

```js run
function sum(list) {
  if (list.length === 0) return 0; // base case: nothing to add
  const [first, ...rest] = list;
  return first + sum(rest); // first item + sum of the rest
}

console.log(sum([4, 8, 15, 16, 23, 42]));
```

```output
108
```

## Key points

- **Recursive function:** calls itself on a smaller problem.
- **Base case:** answered directly; stops the recursion.
- **Recursive case:** calls itself with input closer to the base case.
- **Trust the smaller call,** then combine.
- **Make sure the base case is always reachable** (`<=` beats `===`).

## Remember

- No base case = infinite recursion.
- Each call must make the problem smaller.
