import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-error-first',
    kind: 'fix',
    title: 'It answers twice',
    level: 'easy',
    prompt:
      '`divide(a, b, callback)` follows the error-first style, but dividing by zero calls the callback twice. Fix it. When there is no error, the first argument must be `null`.',
    starter: `function divide(a, b, callback) {
  if (b === 0) callback('Cannot divide by 0');
  callback(undefined, a / b);
}
`,
    solution: `function divide(a, b, callback) {
  if (b === 0) return callback(new Error('Cannot divide by 0'));
  callback(null, a / b);
}
`,
    tests: `const callsOf = (a, b) => { const calls = []; divide(a, b, (...args) => calls.push(args)); return calls; };
test('gives the result', () => {
  expect(callsOf(6, 3)).toEqual([[null, 2]]);
});
test('calls back only once with an Error', () => {
  const calls = callsOf(1, 0);
  expect(calls.length).toBe(1);
  expect(calls[0][0]).toBeInstanceOf(Error);
  expect(calls[0][0].message).toBe('Cannot divide by 0');
});`,
    hints: [
      'What happens after the first `callback(…)`? The function goes on.',
      'Pass a real `Error`, and `null` when there is no error.',
    ],
    explanation:
      "Calling a callback doesn't end the function. `return callback(…)` is the short way to do both.",
  },
] satisfies Exercise[];
