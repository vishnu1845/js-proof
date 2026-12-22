import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'html-escape-tag',
    kind: 'write',
    title: 'A tag that escapes HTML',
    level: 'hard',
    interview: true,
    prompt:
      "Write a tag function `html` that escapes every interpolated value (`&`, `<`, `>`, `\"` and `'` become `&amp;`, `&lt;`, `&gt;`, `&quot;` and `&#39;`) but leaves the template\u2019s own text alone. ``html`<p>${name}</p>` `` with `name = '<b>Naruto</b>'` gives `'<p>&lt;b&gt;Naruto&lt;/b&gt;</p>'`.",
    starter: `function html(strings, ...values) {
  return strings.join('');
}
`,
    solution: `const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;') // first, so we don't escape our own escapes
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

function html(strings, ...values) {
  let result = strings[0];
  values.forEach((value, i) => {
    result += escapeHtml(value) + strings[i + 1];
  });
  return result;
}
`,
    tests: `test('escapes values', () => {
  const name = '<b>Naruto</b>';
  expect(html\`<p>\${name}</p>\`).toBe('<p>&lt;b&gt;Naruto&lt;/b&gt;</p>');
});
test('escapes quotes and ampersands', () => {
  const title = 'Tom & "Jerry" \\'s';
  expect(html\`<a title="\${title}">x</a>\`).toBe('<a title="Tom &amp; &quot;Jerry&quot; &#39;s">x</a>');
});
test('keeps the template text and handles several values', () => {
  expect(html\`<b>\${1}</b> and <i>\${'a<b'}</i>\`).toBe('<b>1</b> and <i>a&lt;b</i>');
});
test('works with no values', () => {
  expect(html\`<hr>\`).toBe('<hr>');
});`,
    hints: [
      'Start from `strings[0]`, then for each value add the escaped value and the next string.',
      'Escape `&` first, then `<`, `>`, `"` and `\'`.',
    ],
    explanation:
      'The tag receives the trusted template text and the untrusted values separately, so it can escape only the values. Escaping `&` first prevents double-escaping the entities added afterwards.',
  },
  {
    id: 'tag-parts-puzzle',
    kind: 'predict',
    title: 'Strings and values',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `function parts(strings, ...values) {
  return [strings.length, values.length, strings.at(-1) === ''];
}

const a = 1;
const b = 2;
console.log(parts\`\${a}\${b}\`);
console.log(parts\`sum: \${a + b}.\`);
console.log(parts\`no values\`);
console.log(String.raw\`a\\tb\`.length);`,
    solution: `// \`\${a}\${b}\`: strings are '', '', '' (3) and 2 values; the last string is empty.
// 'sum: ' and '.' around one value. No values: one string.
// String.raw keeps \\t as two characters: a, \\, t, b → 4.`,
    output: ['[3, 2, true]', '[2, 1, false]', '[1, 0, false]', '4'],
    hints: [
      'There\u2019s always one more string than values, even if some strings are empty.',
      '`String.raw` doesn\u2019t turn `\\t` into a tab.',
    ],
    explanation:
      'The text parts always surround the values, so a template that starts or ends with `${}` gets empty strings at the edges. `String.raw` keeps the backslash and the `t` as two separate characters.',
  },
] satisfies Exercise[];
