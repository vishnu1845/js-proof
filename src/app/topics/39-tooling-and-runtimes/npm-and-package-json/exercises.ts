import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'semver-compare',
    kind: 'write',
    title: 'Compare versions',
    level: 'medium',
    interview: true,
    prompt:
      "Write `compareVersions(a, b)`: return a negative number, 0 or a positive number, so that it works with `sort`. And `updateType(from, to)`: return `'major'`, `'minor'`, `'patch'`, or `null` if `to` isn’t newer.",
    starter: `function compareVersions(a, b) {
  return a < b ? -1 : 1;
}

function updateType(from, to) {
  return from === to ? null : 'patch';
}
`,
    solution: `const parse = (version) => version.split('.').map(Number);

function compareVersions(a, b) {
  const [left, right] = [parse(a), parse(b)];
  const i = left.findIndex((n, place) => n !== right[place]);
  return i === -1 ? 0 : left[i] - right[i];
}

function updateType(from, to) {
  if (compareVersions(from, to) >= 0) return null;
  const [left, right] = [parse(from), parse(to)];
  if (left[0] !== right[0]) return 'major';
  return left[1] === right[1] ? 'patch' : 'minor';
}
`,
    tests: `test('sorts as numbers, not as text', () => {
  expect(['1.10.0', '1.2.0', '1.2.10', '1.2.9'].sort(compareVersions)).toEqual(['1.2.0', '1.2.9', '1.2.10', '1.10.0']);
  expect(compareVersions('2.0.0', '2.0.0')).toBe(0);
});
test('kind of update', () => {
  expect(updateType('1.9.9', '2.0.0')).toBe('major');
  expect(updateType('1.2.3', '1.3.0')).toBe('minor');
  expect(updateType('1.2.3', '1.2.4')).toBe('patch');
});
test('not newer', () => {
  expect(updateType('1.2.3', '1.2.3')).toBe(null);
  expect(updateType('2.0.0', '1.9.0')).toBe(null);
});`,
    hints: [
      "As text, `'10'` comes before `'9'`. Make numbers first.",
      'Find the first place where the two are different. Only that one counts.',
    ],
    explanation:
      'Comparing versions as text is a real bug that has broken many programs, when version 10 came after version 9.',
  },
] satisfies Exercise[];
