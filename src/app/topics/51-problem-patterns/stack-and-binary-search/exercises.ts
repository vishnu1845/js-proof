import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'next-warmer',
    kind: 'write',
    title: 'Days until it gets warmer',
    level: 'medium',
    interview: true,
    prompt:
      'Write `daysUntilWarmer(temperatures)`. For each day return how many days you have to wait until a **warmer** one, or 0 if none comes. O(n) with a stack.',
    starter: `function daysUntilWarmer(temperatures) {
  return temperatures.map((t, i) => (temperatures[i + 1] > t ? 1 : 0));
}
`,
    solution: `function daysUntilWarmer(temperatures) {
  const result = temperatures.map(() => 0);
  const waiting = []; // indexes of days that still wait for a warmer one

  temperatures.forEach((temperature, day) => {
    while (waiting.length > 0 && temperatures[waiting.at(-1)] < temperature) {
      const earlier = waiting.pop();
      result[earlier] = day - earlier;
    }
    waiting.push(day);
  });
  return result;
}
`,
    tests: `test('example', () => {
  expect(daysUntilWarmer([73, 74, 75, 71, 69, 72, 76, 73])).toEqual([1, 1, 4, 2, 1, 1, 0, 0]);
});
test('edge cases', () => {
  expect(daysUntilWarmer([])).toEqual([]);
  expect(daysUntilWarmer([30, 20, 10])).toEqual([0, 0, 0]);
  expect(daysUntilWarmer([20, 20, 21])).toEqual([2, 1, 0]);
});`,
    hints: [
      'Put the days that wait for a warmer one onto a stack (their index).',
      "A new day answers all waiting days that are colder. They're at the top of the stack.",
    ],
    explanation:
      "Each day is pushed once and popped at most once: O(n), although there's a `while` in the loop. The waiting temperatures never rise from bottom to top.",
  },
  {
    id: 'first-bad',
    kind: 'write',
    title: 'The first bad version',
    level: 'easy',
    interview: true,
    prompt:
      'Versions 1 to `n`. From one version on, all are bad. Write `firstBad(n, isBad)`. `isBad(version)` tells you if one is bad. Return the first bad one, or `null` if none is. Call `isBad` as rarely as possible.',
    starter: `function firstBad(n, isBad) {
  for (let version = 1; version <= n; version++) {
    if (isBad(version)) return version;
  }
  return null;
}
`,
    solution: `function firstBad(n, isBad) {
  let left = 1;
  let right = n;
  let first = null;

  while (left <= right) {
    const middle = Math.floor((left + right) / 2);
    if (isBad(middle)) {
      first = middle; // maybe there's an earlier one
      right = middle - 1;
    } else {
      left = middle + 1;
    }
  }
  return first;
}
`,
    tests: `test('finds it', () => {
  for (let bad = 1; bad <= 10; bad++) expect(firstBad(10, (v) => v >= bad)).toBe(bad);
  expect(firstBad(5, () => false)).toBe(null);
});
test('asks only a few times', () => {
  let calls = 0;
  expect(firstBad(1_000_000, (v) => { calls++; return v >= 777_777; })).toBe(777_777);
  expect(calls < 22).toBe(true);
});`,
    hints: ['Is the middle one bad? Then remember it and look further left. Otherwise look right.'],
    explanation:
      "That's how `git bisect` finds the commit with the bug: a million versions, 20 questions.",
  },
] satisfies Exercise[];
