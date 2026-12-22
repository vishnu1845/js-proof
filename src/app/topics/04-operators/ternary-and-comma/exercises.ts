import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'format-count',
    kind: 'write',
    title: 'Singular or plural',
    level: 'easy',
    prompt:
      "Write `formatCount(count, word)` that returns `'no <word>s'` for 0, `'1 <word>'` for 1, and `'<count> <word>s'` otherwise: `formatCount(3, 'clone')` is `'3 clones'`. Use the ternary operator.",
    starter: `function formatCount(count, word) {
  return count + ' ' + word;
}
`,
    solution: `function formatCount(count, word) {
  return count === 0 ? \`no \${word}s\` : count === 1 ? \`1 \${word}\` : \`\${count} \${word}s\`;
}
`,
    tests: `test('zero', () => {
  expect(formatCount(0, 'clone')).toBe('no clones');
});
test('one', () => {
  expect(formatCount(1, 'clone')).toBe('1 clone');
});
test('many', () => {
  expect(formatCount(3, 'clone')).toBe('3 clones');
  expect(formatCount(1000, 'kunai')).toBe('1000 kunais');
});`,
    hints: ['Chain two ternaries: first check 0, then 1, else the plural.'],
    explanation:
      'A chained ternary reads top to bottom like `if...else if...else`, and because it\u2019s an expression, it can be returned directly.',
  },
  {
    id: 'ternary-comma-puzzle',
    kind: 'predict',
    title: 'Ternaries and commas',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const log = (x) => (console.log('log', x), x);

const a = true ? log('yes') : log('no');
const b = (log(1), log(2));
const c = 0 ? 'zero' : '' ? 'empty' : 'neither';

console.log([a, b, c]);`,
    solution: `// Only the chosen branch runs: log yes. The comma runs both, b is 2.
// 0 and '' are both falsy: 'neither'.`,
    output: ['log yes', 'log 1', 'log 2', "['yes', 2, 'neither']"],
    hints: [
      'A ternary evaluates only one branch.',
      'The comma operator runs everything and keeps the last value.',
    ],
    explanation:
      "The ternary never touches the branch it doesn\u2019t pick, so `log('no')` never runs. The comma expression runs both calls and keeps the second result. The chained ternary falls through two falsy conditions.",
  },
] satisfies Exercise[];
