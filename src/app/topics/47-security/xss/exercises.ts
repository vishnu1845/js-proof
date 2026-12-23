import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'safe-html',
    kind: 'write',
    title: 'A safe html tag',
    level: 'hard',
    interview: true,
    prompt:
      'Write a tag function `html`. Values in a template like `` html`<p>${name}</p>` `` are escaped (`& < > " \'` → `&amp; &lt; &gt; &quot; &#39;`). Arrays are joined, each item escaped. The result of `html` itself isn’t escaped again when it’s used inside another `html`. `String(result)` gives the text. `null`, `undefined` and `false` become empty.',
    starter: `function html(strings, ...values) {
  return String.raw({ raw: strings }, ...values);
}
`,
    solution: `const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

class SafeHtml {
  constructor(text) {
    this.text = text;
  }
  toString() {
    return this.text;
  }
}

function toHtml(value) {
  if (value === null || value === undefined || value === false) return '';
  if (value instanceof SafeHtml) return value.text;
  if (Array.isArray(value)) return value.map(toHtml).join('');
  return String(value).replace(/[&<>"']/g, (char) => ENTITIES[char]);
}

function html(strings, ...values) {
  const text = strings.reduce((result, part, i) => result + toHtml(values[i - 1]) + part);
  return new SafeHtml(text);
}
`,
    tests: `test('escapes values, not the template', () => {
  const name = '<b>"O\\'Neil" & co</b>';
  expect(String(html\`<p title="x">\${name}</p>\`)).toBe('<p title="x">&lt;b&gt;&quot;O&#39;Neil&quot; &amp; co&lt;/b&gt;</p>');
});
test('nested parts are not escaped twice', () => {
  const items = ['a<', 'b'].map((x) => html\`<li>\${x}</li>\`);
  expect(String(html\`<ul>\${items}</ul>\`)).toBe('<ul><li>a&lt;</li><li>b</li></ul>');
});
test('empty values, but 0 is shown', () => {
  expect(String(html\`[\${null}\${undefined}\${false}\${0}]\`)).toBe('[0]');
});
test('plain text in an array is escaped', () => {
  expect(String(html\`\${['<', '>']}\`)).toBe('&lt;&gt;');
});`,
    hints: [
      'Return an object of your own class with `toString()`. So you can recognize it with `instanceof`.',
      'One function that turns any value into HTML: empty, safe already, array, everything else.',
    ],
    explanation:
      'Libraries like `lit` and template engines work with this idea: what comes from **your** template is safe, what comes from a **value** is escaped. The own class marks the difference.',
  },
] satisfies Exercise[];
