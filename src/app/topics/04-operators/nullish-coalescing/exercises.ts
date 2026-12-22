import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'nullish-vs-or',
    kind: 'predict',
    title: '?? vs ||',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `console.log([0 ?? 'a', 0 || 'a', '' ?? 'b', '' || 'b']);
console.log([null ?? 'c', undefined ?? 'd', false ?? 'e', NaN ?? 'f']);
console.log([null ?? undefined ?? 'g', (0 || null) ?? 'h']);`,
    solution: `// ?? keeps 0 and '' ; || replaces them.
// null and undefined fall back; false and NaN are kept.
// null ?? undefined is undefined, then ?? 'g' gives 'g'. (0 || null) is null, then ?? gives 'h'.`,
    output: ["[0, 'a', '', 'b']", "['c', 'd', false, NaN]", "['g', 'h']"],
    hints: ['`??` only replaces `null` and `undefined`.', '`||` replaces every falsy value.'],
    explanation:
      '`??` checks for "missing" (`null`/`undefined`), so `0`, `\'\'`, `false` and `NaN` pass through. `||` checks for falsy, so it replaces all of them.',
  },
  {
    id: 'fix-volume-default',
    kind: 'fix',
    title: 'Fix the volume that won\u2019t go to 0',
    level: 'easy',
    prompt:
      "`readSettings(saved)` fills in defaults: volume 50, muted false, name 'Player'. But a saved volume of `0` comes back as 50, and an empty name comes back as 'Player'. Fix it so only missing (`null` or `undefined`) values get defaults.",
    starter: `function readSettings(saved) {
  return {
    volume: saved.volume || 50,
    muted: saved.muted || false,
    name: saved.name || 'Player',
  };
}
`,
    solution: `function readSettings(saved) {
  return {
    volume: saved.volume ?? 50, // ?? keeps 0
    muted: saved.muted ?? false,
    name: saved.name ?? 'Player', // and keeps ''
  };
}
`,
    tests: `test('keeps a volume of 0', () => {
  expect(readSettings({ volume: 0 }).volume).toBe(0);
});
test('keeps an empty name', () => {
  expect(readSettings({ name: '' }).name).toBe('');
});
test('keeps muted true and false', () => {
  expect(readSettings({ muted: true }).muted).toBe(true);
  expect(readSettings({ muted: false }).muted).toBe(false);
});
test('fills in missing values', () => {
  expect(readSettings({})).toEqual({ volume: 50, muted: false, name: 'Player' });
  expect(readSettings({ volume: null, name: undefined })).toEqual({
    volume: 50,
    muted: false,
    name: 'Player',
  });
});`,
    hints: [
      '`||` treats `0` and `\'\'` as "missing". Which operator only treats `null` and `undefined` that way?',
    ],
    explanation:
      '`??` falls back only for `null` and `undefined`, so a deliberate `0` volume or empty name is kept. This is the most common reason to prefer `??` over `||`.',
  },
] satisfies Exercise[];
