import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'await-puzzle',
    kind: 'predict',
    title: 'await, then and setTimeout',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `setTimeout(() => console.log('timer'), 0);

async function run() {
  console.log('run starts');
  await undefined;
  console.log('run goes on');
}

run().then(() => console.log('run is done'));
Promise.resolve().then(() => console.log('then'));
console.log('end');`,
    solution: `// Normal code: 'run starts', 'end'.
// Microtasks in the order they were queued: rest of run, then 'then', then 'run is done'
// (it can be queued only after run has finished).
// The timer is a task, so it comes last.`,
    output: ['run starts', 'end', 'run goes on', 'then', 'run is done', 'timer'],
    hints: [
      'Sort the lines: normal code, microtasks, tasks.',
      'When is `run()` finished, so that its `then` can be queued?',
    ],
    explanation:
      '`run is done` is queued when `run` finishes. At that moment `then` is already waiting in the queue, so it goes first. Timers always come after all microtasks.',
  },
] satisfies Exercise[];
