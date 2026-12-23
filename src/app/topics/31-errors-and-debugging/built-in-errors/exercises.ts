import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'error-types',
    kind: 'predict',
    title: 'Which error is it?',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const nameOf = (fn) => {
  try {
    fn();
    return 'no error';
  } catch (error) {
    return error.name;
  }
};

console.log(nameOf(() => x + 1));
console.log(nameOf(() => (5).toUpperCase()));
console.log(nameOf(() => ({}).a));
console.log(nameOf(() => ({}).a.b));
console.log(nameOf(() => 'x'.repeat(-1)));`,
    solution: `// x doesn't exist: ReferenceError. A number has no toUpperCase: TypeError.
// A missing property is only undefined, no error. Reading from undefined: TypeError.
// -1 is out of range: RangeError.`,
    output: ['ReferenceError', 'TypeError', 'no error', 'TypeError', 'RangeError'],
    hints: [
      "A name that doesn't exist, or a value of the wrong type?",
      'Is reading a missing property an error?',
    ],
    explanation:
      'Reading a missing property gives `undefined` without any error. The crash comes one step later, when you read something from that `undefined`.',
  },
] satisfies Exercise[];
