import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'run-all',
    kind: 'write',
    title: 'Run all, then complain',
    level: 'medium',
    prompt:
      'Write `runAll(tasks)`. Run every (sync) function in `tasks`, also when some of them throw. If all worked, return their results. If one or more failed, throw an `AggregateError` with all errors and the message `<n> of <total> tasks failed`.',
    starter: `function runAll(tasks) {
  return tasks.map((task) => task());
}
`,
    solution: `function runAll(tasks) {
  const results = [];
  const errors = [];

  for (const task of tasks) {
    try {
      results.push(task());
    } catch (error) {
      errors.push(error);
    }
  }

  if (errors.length > 0) {
    throw new AggregateError(errors, \`\${errors.length} of \${tasks.length} tasks failed\`);
  }
  return results;
}
`,
    tests: `const fail = (text) => () => { throw new Error(text); };
test('returns the results', () => {
  expect(runAll([() => 1, () => 2])).toEqual([1, 2]);
  expect(runAll([])).toEqual([]);
});
test('runs all tasks, also after a failure', () => {
  const ran = [];
  try { runAll([() => ran.push('a'), fail('x'), () => ran.push('b')]); } catch {}
  expect(ran).toEqual(['a', 'b']);
});
test('throws all errors together', () => {
  let error;
  try { runAll([fail('x'), () => 1, fail('y')]); } catch (e) { error = e; }
  expect(error).toBeInstanceOf(AggregateError);
  expect(error.message).toBe('2 of 3 tasks failed');
  expect(error.errors.map((e) => e.message)).toEqual(['x', 'y']);
});`,
    hints: [
      'The `try/catch` goes inside the loop, around one task.',
      'Collect the errors and decide after the loop.',
    ],
    explanation:
      "With the `try` inside the loop, one failure doesn't stop the others. After the loop you know everything and throw only once.",
  },
] satisfies Exercise[];
