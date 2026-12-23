import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fibonacci-take',
    kind: 'write',
    title: 'Fibonacci and take',
    level: 'medium',
    interview: true,
    prompt:
      'Write a generator `fibonacci()` (0, 1, 1, 2, 3, 5, …) and a generator `take(iterable, n)` that gives the first `n` values and then stops. Don’t use the built-in `take`. `take` must not ask for more values than it needs.',
    starter: `function* fibonacci() {
  yield 0;
  yield 1;
}

function* take(iterable, n) {
  yield* iterable;
}
`,
    solution: `function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}

function* take(iterable, n) {
  if (n <= 0) return;
  let count = 0;
  for (const value of iterable) {
    yield value;
    if (++count >= n) return;
  }
}
`,
    tests: `test('the first numbers', () => {
  expect([...take(fibonacci(), 8)]).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
});
test('works with every iterable', () => {
  expect([...take('Naruto', 3)]).toEqual(['N', 'a', 'r']);
  expect([...take([1, 2], 5)]).toEqual([1, 2]);
  expect([...take([1, 2], 0)]).toEqual([]);
});
test('asks only for what it needs', () => {
  let made = 0;
  function* source() { while (made < 50) yield ++made; }
  expect([...take(source(), 2)]).toEqual([1, 2]);
  expect(made).toBe(2);
});`,
    hints: [
      'Two variables hold the last two numbers: `[a, b] = [b, a + b]`.',
      'Count in `take`, and stop **right after** the last value.',
      'If you check at the beginning of the next round, you have already asked for one too many.',
    ],
    explanation:
      'Both functions are lazy, so the endless one is no problem. Leaving `take` early also closes the generator behind it.',
  },
] satisfies Exercise[];
