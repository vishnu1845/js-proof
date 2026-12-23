import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'read-form',
    kind: 'write',
    title: 'Read a form with types',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt:
      'Write `readForm(form)`. Return an object with all named fields: number fields as numbers (`null` when empty), single checkboxes as `true`/`false`, everything else as text without spaces at the edges.',
    starter: `function readForm(form) {
  return Object.fromEntries(new FormData(form));
}
`,
    solution: `function readForm(form) {
  const data = {};
  for (const field of form.elements) {
    if (!field.name) continue;
    if (field.type === 'checkbox') data[field.name] = field.checked;
    else if (field.type === 'number') data[field.name] = field.value === '' ? null : Number(field.value);
    else data[field.name] = field.value.trim();
  }
  return data;
}
`,
    tests: `function make(html) {
  document.body.innerHTML = \`<form>\${html}<button>Send</button></form>\`;
  return document.querySelector('form');
}
test('text is trimmed', () => {
  expect(readForm(make('<input name="hero" value="  Goku ">'))).toEqual({ hero: 'Goku' });
});
test('numbers', () => {
  expect(readForm(make('<input type="number" name="a" value="7"><input type="number" name="b">'))).toEqual({ a: 7, b: null });
});
test('checkboxes', () => {
  expect(readForm(make('<input type="checkbox" name="x" checked><input type="checkbox" name="y">'))).toEqual({ x: true, y: false });
});
test('fields without a name are ignored', () => {
  expect(readForm(make('<input value="secret">'))).toEqual({});
});`,
    hints: ['`form.elements` has all fields, also unchecked boxes.', 'Decide by `field.type`.'],
    explanation:
      '`FormData` knows only text and leaves out unchecked boxes. Going through `form.elements` gives you the type of each field. Form libraries do the same.',
  },
] satisfies Exercise[];
