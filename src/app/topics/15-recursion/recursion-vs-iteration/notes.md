## Definition

Any recursive function can be rewritten with a **loop**, and many loops can be written recursively. **Linear** [[recursion|recursion]] (one recursive call per step) turns into a simple loop with a running result. Recursion with **branches** (trees, nested data) turns into a loop with your **own stack** (an array of work still to do). Loops have no depth limit and are usually faster; recursion is often clearer for naturally recursive data.

## Example

The same sum, both ways:

```js run
function sumRecursive(n) {
  return n <= 0 ? 0 : n + sumRecursive(n - 1);
}

function sumLoop(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) total += i;
  return total;
}

console.log(sumRecursive(100), sumLoop(100));
console.log(sumLoop(1_000_000)); // recursion this deep would overflow the stack
```

```output
5050 5050
500000500000
```

## How it works

**Linear recursion → loop:** keep the "result so far" in a variable and update it each round, instead of waiting for deeper calls to return. Factorial, sums, counting down, walking a linked list: all simple loops.

**Branching recursion → loop + explicit stack:** push the pieces still to process onto an array, and pop them one by one. This works for **any** depth, because your array lives on the heap, not the [[call-stack|call stack]]:

```js run
function countLeaves(nested) {
  const stack = [nested];
  let count = 0;
  while (stack.length > 0) {
    const item = stack.pop();
    if (Array.isArray(item))
      stack.push(...item); // more work for later
    else count++;
  }
  return count;
}

console.log(countLeaves([1, [2, [3, [4, 5]], 6], [[7]]]));
```

```output
7
```

**When to choose which:**

| Recursion                                                      | Loop                                          |
| -------------------------------------------------------------- | --------------------------------------------- |
| Trees, nested data, divide and conquer (merge sort, quicksort) | Long sequences, counting, simple accumulation |
| Shape of the code matches the data                             | No depth limit                                |
| Shorter, often easier to prove correct                         | Usually faster, less memory                   |

A good default: write it the clearest way, and switch to a loop when inputs can be deep (user data, big files, long lists) or when it's a hot path.

## Key points

- **Every recursion can become a loop.**
- **Linear recursion:** a loop with an accumulator.
- **Branching recursion:** a loop with an explicit stack array.
- **Loops avoid [[stack-overflow|stack overflow]]** and are usually faster.
- **Recursion reads better for trees** and divide-and-conquer.

## Remember

- Deep input → loop (with your own stack if it branches).
- Nested structure, modest depth → recursion is fine and clear.
