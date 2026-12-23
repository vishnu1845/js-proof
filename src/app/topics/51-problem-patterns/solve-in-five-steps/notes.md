## Definition

**Understand → example → simple solution → better solution → test.** With these five steps you can solve problems you've never seen, and the interviewer can follow your thinking.

The way you think counts as much as the code. So **talk while you work**.

## Example

"Return the first number that appears twice."

```js run
function firstTwice(numbers) {
  const seen = new Set();
  for (const n of numbers) {
    if (seen.has(n)) return n;
    seen.add(n);
  }
  return null;
}

console.log(firstTwice([3, 5, 1, 5, 3]), firstTwice([1, 2]));
```

```output
5 null
```

## How it works

**1. Understand.** Say the task in your own words and ask: can the list be empty? Negative numbers? How big is it? What do I return if there's nothing?

**2. Example on paper.** `[3, 5, 1, 5, 3]` → 5, not 3: the second 5 comes first. Many mistakes are found here, before any code.

**3. The simple solution first.** "I could compare each number with all others. That's O(n²)." Say it, even if you don't write it. Now you have something that works.

**4. Better.** Where's the repeated work? "I search again and again in what I've already seen." → Remember it in a `Set` → O(n).

**5. Test.** Go through your code with a small example, line by line. Then the edge cases: empty, one item, all equal.

**Which pattern fits?** Look for these words in the task:

| You read…                            | Try                 |
| ------------------------------------ | ------------------- |
| "how often", "duplicate", "anagram"  | `Map` or `Set`      |
| "sorted array", "pair", "palindrome" | two pointers        |
| "longest / shortest **part** of…"    | sliding window      |
| "brackets", "undo", "the last one"   | stack               |
| "sorted" and "find"                  | binary search       |
| "all ways", "nested"                 | recursion           |
| "how many ways", "minimum cost"      | dynamic programming |

## Key points

- **Stuck?** Solve it by hand with a small example, and watch what your brain does. That's your algorithm.
- **A working simple solution** beats a perfect one that isn't finished.
- **Good names** (`left`, `right`, `best`, `seen`) explain half of your code.
- **Say your Big O at the end:** "O(n) time, O(n) memory."

## Remember

- Understand, example, simple, better, test.
- Talk aloud.
