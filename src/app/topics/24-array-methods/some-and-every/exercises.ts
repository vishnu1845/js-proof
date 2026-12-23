import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-some-every',
    kind: 'polyfill',
    title: 'Write your own some and every',
    level: 'medium',
    interview: true,
    prompt:
      'Write `mySome(list, test)` and `myEvery(list, test)` without the built-in ones. Both return a boolean and stop as soon as the answer is clear.',
    starter: `function mySome(list, test) {
  // …
}

function myEvery(list, test) {
  // …
}
`,
    solution: `function mySome(list, test) {
  for (let i = 0; i < list.length; i++) {
    if (test(list[i], i, list)) return true;
  }
  return false;
}

function myEvery(list, test) {
  for (let i = 0; i < list.length; i++) {
    if (!test(list[i], i, list)) return false;
  }
  return true;
}
`,
    tests: `const even = (n) => n % 2 === 0;
test('some', () => {
  expect(mySome([1, 2, 3], even)).toBe(true);
  expect(mySome([1, 3], even)).toBe(false);
});
test('every', () => {
  expect(myEvery([2, 4], even)).toBe(true);
  expect(myEvery([2, 3], even)).toBe(false);
});
test('returns a boolean, also for truthy values', () => {
  expect(mySome(['x'], (s) => s)).toBe(true);
  expect(myEvery(['x'], (s) => s)).toBe(true);
});
test('the empty array', () => {
  expect(mySome([], even)).toBe(false);
  expect(myEvery([], even)).toBe(true);
});
test('stops early', () => {
  let calls = 0;
  mySome([1, 2, 3, 4], (n) => { calls++; return n === 2; });
  expect(calls).toBe(2);
  calls = 0;
  myEvery([1, 2, 3, 4], (n) => { calls++; return n < 2; });
  expect(calls).toBe(2);
});`,
    hints: [
      '`some` is done at the first yes. `every` is done at the first no.',
      'What is left to return when the loop ends without an answer?',
    ],
    explanation:
      'The line after the loop explains the empty array: `some` never saw a yes, so it is `false`; `every` never saw a no, so it is `true`.',
  },
  {
    id: 'empty-puzzle',
    kind: 'predict',
    title: 'some, every and the empty array',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const noTasks = [];
const isDone = (task) => task.done;

console.log(noTasks.every(isDone), noTasks.some(isDone));

const seen = [];
[3, 8, 5].some((n) => {
  seen.push(n);
  return n > 6;
});
console.log(seen);`,
    solution: `// Empty: every has no failing item (true), some has no passing item (false).
// some stops at 8, so 5 is never visited.`,
    output: ['true false', '[3, 8]'],
    hints: [
      'Is there an item in the empty list that fails the test?',
      'When does `some` know its answer?',
    ],
    explanation:
      '“All tasks are done” is true for an empty list, which is a real bug on dashboards. And `some` stops at the first match, so the last item is never checked.',
  },
] satisfies Exercise[];
