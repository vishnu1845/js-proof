import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'throws-and-returns',
    kind: 'predict',
    title: 'then chains with throws and returns',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `Promise.resolve(1)
  .then((n) => {
    console.log('A', n);
    throw new Error('oops');
  })
  .then((n) => console.log('B', n))
  .catch((error) => {
    console.log('C', error.message);
    return 2;
  })
  .then((n) => {
    console.log('D', n);
    return Promise.reject(new Error('again'));
  })
  .catch((error) => {
    console.log('E', error.message);
  })
  .then((n) => console.log('F', n))
  .finally(() => console.log('G'));`,
    solution: `// A logs, then throws: B is skipped. C catches and returns 2.
// D gets 2 and returns a rejected promise. E catches it and returns nothing.
// F gets undefined. G always runs.`,
    output: ['A 1', 'C oops', 'D 2', 'E again', 'F undefined', 'G'],
    hints: [
      'A throw skips success callbacks until the next `catch`.',
      'What a `catch` returns is what the next `then` gets.',
    ],
    explanation:
      'Errors fall through to the nearest `catch`, and a `catch` that returns (even nothing) puts the chain back on the success path. Returning a rejected promise works like a throw.',
  },
  {
    id: 'retry-once',
    kind: 'write',
    title: 'Retry once on failure',
    level: 'medium',
    prompt:
      'Write `retryOnce(task)`, where `task` is a function that returns a promise. Call it; if that promise rejects, call `task` **once more** and use that result instead. If the second try also fails, the returned promise rejects with the **second** error.',
    starter: `function retryOnce(task) {
  return task();
}
`,
    solution: `function retryOnce(task) {
  return task().catch(() => task()); // recover by returning a second attempt
}
`,
    tests: `test('a first success is used', async () => {
  let calls = 0;
  const value = await retryOnce(() => {
    calls++;
    return Promise.resolve('summoned');
  });
  expect(value).toBe('summoned');
  expect(calls).toBe(1);
});
test('a failure is retried once', async () => {
  let calls = 0;
  const value = await retryOnce(() => {
    calls++;
    return calls === 1 ? Promise.reject(new Error('miss')) : Promise.resolve('hit');
  });
  expect(value).toBe('hit');
  expect(calls).toBe(2);
});
test('two failures reject with the second error', async () => {
  let calls = 0;
  let message = 'did not reject';
  try {
    await retryOnce(() => {
      calls++;
      return Promise.reject(new Error(\`fail \${calls}\`));
    });
  } catch (error) {
    message = error.message;
  }
  expect(message).toBe('fail 2');
  expect(calls).toBe(2);
});`,
    hints: [
      'A `catch` callback can return a new promise, and the chain follows it.',
      '`task().catch(() => task())`.',
    ],
    explanation:
      'The `catch` recovers from the first failure by returning a second attempt. The chain adopts that promise: its value if it succeeds, its error if it fails.',
  },
] satisfies Exercise[];
