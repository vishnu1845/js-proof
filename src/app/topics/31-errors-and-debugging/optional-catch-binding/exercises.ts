import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'parse-json-safe',
    kind: 'write',
    title: 'A result, not an exception',
    level: 'easy',
    interview: true,
    prompt:
      'Write `parseJsonSafe(text)`. It never throws. It returns `{ ok: true, value }` when the text is valid JSON, and `{ ok: false, error }` with the error when it isn’t.',
    starter: `function parseJsonSafe(text) {
  return { ok: true, value: JSON.parse(text) };
}
`,
    solution: `function parseJsonSafe(text) {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch (error) {
    return { ok: false, error };
  }
}
`,
    tests: `test('valid JSON', () => {
  expect(parseJsonSafe('{"a":1}')).toEqual({ ok: true, value: { a: 1 } });
  expect(parseJsonSafe('null')).toEqual({ ok: true, value: null });
});
test('invalid JSON', () => {
  const result = parseJsonSafe('{a:1}');
  expect(result.ok).toBe(false);
  expect(result.error).toBeInstanceOf(SyntaxError);
});
test('never throws', () => {
  expect(parseJsonSafe(undefined).ok).toBe(false);
  expect(parseJsonSafe('').ok).toBe(false);
});`,
    hints: ['Here you **do** need the error, so use `catch (error)`.'],
    explanation:
      "Returning a result object means the caller can't forget the error case, and `null` stays a valid value. Many libraries, like Zod's `safeParse`, work this way.",
  },
] satisfies Exercise[];
