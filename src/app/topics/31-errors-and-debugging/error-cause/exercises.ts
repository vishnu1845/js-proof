import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'root-cause',
    kind: 'write',
    title: 'Find the root cause',
    level: 'easy',
    prompt:
      'Write `rootCause(error)`. Follow the `cause` chain to the end and return the last error. An error without a cause is its own root.',
    starter: `function rootCause(error) {
  return error.cause;
}
`,
    solution: `function rootCause(error) {
  let current = error;
  while (current.cause) current = current.cause;
  return current;
}
`,
    tests: `test('follows the chain', () => {
  const disk = new Error('disk full');
  const save = new Error('save failed', { cause: disk });
  const page = new Error('page failed', { cause: save });
  expect(rootCause(page)).toBe(disk);
  expect(rootCause(save)).toBe(disk);
});
test('no cause', () => {
  const error = new Error('alone');
  expect(rootCause(error)).toBe(error);
});`,
    hints: ['Go one step deeper as long as there is a `cause`.'],
    explanation: 'A chain of causes is a small linked list. Follow it until there is no next one.',
  },
] satisfies Exercise[];
