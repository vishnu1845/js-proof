import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'worker-pool',
    kind: 'write',
    title: 'Share the work',
    level: 'hard',
    prompt:
      'Write `splitWork(items, workers)`. `workers` is a list of async functions; each takes a list of items and returns a list of results. Cut `items` into as many parts as there are workers. The parts are next to each other and their sizes differ by at most 1 (bigger ones first). Run all at the same time and return all results in the original order. Workers without items aren’t called.',
    starter: `async function splitWork(items, workers) {
  return workers[0](items);
}
`,
    solution: `async function splitWork(items, workers) {
  const small = Math.floor(items.length / workers.length);
  const extra = items.length % workers.length; // this many parts get one more
  const jobs = [];
  let start = 0;

  workers.forEach((work, i) => {
    const size = small + (i < extra ? 1 : 0);
    if (size === 0) return;
    jobs.push(work(items.slice(start, start + size)));
    start += size;
  });
  return (await Promise.all(jobs)).flat(1);
}
`,
    tests: `const makeWorkers = (count) => {
  const got = [];
  const workers = Array.from({ length: count }, (_, i) => async (part) => {
    got.push(part);
    await new Promise((resolve) => setTimeout(resolve, (count - i) * 3));
    return part.map((x) => x * 10);
  });
  return { workers, got };
};
test('equal parts, original order', async () => {
  const { workers, got } = makeWorkers(3);
  expect(await splitWork([1, 2, 3, 4, 5, 6, 7], workers)).toEqual([10, 20, 30, 40, 50, 60, 70]);
  expect(got).toEqual([[1, 2, 3], [4, 5], [6, 7]]);
});
test('more workers than items', async () => {
  const { workers, got } = makeWorkers(4);
  expect(await splitWork([1, 2], workers)).toEqual([10, 20]);
  expect(got).toEqual([[1], [2]]);
});
test('nothing to do', async () => {
  const { workers, got } = makeWorkers(2);
  expect(await splitWork([], workers)).toEqual([]);
  expect(got).toEqual([]);
});`,
    hints: [
      '`Math.floor(n / k)` for everybody, and the first `n % k` parts get one more.',
      'Start all jobs first, then `Promise.all`. It keeps the order.',
    ],
    explanation:
      'This is the plan of every worker pool: cut, run at the same time, put together. With real workers the functions would be calls with `postMessage`.',
  },
] satisfies Exercise[];
