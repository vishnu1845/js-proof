import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'used-up',
    kind: 'predict',
    title: 'How often can you loop?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const set = new Set(['a', 'b']);
const iterator = set.values();

console.log([...iterator]);
console.log([...iterator]);
console.log([...set], [...set]);`,
    solution: `// An iterator goes through the values once. After that it is empty.
// The set is an iterable: every spread asks it for a new iterator.`,
    output: ["['a', 'b']", '[]', "['a', 'b'] ['a', 'b']"],
    hints: ['Does the iterator start again from the beginning?'],
    explanation:
      'An iterator remembers its position and never goes back. The `Set` itself has no position: it makes a fresh iterator each time.',
  },
] satisfies Exercise[];
