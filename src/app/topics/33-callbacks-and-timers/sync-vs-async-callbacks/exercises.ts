import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'callback-order',
    kind: 'predict',
    title: 'Now or later?',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const log = (text) => () => console.log(text);

setTimeout(log('timer'), 0);
['a', 'b'].map((x) => console.log(x));
new Promise(() => console.log('executor'));
Promise.resolve().then(log('then'));
console.log('last line');`,
    solution: `// Sync callbacks run at once: map and the function in new Promise.
// Then the rest of the code, then microtasks (then), then the timer.`,
    output: ['a', 'b', 'executor', 'last line', 'then', 'timer'],
    hints: [
      'Which two callbacks run while the line itself is running?',
      'Microtasks come before timers.',
    ],
    explanation:
      '`map` and the function inside `new Promise` are sync callbacks. `then` and `setTimeout` are async, and the microtask of `then` goes first.',
  },
] satisfies Exercise[];
