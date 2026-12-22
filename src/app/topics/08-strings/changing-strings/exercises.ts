import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'format-time',
    kind: 'write',
    title: 'Format a countdown',
    level: 'easy',
    prompt:
      "Write `formatTime(totalSeconds)` that returns `'mm:ss'` with two digits each: `formatTime(65)` is `'01:05'`, `formatTime(600)` is `'10:00'`. Minutes can grow beyond 59 (`3600` → `'60:00'`).",
    starter: `function formatTime(totalSeconds) {
  return Math.floor(totalSeconds / 60) + ':' + (totalSeconds % 60);
}
`,
    solution: `function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return \`\${minutes}:\${seconds}\`;
}
`,
    tests: `test('pads both parts', () => {
  expect(formatTime(65)).toBe('01:05');
  expect(formatTime(0)).toBe('00:00');
});
test('whole minutes', () => {
  expect(formatTime(600)).toBe('10:00');
});
test('long countdowns', () => {
  expect(formatTime(3600)).toBe('60:00');
  expect(formatTime(5999)).toBe('99:59');
});`,
    hints: ["Convert each part to a string and use `padStart(2, '0')`."],
    explanation:
      "`padStart` only adds characters when the string is shorter than the target, so `'5'` becomes `'05'` and `'10'` stays as it is.",
  },
  {
    id: 'split-join-puzzle',
    kind: 'predict',
    title: 'split, replace and friends',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log('a,,b,'.split(','));
console.log('one two  three'.split(' ').length);
console.log(['x', 'y'].join(), [].join('-'), [null, undefined, 1].join('|'));
console.log(['banana'.replace('a', 'o'), 'banana'.replaceAll('a', 'o')]);
console.log(['42'.padStart(5, 'ab'), '12345'.padStart(3, '0'), '  hi  '.trimEnd().length]);`,
    solution: `// Consecutive and trailing separators give empty strings.
// Two spaces in a row give an empty piece: 4 parts.
// join defaults to ','; an empty array gives ''; null and undefined become ''.
// replace changes the first match only. padStart repeats the filler; long strings are unchanged.`,
    output: [
      "['a', '', 'b', '']",
      '4',
      'x,y  ||1',
      "['bonana', 'bonono']",
      "['aba42', '12345', 4]",
    ],
    hints: [
      'Every separator makes a cut, even at the end.',
      '`join` writes `null` and `undefined` as empty strings.',
      '`padStart` repeats (and cuts) the filler to reach the length.',
    ],
    explanation:
      "`split` cuts at each separator, so repeated or trailing ones create empty strings. `join` treats `null`/`undefined` as empty, and with an empty array returns `''` (printed as nothing between the spaces). `padStart` fills with as much of the pad string as needed.",
  },
] satisfies Exercise[];
