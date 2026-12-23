import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'top-level-order',
    kind: 'predict',
    title: 'Who waits?',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `console.log('1');

const value = await new Promise((resolve) => {
  console.log('2');
  setTimeout(() => resolve('4'), 5);
  console.log('3');
});

console.log(value);
console.log('5');`,
    solution: `// The function in new Promise runs at once: 2 and 3.
// Then the module waits at await. After the timer it goes on with 4 and 5.`,
    output: ['1', '2', '3', '4', '5'],
    hints: [
      'Does the function inside `new Promise` run now or later?',
      'Can `5` be printed before the value is there?',
    ],
    explanation:
      'At the top level of a module, `await` pauses the module itself. Everything below it waits, which makes the order easy to read.',
  },
] satisfies Exercise[];
