import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'order-1',
    kind: 'predict',
    title: 'The classic',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
queueMicrotask(() => console.log('D'));
console.log('E');`,
    solution: `// sync: A E · microtasks: C D · task: B`,
    output: ['A', 'E', 'C', 'D', 'B'],
    hints: ['Make three lists: sync, microtasks, tasks.'],
    explanation:
      'Sync first, then the microtasks in the order they were added, and the timer last.',
  },
  {
    id: 'order-2',
    kind: 'predict',
    title: 'Inside new Promise',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const promise = new Promise((resolve) => {
  console.log('1');
  resolve();
  console.log('2');
});

promise.then(() => console.log('4'));
console.log('3');`,
    solution: `// The function in new Promise runs at once, and resolve doesn't stop it.`,
    output: ['1', '2', '3', '4'],
    hints: ['When does the function in `new Promise` run? Does `resolve()` end it?'],
    explanation:
      "`resolve()` isn't `return`: the lines after it still run. And `then` always waits.",
  },
  {
    id: 'order-3',
    kind: 'predict',
    title: 'await in the middle',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `async function first() {
  console.log('first start');
  await second();
  console.log('first end');
}
async function second() {
  console.log('second');
}

console.log('start');
first();
Promise.resolve().then(() => console.log('then'));
console.log('end');`,
    solution: `// Up to the first await everything is sync. "first end" goes into the list before "then".`,
    output: ['start', 'first start', 'second', 'end', 'first end', 'then'],
    hints: [
      '`second()` is called at once, only what comes after `await` has to wait.',
      'Who comes first into the list of microtasks: "first end" or "then"?',
    ],
    explanation:
      'This is the most popular interview puzzle about `async`. The rest of `first` was added before the `then`.',
  },
  {
    id: 'order-4',
    kind: 'predict',
    title: 'Timers and microtasks',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `setTimeout(() => {
  console.log('timer 1');
  Promise.resolve().then(() => console.log('micro in timer 1'));
}, 0);
setTimeout(() => console.log('timer 2'), 0);

Promise.resolve().then(() => {
  console.log('micro');
  setTimeout(() => console.log('timer 3'), 0);
});`,
    solution: `// After each timer the microtasks run. timer 3 is added last, so it comes last.`,
    output: ['micro', 'timer 1', 'micro in timer 1', 'timer 2', 'timer 3'],
    hints: ['Between two timers, what does the event loop look at?'],
    explanation:
      'One task, then all microtasks, then the next task. So the microtask of timer 1 runs before timer 2.',
  },
  {
    id: 'order-5',
    kind: 'predict',
    title: 'Two chains',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `Promise.resolve()
  .then(() => console.log('a1'))
  .then(() => console.log('a2'));

Promise.resolve()
  .then(() => console.log('b1'))
  .then(() => console.log('b2'));

Promise.reject(new Error('x'))
  .catch(() => console.log('c1'))
  .then(() => console.log('c2'));`,
    solution: `// A then is only added when the one before is done, so the chains take turns.`,
    output: ['a1', 'b1', 'c1', 'a2', 'b2', 'c2'],
    hints: [
      'At the start only the first `then` of each chain is in the list.',
      'After `catch` the chain goes on normally.',
    ],
    explanation:
      'The chains run like people who take turns: first all first steps, then all second steps.',
  },
] satisfies Exercise[];
