import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'nested-tasks',
    kind: 'predict',
    title: 'Tasks queued by tasks',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log('script');

setTimeout(() => {
  console.log('A');
  setTimeout(() => console.log('B'), 0);
}, 0);

setTimeout(() => {
  console.log('C');
  setTimeout(() => console.log('D'), 0);
}, 0);

setTimeout(() => console.log('E'), 0);`,
    solution: `// The script task queues A, C, E.
// A runs and queues B (behind E). C runs and queues D (behind B). Then E, B, D.`,
    output: ['script', 'A', 'C', 'E', 'B', 'D'],
    hints: ['Write down the queue after each task. New tasks go to the back.'],
    explanation:
      'The script queues three timer tasks. While they run, A and C add B and D to the back of the queue, after E. One task per turn, oldest first.',
  },
  {
    id: 'dispatch-is-sync',
    kind: 'predict',
    title: 'dispatchEvent vs a timer',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const scroll = new EventTarget();

scroll.addEventListener('open', () => {
  console.log('listener 1');
  setTimeout(() => console.log('timer from listener'), 0);
});
scroll.addEventListener('open', () => console.log('listener 2'));

setTimeout(() => console.log('timer from script'), 0);

console.log('start');
scroll.dispatchEvent(new Event('open'));
console.log('end');`,
    solution: `// dispatchEvent calls both listeners right away, synchronously.
// The script's timer was queued first, so it runs before the listener's timer.`,
    output: [
      'start',
      'listener 1',
      'listener 2',
      'end',
      'timer from script',
      'timer from listener',
    ],
    hints: [
      '`dispatchEvent` doesn\u2019t queue a task: it calls the listeners immediately.',
      'Which timer was queued first?',
    ],
    explanation:
      'Your own `dispatchEvent` runs the listeners in place, so both log between `start` and `end`. The two timers are tasks, run in the order they were queued: the script\u2019s one first.',
  },
] satisfies Exercise[];
