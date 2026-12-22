import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'delay-with-value',
    kind: 'write',
    title: 'Write delay(ms, value)',
    level: 'easy',
    interview: true,
    prompt:
      'Write `delay(ms, value)` that returns a promise which fulfils with `value` after at least `ms` milliseconds.',
    starter: `function delay(ms, value) {
  return value;
}
`,
    solution: `function delay(ms, value) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
`,
    tests: `test('returns a promise', () => {
  expect(delay(1, 'x')).toBeInstanceOf(Promise);
});
test('fulfils with the value', async () => {
  expect(await delay(5, 'Rasengan')).toBe('Rasengan');
});
test('waits about ms', async () => {
  const start = Date.now();
  await delay(40, null);
  expect(Date.now() - start).toBeGreaterThan(34);
});
test('works with objects and no value', async () => {
  const ninja = { name: 'Hinata' };
  expect(await delay(1, ninja)).toBe(ninja);
  expect(await delay(1)).toBeUndefined();
});`,
    hints: [
      'Return `new Promise((resolve) => ...)`.',
      'Inside, `setTimeout(() => resolve(value), ms)`.',
    ],
    explanation:
      'The executor starts a timer; when it fires, `resolve(value)` fulfils the promise and every handler (or `await`) gets the value.',
  },
  {
    id: 'handlers-added-late',
    kind: 'predict',
    title: 'Handlers added after settling',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const scroll = Promise.resolve('Shadow Clone Jutsu');

setTimeout(() => {
  // added long after the promise settled
  scroll.then((jutsu) => console.log('late handler:', jutsu));
}, 20);

scroll.then((jutsu) => console.log('early handler:', jutsu));
console.log('sync');`,
    solution: `// Handlers always run asynchronously, so 'sync' comes first.
// A handler added after the promise settled still gets the stored value.`,
    output: ['sync', 'early handler: Shadow Clone Jutsu', 'late handler: Shadow Clone Jutsu'],
    hints: [
      'Even on an already-fulfilled promise, `then` callbacks never run synchronously.',
      'Does a promise forget its value after the first handler?',
    ],
    explanation:
      'A settled promise keeps its result, so a handler attached 20 ms later still runs with it. Handlers are always called asynchronously (as microtasks), never during the `then` call itself.',
  },
] satisfies Exercise[];
