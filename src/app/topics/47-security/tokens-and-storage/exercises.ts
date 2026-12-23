import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'token-expired',
    kind: 'write',
    title: 'Is the token still valid?',
    level: 'medium',
    interview: true,
    prompt:
      'Write `isExpired(token, now = Date.now())` for a JWT. `now` is in milliseconds, `exp` in the token in **seconds**. Treat a token as expired 30 seconds before the end. Broken tokens, and tokens without `exp`, count as expired. The parts are Base64url (`-` and `_` instead of `+` and `/`).',
    starter: `function isExpired(token, now = Date.now()) {
  const payload = JSON.parse(atob(token.split('.')[1]));
  return payload.exp < now;
}
`,
    solution: `function isExpired(token, now = Date.now()) {
  try {
    const part = token.split('.')[1].replaceAll('-', '+').replaceAll('_', '/');
    const { exp } = JSON.parse(atob(part));
    return typeof exp !== 'number' || now >= (exp - 30) * 1000;
  } catch {
    return true;
  }
}
`,
    tests: `const encode = (value) => btoa(JSON.stringify(value)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
const token = (payload) => \`\${encode({ alg: 'HS256' })}.\${encode(payload)}.sig\`;
test('valid and expired', () => {
  expect(isExpired(token({ exp: 1000 }), 900_000)).toBe(false);
  expect(isExpired(token({ exp: 1000 }), 1_000_000)).toBe(true);
});
test('30 seconds early', () => {
  expect(isExpired(token({ exp: 1000 }), 969_999)).toBe(false);
  expect(isExpired(token({ exp: 1000 }), 970_000)).toBe(true);
});
test('Base64url signs', () => {
  expect(isExpired(token({ exp: 1000, name: '???>>>~~~' }), 1)).toBe(false);
});
test('broken tokens', () => {
  for (const bad of ['', 'abc', 'a.b.c', undefined, token({ name: 'Nami' })]) expect(isExpired(bad, 1)).toBe(true);
});`,
    hints: [
      'Seconds or milliseconds? Bring both to the same unit.',
      "`atob` doesn't know `-` and `_`.",
      'Put it all into a `try`, and return `true` in the `catch`.',
    ],
    explanation:
      'The 30 seconds help against small differences between clocks, and the request still arrives in time. But this only avoids useless requests: the real check is always on the server.',
  },
] satisfies Exercise[];
