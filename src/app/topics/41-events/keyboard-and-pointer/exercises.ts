import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'close-on-escape',
    kind: 'write',
    title: 'Close on Escape',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt:
      'Write `openDialog(dialog)`. It removes the attribute `hidden`. The dialog closes (gets `hidden` again) when Escape is pressed anywhere in the document, or when the background is clicked (the `dialog` element itself, not its content). After closing, no listener may be left on the document.',
    starter: `function openDialog(dialog) {
  dialog.hidden = false;
  document.addEventListener('keydown', () => {
    dialog.hidden = true;
  });
}
`,
    solution: `function openDialog(dialog) {
  const listeners = new AbortController();
  const { signal } = listeners;

  function close() {
    dialog.hidden = true;
    listeners.abort(); // removes both listeners
  }

  dialog.hidden = false;
  document.addEventListener('keydown', (event) => event.key === 'Escape' && close(), { signal });
  dialog.addEventListener('click', (event) => event.target === dialog && close(), { signal });
}
`,
    tests: `const press = (key) => document.dispatchEvent(new KeyboardEvent('keydown', { key }));
function setup() {
  document.body.innerHTML = '<div id="dialog" hidden><p>Sure?</p></div>';
  const dialog = document.querySelector('#dialog');
  openDialog(dialog);
  return dialog;
}
test('opens, and only Escape closes', () => {
  const dialog = setup();
  expect(dialog.hidden).toBe(false);
  press('a');
  expect(dialog.hidden).toBe(false);
  press('Escape');
  expect(dialog.hidden).toBe(true);
});
test('the background closes, the content does not', () => {
  const dialog = setup();
  dialog.querySelector('p').click();
  expect(dialog.hidden).toBe(false);
  dialog.click();
  expect(dialog.hidden).toBe(true);
});
test('no listener stays behind', () => {
  const dialog = setup();
  press('Escape');
  dialog.hidden = false;
  press('Escape');
  expect(dialog.hidden).toBe(false);
});`,
    hints: [
      "`event.key === 'Escape'`",
      'Background: `event.target === dialog`.',
      'One `AbortController` can remove both listeners at once.',
    ],
    explanation:
      'The clean-up is the part that people forget: without it, every opened dialog leaves a listener on the document. In a real page, look at the built-in `<dialog>` first: `showModal()` handles Escape and focus for you.',
  },
] satisfies Exercise[];
