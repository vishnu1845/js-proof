import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'microtask-queues-microtask',
    kind: 'predict',
    title: 'Microtasks that queue microtasks',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `setTimeout(() => console.log('timeout'), 0);

queueMicrotask(() => {
  console.log('micro 1');
  queueMicrotask(() => console.log('micro 3 (queued by micro 1)'));
});

Promise.resolve().then(() => console.log('micro 2'));

console.log('sync');`,
    solution: `// Sync first. Then the microtask queue is drained completely: micro 1, micro 2,
// and micro 3, which was added while draining. Only then the timer task.`,
    output: ['sync', 'micro 1', 'micro 2', 'micro 3 (queued by micro 1)', 'timeout'],
    hints: [
      'The microtask queue is emptied completely before the next task.',
      'A microtask added during draining goes to the back of the same queue.',
    ],
    explanation:
      'The checkpoint keeps running microtasks until none are left, even new ones. The timer is a task, so it waits until the microtask queue is empty.',
  },
  {
    id: 'batch-updates',
    kind: 'write',
    title: 'Batch updates with a microtask',
    level: 'hard',
    prompt:
      'Write `createBatcher(flush)`. It returns `add(item)`. All items added during the same synchronous run must be passed to `flush` **once**, as an array, right after that code finishes (use `queueMicrotask`). Items added later start a new batch.',
    starter: `function createBatcher(flush) {
  return function add(item) {
    flush([item]);
  };
}
`,
    solution: `function createBatcher(flush) {
  let items = [];
  return function add(item) {
    items.push(item);
    if (items.length === 1) {
      // first item of a new batch: flush once the current code finishes
      queueMicrotask(() => {
        const batch = items;
        items = [];
        flush(batch);
      });
    }
  };
}
`,
    tests: `const nextMicrotask = () => Promise.resolve();
test('flushes once with every item from the same run', async () => {
  const calls = [];
  const add = createBatcher((batch) => calls.push(batch));
  add('Naruto');
  add('Sasuke');
  add('Sakura');
  expect(calls).toEqual([]);
  await nextMicrotask();
  expect(calls).toEqual([['Naruto', 'Sasuke', 'Sakura']]);
});
test('flushes before a timer would', async () => {
  const log = [];
  const add = createBatcher(() => log.push('flush'));
  setTimeout(() => log.push('timer'), 0);
  add(1);
  await new Promise((resolve) => setTimeout(resolve, 10));
  expect(log).toEqual(['flush', 'timer']);
});
test('later items start a new batch', async () => {
  const calls = [];
  const add = createBatcher((batch) => calls.push(batch));
  add(1);
  await nextMicrotask();
  add(2);
  add(3);
  await nextMicrotask();
  expect(calls).toEqual([[1], [2, 3]]);
});`,
    hints: [
      'Keep an array of pending items outside `add`.',
      'Queue the flush only for the first item of a batch (when the array was empty).',
      'In the microtask, hand the array to `flush` and start a fresh one.',
    ],
    explanation:
      'The microtask runs after the current synchronous code but before any task, so every `add` from the same run lands in one batch. Frameworks batch state updates and DOM work the same way.',
  },
] satisfies Exercise[];
