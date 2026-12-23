import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'write-measure',
    kind: 'write',
    title: 'Write measure()',
    level: 'easy',
    interview: true,
    prompt:
      'Write `measure(fn, { runs = 10, now })`. Call `fn` once as a warm-up (not measured), then `runs` times. Return `{ median, min, max }` in ms. With an even number of runs, the median is the average of the two middle values. Use `now()` for the time.',
    starter: `function measure(fn, { runs = 10, now = () => performance.now() } = {}) {
  const start = now();
  fn();
  return { median: now() - start };
}
`,
    solution: `function measure(fn, { runs = 10, now = () => performance.now() } = {}) {
  fn(); // warm-up

  const times = [];
  for (let i = 0; i < runs; i++) {
    const start = now();
    fn();
    times.push(now() - start);
  }
  times.sort((a, b) => a - b);

  const middle = Math.floor(runs / 2);
  const median = runs % 2 === 1 ? times[middle] : (times[middle - 1] + times[middle]) / 2;
  return { median, min: times[0], max: times.at(-1) };
}
`,
    tests: `function fake(...durations) {
  let time = 0;
  let i = 0;
  return { fn: () => { time += durations[i++]; }, now: () => time, calls: () => i };
}
test('odd number of runs, without the warm-up', () => {
  const f = fake(999, 5, 100, 7);
  expect(measure(f.fn, { runs: 3, now: f.now })).toEqual({ median: 7, min: 5, max: 100 });
  expect(f.calls()).toBe(4);
});
test('even number of runs', () => {
  const f = fake(1, 10, 2, 4, 30);
  expect(measure(f.fn, { runs: 4, now: f.now })).toEqual({ median: 7, min: 2, max: 30 });
});
test('sorts as numbers', () => {
  const f = fake(1, 9, 10, 100);
  expect(measure(f.fn, { runs: 3, now: f.now }).median).toBe(10);
});`,
    hints: [
      'Collect all times in a list and sort it with `(a, b) => a - b`.',
      'Odd: the middle one. Even: the average of the two in the middle.',
    ],
    explanation:
      "The warm-up gives the engine time to optimize. The median protects you from a single bad run: here 100 doesn't matter.",
  },
] satisfies Exercise[];
