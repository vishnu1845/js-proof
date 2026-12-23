import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'leak-chart',
    kind: 'write',
    title: 'Healthy or a leak?',
    level: 'medium',
    prompt:
      'Write `looksLikeLeak(memory)`. The list has memory values over time. Take the **low points**: values that are lower than the one before and not higher than the one after. If there are at least three of them and each is higher than the one before, return `true`, otherwise `false`.',
    starter: `function looksLikeLeak(memory) {
  return memory.at(-1) > memory[0];
}
`,
    solution: `function looksLikeLeak(memory) {
  const lows = memory.filter(
    (value, i) => i > 0 && i < memory.length - 1 && value < memory[i - 1] && value <= memory[i + 1],
  );
  return lows.length >= 3 && lows.every((value, i) => i === 0 || value > lows[i - 1]);
}
`,
    tests: `test('healthy: comes back to the same level', () => {
  expect(looksLikeLeak([10, 30, 10, 32, 11, 31, 10, 40])).toBe(false);
});
test('leak: the low points rise', () => {
  expect(looksLikeLeak([10, 30, 15, 38, 22, 45, 30, 50])).toBe(true);
});
test('high at the end is not enough', () => {
  expect(looksLikeLeak([10, 20, 30, 40])).toBe(false);
  expect(looksLikeLeak([])).toBe(false);
});`,
    hints: [
      'First collect the low points with `filter`, comparing each value with its neighbors.',
      'Then check with `every` that each one is higher than the one before.',
    ],
    explanation:
      "That's exactly how you read the memory chart in the browser: don't look at the peaks, look at the level after each cleaning.",
  },
] satisfies Exercise[];
