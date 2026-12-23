import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'todo-delegation',
    kind: 'write',
    title: 'A todo list with one listener',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt:
      'Write `setupTodos(list)` with **one** listener on the list. A click on `.done` toggles the class `is-done` on its `li`. A click on `.delete` removes the `li`. It must work for new items and for clicks on icons inside the buttons.',
    starter: `function setupTodos(list) {
  for (const button of list.querySelectorAll('.delete')) {
    button.addEventListener('click', () => button.parentElement.remove());
  }
}
`,
    solution: `function setupTodos(list) {
  list.addEventListener('click', (event) => {
    const item = event.target.closest('li');
    if (!item) return;

    if (event.target.closest('.done')) item.classList.toggle('is-done');
    if (event.target.closest('.delete')) item.remove();
  });
}
`,
    tests: `const item = (name) => \`<li>\${name}<button class="done"><i>ok</i></button><button class="delete"><i>x</i></button></li>\`;
function setup() {
  document.body.innerHTML = \`<ul>\${item('a')}\${item('b')}</ul>\`;
  const list = document.querySelector('ul');
  setupTodos(list);
  return list;
}
test('done toggles the class', () => {
  const list = setup();
  list.querySelector('.done').click();
  expect(list.children[0].classList.contains('is-done')).toBe(true);
  list.querySelector('.done').click();
  expect(list.children[0].classList.contains('is-done')).toBe(false);
});
test('delete removes the item, also from the icon', () => {
  const list = setup();
  list.querySelector('.delete i').click();
  expect(list.children.length).toBe(1);
});
test('works for new items', () => {
  const list = setup();
  list.insertAdjacentHTML('beforeend', item('c'));
  list.lastElementChild.querySelector('.delete').click();
  expect(list.children.length).toBe(2);
});
test('a click on the text does nothing', () => {
  const list = setup();
  list.children[0].click();
  expect(list.children.length).toBe(2);
  expect(list.children[0].className).toBe('');
});`,
    hints: [
      'Listen on `list`, not on the buttons.',
      "`event.target.closest('.delete')` is `null` if the click was not on a delete button.",
    ],
    explanation:
      "One listener handles both buttons of every item, now and later. That's the answer interviewers want to hear, together with the word *bubbling*.",
  },
] satisfies Exercise[];
