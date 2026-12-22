import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-fire-and-forget',
    kind: 'fix',
    title: 'Fix the fire-and-forget call',
    level: 'medium',
    interview: true,
    prompt:
      "`logVisit(sendLog, onError)` sends a log without waiting and returns `'ok'` straight away. When `sendLog` rejects, the error is never handled. Pass the error to `onError` instead, and keep returning `'ok'` synchronously.",
    starter: `function logVisit(sendLog, onError) {
  sendLog('visit');
  return 'ok';
}
`,
    solution: `function logVisit(sendLog, onError) {
  sendLog('visit').catch(onError); // still not awaited, but never unhandled
  return 'ok';
}
`,
    tests: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
test('returns ok right away', () => {
  expect(logVisit(() => Promise.resolve(), () => {})).toBe('ok');
});
test('passes a failure to onError', async () => {
  const errors = [];
  logVisit(
    () => Promise.reject(new Error('offline')),
    (error) => errors.push(error.message),
  );
  await wait(10);
  expect(errors).toEqual(['offline']);
});
test('leaves no unhandled rejection', async () => {
  let unhandled = 0;
  const count = () => unhandled++;
  globalThis.addEventListener('unhandledrejection', count);
  logVisit(() => Promise.reject(new Error('offline')), () => {});
  await wait(30);
  globalThis.removeEventListener('unhandledrejection', count);
  expect(unhandled).toBe(0);
});
test('does not call onError on success', async () => {
  let called = false;
  logVisit(
    () => Promise.resolve('sent'),
    () => {
      called = true;
    },
  );
  await wait(10);
  expect(called).toBe(false);
});`,
    hints: ['Attach a handler to the promise `sendLog` returns: `.catch(onError)`.'],
    explanation:
      'Not awaiting a promise is fine when you really don\u2019t need its result, but it still needs a handler. `.catch(onError)` handles the failure without making `logVisit` wait.',
  },
  {
    id: 'which-catch',
    kind: 'predict',
    title: 'Two handlers on one rejection',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `const mission = Promise.reject(new Error('ambush'));

mission
  .then(() => console.log('then'))
  .catch((error) => console.log('chain catch:', error.message));

mission.catch((error) => console.log('direct catch:', error.message));`,
    solution: `// Both handlers see the rejection, so nothing is unhandled.
// The direct catch is one step from mission; the chain catch is two steps away
// (the then passes the rejection on first), so it logs second.`,
    output: ['direct catch: ambush', 'chain catch: ambush'],
    hints: [
      '`mission` has two reactions: the `then` (which passes the rejection on) and the direct `catch`.',
      'Each step in a chain takes one more microtask.',
    ],
    explanation:
      'The rejection is handled twice, so there is no warning. The `then` has no rejection callback, so it passes the rejection to its own promise; its `catch` runs one microtask later than the direct one.',
  },
] satisfies Exercise[];
