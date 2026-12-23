import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'needs-preflight',
    kind: 'write',
    title: 'Preflight or not?',
    level: 'medium',
    prompt:
      "Write `needsPreflight({ method = 'GET', headers = {} })`. A cross-origin request is **simple** (no preflight) if the method is `GET`, `HEAD` or `POST`, and it has only the headers `Accept`, `Accept-Language`, `Content-Language` or `Content-Type`, and the `Content-Type` is `text/plain`, `multipart/form-data` or `application/x-www-form-urlencoded`. Header names ignore big and small letters.",
    starter: `function needsPreflight({ method = 'GET', headers = {} }) {
  return method !== 'GET';
}
`,
    solution: `const METHODS = ['GET', 'HEAD', 'POST'];
const HEADERS = ['accept', 'accept-language', 'content-language', 'content-type'];
const TYPES = ['text/plain', 'multipart/form-data', 'application/x-www-form-urlencoded'];

function needsPreflight({ method = 'GET', headers = {} }) {
  if (!METHODS.includes(method)) return true;

  return Object.entries(headers).some(([name, value]) => {
    const key = name.toLowerCase();
    if (!HEADERS.includes(key)) return true;
    return key === 'content-type' && !TYPES.includes(value.split(';')[0].trim().toLowerCase());
  });
}
`,
    tests: `test('simple requests', () => {
  expect(needsPreflight({})).toBe(false);
  expect(needsPreflight({ method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' } })).toBe(false);
  expect(needsPreflight({ headers: { Accept: 'application/json' } })).toBe(false);
});
test('other methods', () => {
  expect(needsPreflight({ method: 'PUT' })).toBe(true);
  expect(needsPreflight({ method: 'DELETE' })).toBe(true);
});
test('JSON and own headers', () => {
  expect(needsPreflight({ method: 'POST', headers: { 'content-type': 'application/json' } })).toBe(true);
  expect(needsPreflight({ headers: { Authorization: 'Bearer x' } })).toBe(true);
});`,
    hints: [
      'Check the method first, then every header.',
      '`Content-Type` can have extras behind a `;`.',
    ],
    explanation:
      'The rule behind it: everything that an old HTML form could already send needs no question. JSON is new in that sense, so nearly every API call from another origin starts with an `OPTIONS` request.',
  },
] satisfies Exercise[];
