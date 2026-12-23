import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'greedy-puzzle',
    kind: 'predict',
    title: 'Greedy or lazy?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const path = '/users/7/photos/42';

console.log(path.match(/\\/.*\\//)[0]);
console.log(path.match(/\\/.*?\\//)[0]);
console.log(path.match(/\\d+/)[0], path.match(/\\d+$/)[0]);
console.log('aaa'.match(/a{2}/g).length);`,
    solution: `// Greedy goes to the last slash, lazy stops at the next one.
// $ means the digits must be at the end. After aa only one a is left, so one match.`,
    output: ['/users/7/photos/', '/users/', '7 42', '1'],
    hints: ['Where is the last `/` that still fits?', 'Can the same letter belong to two matches?'],
    explanation:
      'Greedy: as far as possible. Lazy: as short as possible. And matches never overlap: after a match, the search goes on behind it.',
  },
] satisfies Exercise[];
