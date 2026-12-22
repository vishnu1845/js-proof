import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'polyfill-with-resolvers',
    kind: 'polyfill',
    title: 'Write withResolvers yourself',
    level: 'medium',
    interview: true,
    prompt:
      'Write `withResolvers()` that returns `{ promise, resolve, reject }` like `Promise.withResolvers()`, without using it.',
    starter: `function withResolvers() {
  return { promise: Promise.resolve(), resolve() {}, reject() {} };
}
`,
    solution: `function withResolvers() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => {
    // the executor runs synchronously, so both are set before we return
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}
`,
    tests: `test('starts pending and resolves from outside', async () => {
  const { promise, resolve } = withResolvers();
  let done = false;
  promise.then(() => {
    done = true;
  });
  await Promise.resolve();
  expect(done).toBe(false);
  resolve('Kurama');
  expect(await promise).toBe('Kurama');
});
test('rejects from outside', async () => {
  const { promise, reject } = withResolvers();
  reject(new Error('sealed'));
  let message = 'did not reject';
  try {
    await promise;
  } catch (error) {
    message = error.message;
  }
  expect(message).toBe('sealed');
});
test('does not use Promise.withResolvers', () => {
  const real = Promise.withResolvers;
  Promise.withResolvers = () => {
    throw new Error('used the real one');
  };
  try {
    expect(withResolvers().promise).toBeInstanceOf(Promise);
  } finally {
    Promise.withResolvers = real;
  }
});`,
    hints: [
      'Declare `resolve` and `reject` with `let` outside a `new Promise`.',
      'Assign them inside the executor; it runs immediately.',
    ],
    explanation:
      'The executor runs synchronously inside `new Promise`, so by the time the constructor returns, the outer variables hold the settle functions. That\u2019s the whole trick behind every "deferred".',
  },
  {
    id: 'write-gate',
    kind: 'write',
    title: 'A gate that opens once',
    level: 'hard',
    prompt:
      'Write `createGate()` returning `{ wait, open }`. `wait()` returns a promise that fulfils (with no value) when the gate is opened; any number of callers can wait. `open()` opens it; waiting after it\u2019s open fulfils straight away. Use `Promise.withResolvers()`.',
    starter: `function createGate() {
  return {
    wait() {},
    open() {},
  };
}
`,
    solution: `function createGate() {
  const { promise, resolve } = Promise.withResolvers();
  return {
    wait: () => promise, // everyone waits on the same promise
    open: () => resolve(), // only the first call matters
  };
}
`,
    tests: `test('waiters are released when the gate opens', async () => {
  const gate = createGate();
  const log = [];
  gate.wait().then(() => log.push('Naruto'));
  gate.wait().then(() => log.push('Sasuke'));
  await Promise.resolve();
  expect(log).toEqual([]);
  gate.open();
  await gate.wait();
  expect(log).toEqual(['Naruto', 'Sasuke']);
});
test('waiting after it opened fulfils straight away', async () => {
  const gate = createGate();
  gate.open();
  expect(await gate.wait()).toBeUndefined();
});
test('opening twice is fine', async () => {
  const gate = createGate();
  gate.open();
  gate.open();
  await gate.wait();
  expect(gate.wait()).toBeInstanceOf(Promise);
});`,
    hints: [
      'Create one promise with `Promise.withResolvers()` when the gate is made.',
      '`wait` returns that promise; `open` calls its `resolve`.',
    ],
    explanation:
      'All waiters share one promise, settled from outside by `open`. Since a promise settles once and keeps its result, late waiters get it immediately and extra `open` calls do nothing.',
  },
] satisfies Exercise[];
