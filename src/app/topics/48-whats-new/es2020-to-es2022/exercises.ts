import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'read-settings',
    kind: 'write',
    title: 'Short and safe',
    level: 'easy',
    interview: true,
    prompt:
      "Write `readSettings(user)`. Return `{ volume, theme, lastLogin }` from `user.settings.volume` (default 50, but 0 is valid), `user.settings.theme` (default `'light'`), and the **last** entry of the array `user.logins` (or `null`). Every part of `user`, and `user` itself, can be missing.",
    starter: `function readSettings(user) {
  return {
    volume: user.settings.volume || 50,
    theme: user.settings.theme || 'light',
    lastLogin: user.logins[user.logins.length - 1],
  };
}
`,
    solution: `function readSettings(user) {
  return {
    volume: user?.settings?.volume ?? 50,
    theme: user?.settings?.theme ?? 'light',
    lastLogin: user?.logins?.at(-1) ?? null,
  };
}
`,
    tests: `test('everything there', () => {
  const user = { settings: { volume: 80, theme: 'dark' }, logins: ['Mon', 'Tue'] };
  expect(readSettings(user)).toEqual({ volume: 80, theme: 'dark', lastLogin: 'Tue' });
});
test('0 is a valid volume', () => {
  expect(readSettings({ settings: { volume: 0 } }).volume).toBe(0);
});
test('missing parts', () => {
  const empty = { volume: 50, theme: 'light', lastLogin: null };
  expect(readSettings({})).toEqual(empty);
  expect(readSettings(undefined)).toEqual(empty);
  expect(readSettings({ logins: [] })).toEqual(empty);
});`,
    hints: ['`?.` before each part that can be missing.', '`??` for the default, so that 0 stays.'],
    explanation:
      'Three operators from three years: `?.`, `??` and `at()`. Before, you needed three lines with `&&` for each value.',
  },
] satisfies Exercise[];
