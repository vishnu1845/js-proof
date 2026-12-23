import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-promise-any',
    kind: 'polyfill',
    title: 'Write your own Promise.any',
    level: 'hard',
    interview: true,
    prompt:
      'Write `promiseAny(list)` without `Promise.any`. Resolve with the first success. If all fail, reject with an `AggregateError` whose `errors` are in list order. An empty list rejects too.',
    starter: `function promiseAny(list) {
  return Promise.race(list);
}
`,
    solution: `function promiseAny(list) {
  return new Promise((resolve, reject) => {
    const errors = [];
    let left = list.length;
    const fail = () => reject(new AggregateError(errors, 'All promises were rejected'));
    if (left === 0) fail();

    list.forEach((item, i) => {
      Promise.resolve(item).then(resolve, (error) => {
        errors[i] = error;
        left--;
        if (left === 0) fail();
      });
    });
  });
}
`,
    tests: `const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
test('first success wins', async () => {
  expect(await promiseAny([wait(20, 'slow'), wait(5, 'fast')])).toBe('fast');
});
test('ignores failures', async () => {
  expect(await promiseAny([Promise.reject(new Error('x')), wait(5, 'ok')])).toBe('ok');
});
test('all failed: AggregateError with errors in list order', async () => {
  const late = new Promise((_, reject) => setTimeout(reject, 10, 'first'));
  let error;
  await promiseAny([late, Promise.reject('second')]).catch((e) => { error = e; });
  expect(error).toBeInstanceOf(AggregateError);
  expect(error.errors).toEqual(['first', 'second']);
});
test('an empty list rejects', async () => {
  let error;
  await promiseAny([]).catch((e) => { error = e; });
  expect(error).toBeInstanceOf(AggregateError);
});`,
    hints: [
      'It is `Promise.all` turned around: success ends it, failures are counted.',
      'Give `resolve` directly to `then`: the first call wins.',
      'Save each error at its index, and reject when none is left.',
    ],
    explanation:
      'Compare it with your `Promise.all`: `resolve` and `reject` have swapped jobs. The first success settles the promise, and later calls do nothing.',
  },
] satisfies Exercise[];
