import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'assert',
    kind: 'write',
    title: 'Write assert',
    level: 'easy',
    prompt:
      'Write `assert(condition, message)`. When the condition is falsy, it throws an `Error` with the message `Assertion failed: ` plus your message. Otherwise it returns nothing.',
    starter: `function assert(condition, message) {
  if (condition === false) throw message;
}
`,
    solution: `function assert(condition, message) {
  if (!condition) throw new Error(\`Assertion failed: \${message}\`);
}
`,
    tests: `test('does nothing for truthy values', () => {
  expect(assert(true, 'x')).toBe(undefined);
  expect(assert('text', 'x')).toBe(undefined);
});
test('throws an Error', () => {
  let error;
  try { assert(1 > 2, 'math is broken'); } catch (e) { error = e; }
  expect(error).toBeInstanceOf(Error);
  expect(error.message).toBe('Assertion failed: math is broken');
});
test('throws for every falsy value', () => {
  for (const value of [false, 0, '', null, undefined, NaN]) {
    expect(() => assert(value, 'x')).toThrow('Assertion failed');
  }
});`,
    hints: [
      "`=== false` misses `0`, `''`, `null` and `undefined`.",
      'Throw an `Error` object, not the text.',
    ],
    explanation:
      'Such a helper turns "this should never happen" into a clear error at the right place. Test libraries are built on the same idea.',
  },
] satisfies Exercise[];
