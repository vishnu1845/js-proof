import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'same-day',
    kind: 'write',
    title: 'Is it the same day there?',
    level: 'medium',
    prompt:
      'Write `isSameDay(a, b, timeZone)`. It’s `true` when both dates are on the same calendar day in this time zone.',
    starter: `function isSameDay(a, b, timeZone) {
  return a.getDate() === b.getDate();
}
`,
    solution: `function isSameDay(a, b, timeZone) {
  const format = new Intl.DateTimeFormat('en-GB', { timeZone, dateStyle: 'short' });
  return format.format(a) === format.format(b);
}
`,
    tests: `const a = new Date('2026-12-24T17:00:00Z');
const b = new Date('2026-12-24T20:00:00Z');
test('depends on the zone', () => {
  expect(isSameDay(a, b, 'UTC')).toBe(true);
  expect(isSameDay(a, b, 'Asia/Kolkata')).toBe(false);
  expect(isSameDay(a, b, 'America/New_York')).toBe(true);
});
test('the same day number in another month', () => {
  expect(isSameDay(new Date('2026-01-05T12:00:00Z'), new Date('2026-02-05T12:00:00Z'), 'UTC')).toBe(false);
});`,
    hints: [
      '`Intl.DateTimeFormat` can show a date in any zone.',
      'Same text for day, month and year = same day.',
    ],
    explanation:
      'You let `Intl` do the hard part and compare the results. 17:00 and 20:00 UTC are 22:30 and 1:30 in India, so there the day has changed.',
  },
] satisfies Exercise[];
