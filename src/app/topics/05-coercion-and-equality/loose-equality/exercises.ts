import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'loose-equals-algorithm',
    kind: 'write',
    title: 'Write looseEquals() for primitives',
    level: 'hard',
    interview: true,
    prompt:
      'Write `looseEquals(a, b)` that gives the same answer as `a == b` **without using `==` or `!=`**, for primitive values only (strings, numbers, booleans, `null`, `undefined`). Follow the steps from the lesson.',
    starter: `function looseEquals(a, b) {
  return a === b;
}
`,
    solution: `function looseEquals(a, b) {
  // 1. same type: like ===
  if (typeof a === typeof b) return a === b;
  // 2. null and undefined only equal each other
  if (a === null || a === undefined) return b === null || b === undefined;
  if (b === null || b === undefined) return false;
  // 5. booleans become numbers, then start again
  if (typeof a === 'boolean') return looseEquals(Number(a), b);
  if (typeof b === 'boolean') return looseEquals(a, Number(b));
  // 3. number and string meet as numbers
  if (typeof a === 'number' && typeof b === 'string') return a === Number(b);
  if (typeof a === 'string' && typeof b === 'number') return Number(a) === b;
  // 8. anything else
  return false;
}
`,
    tests: `const pairs = [
  ['1', 1], [0, ''], [null, undefined], [null, 0], [undefined, 0],
  [true, '1'], ['true', true], [false, '0'], [false, ''], [NaN, NaN],
  ['abc', 'abc'], [' 2 ', 2], [false, null], [0, -0], ['', '0'],
];
test('matches == for every pair', () => {
  for (const [a, b] of pairs) {
    expect(looseEquals(a, b)).toBe(a == b);
    expect(looseEquals(b, a)).toBe(b == a);
  }
});
test('null and undefined only equal each other', () => {
  expect(looseEquals(null, undefined)).toBe(true);
  expect(looseEquals(null, false)).toBe(false);
  expect(looseEquals(undefined, '')).toBe(false);
});
test('booleans become numbers', () => {
  expect(looseEquals(true, 1)).toBe(true);
  expect(looseEquals('true', true)).toBe(false);
});
test('NaN is never equal', () => {
  expect(looseEquals(NaN, NaN)).toBe(false);
});`,
    hints: [
      'Start with the same-type case: `if (typeof a === typeof b) return a === b;`',
      'Then `null`/`undefined`: they only equal each other.',
      'Booleans: replace the boolean with `Number(it)` and call `looseEquals` again. Strings vs numbers: compare `Number(theString)` with the number.',
    ],
    explanation:
      'For primitives, `==` boils down to: same type → `===`; `null`/`undefined` pair up; booleans become numbers; a string meets a number as a number; everything else is `false`.',
  },
  {
    id: 'loose-classics',
    kind: 'predict',
    title: 'Five loose comparisons',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `console.log([
  '' == 0,
  '0' == false,
  'false' == false,
  null == false,
  [1] == 1,
]);`,
    solution: `// '' == 0: '' → 0 → true
// '0' == false: false → 0, '0' → 0 → true
// 'false' == false: false → 0, 'false' → NaN → false
// null == false: null only equals undefined → false
// [1] == 1: [1] → '1' → 1 → true`,
    output: ['[true, true, false, false, true]'],
    hints: [
      'Booleans turn into numbers first, then strings turn into numbers.',
      '`null` is only loosely equal to `undefined`.',
    ],
    explanation:
      "Follow the recipe: `false` becomes `0`; strings meet numbers as numbers (`'false'` is `NaN`); `null` matches only `undefined`; arrays become strings and then numbers.",
  },
] satisfies Exercise[];
