import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'exact-factorial',
    kind: 'write',
    title: 'An exact factorial',
    level: 'medium',
    prompt:
      'Write `factorial(n)` that returns n! (1 × 2 × … × n) as a **bigint**, exact even for big `n`. `n` is a normal number; `factorial(0)` is `1n`.',
    starter: `function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}
`,
    solution: `function factorial(n) {
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) result *= i; // bigint all the way: no rounding
  return result;
}
`,
    tests: `test('0! is 1n', () => {
  expect(factorial(0)).toBe(1n);
});
test('5! is 120n', () => {
  expect(factorial(5)).toBe(120n);
});
test('the result is a bigint', () => {
  expect(typeof factorial(3)).toBe('bigint');
});
test('25! is exact', () => {
  expect(factorial(25)).toBe(15511210043330985984000000n);
});`,
    hints: [
      'Start with `let result = 1n;`. The counter has to be a bigint too, or `result *= i` throws.',
      'Compare and multiply bigints with bigints: `BigInt(n)` converts the limit.',
    ],
    explanation:
      'With normal numbers, 25! is far past 2⁵³ and comes out rounded. Keeping every value a bigint gives the exact answer, but both sides of `*=` must be bigints.',
  },
  {
    id: 'bigint-rules',
    kind: 'predict',
    title: 'Bigint rules',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log(typeof 42n);
console.log(10n / 3n);
console.log(5n == 5, 5n === 5);

try {
  console.log(5n + 5);
} catch (error) {
  console.log(error.name);
}`,
    solution: `// typeof gives 'bigint'.
// Bigint division drops the remainder: 3n.
// == compares the values (true); === also needs the same type (false).
// 5n + 5 mixes bigint and number: TypeError.`,
    output: ['bigint', '3n', 'true false', 'TypeError'],
    hints: [
      'Bigint division keeps only the whole part.',
      'Mixing a bigint and a number with `+` isn\u2019t allowed.',
    ],
    explanation:
      'Bigints are whole numbers, so division truncates. `==` compares across types, `===` doesn\u2019t, and arithmetic that mixes bigint and number throws a `TypeError`.',
  },
] satisfies Exercise[];
