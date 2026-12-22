import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'write-trampoline',
    kind: 'write',
    title: 'Write a trampoline',
    level: 'hard',
    interview: true,
    prompt:
      'Write `trampoline(fn)`: it returns a function that calls `fn` with the arguments, then, **as long as the result is a function**, calls that function, and finally returns the first non-function result. Then `isEven(n)` below should work for `n = 1000000` in every browser.',
    starter: `function trampoline(fn) {
  return (...args) => fn(...args);
}

// mutual recursion written with thunks: each step returns the next step
const evenStep = (n) => (n === 0 ? true : () => oddStep(n - 1));
const oddStep = (n) => (n === 0 ? false : () => evenStep(n - 1));
const isEven = trampoline(evenStep);
`,
    solution: `function trampoline(fn) {
  return (...args) => {
    let result = fn(...args);
    while (typeof result === 'function') {
      result = result(); // one step at a time, in a loop: the stack never grows
    }
    return result;
  };
}

const evenStep = (n) => (n === 0 ? true : () => oddStep(n - 1));
const oddStep = (n) => (n === 0 ? false : () => evenStep(n - 1));
const isEven = trampoline(evenStep);
`,
    tests: `test('small numbers', () => {
  expect([0, 1, 2, 7, 10].map(isEven)).toEqual([true, false, true, false, true]);
});
test('a million steps without overflowing', () => {
  expect(isEven(1000000)).toBe(true);
  expect(isEven(999999)).toBe(false);
});
test('passes arguments and returns plain values', () => {
  const add = trampoline((a, b) => a + b);
  expect(add(2, 3)).toBe(5);
});`,
    hints: [
      'Call `fn(...args)` once and keep the result.',
      'While the result is a function, replace it with `result()`. Then return it.',
    ],
    explanation:
      'Each step returns a thunk instead of calling the next step itself, so no call ever waits on another. The trampoline\u2019s loop runs the thunks one after another with a flat stack, in every engine.',
  },
  {
    id: 'to-tail-form',
    kind: 'write',
    title: 'From recursion to a loop',
    level: 'medium',
    prompt:
      'Write `power(base, exp)` that returns `base` to the power `exp` (a whole number, 0 or more) by repeated multiplication, using an accumulator. It must work for `exp` = 100000 (base 1), so write it as a loop, not recursion.',
    starter: `function power(base, exp) {
  if (exp === 0) return 1;
  return base * power(base, exp - 1);
}
`,
    solution: `function power(base, exp) {
  let result = 1; // the accumulator a tail-recursive version would pass along
  for (let i = 0; i < exp; i++) result *= base;
  return result;
}
`,
    tests: `test('basic powers', () => {
  expect(power(2, 10)).toBe(1024);
  expect(power(5, 0)).toBe(1);
  expect(power(3, 4)).toBe(81);
});
test('a very large exponent', () => {
  expect(power(1, 100000)).toBe(1);
  expect(power(-1, 100001)).toBe(-1);
});`,
    hints: ['Start with `result = 1` and multiply by `base`, `exp` times, in a `for` loop.'],
    explanation:
      'A tail-recursive version would carry `result` as an extra parameter. Since most engines don\u2019t optimise tail calls, the loop is the portable form of the same idea.',
  },
] satisfies Exercise[];
