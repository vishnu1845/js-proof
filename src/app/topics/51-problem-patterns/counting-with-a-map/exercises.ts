import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'group-anagrams',
    kind: 'write',
    title: 'Group anagrams',
    level: 'medium',
    interview: true,
    prompt:
      'Write `groupAnagrams(words)`. Words with exactly the same letters belong together. Return a list of groups. The groups are in the order in which their first word appears, and the words inside, too.',
    starter: `function groupAnagrams(words) {
  return words.map((word) => [word]);
}
`,
    solution: `function groupAnagrams(words) {
  const groups = new Map();
  for (const word of words) {
    const key = [...word].sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
}
`,
    tests: `test('groups', () => {
  expect(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])).toEqual([['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]);
});
test('the number of letters counts', () => {
  expect(groupAnagrams(['aab', 'abb', 'aba'])).toEqual([['aab', 'aba'], ['abb']]);
});
test('edge cases', () => {
  expect(groupAnagrams([])).toEqual([]);
  expect(groupAnagrams([''])).toEqual([['']]);
});`,
    hints: [
      'Which key is the same for `eat`, `tea` and `ate`?',
      'A `Map` keeps the order in which the keys came.',
    ],
    explanation:
      "The art is the key: two things belong together when their keys are equal. For n words with k letters it's O(n · k log k).",
  },
  {
    id: 'subarray-sum',
    kind: 'write',
    title: 'How many parts add up to k?',
    level: 'hard',
    interview: true,
    prompt:
      'Write `countParts(numbers, k)`. How many connected parts of the list have exactly the sum `k`? The numbers can be negative or 0. It should be O(n).',
    starter: `function countParts(numbers, k) {
  return numbers.filter((n) => n === k).length;
}
`,
    solution: `function countParts(numbers, k) {
  const seen = new Map([[0, 1]]); // running sum → how often. The empty start has the sum 0
  let sum = 0;
  let count = 0;

  for (const n of numbers) {
    sum += n;
    count += seen.get(sum - k) ?? 0;
    seen.set(sum, (seen.get(sum) ?? 0) + 1);
  }
  return count;
}
`,
    tests: `test('several parts', () => {
  expect(countParts([1, 1, 1], 2)).toBe(2);
  expect(countParts([1, 2, 3], 3)).toBe(2);
});
test('negative numbers and zeros', () => {
  expect(countParts([1, -1, 0], 0)).toBe(3);
  expect(countParts([3, 4, 7, 2, -3, 1, 4, 2], 7)).toBe(4);
});
test('nothing', () => {
  expect(countParts([], 0)).toBe(0);
  expect(countParts([1, 2], 9)).toBe(0);
});`,
    hints: [
      'Keep a running sum. The part between two places has the sum `later - earlier`.',
      'So for each place ask: how often was the running sum `sum - k` already there?',
    ],
    explanation:
      '"Running sum + Map" is Two Sum in disguise: the partner of `sum` is `sum - k`. If you see that, you\'ve understood the pattern.',
  },
] satisfies Exercise[];
