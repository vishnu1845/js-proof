import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'theme-toggle',
    kind: 'write',
    title: 'A theme button',
    level: 'easy',
    interview: true,
    env: 'dom',
    prompt:
      'Write `setupTheme(button, root)`. A click on the button switches the class `dark` on `root`. The button’s text is `Light mode` when it’s dark, otherwise `Dark mode`, and its attribute `aria-pressed` is `true` or `false`. It must be right from the start, also if `root` is already dark.',
    starter: `function setupTheme(button, root) {
  button.addEventListener('click', () => {
    root.className = 'dark';
  });
}
`,
    solution: `function setupTheme(button, root) {
  const update = () => {
    const dark = root.classList.contains('dark');
    button.textContent = dark ? 'Light mode' : 'Dark mode';
    button.setAttribute('aria-pressed', dark);
  };

  button.addEventListener('click', () => {
    root.classList.toggle('dark');
    update();
  });
  update();
}
`,
    tests: `function setup(className = '') {
  const button = document.createElement('button');
  const root = document.createElement('div');
  root.className = className;
  setupTheme(button, root);
  return { button, root };
}
test('right from the start', () => {
  expect(setup().button.textContent).toBe('Dark mode');
  const { button } = setup('dark');
  expect(button.textContent).toBe('Light mode');
  expect(button.getAttribute('aria-pressed')).toBe('true');
});
test('switches on and off', () => {
  const { button, root } = setup();
  button.click();
  expect(root.classList.contains('dark')).toBe(true);
  expect(button.textContent).toBe('Light mode');
  button.click();
  expect(root.classList.contains('dark')).toBe(false);
  expect(button.getAttribute('aria-pressed')).toBe('false');
});
test('other classes stay', () => {
  const { button, root } = setup('page wide');
  button.click();
  expect(root.classList.contains('wide')).toBe(true);
});`,
    hints: [
      'Write one function that makes the button fit the current state.',
      'Call it at the start and after every click.',
    ],
    explanation:
      "State first, then show it: one `update` function that always tells the truth. That's the same idea that frameworks are built on.",
  },
] satisfies Exercise[];
