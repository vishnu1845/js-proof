import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'debounce',
    kind: 'write',
    title: 'Write debounce with cancel',
    level: 'medium',
    interview: true,
    prompt:
      'Write `debounce(fn, ms)`. The returned function runs `fn` once, `ms` after the last call, with the last arguments and the right `this`. It also has a method `cancel()` that drops a waiting call.',
    starter: `function debounce(fn, ms) {
  return (...args) => setTimeout(() => fn(...args), ms);
}
`,
    solution: `function debounce(fn, ms) {
  let id;

  function debounced(...args) {
    clearTimeout(id);
    id = setTimeout(() => fn.apply(this, args), ms);
  }
  debounced.cancel = () => clearTimeout(id);

  return debounced;
}
`,
    tests: `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
test('runs once, with the last arguments', async () => {
  const calls = [];
  const fn = debounce((x) => calls.push(x), 10);
  fn('a'); fn('b'); fn('c');
  expect(calls).toEqual([]);
  await sleep(40);
  expect(calls).toEqual(['c']);
});
test('runs again after a pause', async () => {
  let n = 0;
  const fn = debounce(() => n++, 5);
  fn(); await sleep(30); fn(); await sleep(30);
  expect(n).toBe(2);
});
test('keeps this', async () => {
  const hero = { name: 'Levi', got: '', save: debounce(function () { this.got = this.name; }, 5) };
  hero.save();
  await sleep(30);
  expect(hero.got).toBe('Levi');
});
test('cancel drops the waiting call', async () => {
  let n = 0;
  const fn = debounce(() => n++, 5);
  fn(); fn.cancel();
  await sleep(30);
  expect(n).toBe(0);
});`,
    hints: [
      'The timer id must survive between the calls: put it outside the returned function.',
      'Return a normal function, not an arrow, so that `this` comes from the call.',
      'Functions are objects: `debounced.cancel = …`',
    ],
    explanation:
      'Say it like this: "every call cancels the timer before it and starts a new one, so only the last call survives". Then add `this`, the arguments and `cancel`.',
  },
] satisfies Exercise[];
