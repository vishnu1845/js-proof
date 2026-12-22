import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-name-sort',
    kind: 'fix',
    title: 'Fix the roster sort',
    level: 'easy',
    prompt:
      "`sortRoster(names)` should return a new array sorted alphabetically the way people expect, with upper and lower case mixed correctly and numbers in names in natural order (`'Team 2'` before `'Team 10'`). Use English rules. Fix it.",
    starter: `function sortRoster(names) {
  return names.sort();
}
`,
    solution: `function sortRoster(names) {
  return [...names].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
}
`,
    tests: `test('mixed case sorts alphabetically', () => {
  expect(sortRoster(['zoro', 'Luffy', 'ace', 'Nami'])).toEqual(['ace', 'Luffy', 'Nami', 'zoro']);
});
test('numbers sort naturally', () => {
  expect(sortRoster(['Team 10', 'Team 2', 'Team 1'])).toEqual(['Team 1', 'Team 2', 'Team 10']);
});
test('the original array is unchanged', () => {
  const names = ['b', 'a'];
  sortRoster(names);
  expect(names).toEqual(['b', 'a']);
});`,
    hints: [
      'Plain `sort()` compares code units, so capitals come first.',
      "Sort a copy with `(a, b) => a.localeCompare(b, 'en', { numeric: true })`.",
    ],
    explanation:
      '`localeCompare` follows English collation, which treats case as a small difference, and `numeric: true` compares the digit runs as numbers. Copying first keeps the caller\u2019s array intact.',
  },
  {
    id: 'same-name',
    kind: 'write',
    title: 'Same name, any case or accent',
    level: 'easy',
    prompt:
      "Write `sameName(a, b)` that returns `true` when two names are equal ignoring upper/lower case and accents: `sameName('Émile', 'emile')` is `true`. Use `localeCompare` with English rules.",
    starter: `function sameName(a, b) {
  return a === b;
}
`,
    solution: `function sameName(a, b) {
  return a.localeCompare(b, 'en', { sensitivity: 'base' }) === 0;
}
`,
    tests: `test('ignores case', () => {
  expect(sameName('Naruto', 'NARUTO')).toBe(true);
});
test('ignores accents', () => {
  expect(sameName('Émile', 'emile')).toBe(true);
  expect(sameName('Résumé', 'resume')).toBe(true);
});
test('different names', () => {
  expect(sameName('Sasuke', 'Sakura')).toBe(false);
});`,
    hints: [
      "`localeCompare` returns 0 for equal strings; the option `{ sensitivity: 'base' }` ignores case and accents.",
    ],
    explanation:
      "With `sensitivity: 'base'`, only the base letters matter, so `É`, `E` and `e` all compare as the same letter.",
  },
] satisfies Exercise[];
