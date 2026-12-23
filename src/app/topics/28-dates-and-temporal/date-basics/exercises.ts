import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'date-puzzle',
    kind: 'predict',
    title: 'What is inside?',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const a = new Date(1000);
const b = new Date(1000);

console.log(a === b, +a === +b);
console.log(b - a, typeof (b - a));
console.log(typeof Date(), typeof new Date());
console.log(new Date('2026-13-45').getTime());`,
    solution: `// Dates are objects, so === compares references. Minus and + turn them into numbers.
// Date() without new gives text. Month 13 is invalid: NaN.`,
    output: ['false true', '0 number', 'string object', 'NaN'],
    hints: ['What does `-` do with two objects?', 'Does an impossible date throw?'],
    explanation:
      "A `Date` becomes its timestamp when you calculate with it. That makes differences easy, and it's why `===` is the wrong tool.",
  },
] satisfies Exercise[];
