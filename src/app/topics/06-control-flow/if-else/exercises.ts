import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'classify-number',
    kind: 'write',
    title: 'Classify a number',
    level: 'easy',
    prompt:
      "Write `classify(n)` that returns `'not a number'` for `NaN` (or anything that isn\u2019t a number), `'zero'` for `0` and `-0`, `'positive'` or `'negative'` otherwise.",
    starter: `function classify(n) {
  if (n > 0) return 'positive';
  return 'negative';
}
`,
    solution: `function classify(n) {
  if (typeof n !== 'number' || Number.isNaN(n)) {
    return 'not a number'; // check the odd cases first
  } else if (n > 0) {
    return 'positive';
  } else if (n < 0) {
    return 'negative';
  } else {
    return 'zero'; // 0 and -0
  }
}
`,
    tests: `test('positive and negative', () => {
  expect(classify(9000)).toBe('positive');
  expect(classify(-3.5)).toBe('negative');
  expect(classify(Infinity)).toBe('positive');
});
test('zero and minus zero', () => {
  expect(classify(0)).toBe('zero');
  expect(classify(-0)).toBe('zero');
});
test('NaN and non-numbers', () => {
  expect(classify(NaN)).toBe('not a number');
  expect(classify('5')).toBe('not a number');
  expect(classify(undefined)).toBe('not a number');
});`,
    hints: [
      'Handle `NaN` and non-numbers first: every comparison with `NaN` is `false`.',
      'After `> 0` and `< 0`, what\u2019s left is zero (including `-0`).',
    ],
    explanation:
      'An `else if` chain checks top to bottom, so the unusual cases go first. `NaN` fails both `> 0` and `< 0`, which is why it must be caught before the "zero" fallback.',
  },
  {
    id: 'which-ifs-run',
    kind: 'predict',
    title: 'Which blocks run?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const values = ['0', 0, [], '', 'false', null, {}, -1, NaN, 0n];
const truthy = [];

for (const value of values) {
  if (value) {
    truthy.push(value);
  }
}

console.log(truthy);`,
    solution: `// Truthy: '0' (a non-empty string), [] and {} (objects), 'false' (a string), -1.
// Falsy: 0, '', null, NaN, 0n.`,
    output: ["['0', [], 'false', {}, -1]"],
    hints: ['Only eight values are falsy. Non-empty strings and all objects are truthy.'],
    explanation:
      "`if` tests truthiness. Strings are truthy unless empty, so `'0'` and `'false'` pass; arrays and objects are always truthy; `-1` is a non-zero number.",
  },
] satisfies Exercise[];
