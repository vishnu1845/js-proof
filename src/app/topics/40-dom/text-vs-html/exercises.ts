import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'safe-comment',
    kind: 'fix',
    title: 'Close the hole',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt:
      '`addComment(list, comment)` shows a comment with the author in bold. A user found out that they can run code with it. Fix it, but keep the same HTML structure: `<li><strong>author</strong>: text</li>`.',
    starter: `function addComment(list, { author, text }) {
  list.innerHTML += \`<li><strong>\${author}</strong>: \${text}</li>\`;
}
`,
    solution: `function addComment(list, { author, text }) {
  const item = document.createElement('li');
  const name = document.createElement('strong');
  name.textContent = author;
  item.append(name, \`: \${text}\`);
  list.append(item);
}
`,
    tests: `test('same structure', () => {
  const list = document.createElement('ul');
  addComment(list, { author: 'Nami', text: 'Nice!' });
  expect(list.innerHTML).toBe('<li><strong>Nami</strong>: Nice!</li>');
});
test('HTML in text and author is shown as text', () => {
  const list = document.createElement('ul');
  addComment(list, { author: '<i>x</i>', text: '<img src="x:" onerror="alert(1)">' });
  expect(list.querySelector('img')).toBe(null);
  expect(list.querySelector('i')).toBe(null);
  expect(list.textContent).toBe('<i>x</i>: <img src="x:" onerror="alert(1)">');
});
test('old comments are not built again', () => {
  const list = document.createElement('ul');
  addComment(list, { author: 'A', text: '1' });
  const first = list.firstElementChild;
  addComment(list, { author: 'B', text: '2' });
  expect(list.firstElementChild).toBe(first);
});`,
    hints: [
      'Create the `li` and the `strong` with `createElement`.',
      '`append` also takes plain text, and text is always safe there.',
    ],
    explanation:
      'Both values come from users, so both must go in as text. As a bonus, the old comments stay as they are.',
  },
] satisfies Exercise[];
