import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'try-vs-then',
    kind: 'predict',
    title: 'Promise.try vs Promise.resolve().then',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function work(label) {
  console.log('work runs for', label);
  return label;
}

Promise.try(work, 'try').then((value) => console.log('done:', value));
Promise.resolve('then').then(work).then((value) => console.log('done:', value));

console.log('sync end');`,
    solution: `// Promise.try calls work immediately; Promise.resolve().then(work) calls it in a microtask.
// try's 'done' was queued first, then the delayed work, then its 'done'.`,
    output: ['work runs for try', 'sync end', 'done: try', 'work runs for then', 'done: then'],
    hints: [
      '`Promise.try(fn)` calls `fn` synchronously.',
      '`.then(fn)` always calls `fn` later, as a microtask.',
    ],
    explanation:
      '`Promise.try` runs the function on the spot and wraps the result. `.then(work)` waits for a microtask, so its `work` runs after the synchronous code and after `try`\u2019s handler, which was queued first.',
  },
  {
    id: 'polyfill-promise-try',
    kind: 'polyfill',
    title: 'Write Promise.try yourself',
    level: 'medium',
    prompt:
      'Write `promiseTry(fn, ...args)` that behaves like `Promise.try`: call `fn(...args)` synchronously and return a promise that fulfils with its result (following a returned promise), or rejects if it throws. Don\u2019t use `Promise.try`.',
    starter: `function promiseTry(fn, ...args) {
  return Promise.resolve(fn(...args));
}
`,
    solution: `function promiseTry(fn, ...args) {
  // the executor runs now, and a throw inside it becomes a rejection
  return new Promise((resolve) => resolve(fn(...args)));
}
`,
    tests: `test('fulfils with the return value', async () => {
  expect(await promiseTry((a, b) => a * b, 6, 7)).toBe(42);
});
test('a synchronous throw becomes a rejection', async () => {
  let promise;
  expect(() => {
    promise = promiseTry(() => {
      throw new Error('sync fail');
    });
  }).not.toThrow();
  let message = 'did not reject';
  try {
    await promise;
  } catch (error) {
    message = error.message;
  }
  expect(message).toBe('sync fail');
});
test('calls fn synchronously', () => {
  let called = false;
  promiseTry(() => {
    called = true;
  });
  expect(called).toBe(true);
});
test('follows a returned promise', async () => {
  expect(await promiseTry(() => Promise.resolve('Itachi'))).toBe('Itachi');
});
test('does not use Promise.try', async () => {
  const real = Promise.try;
  Promise.try = () => {
    throw new Error('used the real one');
  };
  try {
    expect(await promiseTry(() => 1)).toBe(1);
  } finally {
    Promise.try = real;
  }
});`,
    hints: [
      'The starter calls `fn` outside any promise, so a throw escapes.',
      'Call it inside a `new Promise` executor: `new Promise((resolve) => resolve(fn(...args)))`.',
    ],
    explanation:
      'The executor runs synchronously and its throws are turned into rejections, so wrapping the call there gives exactly `Promise.try`\u2019s behaviour. `resolve` follows a returned promise automatically.',
  },
] satisfies Exercise[];
