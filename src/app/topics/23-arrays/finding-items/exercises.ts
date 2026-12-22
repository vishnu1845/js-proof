import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'unique',
    kind: 'write',
    title: 'unique(arr)',
    level: 'easy',
    interview: true,
    prompt:
      'Write `unique(arr)` returning a new array without duplicates, keeping the **first** occurrence of each value in its original order. `NaN` counts as a duplicate of `NaN`. Objects are compared by reference.',
    starter: `function unique(arr) {
  return arr.filter((item, index) => arr.indexOf(item) === index);
}
`,
    solution: `function unique(arr) {
  return [...new Set(arr)]; // Sets use SameValueZero, so NaN is deduplicated too
}
`,
    tests: `test('removes duplicates in order', () => {
  expect(unique(['Goku', 'Vegeta', 'Goku', 'Gohan', 'Vegeta'])).toEqual(['Goku', 'Vegeta', 'Gohan']);
  expect(unique([3, 1, 3, 2, 1])).toEqual([3, 1, 2]);
});
test('NaN is handled', () => {
  const result = unique([NaN, 1, NaN]);
  expect(result).toHaveLength(2);
  expect(Number.isNaN(result[0])).toBe(true);
});
test('objects by reference, input untouched', () => {
  const goku = { name: 'Goku' };
  const input = [goku, goku, { name: 'Goku' }];
  expect(unique(input)).toHaveLength(2);
  expect(input).toHaveLength(3);
});`,
    hints: [
      '`indexOf(NaN)` is always `-1`, so the starter drops every `NaN`.',
      'A `Set` keeps one of each value (in insertion order) and treats `NaN` as equal to itself.',
    ],
    explanation:
      'The `indexOf` trick fails on `NaN` and is O(n²). `new Set(arr)` deduplicates in one pass using SameValueZero (the same rule as `includes`), keeps insertion order, and spreading it back gives a new array.',
  },
  {
    id: 'finding-puzzle',
    kind: 'predict',
    title: 'indexOf vs includes (NaN!)',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const values = [0, NaN, 'Goku', -0, undefined, , 'Goku'];

console.log(values.indexOf(NaN), values.includes(NaN), values.findIndex(Number.isNaN));
console.log(values.indexOf('Goku'), values.lastIndexOf('Goku'), values.indexOf('Goku', 3));
console.log(values.indexOf(undefined), values.includes(undefined, 5), values.findLastIndex((v) => v === undefined));

const found = values.indexOf(0);
console.log(found ? 'found' : 'missing', values.includes(0) ? 'found' : 'missing');`,
    solution: `// indexOf uses ===, so NaN is never found; includes and Number.isNaN find it at 1.
// Goku is at 2 and 6; searching from 3 finds 6.
// indexOf finds the real undefined at 4 (and skips holes); includes from 5 sees the hole at 5 as undefined.
// findLastIndex checks 6 ('Goku') then 5 (the hole reads as undefined): 5.
// indexOf(0) is 0, which is falsy: the classic bug.`,
    output: ['-1 true 1', '2 6 6', '4 true 5', 'missing found'],
    hints: [
      '`indexOf` skips holes and uses `===`; `includes` and `find*` read holes as `undefined`.',
      'Index `0` is falsy.',
    ],
    explanation:
      '`indexOf`/`lastIndexOf` compare with `===` and skip holes; `includes` uses SameValueZero and treats holes as `undefined`; the `find*` family runs your test on every index. Using an index directly as a condition breaks when the item sits at position 0.',
  },
] satisfies Exercise[];
