import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'longest-word',
    kind: 'write',
    title: 'The longest word',
    level: 'easy',
    interview: true,
    prompt:
      "Write `longestWord(text)`. Return the longest word in a text. If several are equally long, return the first one. Punctuation (`.,!?`) doesn’t belong to a word. For a text without words return `''`. Go through the five steps before you write.",
    starter: `function longestWord(text) {
  return text.split(' ')[0];
}
`,
    solution: `function longestWord(text) {
  const words = text.match(/[^\\s.,!?]+/g) ?? [];
  let best = '';
  for (const word of words) {
    if (word.length > best.length) best = word;
  }
  return best;
}
`,
    tests: `test('finds the longest', () => {
  expect(longestWord('I will become the Hokage')).toBe('become');
});
test('punctuation does not count', () => {
  expect(longestWord('Go! Naruto, go!!!!!!')).toBe('Naruto');
});
test('edge cases', () => {
  expect(longestWord('')).toBe('');
  expect(longestWord('?! ...')).toBe('');
  expect(longestWord('one two')).toBe('one');
});`,
    hints: [
      'Cut the text into words, and keep the best one so far.',
      '`>` or `>=`: which one keeps the first word?',
    ],
    explanation:
      '"Keep the best so far" is a pattern of its own. With `>` the first of two equal ones stays: exactly such details come up in step 1.',
  },
  {
    id: 'missing-numbers',
    kind: 'write',
    title: 'Numbers that disappeared',
    level: 'easy',
    interview: true,
    prompt:
      'Write `missingNumbers(list, n)`. The list contains numbers from 1 to `n`, some of them several times, in any order. Return the numbers from 1 to `n` that are missing, in ascending order. It should be O(n).',
    starter: `function missingNumbers(list, n) {
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (list[i] !== i) result.push(i);
  }
  return result;
}
`,
    solution: `function missingNumbers(list, n) {
  const seen = new Set(list);
  const missing = [];
  for (let i = 1; i <= n; i++) {
    if (!seen.has(i)) missing.push(i);
  }
  return missing;
}
`,
    tests: `test('finds them', () => {
  expect(missingNumbers([4, 3, 2, 7, 8, 2, 3, 1], 8)).toEqual([5, 6]);
});
test('edge cases', () => {
  expect(missingNumbers([], 3)).toEqual([1, 2, 3]);
  expect(missingNumbers([2, 1], 2)).toEqual([]);
  expect(missingNumbers([1, 1], 2)).toEqual([2]);
});`,
    hints: [
      "The simple way: for each number, `list.includes(i)`. What's its Big O?",
      'What makes the search O(1)?',
    ],
    explanation:
      'Simple: O(n²) with `includes`. Better: O(n) with a `Set`. Say both, and why the second one is faster.',
  },
] satisfies Exercise[];
