import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'logical-values',
    kind: 'predict',
    title: '|| and && return values',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log([0 || 'a', '' && 1, 'b' || 'c', null && 'd']);
console.log([0 || '' || null, 1 && 'x' && 0, 'Goku' && 9000 || 'none']);
console.log([!!'0', !![], !!NaN]);`,
    solution: `// 0 is falsy → 'a'. '' is falsy → ''. 'b' is truthy → 'b'. null is falsy → null.
// No truthy value → the last one, null. 0 is the first falsy → 0. ('Goku' && 9000) is 9000, truthy → 9000.
// '0' and [] are truthy; NaN is falsy.`,
    output: ["['a', '', 'b', null]", '[null, 0, 9000]', '[true, true, false]'],
    hints: [
      '`||` returns the first truthy value, or the last value.',
      '`&&` returns the first falsy value, or the last value.',
      '`&&` is evaluated before `||`.',
    ],
    explanation:
      'The logical operators hand back one of their operands. `||` stops at the first truthy one, `&&` at the first falsy one; if none stops them, they return the last operand.',
  },
  {
    id: 'first-truthy',
    kind: 'write',
    title: 'Write firstTruthy(...values)',
    level: 'easy',
    prompt:
      'Write `firstTruthy(...values)` that returns exactly what `values[0] || values[1] || ...` would: the first truthy value, or the last value if none is truthy (and `undefined` for no values).',
    starter: `function firstTruthy(...values) {
  return values[0];
}
`,
    solution: `function firstTruthy(...values) {
  for (const value of values) {
    if (value) return value; // like || stopping at the first truthy value
  }
  return values[values.length - 1]; // none truthy: || gives the last operand
}
`,
    tests: `test('returns the first truthy value', () => {
  expect(firstTruthy(0, '', 'Sakura', 'Ino')).toBe('Sakura');
});
test('returns the last value when none is truthy', () => {
  expect(firstTruthy(0, '', null)).toBeNull();
  expect(firstTruthy(false, 0)).toBe(0);
});
test('a single value comes back as it is', () => {
  expect(firstTruthy(NaN)).toBeNaN();
});
test('no values gives undefined', () => {
  expect(firstTruthy()).toBeUndefined();
});
test('objects are truthy, even empty ones', () => {
  const empty = [];
  expect(firstTruthy(0, empty, 'x')).toBe(empty);
});`,
    hints: [
      'Loop over the values and return the first one that is truthy (`if (value)`).',
      'If the loop finishes, return the last value: `values[values.length - 1]`.',
    ],
    explanation:
      'This is the exact rule of `||`: return the first truthy operand, and if there is none, the last operand. It\u2019s not "return `true` if any is true".',
  },
] satisfies Exercise[];
