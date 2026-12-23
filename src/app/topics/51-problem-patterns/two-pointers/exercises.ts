import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'unique-sorted',
    kind: 'write',
    title: 'Remove duplicates in place',
    level: 'easy',
    interview: true,
    prompt:
      'Write `removeDuplicates(sorted)`. The list is sorted. Remove duplicates **in the same array** (don’t create another one) and return the new length. Afterwards the array contains only the unique values.',
    starter: `function removeDuplicates(sorted) {
  return new Set(sorted).size;
}
`,
    solution: `function removeDuplicates(sorted) {
  let write = 0;
  for (let read = 0; read < sorted.length; read++) {
    if (read === 0 || sorted[read] !== sorted[read - 1]) sorted[write++] = sorted[read];
  }
  sorted.length = write;
  return write;
}
`,
    tests: `test('changes the array', () => {
  const list = [1, 1, 2, 2, 2, 5];
  expect(removeDuplicates(list)).toBe(3);
  expect(list).toEqual([1, 2, 5]);
});
test('edge cases', () => {
  const empty = [];
  expect(removeDuplicates(empty)).toBe(0);
  const same = [7, 7, 7];
  removeDuplicates(same);
  expect(same).toEqual([7]);
  const unique = [1, 2];
  removeDuplicates(unique);
  expect(unique).toEqual([1, 2]);
});`,
    hints: [
      'One pointer reads every item. The other one says where the next good value goes.',
      "Because it's sorted, equal values are neighbors.",
    ],
    explanation:
      'The write pointer is never ahead of the read pointer, so nothing gets lost. O(n) time, O(1) memory.',
  },
  {
    id: 'most-water',
    kind: 'write',
    title: 'The biggest container',
    level: 'medium',
    interview: true,
    prompt:
      '`heights` are walls next to each other, one step apart. Two walls hold water: the width between them times the height of the **lower** one. Write `mostWater(heights)`: return the biggest amount. It should be O(n).',
    starter: `function mostWater(heights) {
  return Math.max(...heights);
}
`,
    solution: `function mostWater(heights) {
  let left = 0;
  let right = heights.length - 1;
  let best = 0;

  while (left < right) {
    const water = (right - left) * Math.min(heights[left], heights[right]);
    best = Math.max(best, water);
    if (heights[left] < heights[right]) left++;
    else right--;
  }
  return best;
}
`,
    tests: `test('examples', () => {
  expect(mostWater([1, 8, 6, 2, 5, 4, 8, 3, 7])).toBe(49);
  expect(mostWater([4, 3, 2, 1, 4])).toBe(16);
});
test('edge cases', () => {
  expect(mostWater([1, 1])).toBe(1);
  expect(mostWater([5])).toBe(0);
  expect(mostWater([])).toBe(0);
});`,
    hints: [
      'Start with the widest pair. Every step makes it narrower.',
      'Which wall limits the water? Only moving that one can help.',
    ],
    explanation:
      'The lower wall can never do better with a closer partner. So it can go. This argument is what the interviewer wants to hear.',
  },
] satisfies Exercise[];
