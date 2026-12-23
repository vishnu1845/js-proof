import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'throttle',
    kind: 'write',
    title: 'Write throttle',
    level: 'medium',
    interview: true,
    prompt:
      'Write `throttle(fn, ms)`. The first call runs at once. Calls in the next `ms` milliseconds don’t run, but the **last** of them runs when the time is over. Keep the arguments.',
    starter: `function throttle(fn, ms) {
  let waiting = false;
  return (...args) => {
    if (waiting) return;
    fn(...args);
    waiting = true;
    setTimeout(() => (waiting = false), ms);
  };
}
`,
    solution: `function throttle(fn, ms) {
  let waiting = false;
  let lastArgs = null;

  return function run(...args) {
    if (waiting) {
      lastArgs = args;
      return;
    }
    fn.apply(this, args);
    waiting = true;
    setTimeout(() => {
      waiting = false;
      const next = lastArgs;
      lastArgs = null;
      if (next) run.apply(this, next);
    }, ms);
  };
}
`,
    tests: `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
test('the first call runs at once', () => {
  const calls = [];
  const fn = throttle((x) => calls.push(x), 20);
  fn(1);
  expect(calls).toEqual([1]);
});
test('the last call in the waiting time runs later', async () => {
  const calls = [];
  const fn = throttle((x) => calls.push(x), 10);
  fn(1); fn(2); fn(3);
  expect(calls).toEqual([1]);
  await sleep(50);
  expect(calls).toEqual([1, 3]);
});
test('no extra call when nothing was waiting', async () => {
  const calls = [];
  const fn = throttle((x) => calls.push(x), 5);
  fn(1);
  await sleep(40);
  expect(calls).toEqual([1]);
  fn(2);
  expect(calls).toEqual([1, 2]);
});`,
    hints: [
      'While waiting, save the arguments. Don’t throw them away.',
      'When the timer ends: is something saved? Then run it, and start waiting again.',
    ],
    explanation:
      'The saved arguments are overwritten by every call, so at the end you have the newest ones. Running through `run` again also starts the next waiting time.',
  },
] satisfies Exercise[];
