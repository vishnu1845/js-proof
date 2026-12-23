import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'is-valid-email',
    kind: 'write',
    title: 'A simple, honest email check',
    level: 'medium',
    interview: true,
    prompt:
      'Write `isValidEmail(text)`: some characters that are not spaces or `@`, then one `@`, then a domain with at least one dot in the middle. At most 254 characters. It must be fast also for bad texts.',
    starter: `function isValidEmail(text) {
  return /^([a-z0-9]+\\.?)+@([a-z0-9]+\\.?)+$/i.test(text);
}
`,
    solution: `function isValidEmail(text) {
  return text.length <= 254 && /^[^\\s@]+@[^\\s@.]+(?:\\.[^\\s@.]+)+$/.test(text);
}
`,
    tests: `test('good ones', () => {
  for (const text of ['naruto@konoha.jp', 'monkey.d.luffy+news@sea.co.jp', 'zoë@café.fr']) {
    expect(isValidEmail(text)).toBe(true);
  }
});
test('bad ones', () => {
  for (const text of ['', 'naruto', '@konoha.jp', 'naruto@', 'naruto@konoha', 'a b@c.de', 'a@b@c.de', 'a@.de', 'a@b..de']) {
    expect(isValidEmail(text)).toBe(false);
  }
});
test('too long', () => {
  expect(isValidEmail('a'.repeat(250) + '@b.de')).toBe(false);
});`,
    hints: [
      '`[^\\s@]+` means: anything except a space or `@`.',
      'The domain: a part without dots, then at least once "a dot and a part without dots".',
      'In the starter two quantifiers sit inside each other. Avoid that.',
    ],
    explanation:
      "The parts can't overlap, because the `@` and the dots separate them. So there is only one way to match, and it's always fast. If the address really exists, only a mail can tell you.",
  },
] satisfies Exercise[];
