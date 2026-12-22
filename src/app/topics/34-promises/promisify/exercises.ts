import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'write-promisify',
    kind: 'write',
    title: 'Write promisify(fn)',
    level: 'hard',
    interview: true,
    prompt:
      'Write `promisify(fn)`. `fn` takes some arguments and an error-first callback last. `promisify(fn)` returns a function that takes the same arguments (without the callback) and returns a promise of the result. Keep `this` when the new function is called as a method.',
    starter: `function promisify(fn) {
  return function (...args) {
    // return a promise
  };
}
`,
    solution: `function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (error, result) => {
        if (error) reject(error);
        else resolve(result);
      });
    });
  };
}
`,
    tests: `function add(a, b, callback) {
  setTimeout(() => callback(null, a + b), 1);
}
function fail(message, callback) {
  setTimeout(() => callback(new Error(message)), 1);
}
test('resolves with the result', async () => {
  expect(await promisify(add)(2, 3)).toBe(5);
});
test('rejects with the error', async () => {
  let message = 'did not reject';
  try {
    await promisify(fail)('sealed');
  } catch (error) {
    message = error.message;
  }
  expect(message).toBe('sealed');
});
test('returns a promise', () => {
  expect(promisify(add)(1, 1)).toBeInstanceOf(Promise);
});
test('keeps this for methods', async () => {
  const ninja = {
    name: 'Shikamaru',
    plan(move, callback) {
      callback(null, \`\${this.name}: \${move}\`);
    },
  };
  ninja.planAsync = promisify(ninja.plan);
  expect(await ninja.planAsync('shadow bind')).toBe('Shikamaru: shadow bind');
});`,
    hints: [
      'Inside the returned function, return `new Promise((resolve, reject) => ...)`.',
      'Call `fn` with the arguments plus your own callback: `(error, result) => error ? reject(error) : resolve(result)`.',
      'Use a regular `function` and `fn.call(this, ...)` so a method call keeps its `this`.',
    ],
    explanation:
      'The wrapper adds an error-first callback that settles the promise. Using a regular function and `fn.call(this, ...)` passes along whatever `this` the wrapper was called with, so promisified methods still work.',
  },
  {
    id: 'callback-twice',
    kind: 'predict',
    title: 'A callback called twice',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `function unreliable(callback) {
  callback(null, 'first result');
  callback(new Error('second call'));
  callback(null, 'third result');
}

const result = new Promise((resolve, reject) => {
  unreliable((error, value) => (error ? reject(error) : resolve(value)));
});

result.then(
  (value) => console.log('fulfilled:', value),
  (error) => console.log('rejected:', error.message),
);`,
    solution: `// A promise settles once: the first callback call wins, the rest are ignored.`,
    output: ['fulfilled: first result'],
    hints: ['How many times can a promise settle?'],
    explanation:
      'This is the "trust" benefit of promises: even if a badly written API calls back several times, the promise settles only once and its handlers run once.',
  },
] satisfies Exercise[];
