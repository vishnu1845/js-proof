## Definition

A **stack** is a pile: the last one in is the first one out. In JavaScript it's an array with `push` and `pop`.

**Binary search** finds something in **sorted** data by looking at the middle and throwing away one half: O(log n).

## Example

```js run
function isBalanced(text) {
  const partner = { ')': '(', ']': '[', '}': '{' };
  const open = [];
  for (const char of text) {
    if ('([{'.includes(char)) open.push(char);
    else if (char in partner && open.pop() !== partner[char]) return false;
  }
  return open.length === 0;
}

console.log(isBalanced('fn([1, {a: 2}])'), isBalanced('(]'), isBalanced('(('));
```

```output
true false false
```

## How it works

**When a stack?** When the **last opened** thing must be **closed first**: brackets, HTML tags, undo, the way back in a maze.

**Binary search in five lines.** Three details are easy to get wrong, so learn them:

```js run
function binarySearch(sorted, target) {
  let left = 0;
  let right = sorted.length - 1;
  while (left <= right) {
    // 1. with =, or one item is never checked
    const middle = Math.floor((left + right) / 2);
    if (sorted[middle] === target) return middle;
    if (sorted[middle] < target)
      left = middle + 1; // 2. +1, or it never ends
    else right = middle - 1; // 3. -1
  }
  return -1;
}

console.log(binarySearch([1, 4, 7, 9, 12, 20], 9), binarySearch([1, 4], 5));
```

```output
3 -1
```

A million items need only 20 steps.

**It works for more than lists.** Whenever the answer switches only once from "no" to "yes", you can halve: "What's the first version with the bug?", "What's the smallest ship that's big enough?"

## Key points

- **`pop()` of an empty array** gives `undefined`. That's handy in the bracket problem.
- **Binary search needs sorted data.** Sorting first only pays off if you search many times.
- **A monotonic stack** is a pile that's always sorted. It solves "the next bigger one" problems in O(n).
- **Problems with this pattern:** [Valid Parentheses](/problems/valid-parentheses), [Binary Search](/problems/binary-search).

## Remember

- Last in, first out → stack.
- Sorted and "find" → halve it: `<=`, `+ 1`, `- 1`.
