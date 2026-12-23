import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'combinator-puzzle',
    kind: 'predict',
    title: 'Four combinators, one list',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const ok = (ms, v) => new Promise((resolve) => setTimeout(resolve, ms, v));
const bad = (ms, v) => new Promise((_, reject) => setTimeout(reject, ms, v));

const list = [ok(10, 'x'), bad(5, 'y'), ok(20, 'z')];

const log = (name) => [(v) => console.log(name, 'ok', v), (e) => console.log(name, 'error', e)];

Promise.race(list).then(...log('race'));
Promise.any(list).then(...log('any'));
Promise.allSettled(list).then((r) => console.log('settled', r.length));`,
    solution: `// After 5 ms 'y' fails: race takes it. After 10 ms 'x' succeeds: any takes it.
// After 20 ms all are finished: allSettled is done.`,
    output: ['race error y', 'any ok x', 'settled 3'],
    hints: ['What happens first, after 5 ms?', 'Which one ignores failures?'],
    explanation:
      'Go along the time line: 5 ms, 10 ms, 20 ms. `race` is decided by the first event, `any` by the first success, `allSettled` by the last event.',
  },
  {
    id: 'load-dashboard',
    kind: 'write',
    title: 'Must have, nice to have',
    level: 'medium',
    prompt:
      'Write `loadDashboard({ getUser, getOrders, getAds })`. Each one returns a promise. Start all three at the same time. The user and the orders are needed: if one fails, reject with that error. The ads are optional: if they fail, use `[]`. Return `{ user, orders, ads }`.',
    starter: `async function loadDashboard({ getUser, getOrders, getAds }) {
  const user = await getUser();
  const orders = await getOrders();
  const ads = await getAds();
  return { user, orders, ads };
}
`,
    solution: `async function loadDashboard({ getUser, getOrders, getAds }) {
  const [user, orders, ads] = await Promise.all([
    getUser(),
    getOrders(),
    getAds().catch(() => []), // optional
  ]);
  return { user, orders, ads };
}
`,
    tests: `const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
const good = { getUser: () => wait(5, 'Nami'), getOrders: () => wait(5, [1]), getAds: () => wait(5, ['ad']) };
test('loads all three', async () => {
  expect(await loadDashboard(good)).toEqual({ user: 'Nami', orders: [1], ads: ['ad'] });
});
test('failed ads become an empty list', async () => {
  const result = await loadDashboard({ ...good, getAds: () => Promise.reject(new Error('ads')) });
  expect(result.ads).toEqual([]);
  expect(result.user).toBe('Nami');
});
test('a failed user rejects', async () => {
  const message = await loadDashboard({ ...good, getUser: () => Promise.reject(new Error('no user')) }).catch((e) => e.message);
  expect(message).toBe('no user');
});
test('starts all at the same time', async () => {
  const started = [];
  const track = (name) => () => { started.push(name); return wait(10, name); };
  const promise = loadDashboard({ getUser: track('user'), getOrders: track('orders'), getAds: track('ads') });
  expect(started).toEqual(['user', 'orders', 'ads']);
  await promise;
});`,
    hints: [
      'Call all three functions before the first `await`.',
      '`Promise.all` for the group, and a `catch` only on the ads.',
    ],
    explanation:
      'The `catch` on the ads turns their failure into a normal value. For the other two, `Promise.all` passes the error on.',
  },
] satisfies Exercise[];
