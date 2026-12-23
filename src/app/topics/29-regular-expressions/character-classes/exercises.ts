import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'clean-username',
    kind: 'write',
    title: 'Clean a user name',
    level: 'medium',
    prompt:
      'Write `cleanName(text)`. Keep letters of all languages (and their marks), digits, `-` and `_`. Replace every group of other characters by **one** `-`, and remove `-` at the start and the end.',
    starter: `function cleanName(text) {
  return text.replace(/\\W/g, '-');
}
`,
    solution: `function cleanName(text) {
  return text
    .replace(/[^\\p{L}\\p{M}\\p{N}_\\-]+/gv, '-')
    .replace(/^-+|-+$/g, '');
}
`,
    tests: `test('spaces and signs', () => {
  expect(cleanName('Monkey D. Luffy!')).toBe('Monkey-D-Luffy');
});
test('letters of other languages stay', () => {
  expect(cleanName('Zoë Müller')).toBe('Zoë-Müller');
  expect(cleanName('नारुतो 7')).toBe('नारुतो-7');
});
test('nothing at the edges', () => {
  expect(cleanName('  --Goku_9 ')).toBe('Goku_9');
  expect(cleanName('!!!')).toBe('');
});`,
    hints: [
      '`[^…]` means "everything except these".',
      '`\\p{L}`, `\\p{M}` and `\\p{N}` need the flag `u` or `v`.',
      '`+` after the class takes the whole group at once.',
    ],
    explanation:
      '`\\W` would throw away `ë` and `ü`. With Unicode properties the same line works for every language.',
  },
] satisfies Exercise[];
