import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'to-error',
    kind: 'write',
    title: 'Always an Error',
    level: 'easy',
    prompt:
      'Write `toError(thrown)`. If it already is an error, return it. Otherwise return a new `Error`: text becomes the message, and everything else is described with `Unknown error` and kept as `cause`.',
    starter: `function toError(thrown) {
  return new Error(thrown);
}
`,
    solution: `function toError(thrown) {
  if (Error.isError?.(thrown) ?? thrown instanceof Error) return thrown; // with a fallback
  if (typeof thrown === 'string') return new Error(thrown);
  return new Error('Unknown error', { cause: thrown });
}
`,
    tests: `test('keeps real errors', () => {
  const error = new TypeError('x');
  expect(toError(error)).toBe(error);
});
test('text becomes the message', () => {
  expect(toError('oops')).toBeInstanceOf(Error);
  expect(toError('oops').message).toBe('oops');
});
test('other values become the cause', () => {
  const thrown = { code: 7 };
  expect(toError(thrown).message).toBe('Unknown error');
  expect(toError(thrown).cause).toBe(thrown);
});`,
    hints: [
      'Three cases: a real error, text, everything else.',
      '`Error.isError?.(thrown) ?? thrown instanceof Error` also works in browsers without `isError`.',
    ],
    explanation:
      "Other people's code may throw anything. One helper at the border, and the rest of your code can trust that it gets an `Error`.",
  },
] satisfies Exercise[];
