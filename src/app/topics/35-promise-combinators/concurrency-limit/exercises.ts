import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'promise-pool',
    kind: 'write',
    title: 'Write a promise pool',
    level: 'hard',
    interview: true,
    prompt:
      'Write `promisePool(tasks, limit)`. `tasks` are functions that return a promise. Run at most `limit` at the same time, start the next one as soon as one is done, and return all results in the order of the tasks. If a task fails, reject.',
    starter: `function promisePool(tasks, limit) {
  return Promise.all(tasks.map((task) => task()));
}
`,
    solution: `async function promisePool(tasks, limit) {
  const results = [];
  let next = 0;

  async function worker() {
    while (next < tasks.length) {
      const i = next++;
      results[i] = await tasks[i]();
    }
  }

  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}
`,
    tests: `const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
function tracked(times) {
  const state = { running: 0, most: 0 };
  state.tasks = times.map((ms, i) => async () => {
    state.running++;
    state.most = Math.max(state.most, state.running);
    await wait(ms);
    state.running--;
    return i;
  });
  return state;
}
test('results in the order of the tasks', async () => {
  expect(await promisePool([() => wait(15, 'a'), () => wait(5, 'b'), () => wait(1, 'c')], 2)).toEqual(['a', 'b', 'c']);
});
test('never more than the limit', async () => {
  const state = tracked([10, 5, 5, 10, 5]);
  await promisePool(state.tasks, 2);
  expect(state.most).toBe(2);
});
test('works when the limit is bigger than the list', async () => {
  expect(await promisePool([() => wait(1, 'x')], 5)).toEqual(['x']);
  expect(await promisePool([], 3)).toEqual([]);
});
test('a failed task rejects', async () => {
  const result = await promisePool([() => wait(1), () => Promise.reject(new Error('bad'))], 1).catch((e) => e.message);
  expect(result).toBe('bad');
});`,
    hints: [
      'Write one worker first: a loop that takes the next task and waits for it.',
      'All workers share one `next` counter. `const i = next++;`',
      'Start `limit` workers and wait for them with `Promise.all`.',
    ],
    explanation:
      'Each worker is a normal loop with `await`. Because they share the counter, no task runs twice, and a worker that finishes early simply takes the next one.',
  },
] satisfies Exercise[];
