import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'debounce-pro',
    kind: 'write',
    title: 'debounce with cancel and flush',
    level: 'hard',
    interview: true,
    prompt:
      'Write `debounce(fn, ms, { leading = false })`. Normally `fn` runs once, `ms` after the last call, with the last arguments. With `leading: true` it runs at once for the first call of a burst, and at the end only if there were more calls. The returned function has `cancel()` (forget the waiting call) and `flush()` (run it now, if there is one).',
    starter: `function debounce(fn, ms, { leading = false } = {}) {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), ms);
  };
}
`,
    solution: `function debounce(fn, ms, { leading = false } = {}) {
  let id = null;
  let waiting = null; // the call that still has to run

  const run = () => {
    if (waiting === null) return;
    const { self, args } = waiting;
    waiting = null;
    fn.apply(self, args);
  };

  const stop = () => {
    clearTimeout(id);
    id = null;
  };

  function debounced(...args) {
    const first = id === null;
    waiting = { self: this, args };
    if (leading && first) run();
    stop();
    id = setTimeout(() => {
      id = null;
      run();
    }, ms);
  }

  debounced.cancel = () => {
    stop();
    waiting = null;
  };
  debounced.flush = () => {
    stop();
    run();
  };
  return debounced;
}
`,
    tests: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
test('last call wins', async () => {
  const calls = [];
  const f = debounce((x) => calls.push(x), 15);
  f(1); f(2); f(3);
  expect(calls).toEqual([]);
  await wait(60);
  expect(calls).toEqual([3]);
});
test('leading', async () => {
  const calls = [];
  const f = debounce((x) => calls.push(x), 15, { leading: true });
  f(1);
  expect(calls).toEqual([1]);
  await wait(60);
  expect(calls).toEqual([1]);
  f(2); f(3);
  expect(calls).toEqual([1, 2]);
  await wait(60);
  expect(calls).toEqual([1, 2, 3]);
});
test('cancel and flush', async () => {
  const calls = [];
  const f = debounce((x) => calls.push(x), 15);
  f(1);
  f.cancel();
  f.flush();
  f(2);
  f.flush();
  expect(calls).toEqual([2]);
  await wait(60);
  expect(calls).toEqual([2]);
});
test('keeps this', () => {
  const object = { name: 'Nami', seen: null, save: debounce(function () { this.seen = this.name; }, 5) };
  object.save();
  object.save.flush();
  expect(object.seen).toBe('Nami');
});`,
    hints: [
      'Keep two things: the timer id, and the arguments of the call that still has to run.',
      'A small `run()` that does nothing when no call is waiting makes `flush`, `cancel` and `leading` easy.',
    ],
    explanation:
      'The clear state ("is a call waiting?") makes all the extras simple. That\'s nearly the debounce of lodash.',
  },
] satisfies Exercise[];
