import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'worker-calls',
    kind: 'write',
    title: 'Promises for a worker',
    level: 'hard',
    interview: true,
    prompt:
      'Write `createClient(worker)`. It returns `call(task, data)`, which sends `{ id, task, data }` with a new id each time and gives back a promise. The worker answers with `{ id, result }` or `{ id, error }` through `worker.onmessage`. Answers can come in any order. An error rejects with an `Error`.',
    starter: `function createClient(worker) {
  return (task, data) =>
    new Promise((resolve) => {
      worker.onmessage = (event) => resolve(event.data.result);
      worker.postMessage({ task, data });
    });
}
`,
    solution: `function createClient(worker) {
  const waiting = new Map();
  let nextId = 1;

  worker.onmessage = ({ data: { id, result, error } }) => {
    const { resolve, reject } = waiting.get(id);
    waiting.delete(id);
    if (error === undefined) resolve(result);
    else reject(new Error(error));
  };

  return (task, data) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      waiting.set(id, { resolve, reject });
      worker.postMessage({ id, task, data });
    });
}
`,
    tests: `const makeWorker = () => ({
  sent: [],
  postMessage(message) { this.sent.push(message); },
  answer(message) { this.onmessage({ data: message }); },
});
test('sends a message with an id', () => {
  const worker = makeWorker();
  createClient(worker)('sum', [1, 2]);
  expect(worker.sent[0].task).toBe('sum');
  expect(worker.sent[0].data).toEqual([1, 2]);
  expect(worker.sent[0].id === undefined).toBe(false);
});
test('answers in another order', async () => {
  const worker = makeWorker();
  const call = createClient(worker);
  const results = Promise.all([call('a'), call('b')]);
  const [a, b] = worker.sent;
  worker.answer({ id: b.id, result: 'B' });
  worker.answer({ id: a.id, result: 'A' });
  expect(await results).toEqual(['A', 'B']);
});
test('errors', async () => {
  const worker = makeWorker();
  const promise = createClient(worker)('boom').catch((e) => e);
  worker.answer({ id: worker.sent[0].id, error: 'No such task' });
  const error = await promise;
  expect(error).toBeInstanceOf(Error);
  expect(error.message).toBe('No such task');
});`,
    hints: [
      'Keep the open calls in a `Map`: id → `{ resolve, reject }`.',
      'Set `onmessage` once, not for each call.',
    ],
    explanation:
      'Messages have no "answer". The id connects question and answer. The same idea is used for WebSockets, for browser extensions and in `comlink`.',
  },
] satisfies Exercise[];
