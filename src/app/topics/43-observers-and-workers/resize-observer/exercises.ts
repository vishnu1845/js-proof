import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'size-class',
    kind: 'write',
    title: 'A class for narrow boxes',
    level: 'medium',
    env: 'dom',
    prompt:
      "Write `watchSize(element, onChange, Observer = ResizeObserver)`. By the width, the size is `'small'` (below 400), `'medium'` (below 800) or `'large'`. Set `element.dataset.size`, and call `onChange(size)` **only when the size name changes**. Return a function that stops watching.",
    starter: `function watchSize(element, onChange, Observer = ResizeObserver) {
  const observer = new Observer(([entry]) => {
    onChange(entry.contentRect.width);
  });
  observer.observe(element);
}
`,
    solution: `const sizeOf = (width) => {
  if (width < 400) return 'small';
  return width < 800 ? 'medium' : 'large';
};

function watchSize(element, onChange, Observer = ResizeObserver) {
  const observer = new Observer(([entry]) => {
    const size = sizeOf(entry.contentRect.width);
    if (size === element.dataset.size) return;
    element.dataset.size = size;
    onChange(size);
  });
  observer.observe(element);
  return () => observer.disconnect();
}
`,
    tests: `let current;
class FakeObserver {
  active = false;
  constructor(callback) { this.callback = callback; current = this; }
  observe(element) { this.element = element; this.active = true; }
  disconnect() { this.active = false; }
  resize(width) { this.callback([{ target: this.element, contentRect: { width } }], this); }
}
test('sets the name of the size', () => {
  const box = document.createElement('div');
  const calls = [];
  watchSize(box, (size) => calls.push(size), FakeObserver);
  current.resize(399);
  expect(box.dataset.size).toBe('small');
  current.resize(400);
  current.resize(800);
  expect(box.dataset.size).toBe('large');
  expect(calls).toEqual(['small', 'medium', 'large']);
});
test('calls only for a new name', () => {
  const calls = [];
  watchSize(document.createElement('div'), (size) => calls.push(size), FakeObserver);
  for (const width of [500, 510, 520, 300, 290]) current.resize(width);
  expect(calls).toEqual(['medium', 'small']);
});
test('can be stopped', () => {
  const stop = watchSize(document.createElement('div'), () => {}, FakeObserver);
  expect(current.active).toBe(true);
  stop();
  expect(current.active).toBe(false);
});`,
    hints: [
      'Compare the new name with the one in `element.dataset.size`.',
      'Return `() => observer.disconnect()`.',
    ],
    explanation:
      'While the user pulls the window, the callback runs many times. The check makes sure that the expensive part runs only at the real borders.',
  },
] satisfies Exercise[];
