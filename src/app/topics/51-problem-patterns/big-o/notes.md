## Definition

**Big O** says how the number of steps grows when the input grows. One loop is O(n), a loop in a loop is O(n²), halving is O(log n).

It's asked after nearly every problem: "What's the complexity?"

## Example

```js run
let steps;

const linear = (n) => {
  steps = 0;
  for (let i = 0; i < n; i++) steps++;
  return steps;
};
const halving = (n) => {
  steps = 0;
  for (let i = n; i > 1; i /= 2) steps++;
  return steps;
};
const pairs = (n) => {
  steps = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) steps++;
  return steps;
};

for (const n of [8, 64, 1024]) console.log(n, '→', halving(n), linear(n), pairs(n));
```

```output
8 → 3 8 64
64 → 6 64 4096
1024 → 10 1024 1048576
```

## How it works

| Big O      | Say it like this    | How to recognize it           |
| ---------- | ------------------- | ----------------------------- |
| O(1)       | "always the same"   | no loop: index, `Map`, `push` |
| O(log n)   | "half each time"    | binary search                 |
| O(n)       | "once through"      | one loop                      |
| O(n log n) | "sorting"           | `sort`, merge sort            |
| O(n²)      | "each with each"    | a loop in a loop              |
| O(2ⁿ)      | "every combination" | recursion with two calls      |

**The rules:**

- **One after the other: add, and keep the biggest.** O(n) + O(n log n) = O(n log n).
- **Inside each other: multiply.** A loop with `includes` inside: n × n = O(n²).
- **Leave out constants.** 3 loops one after the other are still O(n).
- **Worst case.** Maybe you find it at the first place, but you count the whole way.

**Memory is counted the same way:** a copy or a `Map` with all items is O(n), a few variables are O(1). Recursion needs memory, too: one place in the stack for each open call.

## Key points

- **Two different inputs, two letters:** a loop over `a` with a loop over `b` inside is O(a × b).
- **Hidden loops:** `includes`, `indexOf`, `slice`, spread, `join`, `shift`.
- **How big can n be?** About 10⁸ simple steps per second are possible. For n = 100,000, O(n²) is too slow and O(n log n) is fine.

## Remember

- Count the loops. Next to each other: the biggest. Inside: multiply.
- Say both: time and memory.
