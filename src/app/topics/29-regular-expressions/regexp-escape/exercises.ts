import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'highlight',
    kind: 'write',
    title: 'Highlight a search word',
    level: 'medium',
    prompt:
      'Write `highlight(text, search)`. Put `<mark>…</mark>` around every place where `search` appears, ignoring big and small letters. An empty search returns the text unchanged. Don’t use `RegExp.escape`: write the escaping yourself.',
    starter: `function highlight(text, search) {
  return text.replace(new RegExp(search, 'gi'), \`<mark>\${search}</mark>\`);
}
`,
    solution: `function highlight(text, search) {
  if (search === '') return text;
  const safe = search.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&');
  return text.replace(new RegExp(safe, 'gi'), '<mark>$&</mark>');
}
`,
    tests: `test('keeps the letters of the text', () => {
  expect(highlight('Naruto and naruto', 'NARUTO')).toBe('<mark>Naruto</mark> and <mark>naruto</mark>');
});
test('special characters', () => {
  expect(highlight('C++ or C', 'c++')).toBe('<mark>C++</mark> or C');
  expect(highlight('a.b axb', 'a.b')).toBe('<mark>a.b</mark> axb');
  expect(highlight('what (now)', '(')).toBe('what <mark>(</mark>now)');
});
test('empty search', () => {
  expect(highlight('abc', '')).toBe('abc');
});`,
    hints: [
      '`$&` in the replacement is the text that was found.',
      "Put a `\\` before each special character: replace it by `'\\\\$&'`.",
    ],
    explanation:
      'Two details: escape the search word, and insert what was *found*, not what was typed. In a real page also escape the HTML in `text`, or build elements instead of a string.',
  },
] satisfies Exercise[];
