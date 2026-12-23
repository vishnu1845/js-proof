import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'in-chunks',
    kind: 'write',
    title: 'Work in pieces',
    level: 'medium',
    interview: true,
    prompt:
      'Write `processInChunks(items, work, { size = 100, pause })`. Call `work(item)` for each item, `size` items in one go, and `await pause()` between the pieces (not after the last one). Return the results in order. If `onProgress` is given in the options, call it after each piece with a number from 0 to 1.',
    starter: `async function processInChunks(items, work, { size = 100, pause, onProgress } = {}) {
  return items.map(work);
}
`,
    solution: `const nextTask = () => new Promise((resolve) => setTimeout(resolve));

async function processInChunks(items, work, { size = 100, pause = nextTask, onProgress } = {}) {
  const results = [];

  for (let i = 0; i < items.length; i += size) {
    if (i > 0) await pause();
    for (const item of items.slice(i, i + size)) results.push(work(item));
    onProgress?.(results.length / items.length);
  }
  return results;
}
`,
    tests: `test('all results in order', async () => {
  expect(await processInChunks([1, 2, 3, 4, 5], (x) => x * 2, { size: 2 })).toEqual([2, 4, 6, 8, 10]);
});
test('pauses between the pieces', async () => {
  const log = [];
  const pause = async () => { log.push('pause'); };
  await processInChunks([1, 2, 3, 4], (x) => log.push(x), { size: 2, pause });
  expect(log).toEqual([1, 2, 'pause', 3, 4]);
});
test('tells the progress', async () => {
  const progress = [];
  await processInChunks([1, 2, 3, 4], (x) => x, { size: 1, pause: async () => {}, onProgress: (p) => progress.push(p) });
  expect(progress).toEqual([0.25, 0.5, 0.75, 1]);
});
test('nothing to do', async () => {
  expect(await processInChunks([], (x) => x)).toEqual([]);
});`,
    hints: [
      'A loop with `i += size` and `items.slice(i, i + size)`.',
      'Pause at the start of each piece, except the first.',
    ],
    explanation:
      'The total time gets a bit longer, but the page stays alive and can show a progress bar. For really heavy work, a worker is better.',
  },
] satisfies Exercise[];
