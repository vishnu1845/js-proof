import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-global-test',
    kind: 'fix',
    title: 'True, false, true',
    level: 'easy',
    interview: true,
    prompt:
      '`countValid(codes)` should count the codes that look like `AB12`. It misses some of them. Find out why and fix it.',
    starter: `const CODE = /^[A-Z]{2}\\d{2}$/g;

function countValid(codes) {
  return codes.filter((code) => CODE.test(code)).length;
}
`,
    solution: `const CODE = /^[A-Z]{2}\\d{2}$/;

function countValid(codes) {
  return codes.filter((code) => CODE.test(code)).length;
}
`,
    tests: `test('counts all valid codes', () => {
  expect(countValid(['AB12', 'CD34', 'EF56'])).toBe(3);
});
test('ignores the others', () => {
  expect(countValid(['AB12', 'ab12', 'AB123', ''])).toBe(1);
});
test('works a second time', () => {
  expect(countValid(['AB12'])).toBe(1);
  expect(countValid(['AB12'])).toBe(1);
});`,
    hints: ['What does the `g` flag do between two calls of `test`?'],
    explanation:
      'With `g`, the regex remembers `lastIndex`. After a match, the next `test` starts at the end of the text and fails. Without `g` it always starts at 0.',
  },
] satisfies Exercise[];
