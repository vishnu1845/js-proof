import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'finally-puzzle',
    kind: 'predict',
    title: 'Who returns?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function test() {
  try {
    console.log('try');
    return 'from try';
  } catch {
    return 'from catch';
  } finally {
    console.log('finally');
  }
}
console.log(test());

function test2() {
  let n = 1;
  try {
    return n;
  } finally {
    n = 99;
  }
}
console.log(test2());`,
    solution: `// finally runs after the return value is ready, but before the function really returns.
// In test2 the value 1 is already saved, so changing n later has no effect.`,
    output: ['try', 'finally', 'from try', '1'],
    hints: [
      'Does `finally` run when `try` has a `return`?',
      'When is the value of `return n` read: before or after `finally`?',
    ],
    explanation:
      "`return` first computes its value, then `finally` runs, and then the function returns. A changed variable doesn't matter any more. Only a `return` inside `finally` would.",
  },
  {
    id: 'fix-finally',
    kind: 'fix',
    title: 'finally hides everything',
    level: 'easy',
    interview: true,
    prompt:
      '`loadScore(read)` should return what `read()` gives, and let errors through. It must always set `state.loading` to `false`. Now it always returns `undefined`. Fix it.',
    starter: `const state = { loading: false };

function loadScore(read) {
  state.loading = true;
  try {
    return read();
  } finally {
    state.loading = false;
    return;
  }
}
`,
    solution: `const state = { loading: false };

function loadScore(read) {
  state.loading = true;
  try {
    return read();
  } finally {
    state.loading = false;
  }
}
`,
    tests: `test('returns the value', () => {
  expect(loadScore(() => 42)).toBe(42);
  expect(state.loading).toBe(false);
});
test('errors reach the caller', () => {
  expect(() => loadScore(() => { throw new Error('no file'); })).toThrow('no file');
  expect(state.loading).toBe(false);
});`,
    hints: ['Which `return` wins: the one in `try` or the one in `finally`?'],
    explanation:
      'A `return` in `finally`, even an empty one, replaces the result and swallows errors. `finally` should only clean up.',
  },
] satisfies Exercise[];
