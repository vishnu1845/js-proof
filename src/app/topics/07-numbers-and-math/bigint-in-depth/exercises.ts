import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'big-factorial',
    kind: 'write',
    title: 'Exact factorials',
    level: 'medium',
    interview: true,
    prompt:
      'Write `factorial(n)` that takes a normal number `n` (0 or more) and returns `n!` as an exact `BigInt`. `factorial(25)` is `15511210043330985984000000n`, far beyond the safe integer limit.',
    starter: `function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}
`,
    solution: `function factorial(n) {
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) result *= i; // all BigInt: no mixing
  return result;
}
`,
    tests: `test('small values', () => {
  expect(factorial(0)).toBe(1n);
  expect(factorial(1)).toBe(1n);
  expect(factorial(5)).toBe(120n);
});
test('exact beyond 2^53', () => {
  expect(factorial(25)).toBe(15511210043330985984000000n);
});
test('returns a BigInt', () => {
  expect(typeof factorial(3)).toBe('bigint');
});`,
    hints: [
      'Start from `1n`, not `1`.',
      'Mixing BigInt and number throws, so loop with a BigInt counter and convert `n` once with `BigInt(n)`.',
    ],
    explanation:
      'With numbers, `25!` is rounded to the nearest double. BigInt keeps every digit, as long as every operand in the loop is a BigInt.',
  },
  {
    id: 'bigint-puzzle',
    kind: 'predict',
    title: 'BigInt rules',
    level: 'hard',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `console.log([10n / 3n, 10n % 3n, -10n / 3n]);
console.log([5n > 4, 5n == 5, 5n === 5, typeof 5n]);
console.log([BigInt('0x1f'), Number(2n ** 60n) === 2 ** 60]);

try {
  console.log(Math.max(1n, 2n));
} catch (error) {
  console.log(error.name);
}`,
    solution: `// BigInt division truncates toward zero: 3n, 1n, -3n.
// Comparisons with numbers work; === checks the type too.
// BigInt parses hex strings. 2^60 is a power of two, so the number is exact.
// Math functions convert to numbers, which throws for BigInt.`,
    output: ['[3n, 1n, -3n]', "[true, true, false, 'bigint']", '[31n, true]', 'TypeError'],
    hints: [
      'BigInt has no fractions: division cuts toward zero.',
      'Comparisons mix freely; arithmetic doesn\u2019t.',
    ],
    explanation:
      'BigInt division truncates, comparisons work across types (but not `===`), and `BigInt()` reads hex strings. `Math` functions turn arguments into numbers, which a BigInt refuses with a `TypeError`.',
  },
] satisfies Exercise[];
