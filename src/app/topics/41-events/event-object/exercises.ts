import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'shortcut',
    kind: 'write',
    title: 'Keyboard shortcut',
    level: 'medium',
    env: 'dom',
    prompt:
      'Write `isSaveShortcut(event)`. It is `true` for Ctrl+S and for Cmd+S (`metaKey`), with a small or a capital `S`, but not when Shift or Alt is held.',
    starter: `function isSaveShortcut(event) {
  return event.key === 's';
}
`,
    solution: `function isSaveShortcut(event) {
  const { key, ctrlKey, metaKey, shiftKey, altKey } = event;
  return key.toLowerCase() === 's' && (ctrlKey || metaKey) && !shiftKey && !altKey;
}
`,
    tests: `const press = (init) => isSaveShortcut(new KeyboardEvent('keydown', init));
test('Ctrl+S and Cmd+S', () => {
  expect(press({ key: 's', ctrlKey: true })).toBe(true);
  expect(press({ key: 's', metaKey: true })).toBe(true);
});
test('caps lock is on', () => {
  expect(press({ key: 'S', ctrlKey: true })).toBe(true);
});
test('other keys', () => {
  expect(press({ key: 's' })).toBe(false);
  expect(press({ key: 'a', ctrlKey: true })).toBe(false);
  expect(press({ key: 's', ctrlKey: true, shiftKey: true })).toBe(false);
  expect(press({ key: 's', ctrlKey: true, altKey: true })).toBe(false);
});`,
    hints: [
      '`ctrlKey` on Windows and Linux, `metaKey` for Cmd on a Mac.',
      'Compare the key in small letters.',
    ],
    explanation:
      'All parts of the answer are in the event object. In a real app you also call `preventDefault()`, or the browser opens its own "save page" window.',
  },
] satisfies Exercise[];
