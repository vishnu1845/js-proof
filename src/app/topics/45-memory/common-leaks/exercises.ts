import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'leaking-clock',
    kind: 'fix',
    title: 'The clock that never stops',
    level: 'easy',
    interview: true,
    prompt:
      '`createClock(onTick)` returns `{ start, stop }`. Users report that it runs faster and faster, and never stops. Fix it: several `start()` calls must not make several timers, and `stop()` must really stop it. After that, `start()` works again.',
    starter: `function createClock(onTick, ms = 1000) {
  return {
    start() {
      setInterval(onTick, ms);
    },
    stop() {
      onTick = () => {};
    },
  };
}
`,
    solution: `function createClock(onTick, ms = 1000) {
  let id = null;

  return {
    start() {
      id ??= setInterval(onTick, ms);
    },
    stop() {
      clearInterval(id);
      id = null;
    },
  };
}
`,
    tests: `function watchTimers(fn) {
  const real = [globalThis.setInterval, globalThis.clearInterval];
  const active = new Map();
  let next = 1;
  globalThis.setInterval = (callback) => { active.set(next, callback); return next++; };
  globalThis.clearInterval = (id) => { active.delete(id); };
  try { fn(active); } finally { [globalThis.setInterval, globalThis.clearInterval] = real; }
}
const tick = (active) => [...active.values()].forEach((callback) => callback());
test('only one timer', () => watchTimers((active) => {
  let ticks = 0;
  const clock = createClock(() => ticks++);
  clock.start();
  clock.start();
  expect(active.size).toBe(1);
  tick(active);
  expect(ticks).toBe(1);
}));
test('stop removes the timer', () => watchTimers((active) => {
  const clock = createClock(() => {});
  clock.start();
  clock.stop();
  expect(active.size).toBe(0);
}));
test('start works again', () => watchTimers((active) => {
  let ticks = 0;
  const clock = createClock(() => ticks++);
  clock.start();
  clock.stop();
  clock.start();
  tick(active);
  expect(ticks).toBe(1);
  expect(active.size).toBe(1);
}));`,
    hints: [
      'Where is the id of the timer? You need it to stop the timer.',
      "If there's an id already, don't start another one.",
    ],
    explanation:
      'The starter only replaced the function; the timer itself went on forever. And every `start()` added one more. Keep the id, and set it to `null` after stopping.',
  },
] satisfies Exercise[];
