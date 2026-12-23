import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'sleep',
    kind: 'write',
    title: 'Write sleep with a cancel',
    level: 'medium',
    interview: true,
    prompt:
      'Write `sleep(ms)`. It returns a promise that is fulfilled after `ms`. The promise also has a method `cancel()`: it stops the timer and rejects with an `Error` with the message `Cancelled`.',
    starter: `function sleep(ms) {
  return new Promise((resolve) => resolve());
}
`,
    solution: `function sleep(ms) {
  let cancel;
  const promise = new Promise((resolve, reject) => {
    const id = setTimeout(resolve, ms);
    cancel = () => {
      clearTimeout(id);
      reject(new Error('Cancelled'));
    };
  });
  promise.cancel = cancel;
  return promise;
}
`,
    tests: `test('waits', async () => {
  const start = performance.now();
  await sleep(20);
  expect(performance.now() - start).toBeGreaterThan(17);
});
test('can be cancelled', async () => {
  const nap = sleep(1000);
  setTimeout(() => nap.cancel(), 2);
  expect(await nap.catch((e) => e.message)).toBe('Cancelled');
});
test('cancel after the end does nothing', async () => {
  const nap = sleep(1);
  await nap;
  nap.cancel();
  expect(await nap).toBe(undefined);
});`,
    hints: [
      '`setTimeout(resolve, ms)` is the simple part.',
      '`cancel` needs the timer id **and** `reject`. Both live inside the `new Promise` function.',
      'Save `cancel` in a variable outside, and put it on the promise at the end.',
    ],
    explanation:
      'The closure of the promise function knows the id and `reject`. You hand out one small function that uses both. In modern code an `AbortSignal` does this job.',
  },
] satisfies Exercise[];
