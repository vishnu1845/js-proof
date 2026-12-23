import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'safe-slug',
    kind: 'fix',
    title: 'A pattern with a hole',
    level: 'medium',
    prompt:
      '`isUsername(text)` should accept 3–20 characters: letters and digits, and single dots between them (`monkey.d.luffy`). For normal names it works, but an attacker can freeze it. Rewrite it so that it’s always fast and gives the same answers.',
    starter: `function isUsername(text) {
  return /^([a-z0-9]+\\.?)+[a-z0-9]$/i.test(text) && text.length >= 3 && text.length <= 20;
}
`,
    solution: `function isUsername(text) {
  return text.length >= 3 && text.length <= 20 && /^[a-z0-9]+(?:\\.[a-z0-9]+)*$/i.test(text);
}
`,
    tests: `test('good names', () => {
  for (const name of ['nami', 'monkey.d.luffy', 'a.b', 'Goku9001']) expect(isUsername(name)).toBe(true);
});
test('bad names', () => {
  for (const name of ['', 'ab', '.nami', 'nami.', 'na..mi', 'na mi', 'a'.repeat(21)]) expect(isUsername(name)).toBe(false);
});
test('looks at the length before the pattern', () => {
  let tested = 0;
  const real = RegExp.prototype.test;
  RegExp.prototype.test = function (text) { tested = Math.max(tested, text.length); return real.call(this, text); };
  try { isUsername('a.'.repeat(12) + '!'); } finally { RegExp.prototype.test = real; }
  expect(tested < 21).toBe(true);
});`,
    hints: [
      'Which check is cheap? Do that one first.',
      "Each part after the first must start with a dot. Then there's only one way to match.",
    ],
    explanation:
      'Two walls: the length check runs first, and the pattern itself is linear. In the old one, `aaaa` could be split in many ways.',
  },
] satisfies Exercise[];
