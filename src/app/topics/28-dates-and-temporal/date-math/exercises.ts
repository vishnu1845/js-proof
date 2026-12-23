import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'days-between',
    kind: 'write',
    title: 'Days between',
    level: 'easy',
    interview: true,
    prompt:
      "Write `daysBetween(a, b)` for two texts like `'2026-12-23'`. Return the number of days from `a` to `b`, negative if `b` is earlier.",
    starter: `function daysBetween(a, b) {
  return new Date(b) - new Date(a);
}
`,
    solution: `function daysBetween(a, b) {
  const DAY = 24 * 60 * 60 * 1000;
  return Math.round((new Date(b) - new Date(a)) / DAY);
}
`,
    tests: `test('simple cases', () => {
  expect(daysBetween('2026-12-23', '2027-01-01')).toBe(9);
  expect(daysBetween('2026-12-23', '2026-12-23')).toBe(0);
});
test('backwards', () => {
  expect(daysBetween('2027-01-01', '2026-12-31')).toBe(-1);
});
test('a leap year and a whole year', () => {
  expect(daysBetween('2028-02-28', '2028-03-01')).toBe(2);
  expect(daysBetween('2026-01-01', '2027-01-01')).toBe(365);
});`,
    hints: ['How many milliseconds does a day have?'],
    explanation:
      'Texts with only a date are read as UTC, and UTC has no clock changes. So every day has exactly 24 hours here.',
  },
  {
    id: 'add-months',
    kind: 'write',
    title: 'One month later',
    level: 'medium',
    prompt:
      'Write `addMonths(date, n)` in UTC. It returns a new date. If the day doesn’t exist in the new month, use the last day of that month: 31 January + 1 month = 28 February.',
    starter: `function addMonths(date, n) {
  const copy = new Date(date);
  copy.setUTCMonth(copy.getUTCMonth() + n);
  return copy;
}
`,
    solution: `function addMonths(date, n) {
  const copy = new Date(date);
  const day = copy.getUTCDate();
  copy.setUTCMonth(copy.getUTCMonth() + n);

  // The day rolled over into the next month: go back to the last day before it
  if (copy.getUTCDate() !== day) copy.setUTCDate(0);
  return copy;
}
`,
    tests: `const add = (text, n) => addMonths(new Date(\`\${text}T08:00:00Z\`), n).toISOString();
test('normal days', () => {
  expect(add('2026-01-15', 1)).toBe('2026-02-15T08:00:00.000Z');
  expect(add('2026-11-15', 3)).toBe('2027-02-15T08:00:00.000Z');
});
test('the last day of the month', () => {
  expect(add('2026-01-31', 1)).toBe('2026-02-28T08:00:00.000Z');
  expect(add('2028-01-31', 1)).toBe('2028-02-29T08:00:00.000Z');
  expect(add('2026-03-31', -1)).toBe('2026-02-28T08:00:00.000Z');
});
test('does not change the input', () => {
  const date = new Date('2026-01-31T00:00:00Z');
  addMonths(date, 1);
  expect(date.toISOString().slice(0, 10)).toBe('2026-01-31');
});`,
    hints: [
      'Remember the day before you change the month.',
      'Is the day different afterwards? Then it rolled over.',
      '`setUTCDate(0)` is the last day of the month before.',
    ],
    explanation:
      'Comparing the day before and after shows the overflow, and day 0 takes you back to the right month. Temporal does exactly this for you.',
  },
] satisfies Exercise[];
