import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'remove-all',
    kind: 'fix',
    title: 'The list that won’t get empty',
    level: 'easy',
    interview: true,
    env: 'dom',
    prompt:
      '`clearDone()` should remove all elements with the class `done`. It leaves some of them on the page. Fix it.',
    starter: `function clearDone() {
  const items = document.getElementsByClassName('done');
  for (let i = 0; i < items.length; i++) {
    items[i].remove();
  }
}
`,
    solution: `function clearDone() {
  for (const item of document.querySelectorAll('.done')) item.remove();
}
`,
    tests: `test('removes all done items', () => {
  document.body.innerHTML = '<li class="done">1</li><li class="done">2</li><li>3</li><li class="done">4</li>';
  clearDone();
  expect(document.querySelectorAll('.done').length).toBe(0);
});
test('keeps the others', () => {
  document.body.innerHTML = '<li class="done">1</li><li>3</li>';
  clearDone();
  expect(document.body.textContent).toBe('3');
});`,
    hints: [
      'What happens to `items.length` when an element is removed?',
      "Is there a list that doesn't change by itself?",
    ],
    explanation:
      'After the first `remove()`, the old second item is the new first one, but `i` is already 1. A static list from `querySelectorAll` has no such surprise.',
  },
] satisfies Exercise[];
