import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'mutation-observer-timing',
    kind: 'predict',
    title: 'When does a MutationObserver run?',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt: 'What does this code log?',
    starter: `const list = document.createElement('ul');

new MutationObserver((records) => {
  console.log('observer saw', records.length, 'changes');
}).observe(list, { childList: true });

setTimeout(() => console.log('timer'), 0);

list.append(document.createElement('li'));
list.append(document.createElement('li'));
list.append(document.createElement('li'));
console.log('sync done');`,
    solution: `// MutationObserver callbacks are microtasks: they run after the sync code,
// once, with all three changes batched, and before the timer task.`,
    output: ['sync done', 'observer saw 3 changes', 'timer'],
    hints: [
      'Is a MutationObserver callback a task or a microtask?',
      'Does it run once per change, or once for all of them?',
    ],
    explanation:
      'The observer queues one microtask for all the changes made in the current code. It runs after `sync done`, before the next task, so before the timer and before the browser paints.',
  },
  {
    id: 'touch-dom-once',
    kind: 'write',
    title: 'Touch the DOM once',
    level: 'medium',
    env: 'dom',
    prompt:
      'Write `renderList(ul, names)` that adds one `<li>` per name to `ul`, with the name as its text, using a **single** change to the live list: build the items in a `DocumentFragment` first, then append it once.',
    starter: `function renderList(ul, names) {
  for (const name of names) {
    const li = document.createElement('li');
    li.textContent = name;
    ul.append(li);
  }
}
`,
    solution: `function renderList(ul, names) {
  const fragment = document.createDocumentFragment(); // not on the page: no layout, no observers
  for (const name of names) {
    const li = document.createElement('li');
    li.textContent = name;
    fragment.append(li);
  }
  ul.append(fragment); // one change to the live list
}
`,
    tests: `test('adds one li per name, in order', () => {
  const ul = document.createElement('ul');
  renderList(ul, ['Luffy', 'Zoro', 'Nami']);
  expect([...ul.children].map((li) => li.textContent)).toEqual(['Luffy', 'Zoro', 'Nami']);
});
test('changes the live list only once', () => {
  const ul = document.createElement('ul');
  const observer = new MutationObserver(() => {});
  observer.observe(ul, { childList: true });
  renderList(ul, ['Luffy', 'Zoro', 'Nami']);
  const records = observer.takeRecords();
  observer.disconnect();
  expect(records).toHaveLength(1);
  expect(records[0].addedNodes).toHaveLength(3);
});
test('an empty list adds nothing', () => {
  const ul = document.createElement('ul');
  renderList(ul, []);
  expect(ul.children).toHaveLength(0);
});`,
    hints: [
      '`document.createDocumentFragment()` is a lightweight container that isn\u2019t on the page.',
      'Append each `<li>` to the fragment, then append the fragment to `ul` once.',
    ],
    explanation:
      'Appending a fragment moves all its children in one operation: one mutation record, one style and layout update. With many items, that\u2019s much cheaper than changing the live DOM once per item.',
  },
] satisfies Exercise[];
