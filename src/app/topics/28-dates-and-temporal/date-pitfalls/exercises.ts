import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-months',
    kind: 'fix',
    title: 'One month off',
    level: 'easy',
    interview: true,
    prompt:
      "`formatDate(date)` should give texts like `'05.03.2026'` for 5 March 2026 (in UTC), always with two digits. Fix it.",
    starter: `function formatDate(date) {
  const day = date.getUTCDay();
  const month = date.getUTCMonth();
  return \`\${day}.\${month}.\${date.getUTCFullYear()}\`;
}
`,
    solution: `function formatDate(date) {
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  return \`\${day}.\${month}.\${date.getUTCFullYear()}\`;
}
`,
    tests: `test('day and month', () => {
  expect(formatDate(new Date('2026-03-05T00:00:00Z'))).toBe('05.03.2026');
});
test('January and December', () => {
  expect(formatDate(new Date('2026-01-31T00:00:00Z'))).toBe('31.01.2026');
  expect(formatDate(new Date('2026-12-25T23:59:00Z'))).toBe('25.12.2026');
});`,
    hints: [
      '`getDay` is the weekday. Which method gives the day of the month?',
      'Months start at 0.',
      "`padStart(2, '0')` on a text.",
    ],
    explanation:
      'Two traps in two lines: `getDay` against `getDate`, and the month from 0. In real apps let `Intl.DateTimeFormat` do this.',
  },
] satisfies Exercise[];
