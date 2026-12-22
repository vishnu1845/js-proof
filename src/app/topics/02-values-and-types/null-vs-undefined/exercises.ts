import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'defaults-null-undefined',
    kind: 'predict',
    title: 'When does the default apply?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function power(level = 9000) {
  return level;
}

console.log(power());
console.log(power(undefined));
console.log(power(null));
console.log(power(0));`,
    solution: `// The default only replaces undefined (missing or passed explicitly).
// null and 0 are real values, so they are used as they are.`,
    output: ['9000', '9000', 'null', '0'],
    hints: ['A default parameter is used only when the argument is `undefined`.'],
    explanation:
      'Default parameters check for `undefined` only. Leaving the argument out and passing `undefined` both trigger it; `null` and `0` are values, so they stay.',
  },
  {
    id: 'fix-volume',
    kind: 'fix',
    title: 'Fix getVolume()',
    level: 'easy',
    prompt:
      '`getVolume(settings)` should return `settings.volume`, or `50` when the volume is not set (`null` or `undefined`). A volume of `0` (muted) is a real setting and must be kept. Fix it.',
    starter: `function getVolume(settings) {
  return settings.volume || 50;
}
`,
    solution: `function getVolume(settings) {
  return settings.volume ?? 50; // ?? only falls back on null or undefined
}
`,
    tests: `test('returns the volume when it is set', () => {
  expect(getVolume({ volume: 80 })).toBe(80);
});
test('keeps 0 (muted)', () => {
  expect(getVolume({ volume: 0 })).toBe(0);
});
test('50 when the volume is missing', () => {
  expect(getVolume({})).toBe(50);
});
test('50 when the volume is null', () => {
  expect(getVolume({ volume: null })).toBe(50);
});`,
    hints: [
      '`||` falls back for every falsy value, and `0` is falsy.',
      'Which operator falls back only for `null` and `undefined`?',
    ],
    explanation:
      '`||` treats `0` like "no value", so a muted volume became 50. `??` (ES2020) falls back only on `null` or `undefined`, which is exactly "not set".',
  },
] satisfies Exercise[];
