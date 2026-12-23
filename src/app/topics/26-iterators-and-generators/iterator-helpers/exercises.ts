import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'helper-order',
    kind: 'predict',
    title: 'Array chain or lazy chain?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const log = (name) => (n) => {
  console.log(name, n);
  return n;
};

const first = [1, 2, 3].values().map(log('a')).map(log('b')).take(1).toArray();
console.log(first);`,
    solution: `// Lazy: 1 goes through both maps, then take(1) has enough. 2 and 3 are never touched.`,
    output: ['a 1', 'b 1', '[1]'],
    hints: [
      'Does the first `map` finish the whole list before the second one starts?',
      'How many values does `take(1)` ask for?',
    ],
    explanation:
      'With an array you would see `a 1, a 2, a 3, b 1, b 2, b 3`. The iterator moves one value through the whole chain and stops as soon as `take` has enough.',
  },
] satisfies Exercise[];
