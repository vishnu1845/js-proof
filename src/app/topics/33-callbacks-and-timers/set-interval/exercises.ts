import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-interval',
    kind: 'polyfill',
    title: 'setInterval from setTimeout',
    level: 'medium',
    interview: true,
    prompt:
      'Write `mySetInterval(fn, ms)` with `setTimeout`. It returns a function that stops it. After stopping, `fn` must never run again, also when `fn` itself stops it.',
    starter: `function mySetInterval(fn, ms) {
  const id = setTimeout(fn, ms);
  return () => clearTimeout(id);
}
`,
    solution: `function mySetInterval(fn, ms) {
  let id;
  let stopped = false;

  function tick() {
    fn();
    if (!stopped) id = setTimeout(tick, ms);
  }
  id = setTimeout(tick, ms);

  return () => {
    stopped = true;
    clearTimeout(id);
  };
}
`,
    tests: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
test('runs again and again', async () => {
  let n = 0;
  await new Promise((done) => {
    const stop = mySetInterval(() => { n++; if (n === 4) { stop(); done(); } }, 2);
  });
  expect(n).toBe(4);
});
test('stops from the outside', async () => {
  let n = 0;
  const stop = mySetInterval(() => n++, 40);
  stop();
  await wait(60);
  expect(n).toBe(0);
});
test('stops from the inside', async () => {
  let n = 0;
  const stop = mySetInterval(() => { n++; stop(); }, 2);
  await wait(30);
  expect(n).toBe(1);
});`,
    hints: [
      'A function `tick` that calls `fn` and then plans itself again.',
      'The id changes in every round, so keep it in a variable outside.',
      'When `fn` stops it, there is no timer to clear yet. You need a flag.',
    ],
    explanation:
      'Each round makes a new timer, so the id must be updated. The flag is for the case where `fn` calls `stop` before the next timer exists.',
  },
] satisfies Exercise[];
