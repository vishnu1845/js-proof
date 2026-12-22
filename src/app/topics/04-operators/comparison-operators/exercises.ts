import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'comparison-puzzle',
    kind: 'predict',
    title: 'Comparison puzzles',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log(['2' > '12', 2 > '12', 'a' > 'B']);
console.log([null >= 0, null > 0, null == 0]);
console.log([undefined >= 0, undefined <= 0]);
console.log([1 < 2 < 3, 3 > 2 > 1]);`,
    solution: `// '2' > '12': strings, '2' > '1': true. 2 > 12: false. 'a' (97) > 'B' (66): true.
// null becomes 0 for >=, but == doesn't convert null: true, false, false.
// undefined becomes NaN: both false.
// 1 < 2 is true, true < 3 is 1 < 3: true. 3 > 2 is true, true > 1 is 1 > 1: false.`,
    output: ['[true, false, true]', '[true, false, false]', '[false, false]', '[true, false]'],
    hints: [
      'Two strings compare character by character; a string and a number compare as numbers.',
      '`1 < 2 < 3` is `(1 < 2) < 3`.',
    ],
    explanation:
      'Relational operators convert to numbers unless both sides are strings. `null` becomes `0`, `undefined` becomes `NaN`. Chained comparisons compare a boolean with the next number, so `3 > 2 > 1` is `true > 1`, which is `1 > 1`.',
  },
  {
    id: 'fix-number-sort',
    kind: 'fix',
    title: 'Fix the score sort',
    level: 'easy',
    prompt:
      '`sortScores(scores)` should return a new array of the numbers from lowest to highest, without changing the original array. It sorts `[90, 100, 9]` as `[100, 9, 90]`. Fix it.',
    starter: `function sortScores(scores) {
  return scores.sort();
}
`,
    solution: `function sortScores(scores) {
  return [...scores].sort((a, b) => a - b); // copy, then compare as numbers
}
`,
    tests: `test('sorts numbers by value', () => {
  expect(sortScores([90, 100, 9])).toEqual([9, 90, 100]);
});
test('handles negatives and decimals', () => {
  expect(sortScores([2.5, -1, 10, 0])).toEqual([-1, 0, 2.5, 10]);
});
test('does not change the original array', () => {
  const scores = [3, 1, 2];
  sortScores(scores);
  expect(scores).toEqual([3, 1, 2]);
});`,
    hints: [
      '`sort()` with no comparator compares items as strings.',
      'Pass `(a, b) => a - b`, and sort a copy (`[...scores]`) so the original stays as it was.',
    ],
    explanation:
      "Without a comparator, `sort` turns numbers into strings, so `'100' < '9'`. The comparator `a - b` compares by value. `sort` changes the array in place, so copy it first (or use `toSorted`).",
  },
] satisfies Exercise[];
