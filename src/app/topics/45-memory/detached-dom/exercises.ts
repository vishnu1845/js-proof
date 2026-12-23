import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'toast-list',
    kind: 'fix',
    title: 'Toasts that stay in memory',
    level: 'medium',
    env: 'dom',
    prompt:
      '`createToasts(root)` shows small messages. `show(text)` adds one and returns a function that removes it. `count()` tells how many are open. Closed toasts are still kept in memory and still counted. Fix it. Closing twice must be harmless.',
    starter: `function createToasts(root) {
  const open = [];

  return {
    show(text) {
      const toast = document.createElement('p');
      toast.textContent = text;
      root.append(toast);
      open.push(toast);
      return () => toast.remove();
    },
    count: () => open.length,
  };
}
`,
    solution: `function createToasts(root) {
  const open = new Set();

  return {
    show(text) {
      const toast = document.createElement('p');
      toast.textContent = text;
      root.append(toast);
      open.add(toast);
      return () => {
        toast.remove();
        open.delete(toast);
      };
    },
    count: () => open.size,
  };
}
`,
    tests: `test('shows and counts', () => {
  const root = document.createElement('div');
  const toasts = createToasts(root);
  toasts.show('Saved');
  toasts.show('Sent');
  expect(root.children.length).toBe(2);
  expect(toasts.count()).toBe(2);
});
test('closed toasts are really gone', () => {
  const root = document.createElement('div');
  const toasts = createToasts(root);
  const close = toasts.show('A');
  toasts.show('B');
  close();
  expect(root.textContent).toBe('B');
  expect(toasts.count()).toBe(1);
  close();
  expect(toasts.count()).toBe(1);
});`,
    hints: [
      '`remove()` takes it off the page. What else still knows the element?',
      'A `Set` makes deleting easy.',
    ],
    explanation:
      'Two places know the element: the page and your list. Both must forget it. With a `Set`, deleting is one line and doing it twice is harmless.',
  },
] satisfies Exercise[];
