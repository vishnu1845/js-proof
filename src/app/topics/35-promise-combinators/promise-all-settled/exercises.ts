import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-all-settled',
    kind: 'polyfill',
    title: 'Write your own Promise.allSettled',
    level: 'medium',
    interview: true,
    prompt:
      'Write `promiseAllSettled(list)` without `Promise.allSettled`. You may use `Promise.all`. Give back the same shapes as the built-in one.',
    starter: `function promiseAllSettled(list) {
  return Promise.all(list);
}
`,
    solution: `function promiseAllSettled(list) {
  return Promise.all(
    list.map((item) =>
      Promise.resolve(item).then(
        (value) => ({ status: 'fulfilled', value }),
        (reason) => ({ status: 'rejected', reason }),
      ),
    ),
  );
}
`,
    tests: `test('describes every result', async () => {
  const error = new Error('down');
  expect(await promiseAllSettled([Promise.resolve(1), Promise.reject(error)])).toEqual([
    { status: 'fulfilled', value: 1 },
    { status: 'rejected', reason: error },
  ]);
});
test('accepts values that are not promises', async () => {
  expect(await promiseAllSettled(['Goku'])).toEqual([{ status: 'fulfilled', value: 'Goku' }]);
});
test('waits for the slow ones', async () => {
  const slow = new Promise((resolve) => setTimeout(resolve, 15, 'slow'));
  const results = await promiseAllSettled([Promise.reject(1), slow]);
  expect(results.map((r) => r.status)).toEqual(['rejected', 'fulfilled']);
});
test('an empty list', async () => {
  expect(await promiseAllSettled([])).toEqual([]);
});`,
    hints: [
      'Turn each promise into one that never fails.',
      '`then` takes two functions: one for success, one for failure. Both can return an object.',
    ],
    explanation:
      'Each promise gets a `then` with two handlers, and both return a normal object. So nothing can reject any more, and `Promise.all` waits for all of them.',
  },
] satisfies Exercise[];
