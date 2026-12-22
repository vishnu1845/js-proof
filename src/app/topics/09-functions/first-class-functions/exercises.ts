import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'apply-twice',
    kind: 'write',
    title: 'applyTwice(fn, value)',
    level: 'easy',
    interview: true,
    prompt:
      'Write `applyTwice(fn, value)` that returns `fn(fn(value))`. Then write `applyN(fn, n, value)` that applies `fn` to `value` `n` times (0 times gives `value` back).',
    starter: `function applyTwice(fn, value) {
  return fn(value);
}

function applyN(fn, n, value) {
  return value;
}
`,
    solution: `function applyTwice(fn, value) {
  return fn(fn(value));
}

function applyN(fn, n, value) {
  let result = value;
  for (let i = 0; i < n; i++) result = fn(result); // feed each result back in
  return result;
}
`,
    tests: `const double = (n) => n * 2;
const exclaim = (s) => s + '!';
test('applyTwice', () => {
  expect(applyTwice(double, 5)).toBe(20);
  expect(applyTwice(exclaim, 'Dattebayo')).toBe('Dattebayo!!');
});
test('applyN', () => {
  expect(applyN(double, 3, 1)).toBe(8);
  expect(applyN(exclaim, 0, 'hi')).toBe('hi');
});`,
    hints: [
      '`fn` is a value you can call as many times as you like.',
      'For `applyN`, loop `n` times, each time replacing the result with `fn(result)`.',
    ],
    explanation:
      'Since functions are values, `applyTwice` can call the one it receives, feeding its output back in. `applyN` generalises the same idea with a loop.',
  },
  {
    id: 'write-pipe',
    kind: 'write',
    title: 'pipe(...fns)',
    level: 'medium',
    prompt:
      "Write `pipe(...fns)` that returns a new function: it passes its argument through every function from left to right. `pipe(trim, lower)('  HI ')` is `'hi'`. With no functions, it returns the value unchanged.",
    starter: `function pipe(...fns) {
  return (value) => value;
}
`,
    solution: `function pipe(...fns) {
  return (value) => fns.reduce((result, fn) => fn(result), value);
}
`,
    tests: `const trim = (s) => s.trim();
const lower = (s) => s.toLowerCase();
const slug = (s) => s.replaceAll(' ', '-');
test('runs left to right', () => {
  expect(pipe(trim, lower, slug)('  Hidden Leaf Village ')).toBe('hidden-leaf-village');
});
test('order matters', () => {
  const add1 = (n) => n + 1;
  const double = (n) => n * 2;
  expect(pipe(add1, double)(3)).toBe(8);
  expect(pipe(double, add1)(3)).toBe(7);
});
test('no functions returns the value', () => {
  expect(pipe()('same')).toBe('same');
});`,
    hints: [
      'Return a function that takes `value`.',
      'Inside, `reduce` over `fns`, starting from `value`: each step is `fn(result)`.',
    ],
    explanation:
      '`pipe` is a higher-order function both ways: it takes functions and returns one. `reduce` threads the value through each function in order.',
  },
] satisfies Exercise[];
