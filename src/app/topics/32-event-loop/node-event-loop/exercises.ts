import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'set-immediate-polyfill',
    kind: 'polyfill',
    title: 'A setImmediate for the browser',
    level: 'hard',
    prompt:
      'Browsers don\u2019t have `setImmediate`. Write `immediate(fn, ...args)` that calls `fn(...args)` in a **new task**, without the timer clamp of `setTimeout`, using a `MessageChannel`. Calls must run in the order they were made.',
    starter: `function immediate(fn, ...args) {
  fn(...args); // runs now: should be a new task
}
`,
    solution: `const queue = [];
const channel = new MessageChannel();
channel.port1.onmessage = () => {
  const [fn, args] = queue.shift();
  fn(...args);
};

function immediate(fn, ...args) {
  queue.push([fn, args]);
  channel.port2.postMessage(null); // a message is a task, with no 4 ms clamp
}
`,
    tests: `const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
test('does not run synchronously', async () => {
  let ran = false;
  immediate(() => {
    ran = true;
  });
  expect(ran).toBe(false);
  await wait(20);
  expect(ran).toBe(true);
});
test('runs after microtasks', async () => {
  const log = [];
  immediate(() => log.push('immediate'));
  Promise.resolve().then(() => log.push('microtask'));
  await wait(20);
  expect(log).toEqual(['microtask', 'immediate']);
});
test('passes arguments and keeps the order', async () => {
  const log = [];
  immediate((name) => log.push(name), 'Luffy');
  immediate((name) => log.push(name), 'Zoro');
  immediate((a, b) => log.push(a + b), 'Na', 'mi');
  await wait(20);
  expect(log).toEqual(['Luffy', 'Zoro', 'Nami']);
});`,
    hints: [
      'Create one `MessageChannel`. A message posted on `port2` triggers `port1.onmessage` as a new task.',
      'Keep a queue of `[fn, args]`; each message runs the oldest entry.',
    ],
    explanation:
      'Every `postMessage` queues a task, and messages arrive in order, so each one runs the oldest waiting callback. Real `setImmediate` polyfills for browsers use this trick; Node\u2019s own `setImmediate` runs in the check phase instead.',
  },
  {
    id: 'same-everywhere',
    kind: 'predict',
    title: 'The same in Node and browsers',
    level: 'medium',
    prompt:
      'This code uses only APIs that exist in both browsers and Node, and logs the same order in both. What is it?',
    starter: `setTimeout(() => console.log('timeout 1'), 0);

(async () => {
  console.log('async start');
  await null;
  console.log('async after await');
  setTimeout(() => console.log('timeout 2'), 0);
})();

queueMicrotask(() => console.log('microtask'));
console.log('sync end');`,
    solution: `// Sync: async start, sync end.
// Microtasks in order: the await continuation (queues timeout 2), then queueMicrotask.
// Tasks: timeout 1 (queued first), then timeout 2.`,
    output: ['async start', 'sync end', 'async after await', 'microtask', 'timeout 1', 'timeout 2'],
    hints: [
      'The async function runs synchronously until `await`.',
      'Which microtask was queued first: the `await` or the `queueMicrotask`?',
    ],
    explanation:
      'Sync code, then microtasks in queue order (the `await` continuation was queued before `queueMicrotask`), then timers in the order they were set. These rules are shared by browsers and Node.',
  },
] satisfies Exercise[];
