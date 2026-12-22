import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'only-first-counts',
    kind: 'predict',
    title: 'Only the first call counts',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `const mission = new Promise((resolve, reject) => {
  reject(new Error('mission failed'));
  resolve('mission complete');
  setTimeout(() => resolve('much later'), 0);
});

mission.then(
  (value) => console.log('fulfilled:', value),
  (error) => console.log('rejected:', error.message),
);`,
    solution: `// The promise settles on the first call: rejected. Every later call is ignored.`,
    output: ['rejected: mission failed'],
    hints: ['A promise settles at most once.'],
    explanation:
      '`reject` ran first, so the promise is rejected for good. The `resolve` right after it and the one in the timer change nothing.',
  },
  {
    id: 'promise-state',
    kind: 'write',
    title: 'Peek at a promise\u2019s state',
    level: 'hard',
    interview: true,
    prompt:
      "Write `promiseState(promise)` that returns a promise of `'pending'`, `'fulfilled'` or `'rejected'`, the state the given promise is in **right now**. Hint: race it against a promise that is already fulfilled.",
    starter: `function promiseState(promise) {
  return Promise.resolve('pending');
}
`,
    solution: `function promiseState(promise) {
  const marker = {};
  return Promise.race([promise, marker]).then(
    // a settled promise wins the race: its handler was queued first
    (value) => (value === marker ? 'pending' : 'fulfilled'),
    () => 'rejected',
  );
}
`,
    tests: `test('a pending promise', async () => {
  expect(await promiseState(new Promise(() => {}))).toBe('pending');
});
test('a fulfilled promise', async () => {
  expect(await promiseState(Promise.resolve('Naruto'))).toBe('fulfilled');
});
test('a rejected promise', async () => {
  const failed = Promise.reject(new Error('nope'));
  expect(await promiseState(failed)).toBe('rejected');
});
test('a promise that settles later', async () => {
  let resolve;
  const later = new Promise((r) => {
    resolve = r;
  });
  expect(await promiseState(later)).toBe('pending');
  resolve('done');
  expect(await promiseState(later)).toBe('fulfilled');
});`,
    hints: [
      '`Promise.race([promise, other])` settles like whichever settles first.',
      'If `promise` is already settled, its result wins over a value listed after it.',
      'Race against a unique object; if that object wins, the promise was still pending.',
    ],
    explanation:
      '`Promise.race` subscribes to the promises in order. An already-settled promise queues its reaction first, so it wins; a pending one can\u2019t, and the marker wins instead. Handy for tests and debugging, but real code should just attach handlers.',
  },
] satisfies Exercise[];
