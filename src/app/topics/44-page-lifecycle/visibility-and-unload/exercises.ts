import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'auto-save',
    kind: 'write',
    title: 'Save when the page is hidden',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt:
      'Write `autoSave(doc, getData, save)`. When `doc` becomes hidden, call `save(data)`, but only if the data has changed since the last save (compare as JSON; the data at the start counts as saved). Return a function that stops it.',
    starter: `function autoSave(doc, getData, save) {
  doc.addEventListener('visibilitychange', () => {
    save(getData());
  });
}
`,
    solution: `function autoSave(doc, getData, save) {
  let last = JSON.stringify(getData());

  const onChange = () => {
    if (doc.visibilityState !== 'hidden') return;
    const data = getData();
    const text = JSON.stringify(data);
    if (text === last) return;
    last = text;
    save(data);
  };

  doc.addEventListener('visibilitychange', onChange);
  return () => doc.removeEventListener('visibilitychange', onChange);
}
`,
    tests: `class FakeDocument extends EventTarget {
  visibilityState = 'visible';
  become(state) { this.visibilityState = state; this.dispatchEvent(new Event('visibilitychange')); }
}
function setup() {
  const doc = new FakeDocument();
  const draft = { text: '' };
  const saved = [];
  const stop = autoSave(doc, () => draft, (data) => saved.push(data.text));
  return { doc, draft, saved, stop };
}
test('saves changes when hidden', () => {
  const { doc, draft, saved } = setup();
  draft.text = 'Hi';
  doc.become('hidden');
  expect(saved).toEqual(['Hi']);
});
test('not when visible again, and not without changes', () => {
  const { doc, draft, saved } = setup();
  doc.become('hidden');
  draft.text = 'A';
  doc.become('visible');
  expect(saved).toEqual([]);
  doc.become('hidden');
  doc.become('visible');
  doc.become('hidden');
  expect(saved).toEqual(['A']);
});
test('can be stopped', () => {
  const { doc, draft, saved, stop } = setup();
  stop();
  draft.text = 'B';
  doc.become('hidden');
  expect(saved).toEqual([]);
});`,
    hints: [
      'The event fires in both directions. Check `visibilityState`.',
      'Remember the last saved state as JSON text, and compare.',
    ],
    explanation:
      'Users lose nothing, and the server gets no useless requests. Together with a debounced save while typing, this is how good editors do it.',
  },
] satisfies Exercise[];
