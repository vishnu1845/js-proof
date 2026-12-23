import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'range',
    kind: 'write',
    title: 'A range like in Python',
    level: 'medium',
    interview: true,
    prompt:
      'Write `range(start, end, step = 1)`. It returns an iterable with the numbers from `start` up to, but not including, `end`. A negative `step` counts down. It must work in more than one loop.',
    starter: `function range(start, end, step = 1) {
  return [start, end];
}
`,
    solution: `function range(start, end, step = 1) {
  return {
    *[Symbol.iterator]() {
      for (let n = start; step > 0 ? n < end : n > end; n += step) yield n;
    },
  };
}
`,
    tests: `test('counts up', () => {
  expect([...range(0, 4)]).toEqual([0, 1, 2, 3]);
  expect([...range(1, 10, 4)]).toEqual([1, 5, 9]);
});
test('counts down', () => {
  expect([...range(5, 0, -2)]).toEqual([5, 3, 1]);
});
test('can be empty', () => {
  expect([...range(3, 3)]).toEqual([]);
  expect([...range(5, 1)]).toEqual([]);
});
test('works twice', () => {
  const r = range(0, 2);
  expect([...r, ...r]).toEqual([0, 1, 0, 1]);
});
test('makes no big array', () => {
  for (const n of range(0, 1e12)) if (n === 3) break;
  expect(range(0, 1e12).length).toBe(undefined);
});`,
    hints: [
      'Return an object with a method `*[Symbol.iterator]()`.',
      'The end check depends on the direction: `n < end` or `n > end`.',
    ],
    explanation:
      'The object only remembers start, end and step. The numbers are made one by one while you loop, so even a huge range costs nothing.',
  },
] satisfies Exercise[];
