import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-sorted-copy',
    kind: 'fix',
    title: 'Fix sortedCopy()',
    level: 'medium',
    interview: true,
    prompt:
      '`sortedCopy(numbers)` should return a **new** array with the numbers from smallest to largest, and leave the original array alone. It has two bugs. Run it, read the tests, and fix both.',
    starter: `function sortedCopy(numbers) {
  return numbers.sort();
}
`,
    solution: `function sortedCopy(numbers) {
  // toSorted (ES2023) returns a new array; the compare function sorts numbers by value
  return numbers.toSorted((a, b) => a - b);
}
`,
    tests: `test('sorts numbers by value, not as text', () => {
  expect(sortedCopy([10, 9, 1])).toEqual([1, 9, 10]);
});
test('leaves the original array unchanged', () => {
  const scores = [3, 1, 2];
  sortedCopy(scores);
  expect(scores).toEqual([3, 1, 2]);
});
test('returns a new array', () => {
  const scores = [1, 2];
  expect(sortedCopy(scores)).not.toBe(scores);
});
test('works for an empty array', () => {
  expect(sortedCopy([])).toEqual([]);
});`,
    hints: [
      '`sort()` changes the array it is called on. Which ES2023 method returns a sorted copy instead?',
      'Without a compare function, numbers are sorted as text: `"10"` comes before `"9"`.',
      'Use `numbers.toSorted((a, b) => a - b)`.',
    ],
    explanation:
      '`sort()` sorts in place and compares values as strings by default, so `[10, 9, 1]` became `[1, 10, 9]` and the original changed. `toSorted` (ES2023) returns a new array, and `(a, b) => a - b` compares numbers by value.',
  },
  {
    id: 'modern-features',
    kind: 'predict',
    title: 'Features from five editions',
    level: 'easy',
    prompt: 'What does this code log? Each line uses a feature from a different edition.',
    starter: `const ninja = { name: 'Kakashi', team: null };

console.log(ninja.team ?? 'no team');
console.log(ninja.mask?.color);
console.log(['Naruto', 'Sasuke', 'Sakura'].at(-2));
console.log(3 ** 2);`,
    solution: `// ?? (ES2020): team is null, so we get 'no team'.
// ?. (ES2020): ninja.mask is undefined, so the whole chain is undefined (no error).
// .at(-2) (ES2022): the second item from the end, 'Sasuke'.
// ** (ES2016): 3 to the power of 2.`,
    output: ['no team', 'undefined', 'Sasuke', '9'],
    hints: [
      '`??` falls back only when the left side is `null` or `undefined`.',
      '`.at(-1)` is the last item; `.at(-2)` is the one before it.',
    ],
    explanation:
      '`??` replaces `null`, `?.` stops at `undefined` instead of throwing, `.at()` counts from the end with negative numbers, and `**` is "to the power of".',
  },
] satisfies Exercise[];
