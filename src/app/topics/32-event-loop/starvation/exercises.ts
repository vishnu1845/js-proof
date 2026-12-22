import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'yield-to-browser',
    kind: 'write',
    title: 'Write yieldToBrowser()',
    level: 'medium',
    interview: true,
    prompt:
      'Write `yieldToBrowser()` that returns a promise which resolves in a **new task**, so other work can run first. Use `scheduler.yield()` when the browser has it, and fall back to `setTimeout` otherwise.',
    starter: `function yieldToBrowser() {
  return Promise.resolve(); // a microtask: doesn't yield!
}
`,
    solution: `function yieldToBrowser() {
  if (globalThis.scheduler?.yield) {
    return globalThis.scheduler.yield();
  }
  return new Promise((resolve) => setTimeout(resolve, 0)); // a new task
}
`,
    tests: `test('returns a promise', () => {
  expect(yieldToBrowser()).toBeInstanceOf(Promise);
});
test('lets every waiting microtask run first', async () => {
  let microtasks = 0;
  const done = yieldToBrowser().then(() => microtasks);
  for (let i = 0; i < 5; i++) {
    Promise.resolve()
      .then(() => microtasks++)
      .then(() => microtasks++);
  }
  expect(await done).toBe(10);
});
test('is a task, not just a microtask', async () => {
  let resolved = false;
  yieldToBrowser().then(() => {
    resolved = true;
  });
  for (let i = 0; i < 50; i++) await Promise.resolve();
  expect(resolved).toBe(false);
});`,
    hints: [
      '`Promise.resolve()` resolves in a microtask, so nothing else gets a turn.',
      'Check `globalThis.scheduler?.yield` and call it if it exists.',
      'Otherwise return `new Promise((resolve) => setTimeout(resolve, 0))`.',
    ],
    explanation:
      'Only a new task lets the loop handle input, other tasks and rendering. `scheduler.yield()` does this and resumes your code with priority; `setTimeout` works in every browser. A resolved promise only waits for the microtask queue.',
  },
  {
    id: 'fix-frozen-loop',
    kind: 'fix',
    title: 'Fix the frozen UI',
    level: 'hard',
    prompt:
      '`processAll(items, fn)` maps a huge list in one go and freezes the page. Make it `async`: process the items in chunks of 100 and `await` a new task (a `setTimeout`) between chunks, then return all the results in order.',
    starter: `function processAll(items, fn) {
  return items.map(fn);
}
`,
    solution: `async function processAll(items, fn) {
  const results = [];
  for (let start = 0; start < items.length; start += 100) {
    for (const item of items.slice(start, start + 100)) {
      results.push(fn(item));
    }
    if (start + 100 < items.length) {
      await new Promise((resolve) => setTimeout(resolve, 0)); // let the browser breathe
    }
  }
  return results;
}
`,
    tests: `const range = (n) => Array.from({ length: n }, (_, i) => i);
test('returns a promise of every result, in order', async () => {
  const pending = processAll(range(250), (n) => n * 2);
  expect(pending).toBeInstanceOf(Promise);
  const results = await pending;
  expect(results).toHaveLength(250);
  expect(results[0]).toBe(0);
  expect(results[249]).toBe(498);
});
test('other tasks get a turn while it works', async () => {
  let ticked = false;
  let sawTick = false;
  setTimeout(() => {
    ticked = true;
  }, 0);
  await processAll(range(1000), (n) => {
    if (ticked) sawTick = true;
    return n;
  });
  expect(sawTick).toBe(true);
});
test('works for an empty list', async () => {
  expect(await processAll([], (n) => n)).toEqual([]);
});`,
    hints: [
      'Make it `async function processAll(...)` and collect results in an array.',
      'Loop in steps of 100. After each chunk, `await new Promise((resolve) => setTimeout(resolve, 0))`.',
    ],
    explanation:
      'Between chunks the function awaits a timer, which is a new task: the browser can handle clicks, run other timers and paint before the next chunk. `await Promise.resolve()` would not help, because it\u2019s only a microtask.',
  },
] satisfies Exercise[];
