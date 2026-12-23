import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'sync-tabs',
    kind: 'write',
    title: 'A value for all tabs',
    level: 'medium',
    env: 'dom',
    prompt:
      'Write `syncedValue(key, initial, onChange)`. It returns `{ get, set }`. The value is kept in `localStorage` as JSON. `set` saves it and calls `onChange(value)`. When another tab changes the key, `onChange` is called with the new value (or `initial`, if it was removed). Other keys are ignored.',
    starter: `function syncedValue(key, initial, onChange) {
  let value = initial;
  return {
    get: () => value,
    set: (next) => { value = next; },
  };
}
`,
    solution: `function syncedValue(key, initial, onChange) {
  const parse = (text) => (text === null ? initial : JSON.parse(text));
  let value = parse(localStorage.getItem(key));

  window.addEventListener('storage', (event) => {
    if (event.key !== key) return;
    value = parse(event.newValue);
    onChange(value);
  });

  return {
    get: () => value,
    set(next) {
      value = next;
      localStorage.setItem(key, JSON.stringify(next));
      onChange(next);
    },
  };
}
`,
    tests: `const otherTab = (key, newValue) => window.dispatchEvent(new StorageEvent('storage', { key, newValue }));
test('starts with the saved value', () => {
  localStorage.setItem('level', '7');
  expect(syncedValue('level', 1, () => {}).get()).toBe(7);
  expect(syncedValue('new', 1, () => {}).get()).toBe(1);
});
test('set saves and tells', () => {
  const calls = [];
  const theme = syncedValue('theme', 'light', (value) => calls.push(value));
  theme.set('dark');
  expect(theme.get()).toBe('dark');
  expect(localStorage.getItem('theme')).toBe('"dark"');
  expect(calls).toEqual(['dark']);
});
test('listens to other tabs', () => {
  const calls = [];
  const count = syncedValue('count', 0, (value) => calls.push(value));
  otherTab('count', '5');
  otherTab('something', '9');
  expect(count.get()).toBe(5);
  otherTab('count', null);
  expect(count.get()).toBe(0);
  expect(calls).toEqual([5, 0]);
});`,
    hints: [
      'One function for reading: `null` → `initial`, otherwise `JSON.parse`.',
      'Compare `event.key` first.',
    ],
    explanation:
      'The value lives in three places: in memory, in the storage and in other tabs. One function keeps them together, and the rest of your app only knows `get`, `set` and `onChange`.',
  },
] satisfies Exercise[];
