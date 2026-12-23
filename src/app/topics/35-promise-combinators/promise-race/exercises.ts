import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'with-timeout',
    kind: 'write',
    title: 'A timeout for any promise',
    level: 'medium',
    interview: true,
    prompt:
      'Write `withTimeout(promise, ms)`. It gives the result of `promise`, or rejects with an `Error` with the message `Timeout` after `ms` milliseconds. When the promise finishes in time, the timer must be cleared.',
    starter: `function withTimeout(promise, ms) {
  return promise;
}
`,
    solution: `function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Timeout')), ms);
  });

  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}
`,
    tests: `const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
const messageOf = (promise) => promise.then(() => 'no error', (e) => e.message);
test('gives the result when it is in time', async () => {
  expect(await withTimeout(wait(5, 'ok'), 100)).toBe('ok');
});
test('rejects when it takes too long', async () => {
  expect(await messageOf(withTimeout(wait(100, 'late'), 10))).toBe('Timeout');
});
test('passes on the real error', async () => {
  expect(await messageOf(withTimeout(Promise.reject(new Error('404')), 100))).toBe('404');
});
test('clears the timer', async () => {
  const real = globalThis.clearTimeout;
  let cleared = 0;
  globalThis.clearTimeout = (id) => { cleared++; real(id); };
  try {
    await withTimeout(Promise.resolve(1), 50);
  } finally {
    globalThis.clearTimeout = real;
  }
  expect(cleared).toBeGreaterThan(0);
});`,
    hints: [
      'Make a second promise that only rejects, after `ms`.',
      'Let both race with `Promise.race`.',
      'Keep the timer id in a variable and clear it in `finally`.',
    ],
    explanation:
      'The timer promise can only reject, so the race gives either the real result or the timeout error. `finally` runs in both cases and cleans up.',
  },
  {
    id: 'my-promise-race',
    kind: 'polyfill',
    title: 'Write your own Promise.race',
    level: 'easy',
    interview: true,
    prompt:
      'Write `promiseRace(list)` without `Promise.race`. It settles like the first promise that settles.',
    starter: `function promiseRace(list) {
  return list[0];
}
`,
    solution: `function promiseRace(list) {
  return new Promise((resolve, reject) => {
    for (const item of list) {
      Promise.resolve(item).then(resolve, reject);
    }
  });
}
`,
    tests: `const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
test('the fastest success wins', async () => {
  expect(await promiseRace([wait(20, 'slow'), wait(5, 'fast')])).toBe('fast');
});
test('a fast failure wins too', async () => {
  const result = await promiseRace([wait(20, 'slow'), Promise.reject(new Error('fast fail'))]).catch((e) => e.message);
  expect(result).toBe('fast fail');
});
test('a plain value counts as finished', async () => {
  expect(await promiseRace([wait(10, 'later'), 'now'])).toBe('now');
});`,
    hints: [
      'Every promise gets the same `resolve` and `reject`.',
      'Do you need to stop the others? A promise settles only once.',
    ],
    explanation:
      'Everybody may call `resolve` or `reject`, but only the first call counts. That one rule of promises does the whole job.',
  },
] satisfies Exercise[];
