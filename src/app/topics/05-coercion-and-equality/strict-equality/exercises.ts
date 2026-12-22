import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'strict-or-loose',
    kind: 'predict',
    title: 'Strict vs loose, side by side',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log([0 == '', 0 === '']);
console.log([null == undefined, null === undefined]);
console.log([NaN == NaN, NaN === NaN]);`,
    solution: `// 0 == '' converts '' to 0: true. === sees different types: false.
// null == undefined is the one loose special case: true. === : false.
// NaN is never equal to anything, with either operator.`,
    output: ['[true, false]', '[true, false]', '[false, false]'],
    hints: [
      '`===` never converts: different types are never strictly equal.',
      '`NaN` isn\u2019t equal to anything, itself included.',
    ],
    explanation:
      '`==` converts and can match different types; `===` can\u2019t. `NaN` is the exception to both: it\u2019s never equal, so use `Number.isNaN` to detect it.',
  },
  {
    id: 'fix-switch-input',
    kind: 'fix',
    title: 'Fix the rank lookup',
    level: 'easy',
    prompt:
      '`rankName(level)` should return `"Genin"`, `"Chunin"` or `"Jonin"` for levels 1, 2 and 3, and `"Unknown"` otherwise. Levels arrive from a form as strings like `"2"`, so the `switch` never matches. Fix it.',
    starter: `function rankName(level) {
  switch (level) {
    case 1:
      return 'Genin';
    case 2:
      return 'Chunin';
    case 3:
      return 'Jonin';
    default:
      return 'Unknown';
  }
}
`,
    solution: `function rankName(level) {
  switch (Number(level)) { // switch compares with ===, so convert first
    case 1:
      return 'Genin';
    case 2:
      return 'Chunin';
    case 3:
      return 'Jonin';
    default:
      return 'Unknown';
  }
}
`,
    tests: `test('"1" is Genin', () => {
  expect(rankName('1')).toBe('Genin');
});
test('"3" is Jonin', () => {
  expect(rankName('3')).toBe('Jonin');
});
test('numbers still work', () => {
  expect(rankName(2)).toBe('Chunin');
});
test('anything else is Unknown', () => {
  expect(rankName('9')).toBe('Unknown');
  expect(rankName('abc')).toBe('Unknown');
});`,
    hints: [
      "`switch` matches its cases with `===`. Is `'2' === 2`?",
      'Convert the level to a number before the `switch` compares it.',
    ],
    explanation:
      "`switch` uses strict equality, so the string `'2'` never matched the number `2`. Converting with `Number(level)` makes the types the same.",
  },
] satisfies Exercise[];
