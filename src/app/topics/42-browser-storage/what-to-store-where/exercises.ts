import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'choose-storage',
    kind: 'write',
    title: 'Where does it go?',
    level: 'easy',
    interview: true,
    prompt:
      "Write `whereToStore({ secret, server, size, tabOnly })`. The first rule that fits wins: secret → `'httponly-cookie'`, needed by the server → `'cookie'`, `size` above 5,000,000 bytes → `'indexeddb'`, only for this tab → `'sessionStorage'`, otherwise → `'localStorage'`. Missing values count as `false` or `0`.",
    starter: `function whereToStore(item) {
  return 'localStorage';
}
`,
    solution: `function whereToStore({ secret = false, server = false, size = 0, tabOnly = false } = {}) {
  if (secret) return 'httponly-cookie';
  if (server) return 'cookie';
  if (size > 5_000_000) return 'indexeddb';
  if (tabOnly) return 'sessionStorage';
  return 'localStorage';
}
`,
    tests: `test('secrets first', () => {
  expect(whereToStore({ secret: true, tabOnly: true })).toBe('httponly-cookie');
});
test('the other rules in order', () => {
  expect(whereToStore({ server: true, size: 100 })).toBe('cookie');
  expect(whereToStore({ size: 80_000_000, tabOnly: true })).toBe('indexeddb');
  expect(whereToStore({ tabOnly: true })).toBe('sessionStorage');
});
test('the default', () => {
  expect(whereToStore({})).toBe('localStorage');
  expect(whereToStore()).toBe('localStorage');
});`,
    hints: [
      'One `if` with `return` per rule, in the given order.',
      'Default values in the parameter keep the code short.',
    ],
    explanation:
      "The order is the important part: safety comes before size and comfort. If you can say these five lines in an interview, you've answered the storage question.",
  },
] satisfies Exercise[];
