import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'sum-precise-puzzle',
    kind: 'predict',
    title: 'Loop sum vs Math.sumPrecise',
    level: 'medium',
    prompt: 'What does this code log? (A caught error logs its name.)',
    starter: `const loopSum = (values) => values.reduce((sum, n) => sum + n, 0);

console.log([loopSum([1e16, 1, -1e16]), Math.sumPrecise([1e16, 1, -1e16])]);
console.log([Math.sumPrecise([0.1, 0.2]), Math.sumPrecise(new Set([1, 2, 3]))]);
console.log(Object.is(Math.sumPrecise([]), -0));

try {
  Math.sumPrecise([1, '2']);
} catch (error) {
  console.log(error.name);
}`,
    solution: `// 1e16 + 1 rounds back to 1e16 (the gap there is 2), so the loop gives 0; sumPrecise gives 1.
// It can't fix 0.1 and 0.2 themselves. Any iterable works.
// The empty sum is -0. Strings aren't converted: TypeError.`,
    output: ['[0, 1]', '[0.30000000000000004, 6]', 'true', 'TypeError'],
    hints: [
      'Near 10¹⁶, neighbouring doubles are 2 apart.',
      '`Math.sumPrecise` removes rounding from adding, not from storing 0.1.',
    ],
    explanation:
      'The loop rounds after each step, so the `1` is lost next to `1e16`. `Math.sumPrecise` rounds only once. It still sums the stored doubles, so `0.1 + 0.2` keeps its famous tail, and it rejects non-numbers.',
  },
  {
    id: 'precise-sum-fallback',
    kind: 'polyfill',
    title: 'A precise sum for older browsers',
    level: 'hard',
    interview: true,
    prompt:
      'Write `preciseSum(values)` using **Neumaier summation**: keep a running `sum` and a `compensation` for the low-order bits each addition loses, and add the compensation at the end. It should handle `[1e20, 0.1, -1e20]` (giving `0.1`) and ten `0.1`s (giving `1`). Don\u2019t use `Math.sumPrecise`.',
    starter: `function preciseSum(values) {
  let sum = 0;
  for (const value of values) sum += value;
  return sum;
}
`,
    solution: `function preciseSum(values) {
  let sum = 0;
  let compensation = 0; // what the additions have lost so far
  for (const value of values) {
    const next = sum + value;
    if (Math.abs(sum) >= Math.abs(value)) {
      compensation += sum - next + value; // the low bits of value were lost
    } else {
      compensation += value - next + sum; // the low bits of sum were lost
    }
    sum = next;
  }
  return sum + compensation;
}
`,
    tests: `test('small values next to huge ones survive', () => {
  expect(preciseSum([1e20, 0.1, -1e20])).toBe(0.1);
  expect(preciseSum([1e16, 1, -1e16])).toBe(1);
});
test('ten tenths make 1', () => {
  expect(preciseSum(Array(10).fill(0.1))).toBe(1);
});
test('ordinary sums', () => {
  expect(preciseSum([1, 2, 3])).toBe(6);
  expect(preciseSum([])).toBe(0);
});
test('does not use Math.sumPrecise', () => {
  const real = Math.sumPrecise;
  Math.sumPrecise = () => {
    throw new Error('used the real one');
  };
  try {
    expect(preciseSum([0.5, 0.25])).toBe(0.75);
  } finally {
    Math.sumPrecise = real;
  }
});`,
    hints: [
      'After `next = sum + value`, the lost part is `(sum - next) + value` when `|sum| >= |value|`.',
      'Otherwise the bigger one is `value`: the lost part is `(value - next) + sum`.',
      'Add up those lost parts in `compensation` and return `sum + compensation`.',
    ],
    explanation:
      'Each floating-point addition can drop the low bits of the smaller operand. Neumaier\u2019s trick computes exactly what was dropped and saves it, then adds all the savings back at the end. It\u2019s not as exact as `Math.sumPrecise` in every case, but it fixes the common ones.',
  },
] satisfies Exercise[];
