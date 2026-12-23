import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'faster-duplicates',
    kind: 'fix',
    title: 'From O(n²) to O(n)',
    level: 'easy',
    interview: true,
    prompt:
      '`findDuplicates(list)` returns every value that appears more than once, in the order in which the second one shows up. It’s correct but far too slow for big lists. Make it O(n).',
    starter: `function findDuplicates(list) {
  const result = [];
  for (let i = 0; i < list.length; i++) {
    for (let j = 0; j < i; j++) {
      if (list[i] === list[j] && !result.includes(list[i])) result.push(list[i]);
    }
  }
  return result;
}
`,
    solution: `function findDuplicates(list) {
  const seen = new Set();
  const duplicates = new Set();

  for (const value of list) {
    if (seen.has(value)) duplicates.add(value);
    seen.add(value);
  }
  return [...duplicates];
}
`,
    tests: `test('same result', () => {
  expect(findDuplicates([3, 1, 3, 2, 1, 3])).toEqual([3, 1]);
  expect(findDuplicates(['a', 'b'])).toEqual([]);
});
test('reads each item only a few times', () => {
  let reads = 0;
  const list = new Proxy(Array.from({ length: 500 }, (_, i) => i % 400), {
    get(target, key, receiver) {
      if (typeof key === 'string' && /^\\d+$/.test(key)) reads++;
      return Reflect.get(target, key, receiver);
    },
  });
  expect(findDuplicates(list)).toHaveLength(100);
  expect(reads < 3000).toBeTruthy();
});`,
    hints: [
      "Remember in a `Set` what you've already seen.",
      'A second `Set` for the result: no value twice, and the order stays.',
    ],
    explanation:
      "500 items: before about 125,000 comparisons, now 500 steps. The test counts the reads, so it can't be fooled by a fast computer.",
  },
] satisfies Exercise[];
