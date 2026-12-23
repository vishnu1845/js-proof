import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'shortest-part',
    kind: 'write',
    title: 'The shortest part with at least this sum',
    level: 'medium',
    interview: true,
    prompt:
      'Write `shortestPart(numbers, target)`. All numbers are positive. Return the length of the shortest connected part whose sum is **at least** `target`, or 0 if there’s none. O(n).',
    starter: `function shortestPart(numbers, target) {
  return numbers.length;
}
`,
    solution: `function shortestPart(numbers, target) {
  let left = 0;
  let sum = 0;
  let best = Infinity;

  for (let right = 0; right < numbers.length; right++) {
    sum += numbers[right];
    while (sum >= target) {
      best = Math.min(best, right - left + 1);
      sum -= numbers[left++];
    }
  }
  return best === Infinity ? 0 : best;
}
`,
    tests: `test('examples', () => {
  expect(shortestPart([2, 3, 1, 2, 4, 3], 7)).toBe(2);
  expect(shortestPart([1, 4, 4], 4)).toBe(1);
});
test('edge cases', () => {
  expect(shortestPart([1, 1, 1], 11)).toBe(0);
  expect(shortestPart([], 5)).toBe(0);
  expect(shortestPart([1, 2, 3], 6)).toBe(3);
});`,
    hints: [
      'Grow to the right until the sum is big enough. Then shrink from the left as long as it stays big enough.',
      'Start with `best = Infinity`.',
    ],
    explanation:
      '"Shortest" means: write down the result **while** you shrink. For "longest" it would be after.',
  },
  {
    id: 'k-distinct',
    kind: 'write',
    title: 'Longest part with two kinds of fruit',
    level: 'medium',
    interview: true,
    prompt:
      'Write `longestWithTwo(items)`. Return the length of the longest connected part that contains at most **two different** values.',
    starter: `function longestWithTwo(items) {
  return new Set(items).size;
}
`,
    solution: `function longestWithTwo(items) {
  const counts = new Map();
  let left = 0;
  let best = 0;

  for (let right = 0; right < items.length; right++) {
    counts.set(items[right], (counts.get(items[right]) ?? 0) + 1);
    while (counts.size > 2) {
      const out = items[left++];
      if (counts.get(out) === 1) counts.delete(out);
      else counts.set(out, counts.get(out) - 1);
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}
`,
    tests: `test('examples', () => {
  expect(longestWithTwo(['a', 'b', 'a', 'c', 'c', 'a', 'c'])).toBe(5);
  expect(longestWithTwo([1, 2, 3, 2, 2])).toBe(4);
});
test('edge cases', () => {
  expect(longestWithTwo([])).toBe(0);
  expect(longestWithTwo(['x'])).toBe(1);
  expect(longestWithTwo([1, 1, 2, 2])).toBe(4);
});`,
    hints: [
      "Count what's in the window with a `Map`. Its `size` is the number of different values.",
      'When a count falls to 0, delete the key.',
    ],
    explanation:
      "Two patterns together: a window, and counting with a `Map`. Change the 2 into a `k`, and you've solved the general version.",
  },
] satisfies Exercise[];
