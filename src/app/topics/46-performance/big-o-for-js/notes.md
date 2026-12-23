## Definition

**Big-O** says how the work **grows** when the data grows. **O(1)**: always the same. **O(n)**: double the data, double the work. **O(n²)**: double the data, four times the work.

It doesn't tell you the time, only the growth.

## Example

```js run
let steps = 0;
const hasDuplicate = (list) => {
  steps = 0;
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      steps++;
      if (list[i] === list[j]) return true;
    }
  }
  return false;
};

for (const n of [10, 100, 1000]) {
  hasDuplicate(Array.from({ length: n }, (_, i) => i));
  console.log(n, '→', steps, 'steps');
}
```

```output
10 → 45 steps
100 → 4950 steps
1000 → 499500 steps
```

## How it works

| Big-O      | Name        | Example in JavaScript                | 1,000 items |
| ---------- | ----------- | ------------------------------------ | ----------- |
| O(1)       | constant    | `list[5]`, `map.get(key)`, `push`    | 1           |
| O(log n)   | logarithmic | binary search                        | 10          |
| O(n)       | linear      | `includes`, `map`, `filter`, `shift` | 1,000       |
| O(n log n) |             | `sort`                               | 10,000      |
| O(n²)      | quadratic   | a loop in a loop                     | 1,000,000   |

**The hidden loop** is the most common mistake. `includes` is a loop, too. Inside another loop that makes O(n²):

```js run
const orders = Array.from({ length: 300 }, (_, i) => ({ userId: i }));
const blocked = Array.from({ length: 300 }, (_, i) => i * 2);

const slow = orders.filter((order) => blocked.includes(order.userId)); // 300 × 300

const blockedSet = new Set(blocked);
const fast = orders.filter((order) => blockedSet.has(order.userId)); // 300 + 300

console.log(slow.length === fast.length, fast.length);
```

```output
true 150
```

**A `Set` or `Map` turns O(n²) into O(n).** You use a bit more memory and win a lot of time. That's the answer to half of all performance questions.

**Spread in a loop** is hidden work, too. `{ ...result, [key]: value }` in a `reduce` copies everything again for every item: O(n²).

## Key points

- **Constants are left out:** two loops one after the other are still O(n).
- **For small data it doesn't matter.** Take the readable version.
- **`shift` and `unshift` are O(n):** all others must move. `push` and `pop` are O(1).
- **Also think of the memory** (space complexity): the `Set` needs O(n).

## Remember

- A loop in a loop → O(n²). Search in a loop? Use a `Set` or `Map`.
- `includes`, `find`, `indexOf` are loops, too.
