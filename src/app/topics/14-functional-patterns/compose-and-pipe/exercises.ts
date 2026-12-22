import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'write-compose',
    kind: 'write',
    title: 'compose(...fns)',
    level: 'medium',
    prompt:
      'Write `compose(...fns)` that returns a function applying the functions **right to left**: `compose(f, g)(x)` is `f(g(x))`. With no functions, it returns the input unchanged.',
    starter: `function compose(...fns) {
  return (x) => fns.reduce((value, fn) => fn(value), x);
}
`,
    solution: `function compose(...fns) {
  return (x) => fns.reduceRight((value, fn) => fn(value), x); // last function first
}
`,
    tests: `const add1 = (n) => n + 1;
const double = (n) => n * 2;
const square = (n) => n * n;
test('right to left', () => {
  expect(compose(add1, double)(5)).toBe(11);
  expect(compose(double, add1)(5)).toBe(12);
});
test('three functions', () => {
  expect(compose(add1, double, square)(3)).toBe(19);
});
test('no functions', () => {
  expect(compose()(42)).toBe(42);
});`,
    hints: ['`reduce` goes left to right; `reduceRight` goes right to left.'],
    explanation:
      '`compose(add1, double)(5)` means `add1(double(5))`, so the rightmost function runs first. `reduceRight` walks the list in exactly that order.',
  },
  {
    id: 'pipe-async',
    kind: 'write',
    title: 'An async pipe',
    level: 'hard',
    interview: true,
    prompt:
      'Write `pipeAsync(...fns)` that returns an `async` function: it passes the input through each function left to right, **awaiting** each result, so steps may return values or promises. It resolves with the final value.',
    starter: `function pipeAsync(...fns) {
  return (x) => fns.reduce((value, fn) => fn(value), x);
}
`,
    solution: `function pipeAsync(...fns) {
  return async (x) => {
    let value = x;
    for (const fn of fns) {
      value = await fn(value); // wait for each step before the next
    }
    return value;
  };
}
`,
    tests: `const delay = (ms, v) => new Promise((resolve) => setTimeout(() => resolve(v), ms));
const fetchNinja = (id) => delay(5, { id, name: 'Shikamaru' });
const getName = (ninja) => ninja.name;
const shout = async (s) => s.toUpperCase();
test('awaits each step', async () => {
  expect(await pipeAsync(fetchNinja, getName, shout)(7)).toBe('SHIKAMARU');
});
test('returns a promise', () => {
  expect(pipeAsync((x) => x)(1)).toBeInstanceOf(Promise);
});
test('works with plain functions too', async () => {
  expect(await pipeAsync((n) => n + 1, (n) => n * 10)(1)).toBe(20);
});
test('a rejected step rejects the pipe', async () => {
  const fail = async () => {
    throw new Error('mission failed');
  };
  let message = 'no error';
  try {
    await pipeAsync((x) => x, fail)(1);
  } catch (error) {
    message = error.message;
  }
  expect(message).toBe('mission failed');
});`,
    hints: [
      'Return an `async` function.',
      'Loop over the functions with `for...of` and `value = await fn(value)`.',
    ],
    explanation:
      '`await` unwraps each step\u2019s promise (or passes plain values straight through) before the next step runs. Because the wrapper is `async`, a rejected step becomes a rejection of the whole pipe.',
  },
] satisfies Exercise[];
