import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'write-delay',
    kind: 'write',
    title: 'Write delay(ms)',
    level: 'easy',
    interview: true,
    prompt:
      'Write `delay(ms)` that returns a promise which resolves (with no value) after at least `ms` milliseconds, using `setTimeout`. Then `await delay(100)` pauses an async function without blocking the thread.',
    starter: `function delay(ms) {
  // return a promise
}
`,
    solution: `function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
`,
    tests: `test('returns a promise', () => {
  expect(delay(1)).toBeInstanceOf(Promise);
});
test('waits at least about ms', async () => {
  const start = Date.now();
  await delay(40);
  expect(Date.now() - start).toBeGreaterThan(34);
});
test('resolves with undefined', async () => {
  expect(await delay(1)).toBeUndefined();
});
test('does not block other code', async () => {
  let ran = false;
  const waiting = delay(30);
  setTimeout(() => {
    ran = true;
  }, 0);
  await waiting;
  expect(ran).toBe(true);
});`,
    hints: [
      'Wrap `setTimeout` in `new Promise((resolve) => ...)`.',
      'Pass `resolve` itself as the timer callback.',
    ],
    explanation:
      'The host runs the timer; when it fires, the callback resolves the promise, and any `await delay(...)` continues. Meanwhile the thread is free for other work.',
  },
  {
    id: 'timer-order',
    kind: 'predict',
    title: 'Which timer first?',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `setTimeout(() => console.log('Zoro (50 ms)'), 50);
setTimeout(() => console.log('Luffy (0 ms)'), 0);
setTimeout(() => console.log('Nami (0 ms)'), 0);
setTimeout((name) => console.log(name), 10, 'Sanji (10 ms, with an argument)');
console.log('Usopp (sync)');`,
    solution: `// Sync code first. Then timers by when they're due; equal delays keep their order.`,
    output: [
      'Usopp (sync)',
      'Luffy (0 ms)',
      'Nami (0 ms)',
      'Sanji (10 ms, with an argument)',
      'Zoro (50 ms)',
    ],
    hints: [
      'Nothing async runs before the synchronous code finishes.',
      'Extra arguments to `setTimeout` are passed to the callback.',
    ],
    explanation:
      'The host fires timers when they\u2019re due and queues their callbacks; timers with the same delay run in the order they were set. The extra argument becomes the callback\u2019s `name` parameter.',
  },
] satisfies Exercise[];
