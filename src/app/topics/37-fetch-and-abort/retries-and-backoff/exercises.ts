import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'retry-backoff',
    kind: 'write',
    title: 'Retry the right errors',
    level: 'medium',
    interview: true,
    prompt:
      'Write `retryFetch(send, { times = 3, sleep })`. `send()` returns a promise of a `Response`. Try again when it rejects, or for status 429 and 500–599. Before try 2, 3, … call `await sleep(1000)`, `sleep(2000)`, `sleep(4000)`, … After the last try, return the last response or throw the last error.',
    starter: `async function retryFetch(send, { times = 3, sleep } = {}) {
  return send();
}
`,
    solution: `const canRetry = (status) => status === 429 || status >= 500;

async function retryFetch(send, { times = 3, sleep } = {}) {
  for (let i = 1; ; i++) {
    const last = i >= times;
    try {
      const response = await send();
      if (last || !canRetry(response.status)) return response;
    } catch (error) {
      if (last) throw error;
    }
    await sleep(1000 * 2 ** (i - 1));
  }
}
`,
    tests: `function setup(...answers) {
  const waits = [];
  let calls = 0;
  const send = async () => {
    const answer = answers[calls++];
    if (answer instanceof Error) throw answer;
    return new Response('', { status: answer });
  };
  return { send, waits, calls: () => calls, options: { sleep: async (ms) => { waits.push(ms); } } };
}
test('good answer: no second try', async () => {
  const s = setup(200);
  expect((await retryFetch(s.send, s.options)).status).toBe(200);
  expect(s.calls()).toBe(1);
});
test('waits longer each time', async () => {
  const s = setup(503, new Error('offline'), 200);
  expect((await retryFetch(s.send, s.options)).status).toBe(200);
  expect(s.waits).toEqual([1000, 2000]);
});
test('404 is final', async () => {
  const s = setup(404, 200);
  expect((await retryFetch(s.send, s.options)).status).toBe(404);
  expect(s.calls()).toBe(1);
});
test('gives up after the last try', async () => {
  const s = setup(500, 429, 502, 200);
  expect((await retryFetch(s.send, s.options)).status).toBe(502);
  const e = setup(new Error('a'), new Error('b'));
  expect(await retryFetch(e.send, { times: 2, ...e.options }).catch((x) => x.message)).toBe('b');
});`,
    hints: [
      'Two kinds of failure: a rejected promise, and a response with a bad status.',
      'Is this the last try? Then return or throw what you have.',
      'The time: `1000 * 2 ** (i - 1)`.',
    ],
    explanation:
      "Passing `sleep` in as an argument makes the test fast: nobody really waits. That's a trick worth knowing for all code with timers.",
  },
] satisfies Exercise[];
