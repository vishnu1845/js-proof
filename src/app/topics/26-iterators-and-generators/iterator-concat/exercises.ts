import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'zip',
    kind: 'write',
    title: 'Zip two iterables',
    level: 'medium',
    prompt:
      'Write a generator `zip(a, b)`. It gives pairs: the first values of both, then the second values, and so on. It stops when the shorter one ends. It must work with all iterables, also endless ones.',
    starter: `function* zip(a, b) {
  yield [a[0], b[0]];
}
`,
    solution: `function* zip(a, b) {
  const first = Iterator.from(a);
  const second = Iterator.from(b);

  while (true) {
    const x = first.next();
    const y = second.next();
    if (x.done || y.done) return;
    yield [x.value, y.value];
  }
}
`,
    tests: `test('pairs', () => {
  expect([...zip(['a', 'b'], [1, 2])]).toEqual([['a', 1], ['b', 2]]);
});
test('stops at the shorter one', () => {
  expect([...zip([1, 2, 3], ['x'])]).toEqual([[1, 'x']]);
  expect([...zip([], [1])]).toEqual([]);
});
test('all iterables, also endless ones', () => {
  function* count() { let n = 1; while (true) yield n++; }
  expect([...zip(new Set(['Luffy', 'Zoro']), count())]).toEqual([['Luffy', 1], ['Zoro', 2]]);
});`,
    hints: [
      '`for...of` can walk only one iterable. For two you need `next()` yourself.',
      'Get an iterator from each: `a[Symbol.iterator]()` or `Iterator.from(a)`.',
    ],
    explanation:
      'This is a case where you really need the iterator itself. Calling `next()` on both in every round keeps them in step.',
  },
] satisfies Exercise[];
