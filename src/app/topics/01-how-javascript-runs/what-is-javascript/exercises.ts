import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'changing-types',
    kind: 'predict',
    title: 'One variable, three types',
    level: 'easy',
    prompt: 'What does this code log? Type one value per line.',
    starter: `let thing = 9001;
console.log(typeof thing);

thing = 'over nine thousand';
console.log(typeof thing);

thing = () => 'Kamehameha';
console.log(typeof thing);`,
    solution: `// The variable has no type of its own; each value does:
// 9001 is a number, the text is a string, the arrow function is a function.`,
    output: ['number', 'string', 'function'],
    hints: ['`typeof` looks at the value the variable holds right now.'],
    explanation:
      'JavaScript is dynamically typed: the same variable can hold a number, then a string, then a function. `typeof` reports the type of the current value.',
  },
  {
    id: 'first-second-later',
    kind: 'predict',
    title: 'Who logs first?',
    level: 'easy',
    interview: true,
    prompt: 'A timer with a delay of `0`. What order do the lines come out in?',
    starter: `setTimeout(() => console.log('C'), 0);
console.log('A');
console.log('B');`,
    solution: `// The timer's callback waits until the current code has finished,
// even with a delay of 0. So A and B come first.`,
    output: ['A', 'B', 'C'],
    hints: ['Does a timer callback interrupt code that is already running?'],
    explanation:
      'JavaScript runs one piece of code at a time. The timer callback is queued and runs only after the current script finishes, so `A` and `B` come before `C`.',
  },
] satisfies Exercise[];
