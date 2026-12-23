import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'time-ago',
    kind: 'write',
    title: 'timeAgo',
    level: 'medium',
    interview: true,
    prompt:
      "Write `timeAgo(date, now)`. Use `Intl.RelativeTimeFormat('en', { numeric: 'auto' })` and the biggest unit that fits: day, hour, minute or second. `90` minutes ago gives `'1 hour ago'` (cut off, don’t round).",
    starter: `function timeAgo(date, now = new Date()) {
  const seconds = Math.round((now - date) / 1000);
  return \`\${seconds} seconds ago\`;
}
`,
    solution: `const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
const UNITS = [
  ['day', 86400],
  ['hour', 3600],
  ['minute', 60],
  ['second', 1],
];

function timeAgo(date, now = new Date()) {
  const seconds = (date - now) / 1000; // negative: in the past
  const [unit, size] = UNITS.find(([, size]) => Math.abs(seconds) >= size) ?? UNITS.at(-1);
  return rtf.format(Math.trunc(seconds / size), unit);
}
`,
    tests: `const now = new Date('2026-12-23T12:00:00Z');
const ago = (seconds) => timeAgo(new Date(now - seconds * 1000), now);
test('the past', () => {
  expect(ago(30)).toBe('30 seconds ago');
  expect(ago(60 * 5)).toBe('5 minutes ago');
  expect(ago(60 * 90)).toBe('1 hour ago');
  expect(ago(86400 * 3)).toBe('3 days ago');
});
test('special words', () => {
  expect(ago(86400)).toBe('yesterday');
  expect(ago(0)).toBe('now');
});
test('the future', () => {
  expect(ago(-60 * 10)).toBe('in 10 minutes');
  expect(ago(-86400)).toBe('tomorrow');
});`,
    hints: [
      'A list of units with their seconds, from big to small. Take the first one that fits.',
      '`date - now` is negative for the past, just as the formatter wants it.',
      '`Math.trunc` cuts towards zero.',
    ],
    explanation:
      '`find` picks the biggest unit that fits, and the formatter makes the words, in any language. The `now` parameter makes the function testable.',
  },
] satisfies Exercise[];
