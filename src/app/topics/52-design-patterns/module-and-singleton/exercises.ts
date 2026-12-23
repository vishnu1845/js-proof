import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'lazy-singleton',
    kind: 'write',
    title: 'Create it only once',
    level: 'easy',
    interview: true,
    prompt:
      'Write `singleton(create)`. It returns a function `get()`. The first `get()` calls `create()` and remembers the result, also when it’s `undefined` or `null`. Later calls give the same thing. If `create` throws, nothing is remembered. `get.reset()` forgets it (useful for tests).',
    starter: `function singleton(create) {
  let instance;
  return () => (instance ??= create());
}
`,
    solution: `function singleton(create) {
  let done = false;
  let instance;

  const get = () => {
    if (!done) {
      instance = create();
      done = true;
    }
    return instance;
  };
  get.reset = () => {
    done = false;
    instance = undefined;
  };
  return get;
}
`,
    tests: `test('only one, and only when needed', () => {
  let created = 0;
  const get = singleton(() => { created++; return {}; });
  expect(created).toBe(0);
  expect(get()).toBe(get());
  expect(created).toBe(1);
});
test('null is a result, too', () => {
  let created = 0;
  const get = singleton(() => { created++; return null; });
  get();
  get();
  expect(created).toBe(1);
});
test('errors are not remembered, and reset', () => {
  let tries = 0;
  const get = singleton(() => { if (++tries === 1) throw new Error('offline'); return tries; });
  expect(() => get()).toThrow('offline');
  expect(get()).toBe(2);
  get.reset();
  expect(get()).toBe(3);
});`,
    hints: [
      "`??=` can't remember `null`. Use a separate `done`.",
      'Set `done` only after `create()` has worked.',
    ],
    explanation:
      'The order of two lines decides about the error case: first create, then mark as done.',
  },
] satisfies Exercise[];
