import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'executor-throws',
    kind: 'predict',
    title: 'Throws inside the executor',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const a = new Promise((resolve) => {
  console.log('executor a');
  throw new Error('boom');
});

const b = new Promise((resolve) => {
  console.log('executor b');
  resolve('ok');
  throw new Error('after resolve');
});

a.catch((error) => console.log('a rejected:', error.message));
b.then((value) => console.log('b fulfilled:', value));
console.log('sync end');`,
    solution: `// Both executors run synchronously. a's throw rejects a.
// b is already resolved when it throws, so the throw is ignored.`,
    output: ['executor a', 'executor b', 'sync end', 'a rejected: boom', 'b fulfilled: ok'],
    hints: [
      'Executors run immediately, during `new Promise`.',
      'A throw after the promise has settled can\u2019t change it.',
    ],
    explanation:
      'A synchronous throw in the executor is turned into a rejection, unless the promise has already settled: then it\u2019s silently ignored, like any later `reject`.',
  },
  {
    id: 'fix-wrapped-promise',
    kind: 'fix',
    title: 'Fix the promise that never settles',
    level: 'medium',
    prompt:
      '`getRank(ninjaPromise)` should fulfil with the ninja\u2019s `rank`, and reject with the same error if `ninjaPromise` rejects. Right now a rejection leaves it pending forever. Fix it.',
    starter: `function getRank(ninjaPromise) {
  return new Promise((resolve) => {
    ninjaPromise.then((ninja) => resolve(ninja.rank));
  });
}
`,
    solution: `function getRank(ninjaPromise) {
  // return the chain: values and errors both pass through
  return ninjaPromise.then((ninja) => ninja.rank);
}
`,
    tests: `test('fulfils with the rank', async () => {
  expect(await getRank(Promise.resolve({ name: 'Kakashi', rank: 'Jonin' }))).toBe('Jonin');
});
test('rejects with the same error', async () => {
  let message = 'did not reject';
  try {
    await getRank(Promise.reject(new Error('Ninja not found')));
  } catch (error) {
    message = error.message;
  }
  expect(message).toBe('Ninja not found');
});
test('returns a promise', () => {
  expect(getRank(Promise.resolve({ rank: 'Genin' }))).toBeInstanceOf(Promise);
});`,
    hints: [
      'The wrapper never calls `reject`, so errors get stuck.',
      'You don\u2019t need `new Promise` at all: `then` already returns a new promise.',
    ],
    explanation:
      '`ninjaPromise.then(...)` returns a promise that fulfils with the callback\u2019s return value, and rejects automatically if `ninjaPromise` rejects. Wrapping it in `new Promise` only adds a place for errors to get lost.',
  },
] satisfies Exercise[];
