import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'http-error',
    kind: 'write',
    title: 'HttpError with a helper',
    level: 'medium',
    interview: true,
    prompt:
      "Write a class `HttpError` with `status`, a `name` of `'HttpError'`, the message `HTTP <status>`, and a getter `isClientError` that is `true` for 400–499. Then write `check(response)`: it returns the response if `response.ok`, or throws an `HttpError`.",
    starter: `class HttpError {
  constructor(status) {
    this.status = status;
  }
}

function check(response) {
  return response;
}
`,
    solution: `class HttpError extends Error {
  constructor(status) {
    super(\`HTTP \${status}\`);
    this.name = 'HttpError';
    this.status = status;
  }

  get isClientError() {
    return this.status >= 400 && this.status < 500;
  }
}

function check(response) {
  if (!response.ok) throw new HttpError(response.status);
  return response;
}
`,
    tests: `const caught = (response) => { try { check(response); } catch (e) { return e; } };
test('is a real Error', () => {
  const error = new HttpError(404);
  expect(error).toBeInstanceOf(Error);
  expect(String(error)).toBe('HttpError: HTTP 404');
  expect(error.status).toBe(404);
});
test('knows client errors', () => {
  expect(new HttpError(404).isClientError).toBe(true);
  expect(new HttpError(500).isClientError).toBe(false);
});
test('check', () => {
  const good = { ok: true, status: 200 };
  expect(check(good)).toBe(good);
  expect(caught({ ok: false, status: 503 })).toBeInstanceOf(HttpError);
  expect(caught({ ok: false, status: 503 }).status).toBe(503);
});`,
    hints: [
      '`extends Error` and `super(...)` before you use `this`.',
      '`String(error)` is `name: message`.',
    ],
    explanation:
      "This is a class you'll really use with `fetch`, because `fetch` doesn't throw for 404 or 500. The status in a field lets the caller decide what to do.",
  },
] satisfies Exercise[];
