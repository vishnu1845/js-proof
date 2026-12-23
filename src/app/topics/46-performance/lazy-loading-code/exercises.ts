import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'lazy-once',
    kind: 'write',
    title: 'Load it once, preload it early',
    level: 'medium',
    interview: true,
    prompt:
      'Write `lazy(load)`. It returns `{ preload, get }`. Both start `load()`, but it must run only once, no matter how often they’re called. `get()` returns the promise with the module. If the loading fails, the next call tries again. `preload()` returns nothing and never causes an unhandled rejection.',
    starter: `function lazy(load) {
  return {
    preload: () => { load(); },
    get: () => load(),
  };
}
`,
    solution: `function lazy(load) {
  let promise = null;

  const get = () => {
    promise ??= load().catch((error) => {
      promise = null; // the next call may try again
      throw error;
    });
    return promise;
  };

  return {
    get,
    preload() {
      get().catch(() => {}); // get() reports the error to the one who needs the module
    },
  };
}
`,
    tests: `test('loads only when needed, and once', async () => {
  let loads = 0;
  const chart = lazy(async () => { loads++; return { draw: () => 'ok' }; });
  expect(loads).toBe(0);
  chart.preload();
  chart.preload();
  expect((await chart.get()).draw()).toBe('ok');
  expect(loads).toBe(1);
});
test('tries again after an error', async () => {
  let loads = 0;
  const module = lazy(async () => { if (++loads === 1) throw new Error('offline'); return 'module'; });
  expect(await module.get().catch((e) => e.message)).toBe('offline');
  expect(await module.get()).toBe('module');
});
test('preload is silent', async () => {
  const module = lazy(() => Promise.reject(new Error('offline')));
  expect(module.preload()).toBe(undefined);
  await new Promise((resolve) => setTimeout(resolve, 5));
});`,
    hints: [
      'Keep the promise in a variable: `promise ??= load()`.',
      'On an error, set it back to `null`, and throw the error again.',
    ],
    explanation:
      "The real `import()` already loads a file only once. Your wrapper adds what's missing in practice: a second try and a silent preload.",
  },
] satisfies Exercise[];
