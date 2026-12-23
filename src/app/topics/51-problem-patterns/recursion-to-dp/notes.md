## Definition

**Dynamic programming** (DP) means: solve small parts **once**, remember the results, and build the big answer from them.

You get there in three steps: **[[recursion|recursion]] → with memory → a loop**.

## Example

"How many ways are there to climb `n` steps, if you take 1 or 2 at a time?"

```js run
let calls = 0;
const slow = (n) => (calls++, n <= 1 ? 1 : slow(n - 1) + slow(n - 2));

const memo = new Map();
let fastCalls = 0;
function fast(n) {
  fastCalls++;
  if (n <= 1) return 1;
  if (!memo.has(n)) memo.set(n, fast(n - 1) + fast(n - 2));
  return memo.get(n);
}

console.log(slow(20), 'ways with', calls, 'calls');
console.log(fast(20), 'ways with', fastCalls, 'calls');
```

```output
10946 ways with 21891 calls
10946 ways with 39 calls
```

## How it works

**Step 1: the recursion.** Think only about the **last** move. To stand on step `n`, you came from `n - 1` or from `n - 2`. So `ways(n) = ways(n - 1) + ways(n - 2)`. That sentence is the hardest part. After that it's easy.

**Step 2: remember.** `slow(5)` calculates `slow(3)` twice, `slow(2)` three times, and so on. With a `Map` every value is calculated once: O(2ⁿ) becomes O(n). This is called **[[memoization|memoization]]** or "top-down".

**Step 3: turn it around.** Start with the small ones and go up. No recursion, no full stack ("bottom-up"). And often you only need the last two values:

```js run
function ways(n) {
  let [before, now] = [1, 1];
  for (let i = 2; i <= n; i++) [before, now] = [now, before + now];
  return now;
}

console.log(ways(20), ways(50));
```

```output
10946 20365011074
```

**How do you see that it's DP?** Two signs: the question is "**how many** ways", "the **minimum**/**maximum**", or "is it possible", and the same small parts appear **again and again**.

**The questions to ask:**

1. What does one entry mean? ("`best[i]` = the most money up to house `i`")
2. How does it come from smaller ones?
3. What are the first values?

## Key points

- **Greedy isn't DP.** Always taking the biggest coin is simple, but can be wrong. DP checks all possibilities.
- **In the interview** step 2 is usually enough. Then say how step 3 would save memory.
- **Problems with this pattern:** [Fibonacci](/problems/fibonacci), [Maximum Subarray](/problems/maximum-subarray).

## Remember

- Recursion → remember → loop.
- What does one entry mean? How does it come from smaller ones?
