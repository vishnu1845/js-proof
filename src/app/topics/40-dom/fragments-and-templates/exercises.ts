import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fill-template',
    kind: 'write',
    title: 'A small template engine',
    level: 'medium',
    env: 'dom',
    prompt:
      'Write `fill(template, data)`. Copy the template’s content. Every element with `data-field="name"` gets `data.name` as **text**. Elements whose value is `null` or `undefined` are removed. Return the first element of the copy. The template itself must stay unchanged.',
    starter: `function fill(template, data) {
  const element = template.content.firstElementChild;
  element.querySelector('[data-field]').innerHTML = data.name;
  return element;
}
`,
    solution: `function fill(template, data) {
  const copy = template.content.cloneNode(true);

  for (const element of copy.querySelectorAll('[data-field]')) {
    const value = data[element.dataset.field];
    if (value == null) element.remove();
    else element.textContent = value;
  }
  return copy.firstElementChild;
}
`,
    tests: `const template = document.createElement('template');
template.innerHTML = '<article><h2 data-field="title"></h2><p data-field="price"></p><i data-field="badge"></i></article>';
const before = template.innerHTML;
test('fills all fields', () => {
  const card = fill(template, { title: 'Ramen', price: 120, badge: 'New' });
  expect(card.tagName).toBe('ARTICLE');
  expect([...card.children].map((x) => x.textContent)).toEqual(['Ramen', '120', 'New']);
});
test('removes missing fields, but not 0', () => {
  const card = fill(template, { title: 'Water', price: 0, badge: null });
  expect(card.querySelector('i')).toBe(null);
  expect(card.querySelector('p').textContent).toBe('0');
});
test('safe and without changes to the template', () => {
  expect(fill(template, { title: '<b>x</b>' }).querySelector('b')).toBe(null);
  expect(template.innerHTML).toBe(before);
});`,
    hints: [
      '`cloneNode(true)` first, then only work on the copy.',
      "`querySelectorAll('[data-field]')` and `element.dataset.field`.",
      '`value == null` is true for `null` and `undefined`, but not for `0`.',
    ],
    explanation:
      'With a few lines you have a safe little template engine. Real frameworks do the same and remember where each value goes, so they can update it later.',
  },
] satisfies Exercise[];
