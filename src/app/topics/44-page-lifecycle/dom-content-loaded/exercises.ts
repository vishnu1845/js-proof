import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'write-ready',
    kind: 'write',
    title: 'Write ready()',
    level: 'medium',
    interview: true,
    env: 'dom',
    prompt:
      'Write `ready(doc)`. It returns a promise that is fulfilled when the DOM of `doc` is ready. If it’s ready already, the promise is fulfilled at once. `doc` is like `document`: it has `readyState` and `addEventListener`.',
    starter: `function ready(doc = document) {
  return new Promise((resolve) => {
    doc.addEventListener('DOMContentLoaded', resolve);
  });
}
`,
    solution: `function ready(doc = document) {
  return new Promise((resolve) => {
    if (doc.readyState !== 'loading') resolve();
    else doc.addEventListener('DOMContentLoaded', () => resolve(), { once: true });
  });
}
`,
    tests: `class FakeDocument extends EventTarget {
  constructor(state) { super(); this.readyState = state; }
}
const quick = (promise, ms) => Promise.race([promise.then(() => 'ready'), new Promise((r) => setTimeout(r, ms, 'waiting'))]);
test('ready already', async () => {
  expect(await quick(ready(new FakeDocument('interactive')), 200)).toBe('ready');
  expect(await quick(ready(new FakeDocument('complete')), 200)).toBe('ready');
});
test('waits for the event', async () => {
  const doc = new FakeDocument('loading');
  const promise = ready(doc);
  expect(await quick(promise, 5)).toBe('waiting');
  doc.readyState = 'interactive';
  doc.dispatchEvent(new Event('DOMContentLoaded'));
  expect(await quick(promise, 200)).toBe('ready');
});`,
    hints: [
      "What if the event was before your call? It won't come again.",
      'Look at `readyState` first.',
    ],
    explanation:
      '"Check the state, then maybe wait for the event": you need this pattern everywhere, also for images, fonts and connections.',
  },
] satisfies Exercise[];
