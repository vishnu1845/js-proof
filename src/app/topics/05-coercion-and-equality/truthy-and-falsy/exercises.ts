import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'falsy-or-not',
    kind: 'predict',
    title: 'Truthy or falsy?',
    level: 'easy',
    interview: true,
    prompt: 'For each value, `Boolean(value)` is…?',
    starter: `const values = ['0', 0, [], '', 'false', null, {}, NaN, ' ', -0];

console.log(values.map(Boolean));`,
    solution: `// Falsy: 0, '', null, NaN, -0. Everything else is truthy,
// including the strings '0', 'false' and ' ', and the empty array and object.`,
    output: ['[true, false, true, false, true, false, true, false, true, false]'],
    hints: ["Only eight values are falsy. Is `'0'` (a non-empty string) one of them?"],
    explanation:
      'The falsy list is short and fixed. Non-empty strings are truthy whatever they say, and every object (even an empty one) is truthy.',
  },
  {
    id: 'count-truthy',
    kind: 'write',
    title: 'Count the real values',
    level: 'easy',
    prompt: 'Write `countTruthy(values)` that returns how many items in the array are truthy.',
    starter: `function countTruthy(values) {
  return values.length;
}
`,
    solution: `function countTruthy(values) {
  return values.filter(Boolean).length; // Boolean is ToBoolean as a function
}
`,
    tests: `test('counts truthy values', () => {
  expect(countTruthy([1, 0, 'a', ''])).toBe(2);
});
test('all eight falsy values count as 0', () => {
  expect(countTruthy([false, 0, -0, 0n, '', null, undefined, NaN])).toBe(0);
});
test('empty arrays, objects and the string "0" are truthy', () => {
  expect(countTruthy([[], {}, '0', 'false'])).toBe(4);
});
test('an empty list gives 0', () => {
  expect(countTruthy([])).toBe(0);
});`,
    hints: [
      '`filter` keeps the items for which the callback returns something truthy.',
      '`Boolean` itself can be the callback: `values.filter(Boolean)`.',
    ],
    explanation:
      '`filter(Boolean)` keeps exactly the truthy items, because `Boolean(item)` is the same conversion an `if` does. The length of the result is the count.',
  },
] satisfies Exercise[];
