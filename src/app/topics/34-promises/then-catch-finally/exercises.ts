import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'with-loading',
    kind: 'write',
    title: 'Show a loading flag',
    level: 'medium',
    interview: true,
    prompt:
      'Write `withLoading(promise, setLoading)`. It calls `setLoading(true)` right away and `setLoading(false)` when `promise` settles, success or failure. It returns a promise with the **same** result: the same value, or the same error.',
    starter: `function withLoading(promise, setLoading) {
  setLoading(true);
  return promise.then((value) => {
    setLoading(false);
    return value;
  });
}
`,
    solution: `function withLoading(promise, setLoading) {
  setLoading(true);
  return promise.finally(() => setLoading(false)); // runs either way, passes the result through
}
`,
    tests: `test('fulfils with the same value and clears the flag', async () => {
  const flags = [];
  const value = await withLoading(Promise.resolve('Naruto'), (on) => flags.push(on));
  expect(value).toBe('Naruto');
  expect(flags).toEqual([true, false]);
});
test('rejects with the same error and still clears the flag', async () => {
  const flags = [];
  let message = 'did not reject';
  try {
    await withLoading(Promise.reject(new Error('Network down')), (on) => flags.push(on));
  } catch (error) {
    message = error.message;
  }
  expect(message).toBe('Network down');
  expect(flags).toEqual([true, false]);
});
test('sets the flag to true right away', () => {
  const flags = [];
  withLoading(new Promise(() => {}), (on) => flags.push(on));
  expect(flags).toEqual([true]);
});`,
    hints: [
      'The starter forgets the failure case.',
      '`promise.finally(callback)` runs on both outcomes and keeps the original result.',
    ],
    explanation:
      '`finally` is made for this: it runs `setLoading(false)` whether the promise fulfils or rejects, and the new promise settles exactly like the original.',
  },
  {
    id: 'finally-passes-through',
    kind: 'predict',
    title: 'What does finally change?',
    level: 'hard',
    prompt: 'What does this code log?',
    starter: `Promise.resolve(1)
  .finally(() => 2)
  .then((value) => {
    console.log('A', value);
    return Promise.reject(new Error('x'));
  })
  .finally(() => 'y')
  .catch((error) => {
    console.log('B', error.message);
    return 1;
  })
  .finally(() => {
    throw new Error('z');
  })
  .then(
    (value) => console.log('C', value),
    (error) => console.log('D', error.message),
  );`,
    solution: `// finally's return value is ignored: 1 and the error 'x' pass through.
// But a throw inside finally replaces the result: the last finally turns the recovered 1 into a rejection, 'z'.`,
    output: ['A 1', 'B x', 'D z'],
    hints: ['What `finally` returns is ignored.', 'What `finally` throws is not.'],
    explanation:
      '`finally` passes the original result through and ignores its own return value. The exception is an error: a throw (or a rejected promise) from the `finally` callback becomes the new rejection.',
  },
] satisfies Exercise[];
