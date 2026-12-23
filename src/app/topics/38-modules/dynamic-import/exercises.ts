import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'lazy-once',
    kind: 'write',
    title: 'Load it once, when needed',
    level: 'medium',
    interview: true,
    prompt:
      "Write `lazy(load)`. `load` is a function that returns a promise of a module, like `() => import('./chart.js')`. `lazy` returns a function `get()`: the first call runs `load`, all later calls give the same promise. If loading fails, the next `get()` must try again.",
    starter: `function lazy(load) {
  return () => load();
}
`,
    solution: `function lazy(load) {
  let promise;
  return function get() {
    promise ??= load().catch((error) => {
      promise = undefined; // forget the failure, so the next call tries again
      throw error;
    });
    return promise;
  };
}
`,
    tests: `test('does not load before it is needed', () => {
  let loads = 0;
  lazy(async () => { loads++; });
  expect(loads).toBe(0);
});
test('loads only once', async () => {
  let loads = 0;
  const get = lazy(async () => { loads++; return { draw: () => 'chart' }; });
  const [a, b] = await Promise.all([get(), get()]);
  expect(a.draw()).toBe('chart');
  expect(a).toBe(b);
  await get();
  expect(loads).toBe(1);
});
test('tries again after a failure', async () => {
  let loads = 0;
  const get = lazy(async () => { loads++; if (loads === 1) throw new Error('offline'); return 'ok'; });
  expect(await get().catch((e) => e.message)).toBe('offline');
  expect(await get()).toBe('ok');
});`,
    hints: [
      'Keep the promise, not the module. Then two calls at the same time share it.',
      '`promise ??= load()` runs `load` only if there is no promise yet.',
      'In a `catch`, forget the promise and throw the error again.',
    ],
    explanation:
      'Saving the promise is the trick: even two calls at the same moment load only once. And a failed load must not be remembered, or the button would be broken forever.',
  },
] satisfies Exercise[];
