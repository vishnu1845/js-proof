import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fetch-with-timeout',
    kind: 'write',
    title: 'A request with a time limit',
    level: 'medium',
    interview: true,
    prompt:
      'Write `fetchWithTimeout(fetchFn, url, ms)`. Call `fetchFn(url, { signal })` and give back its answer. After `ms` the signal must be aborted, and the promise rejects with an `Error` with the message `<url> took too long`. Other errors stay as they are.',
    starter: `async function fetchWithTimeout(fetchFn, url, ms) {
  return fetchFn(url, {});
}
`,
    solution: `async function fetchWithTimeout(fetchFn, url, ms) {
  const signal = AbortSignal.timeout(ms);
  try {
    return await fetchFn(url, { signal });
  } catch (error) {
    if (signal.aborted) throw new Error(\`\${url} took too long\`, { cause: error });
    throw error;
  }
}
`,
    tests: `const server = (ms, state = {}) => (url, { signal } = {}) =>
  new Promise((resolve, reject) => {
    const id = setTimeout(resolve, ms, 'answer');
    signal?.addEventListener('abort', () => { state.stopped = true; clearTimeout(id); reject(signal.reason); });
  });
const messageOf = (promise) => promise.then(() => 'no error', (e) => e.message);
test('fast enough', async () => {
  expect(await fetchWithTimeout(server(2), '/a', 200)).toBe('answer');
});
test('too slow: stops the request and explains', async () => {
  const state = {};
  expect(await messageOf(fetchWithTimeout(server(300, state), '/slow', 10))).toBe('/slow took too long');
  expect(state.stopped).toBe(true);
});
test('other errors stay', async () => {
  expect(await messageOf(fetchWithTimeout(() => Promise.reject(new Error('offline')), '/a', 100))).toBe('offline');
});`,
    hints: [
      '`AbortSignal.timeout(ms)` gives you a signal that aborts by itself.',
      '`return await` inside `try`, or the `catch` sees nothing.',
      'Was it the timeout? `signal.aborted` tells you.',
    ],
    explanation:
      'The signal really stops the request, unlike a `Promise.race` that only stops waiting. A clear message with the original error as `cause` helps both the user and you.',
  },
] satisfies Exercise[];
