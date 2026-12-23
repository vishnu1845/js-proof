import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'intersect',
    kind: 'polyfill',
    title: 'Write intersect without Set methods',
    level: 'easy',
    interview: true,
    prompt:
      'Write `intersect(a, b)` for two arrays. Return an array with the values that are in both, each one only once, in the order of `a`. Don’t use `intersection`.',
    starter: `function intersect(a, b) {
  return a.filter((value) => b.includes(value));
}
`,
    solution: `function intersect(a, b) {
  const inB = new Set(b); // has() is fast, includes() reads the whole list
  return [...new Set(a)].filter((value) => inB.has(value));
}
`,
    tests: `test('values in both', () => {
  expect(intersect([1, 2, 3, 4], [2, 4, 6])).toEqual([2, 4]);
});
test('each value only once', () => {
  expect(intersect([1, 2, 2, 1], [2, 2])).toEqual([2]);
});
test('keeps the order of the first list', () => {
  expect(intersect(['c', 'a', 'b'], ['a', 'b', 'c'])).toEqual(['c', 'a', 'b']);
});
test('nothing in common', () => {
  expect(intersect([1], [2])).toEqual([]);
  expect(intersect([], [1])).toEqual([]);
});`,
    hints: [
      'The starter works, but a value that is twice in `a` comes out twice.',
      '`new Set(a)` removes the duplicates and keeps the order.',
      'Turn `b` into a `Set` once, before the loop.',
    ],
    explanation:
      'One `Set` removes the duplicates of `a`, the other one makes each check fast. So it takes O(n + m) steps, not O(n × m). Say that in the interview.',
  },
  {
    id: 'what-changed',
    kind: 'write',
    title: 'What changed?',
    level: 'easy',
    prompt:
      'Write `whatChanged(before, after)` for two arrays of tags. Return `{ added, removed, kept }`, each one a sorted array without duplicates. Try the ES2025 Set methods.',
    starter: `function whatChanged(before, after) {
  return { added: [], removed: [], kept: [] };
}
`,
    solution: `function whatChanged(before, after) {
  const old = new Set(before);
  const now = new Set(after);

  return {
    added: [...now.difference(old)].sort(),
    removed: [...old.difference(now)].sort(),
    kept: [...old.intersection(now)].sort(),
  };
}
`,
    tests: `test('added, removed and kept', () => {
  expect(whatChanged(['js', 'css'], ['js', 'html'])).toEqual({ added: ['html'], removed: ['css'], kept: ['js'] });
});
test('sorted and without duplicates', () => {
  expect(whatChanged([], ['b', 'a', 'b'])).toEqual({ added: ['a', 'b'], removed: [], kept: [] });
});
test('nothing changed', () => {
  expect(whatChanged(['b', 'a'], ['a', 'b'])).toEqual({ added: [], removed: [], kept: ['a', 'b'] });
});`,
    hints: [
      'Make a `Set` from each array first.',
      'Added = in `after`, but not in `before`. Which method is that, and in which direction?',
      '`kept` is what both have.',
    ],
    explanation:
      '`difference` in one direction gives what is new, in the other direction what is gone. `intersection` gives the rest.',
  },
] satisfies Exercise[];
