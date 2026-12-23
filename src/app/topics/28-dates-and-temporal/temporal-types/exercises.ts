import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'choose-type',
    kind: 'write',
    title: 'Read an ISO duration',
    level: 'medium',
    prompt:
      'Durations are written like `PT2H30M`. Write `toMinutes(text)` for durations with hours and minutes, and return the number of minutes. `PT90M` is `90`, `PT2H` is `120`. Throw a `RangeError` for anything else, also for `PT`.',
    starter: `function toMinutes(text) {
  return parseInt(text.slice(2), 10);
}
`,
    solution: `function toMinutes(text) {
  const match = /^PT(?=\\d)(?:(\\d+)H)?(?:(\\d+)M)?$/.exec(text);
  if (!match) throw new RangeError(\`Not a duration: \${text}\`);
  const [, hours = 0, minutes = 0] = match;
  return Number(hours) * 60 + Number(minutes);
}
`,
    tests: `test('hours and minutes', () => {
  expect(toMinutes('PT2H30M')).toBe(150);
  expect(toMinutes('PT90M')).toBe(90);
  expect(toMinutes('PT2H')).toBe(120);
});
test('invalid texts throw', () => {
  for (const text of ['PT', '2H', 'PT5X', '', 'PT30M2H']) {
    expect(() => toMinutes(text)).toThrow(RangeError);
  }
});`,
    hints: [
      'A regular expression with two optional groups: `(\\d+)H` and `(\\d+)M`.',
      '`PT` alone must fail. A lookahead `(?=\\d)` says: a digit must follow.',
    ],
    explanation:
      "Two optional groups cover all three forms, and defaults in the destructuring turn a missing group into `0`. Temporal's `Duration.from` reads the full format.",
  },
] satisfies Exercise[];
