import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'timer-sees-final-value',
    kind: 'predict',
    title: 'What does the timer see?',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `let chakra = 1;

setTimeout(() => console.log('timer sees', chakra), 0);

chakra = 2;
for (let i = 0; i < 3; i++) {
  chakra++;
}
console.log('sync sees', chakra);`,
    solution: `// The timer callback can't run until all the synchronous code has finished.
// By then chakra is 2 + 3 = 5.`,
    output: ['sync sees 5', 'timer sees 5'],
    hints: ['A 0 ms timer still waits for the call stack to be empty.'],
    explanation:
      'The script runs to completion first: `chakra` ends at 5. Only then does the event loop start the timer callback, which reads the current value, 5.',
  },
  {
    id: 'two-timers-one-loop',
    kind: 'predict',
    title: 'Timers can\u2019t interrupt',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const start = Date.now();

setTimeout(() => console.log('A'), 0);

function busy() {
  while (Date.now() - start < 50) {}
  console.log('B');
}

busy();
setTimeout(() => console.log('C'), 0);
console.log('D');`,
    solution: `// Synchronous code first, in order: busy() logs B, then D.
// Then the timers, in the order they were queued: A, then C.`,
    output: ['B', 'D', 'A', 'C'],
    hints: [
      'Timer A is due during the busy loop. Can it run then?',
      'Two 0 ms timers run in the order they were set.',
    ],
    explanation:
      'Even though timer A is due while `busy()` runs, it must wait for the whole script to finish. Then the queued timer callbacks run oldest first.',
  },
] satisfies Exercise[];
