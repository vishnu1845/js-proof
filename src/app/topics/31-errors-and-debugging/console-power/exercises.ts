import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'console-puzzle',
    kind: 'predict',
    title: 'What is printed?',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `const name = 'Zoro';
const swords = 3;

console.log({ name, swords });
console.log('%s has %d swords', name, swords);
console.assert(swords === 3, 'wrong number');
console.log(name, swords);`,
    solution: `// { name, swords } is an object. %s and %d are replaced by the next values.
// assert prints nothing, because the condition is true.`,
    output: ["{name: 'Zoro', swords: 3}", 'Zoro has 3 swords', 'Zoro 3'],
    hints: [
      'When does `console.assert` print something?',
      '`%s` is replaced by a text, `%d` by a number.',
    ],
    explanation:
      '`console.assert` is quiet as long as the condition is true. The `%s` style comes from the C language and still works in `console.log`.',
  },
] satisfies Exercise[];
