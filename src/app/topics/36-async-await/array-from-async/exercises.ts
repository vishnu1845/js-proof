import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'from-async-polyfill',
    kind: 'polyfill',
    title: 'Write fromAsync',
    level: 'easy',
    prompt:
      'Write `fromAsync(source, fn)` without `Array.fromAsync`. `source` is an async or a normal iterable. If `fn(value, index)` is given, store what it returns (it may be async).',
    starter: `async function fromAsync(source, fn) {
  return [...source];
}
`,
    solution: `async function fromAsync(source, fn) {
  const result = [];
  for await (const value of source) {
    result.push(fn ? await fn(value, result.length) : value);
  }
  return result;
}
`,
    tests: `async function* numbers() { yield 1; yield 2; yield 3; }
test('collects an async generator', async () => {
  expect(await fromAsync(numbers())).toEqual([1, 2, 3]);
});
test('works with normal iterables and promises', async () => {
  expect(await fromAsync(new Set(['a', 'b']))).toEqual(['a', 'b']);
  expect(await fromAsync([Promise.resolve(1), 2])).toEqual([1, 2]);
});
test('changes the values', async () => {
  expect(await fromAsync(numbers(), async (n, i) => n * 10 + i)).toEqual([10, 21, 32]);
});`,
    hints: [
      'Which loop can read async **and** normal iterables?',
      'The index is the number of values you already have.',
    ],
    explanation:
      '`for await` accepts both kinds of iterables and waits for promises in a normal list. So the whole function is one loop and a `push`.',
  },
] satisfies Exercise[];
