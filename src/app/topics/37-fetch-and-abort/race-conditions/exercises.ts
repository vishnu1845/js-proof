import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'latest-only',
    kind: 'write',
    title: 'Only the newest answer',
    level: 'hard',
    interview: true,
    prompt:
      'Write `latestOnly(fn)`. `fn(value, signal)` returns a promise. The returned function calls `fn`, and aborts the signal of the call before. The promise of an outdated call must never reject and gives `undefined`, also when `fn` ignores the signal. Real errors of the newest call are passed on.',
    starter: `function latestOnly(fn) {
  return (value) => fn(value, new AbortController().signal);
}
`,
    solution: `function latestOnly(fn) {
  let controller;

  return async function (value) {
    controller?.abort();
    controller = new AbortController();
    const { signal } = controller; // this call's own signal

    try {
      const result = await fn(value, signal);
      return signal.aborted ? undefined : result;
    } catch (error) {
      if (signal.aborted) return undefined;
      throw error;
    }
  };
}
`,
    tests: `const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
test('one call', async () => {
  expect(await latestOnly((x) => wait(2, x + '!'))('a')).toBe('a!');
});
test('outdated answers give undefined', async () => {
  const search = latestOnly((x) => wait(x === 'na' ? 20 : 2, x));
  expect(await Promise.all([search('na'), search('naruto')])).toEqual([undefined, 'naruto']);
});
test('aborts the old signal', async () => {
  const signals = [];
  const search = latestOnly((x, signal) => { signals.push(signal); return wait(2, x); });
  await Promise.all([search('a'), search('b')]);
  expect(signals.map((s) => s.aborted)).toEqual([true, false]);
});
test('errors: only of the newest call', async () => {
  const search = latestOnly(async (x) => { await wait(2); throw new Error(x); });
  const results = await Promise.allSettled([search('old'), search('new')]);
  expect(results[0]).toEqual({ status: 'fulfilled', value: undefined });
  expect(results[1].reason.message).toBe('new');
});`,
    hints: [
      'One controller outside, for "the call before".',
      'Save the signal of **this** call in a `const`. `controller` will be another one later.',
      'After the `await`, check `signal.aborted`, both for results and for errors.',
    ],
    explanation:
      "The closure keeps the last controller, and every call remembers its own signal. That's `switchMap` in a few lines, and a great answer in an interview.",
  },
] satisfies Exercise[];
