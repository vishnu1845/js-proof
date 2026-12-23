import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'request-to-promise',
    kind: 'write',
    title: 'From events to a promise',
    level: 'medium',
    prompt:
      'Write `requestToPromise(request, ms)`. The request object has `onsuccess`, `onerror`, `result` and `error`. Return a promise with the result, or reject with the error. If nothing happens within `ms`, reject with an `Error` with the message `Database timeout`.',
    starter: `function requestToPromise(request, ms = 1000) {
  return Promise.resolve(request.result);
}
`,
    solution: `function requestToPromise(request, ms = 1000) {
  return new Promise((resolve, reject) => {
    const id = setTimeout(() => reject(new Error('Database timeout')), ms);
    request.onsuccess = () => {
      clearTimeout(id);
      resolve(request.result);
    };
    request.onerror = () => {
      clearTimeout(id);
      reject(request.error);
    };
  });
}
`,
    tests: `const messageOf = (promise) => promise.then(() => 'no error', (e) => e.message);
test('gives the result', async () => {
  const request = {};
  setTimeout(() => { request.result = 'Ramen'; request.onsuccess(); }, 2);
  expect(await requestToPromise(request, 200)).toBe('Ramen');
});
test('passes the error on', async () => {
  const request = {};
  setTimeout(() => { request.error = new Error('No space'); request.onerror(); }, 2);
  expect(await messageOf(requestToPromise(request, 200))).toBe('No space');
});
test('timeout', async () => {
  expect(await messageOf(requestToPromise({}, 5))).toBe('Database timeout');
});`,
    hints: [
      'Wrap it in `new Promise(…)` and set both handlers.',
      "Read `request.result` **inside** the handler. Before that it's empty.",
    ],
    explanation:
      'With this pattern you can bring every old event-style API into the world of `await`.',
  },
] satisfies Exercise[];
