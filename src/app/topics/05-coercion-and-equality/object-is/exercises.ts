import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'find-nan',
    kind: 'predict',
    title: 'Searching for NaN',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const values = [0, NaN, -0];

console.log(values.indexOf(NaN));
console.log(values.includes(NaN));
console.log(values.indexOf(-0));
console.log(Object.is(values[2], 0));`,
    solution: `// indexOf uses ===, and NaN !== NaN: -1
// includes uses SameValueZero, where NaN equals NaN: true
// indexOf(-0): === treats -0 and 0 as equal, so it finds the 0 at index 0
// Object.is(-0, 0): false`,
    output: ['-1', 'true', '0', 'false'],
    hints: [
      '`indexOf` uses `===`; `includes` uses SameValueZero.',
      '`===` says `0` and `-0` are equal; `Object.is` says they aren\u2019t.',
    ],
    explanation:
      '`indexOf` can\u2019t find `NaN` because `NaN === NaN` is false. `includes` uses SameValueZero, which matches `NaN`. `===` treats `-0` as `0`, so `indexOf(-0)` finds index 0; `Object.is` tells them apart.',
  },
  {
    id: 'polyfill-object-is',
    kind: 'polyfill',
    title: 'Write Object.is yourself',
    level: 'hard',
    interview: true,
    prompt:
      'Write `same(a, b)` that behaves exactly like `Object.is(a, b)`, without calling `Object.is`.',
    starter: `function same(a, b) {
  return a === b;
}
`,
    solution: `function same(a, b) {
  if (a === b) {
    // 0 and -0 are === but not the same: 1 / 0 is Infinity, 1 / -0 is -Infinity
    return a !== 0 || 1 / a === 1 / b;
  }
  // NaN is the only value not equal to itself
  return a !== a && b !== b;
}
`,
    tests: `const values = [0, -0, NaN, 1, 'a', '', null, undefined, Infinity, -Infinity, true];
test('matches Object.is for every pair', () => {
  for (const a of values) {
    for (const b of values) {
      expect(same(a, b)).toBe(Object.is(a, b));
    }
  }
});
test('NaN is the same as NaN', () => {
  expect(same(NaN, NaN)).toBe(true);
});
test('0 and -0 are different', () => {
  expect(same(0, -0)).toBe(false);
  expect(same(-0, -0)).toBe(true);
});
test('objects are compared by identity', () => {
  const ninja = {};
  expect(same(ninja, ninja)).toBe(true);
  expect(same({}, {})).toBe(false);
});`,
    hints: [
      'Start from `===`, then fix its two special cases.',
      '`NaN` is the only value where `x !== x`.',
      'To tell `0` from `-0`, divide 1 by each: `1 / 0` is `Infinity`, `1 / -0` is `-Infinity`.',
    ],
    explanation:
      '`===` is right except for two cases. `NaN` is detected by `x !== x`, and `-0` by `1 / x === -Infinity`. This is exactly how the classic `Object.is` polyfill works.',
  },
] satisfies Exercise[];
