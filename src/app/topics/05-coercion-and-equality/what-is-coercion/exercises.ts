import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'implicit-or-explicit',
    kind: 'predict',
    title: 'Which type comes out?',
    level: 'easy',
    prompt: 'What does this code log? Strings show with quotes inside the array.',
    starter: `console.log(['8' / 2, '8' + 2, 8 + Number('2'), \`\${8}\` + 2]);`,
    solution: `// '8' / 2: / needs numbers: 4
// '8' + 2: + with a string joins: '82'
// 8 + Number('2'): explicit conversion, then maths: 10
// \`\${8}\` + 2: a template literal is a string, so + joins: '82'`,
    output: ["[4, '82', 10, '82']"],
    hints: [
      'Only `+` joins text, and only when one side is a string. Every other maths operator converts to numbers.',
    ],
    explanation:
      '`/` always converts to numbers. `+` joins as soon as one side is a string, and a template literal is always a string. `Number()` converts on purpose.',
  },
  {
    id: 'compare-strings',
    kind: 'predict',
    title: "'10' vs '9'",
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log('10' > 9);
console.log('10' > '9');
console.log(Number('10') > Number('9'));`,
    solution: `// '10' > 9: one side is a number, so both become numbers: 10 > 9, true.
// '10' > '9': both are strings, so they are compared letter by letter: '1' < '9', false.
// Converting both first gives the numeric answer: true.`,
    output: ['true', 'false', 'true'],
    hints: [
      'When **both** sides of `>` are strings, JavaScript compares them like words in a dictionary.',
    ],
    explanation:
      "Comparison operators convert to numbers unless both sides are strings. Then they compare character by character, and `'1'` comes before `'9'`, so `'10' > '9'` is `false`.",
  },
] satisfies Exercise[];
