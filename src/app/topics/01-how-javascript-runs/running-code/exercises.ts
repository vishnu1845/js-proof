import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'first-logs',
    kind: 'write',
    title: 'Your first three logs',
    level: 'easy',
    prompt:
      'Use `console.log` three times, one value per line: the text `Hello, JSProof!`, the result of `2 + 2`, and the array `["Goku", "Vegeta"]`.',
    starter: `// Write your console.log lines here, then press Run.
`,
    solution: `console.log('Hello, JSProof!');
console.log(2 + 2);
console.log(['Goku', 'Vegeta']);
`,
    tests: `test('the first line is the greeting', () => {
  expect(logs()[0]).toBe('Hello, JSProof!');
});
test('the second line is the sum', () => {
  expect(logs()[1]).toBe('4');
});
test('the third line is the array', () => {
  expect(logs()[2]).toBe("['Goku', 'Vegeta']");
});
test('exactly three lines', () => {
  expect(logs()).toHaveLength(3);
});`,
    hints: [
      'One `console.log(...)` per line, with the value inside the brackets.',
      "Text goes in quotes: `console.log('Hello, JSProof!')`. The sum and the array don\u2019t need quotes around them.",
    ],
    explanation:
      '`console.log` prints a string without quotes, a number as digits, and an array with its items in quotes and brackets, the same way the browser\u2019s DevTools shows them.',
  },
  {
    id: 'log-many-values',
    kind: 'predict',
    title: 'Several values, one line',
    level: 'easy',
    prompt: 'What does this single `console.log` print?',
    starter: `console.log('a' + 1, 1 + 1, [1, 2]);`,
    solution: `// 'a' + 1 joins text and a number: 'a1'.
// 1 + 1 is 2. The array prints as [1, 2]. All on one line, separated by spaces.`,
    output: ['a1 2 [1, 2]'],
    hints: ['Commas separate the values; `console.log` puts a space between them.'],
    explanation:
      "`console.log` prints each argument separated by a space. `'a' + 1` is string joining (`a1`), `1 + 1` is maths (`2`).",
  },
] satisfies Exercise[];
