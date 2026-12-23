import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'parse-log',
    kind: 'write',
    title: 'Read a log line',
    level: 'medium',
    interview: true,
    prompt:
      'Write `parseLog(line)` for lines like `[ERROR] 2026-12-23 cart.js:42 - Item not found`. Return `{ level, date, file, line, message }` with `line` as a number, or `null` if the line looks different. Use named groups.',
    starter: `function parseLog(line) {
  const parts = line.split(' ');
  return { level: parts[0], date: parts[1] };
}
`,
    solution: `const LOG =
  /^\\[(?<level>[A-Z]+)\\] (?<date>\\d{4}-\\d{2}-\\d{2}) (?<file>[^:\\s]+):(?<line>\\d+) - (?<message>.+)$/;

function parseLog(line) {
  const groups = LOG.exec(line)?.groups;
  return groups ? { ...groups, line: Number(groups.line) } : null;
}
`,
    tests: `test('reads all parts', () => {
  expect(parseLog('[ERROR] 2026-12-23 cart.js:42 - Item not found')).toEqual({
    level: 'ERROR', date: '2026-12-23', file: 'cart.js', line: 42, message: 'Item not found',
  });
});
test('a message with special signs', () => {
  expect(parseLog('[WARN] 2026-01-01 a/b.ts:7 - x - y: [z]').message).toBe('x - y: [z]');
});
test('other lines', () => {
  expect(parseLog('hello')).toBe(null);
  expect(parseLog('[error] 2026-12-23 cart.js:42 - x')).toBe(null);
});`,
    hints: [
      'Build it part by part. The `[` and `]` need a backslash.',
      'The file name: everything except `:` and spaces.',
      '`exec` may give `null`. `?.groups` helps.',
    ],
    explanation:
      'With names, the pattern explains itself, and the result object is almost finished. Only the number has to be converted.',
  },
] satisfies Exercise[];
