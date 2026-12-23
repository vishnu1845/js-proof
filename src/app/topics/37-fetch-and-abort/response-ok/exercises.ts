import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'get-json',
    kind: 'write',
    title: 'Write getJson',
    level: 'medium',
    interview: true,
    prompt:
      'Write `getJson(url, fetchFn)`. Call `fetchFn(url)`. If `ok`, return the parsed JSON, or `null` for status 204. If not, throw an `Error` with the `message` from the JSON body, or `HTTP <status>` if the body has no message or isn’t JSON. The error also gets a `status`.',
    starter: `async function getJson(url, fetchFn = fetch) {
  const response = await fetchFn(url);
  return response.json();
}
`,
    solution: `async function getJson(url, fetchFn = fetch) {
  const response = await fetchFn(url);
  if (response.status === 204) return null;
  if (response.ok) return response.json();

  const body = await response.json().catch(() => null); // maybe it is no JSON
  const error = new Error(body?.message ?? \`HTTP \${response.status}\`);
  error.status = response.status;
  throw error;
}
`,
    tests: `const answer = (body, status = 200) => async () => new Response(body, { status });
const errorOf = (promise) => promise.then(() => null, (e) => e);
test('good answers', async () => {
  expect(await getJson('/x', answer('{"id":1}'))).toEqual({ id: 1 });
  expect(await getJson('/x', answer(null, 204))).toBe(null);
});
test('uses the message of the server', async () => {
  const error = await errorOf(getJson('/x', answer('{"message":"Email is taken"}', 409)));
  expect(error).toBeInstanceOf(Error);
  expect(error.message).toBe('Email is taken');
  expect(error.status).toBe(409);
});
test('error pages that are not JSON', async () => {
  const error = await errorOf(getJson('/x', answer('<h1>Oops</h1>', 500)));
  expect(error.message).toBe('HTTP 500');
  expect(error.status).toBe(500);
});`,
    hints: [
      'Check 204 first: it has no body.',
      'For the error body: `response.json().catch(() => null)`.',
      '`body?.message ?? …` covers "no body" and "no message".',
    ],
    explanation:
      'This is a helper that you really need in every project. The small `catch` matters: when the server is broken, the error page is often HTML, and then the original status must not get lost.',
  },
] satisfies Exercise[];
