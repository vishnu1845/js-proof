import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'csp-check',
    kind: 'write',
    title: 'Is this script allowed?',
    level: 'medium',
    prompt:
      "Write `isAllowed(policy, kind, url, self)`. `policy` is the CSP text, `kind` is like `'script-src'`, `self` is your own origin. Use the rule for `kind`, or `default-src` if there’s none. No rule at all: allowed. Sources: `'none'`, `'self'`, `*` (all), or an origin like `https://cdn.dev`.",
    starter: `function isAllowed(policy, kind, url, self) {
  return policy.includes(new URL(url).origin);
}
`,
    solution: `function isAllowed(policy, kind, url, self) {
  const rules = new Map(
    policy.split(';').map((rule) => {
      const [name, ...sources] = rule.trim().split(/\\s+/);
      return [name, sources];
    }),
  );
  const sources = rules.get(kind) ?? rules.get('default-src');
  if (sources === undefined) return true;

  const { origin } = new URL(url);
  return sources.some((source) => {
    if (source === '*') return true;
    if (source === "'self'") return origin === self;
    return source === origin;
  });
}
`,
    tests: `const self = 'https://my.dev';
const policy = "default-src 'self'; script-src 'self' https://cdn.dev; object-src 'none'; img-src *";
test('own rule', () => {
  expect(isAllowed(policy, 'script-src', 'https://cdn.dev/a.js', self)).toBe(true);
  expect(isAllowed(policy, 'script-src', 'https://my.dev/a.js', self)).toBe(true);
  expect(isAllowed(policy, 'script-src', 'https://evil.dev/a.js', self)).toBe(false);
});
test('default-src as fallback', () => {
  expect(isAllowed(policy, 'font-src', 'https://my.dev/a.woff2', self)).toBe(true);
  expect(isAllowed(policy, 'font-src', 'https://cdn.dev/a.woff2', self)).toBe(false);
});
test('none, star and no rule', () => {
  expect(isAllowed(policy, 'object-src', 'https://my.dev/x', self)).toBe(false);
  expect(isAllowed(policy, 'img-src', 'https://any.dev/x.png', self)).toBe(true);
  expect(isAllowed("script-src 'self'", 'img-src', 'https://any.dev/x.png', self)).toBe(true);
});`,
    hints: [
      'Take the policy apart first: `;` between the rules, spaces between the sources.',
      "`'none'` needs no special line: it's never equal to an origin.",
    ],
    explanation:
      'The browser does this for every file it loads. Now you can read a CSP error in the console: which rule, and which source is missing.',
  },
] satisfies Exercise[];
