import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'flatten-generator',
    kind: 'write',
    title: 'Flatten lazily',
    level: 'medium',
    interview: true,
    prompt:
      'Write a generator `flatten(list)` that gives all values of a nested array one by one, at any depth. Texts stay whole. It must not visit more than needed.',
    starter: `function* flatten(list) {
  yield* list;
}
`,
    solution: `function* flatten(list) {
  for (const item of list) {
    if (Array.isArray(item)) yield* flatten(item);
    else yield item;
  }
}
`,
    tests: `test('any depth', () => {
  expect([...flatten([1, [2, [3, [4]]], 5])]).toEqual([1, 2, 3, 4, 5]);
});
test('texts stay whole', () => {
  expect([...flatten(['Go', ['ku']])]).toEqual(['Go', 'ku']);
  expect([...flatten([])]).toEqual([]);
});
test('is lazy', () => {
  const list = [1, [2]];
  Object.defineProperty(list, 2, { get() { throw new Error('went too far'); } });
  const [a, b] = flatten(list);
  expect([a, b]).toEqual([1, 2]);
});`,
    hints: [
      'Is the item an array? Then go inside with the same function.',
      '`yield*` passes on all values of the inner call.',
    ],
    explanation:
      'The same recursion as with a normal `flatten`, but without collecting arrays on the way. The reader gets the first value at once.',
  },
] satisfies Exercise[];
