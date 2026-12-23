import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-delete-button',
    kind: 'fix',
    title: 'Undefined, but only sometimes',
    level: 'easy',
    interview: true,
    env: 'dom',
    prompt:
      '`onDelete(button, remove)` should call `remove` with the `data-id` of the button. It fails when the user clicks the icon inside. Fix it.',
    starter: `function onDelete(button, remove) {
  button.addEventListener('click', (event) => {
    remove(event.target.dataset.id);
  });
}
`,
    solution: `function onDelete(button, remove) {
  button.addEventListener('click', (event) => {
    remove(event.currentTarget.dataset.id);
  });
}
`,
    tests: `function setup() {
  document.body.innerHTML = '<button data-id="7"><span>x</span></button>';
  const ids = [];
  onDelete(document.querySelector('button'), (id) => ids.push(id));
  return ids;
}
test('a click on the button', () => {
  const ids = setup();
  document.querySelector('button').click();
  expect(ids).toEqual(['7']);
});
test('a click on the icon', () => {
  const ids = setup();
  document.querySelector('span').click();
  expect(ids).toEqual(['7']);
});`,
    hints: [
      'Which element is `target` when the icon is hit?',
      'You want the element that has the listener.',
    ],
    explanation:
      '`target` is the icon, and the icon has no `data-id`. `currentTarget` is always the button, no matter what inside it was hit.',
  },
] satisfies Exercise[];
