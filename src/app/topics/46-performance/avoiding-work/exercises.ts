import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'dedupe-requests',
    kind: 'write',
    title: 'One request for all',
    level: 'medium',
    interview: true,
    prompt:
      'Write `shareRequests(load)`. The returned function takes an id and gives a promise. While a request for an id is running, further calls with the same id get the **same** promise. When it’s finished (good or bad), the next call starts a new request.',
    starter: `function shareRequests(load) {
  const cache = new Map();
  return async (id) => {
    if (!cache.has(id)) cache.set(id, await load(id));
    return cache.get(id);
  };
}
`,
    solution: `function shareRequests(load) {
  const running = new Map();

  return (id) => {
    if (!running.has(id)) {
      const promise = Promise.resolve(load(id)).finally(() => running.delete(id));
      running.set(id, promise);
    }
    return running.get(id);
  };
}
`,
    tests: `function setup() {
  const calls = [];
  const load = (id) => {
    calls.push(id);
    return new Promise((resolve, reject) => setTimeout(() => (id === 'bad' ? reject(new Error('no')) : resolve(\`\${id}\${calls.length}\`)), 5));
  };
  return { calls, get: shareRequests(load) };
}
test('shares while it is running', async () => {
  const { calls, get } = setup();
  const [a, b] = await Promise.all([get('x'), get('x')]);
  expect(calls).toEqual(['x']);
  expect(a).toBe(b);
});
test('different ids are separate', async () => {
  const { calls, get } = setup();
  await Promise.all([get('x'), get('y')]);
  expect(calls).toEqual(['x', 'y']);
});
test('a new request afterwards, also after an error', async () => {
  const { calls, get } = setup();
  await get('x');
  await get('x');
  expect(calls.length).toBe(2);
  await get('bad').catch(() => {});
  await get('bad').catch(() => {});
  expect(calls.length).toBe(4);
});`,
    hints: [
      'In the starter the entry is only written after the `await`. Too late for a second call.',
      'Store the promise at once, and remove it in `finally`.',
    ],
    explanation:
      'This is how TanStack Query and others avoid double requests when three components need the same user at the same time.',
  },
] satisfies Exercise[];
