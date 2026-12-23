import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'wait-for-element',
    kind: 'write',
    title: 'Wait until an element appears',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt:
      'Write `waitFor(selector, root, ms)`. Return a promise of the first element that fits the selector inside `root`. If it’s already there, resolve at once. Otherwise wait until it’s added, at any depth. After `ms`, reject with an `Error`. Stop watching in every case.',
    starter: `async function waitFor(selector, root = document.body, ms = 1000) {
  return root.querySelector(selector);
}
`,
    solution: `function waitFor(selector, root = document.body, ms = 1000) {
  return new Promise((resolve, reject) => {
    const existing = root.querySelector(selector);
    if (existing) return resolve(existing);

    const observer = new MutationObserver(() => {
      const element = root.querySelector(selector);
      if (!element) return;
      clearTimeout(id);
      observer.disconnect();
      resolve(element);
    });
    const id = setTimeout(() => {
      observer.disconnect();
      reject(new Error(\`\${selector} did not appear\`));
    }, ms);
    observer.observe(root, { childList: true, subtree: true });
  });
}
`,
    tests: `const root = document.createElement('div');
document.body.append(root);
test('already there', async () => {
  root.innerHTML = '<p class="a">1</p>';
  expect((await waitFor('.a', root, 100)).textContent).toBe('1');
});
test('added later, deep inside', async () => {
  root.innerHTML = '<section></section>';
  setTimeout(() => {
    root.firstElementChild.append(document.createElement('hr'));
    root.firstElementChild.insertAdjacentHTML('beforeend', '<div><b class="late">x</b></div>');
  }, 5);
  expect((await waitFor('.late', root, 500)).textContent).toBe('x');
});
test('gives up', async () => {
  expect(await waitFor('.never', root, 10).then(() => 'found', (e) => e instanceof Error)).toBe(true);
});`,
    hints: [
      'Check first: maybe the element is already there.',
      "In the callback just ask `querySelector` again. You don't have to look through the changes.",
      '`subtree: true`, or you only see direct children.',
    ],
    explanation:
      'Better than asking every 100 ms with `setInterval`: no waiting time, no useless work. Test tools like Playwright and Testing Library do something very similar.',
  },
] satisfies Exercise[];
