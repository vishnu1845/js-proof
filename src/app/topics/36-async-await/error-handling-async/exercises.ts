import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'fix-lost-error',
    kind: 'fix',
    title: 'The error nobody catches',
    level: 'medium',
    interview: true,
    prompt:
      '`loadOrDefault(load, fallback)` should give the result of `load()`, or `fallback` if it fails. But the error still reaches the caller. Fix it.',
    starter: `async function loadOrDefault(load, fallback) {
  try {
    return load();
  } catch {
    return fallback;
  }
}
`,
    solution: `async function loadOrDefault(load, fallback) {
  try {
    return await load();
  } catch {
    return fallback;
  }
}
`,
    tests: `test('gives the result', async () => {
  expect(await loadOrDefault(async () => 'data', 'none')).toBe('data');
});
test('gives the fallback when the promise fails', async () => {
  expect(await loadOrDefault(async () => { throw new Error('x'); }, 'none')).toBe('none');
});
test('gives the fallback when load throws at once', async () => {
  expect(await loadOrDefault(() => { throw new Error('x'); }, [])).toEqual([]);
});`,
    hints: [
      'When does the promise fail: while the `try` is running, or later?',
      'Make the function wait inside the `try`.',
    ],
    explanation:
      'Without `await` the function returns the running promise and leaves the `try`. With `await` the error is thrown at that line, and the `catch` gets it.',
  },
  {
    id: 'retry',
    kind: 'write',
    title: 'Try again',
    level: 'medium',
    interview: true,
    prompt:
      'Write `retry(fn, times, delay)`. It calls the async function `fn` until it succeeds, at most `times` times, and waits `delay` ms between the tries. If the last try fails, it rejects with that error.',
    starter: `async function retry(fn, times, delay) {
  return fn();
}
`,
    solution: `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function retry(fn, times, delay) {
  for (let i = 1; ; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i >= times) throw error;
      await sleep(delay);
    }
  }
}
`,
    tests: `function failing(count) {
  let calls = 0;
  const fn = async () => {
    calls++;
    if (calls <= count) throw new Error('fail ' + calls);
    return 'ok after ' + calls;
  };
  return { fn, calls: () => calls };
}
test('no retry when it works', async () => {
  const job = failing(0);
  expect(await retry(job.fn, 3, 1)).toBe('ok after 1');
  expect(job.calls()).toBe(1);
});
test('tries again until it works', async () => {
  expect(await retry(failing(2).fn, 3, 1)).toBe('ok after 3');
});
test('gives up with the last error', async () => {
  const job = failing(9);
  expect(await retry(job.fn, 3, 1).catch((e) => e.message)).toBe('fail 3');
  expect(job.calls()).toBe(3);
});
test('waits between the tries', async () => {
  const start = performance.now();
  await retry(failing(2).fn, 3, 20);
  expect(performance.now() - start).toBeGreaterThan(35);
});`,
    hints: [
      'A loop with `try/catch` inside. `return await fn()` leaves the loop when it works.',
      'In the `catch`: was it the last try? Then `throw error`.',
      'A small helper: `const sleep = (ms) => new Promise((r) => setTimeout(r, ms))`.',
    ],
    explanation:
      '`return await` inside the `try` is the key: it leaves the loop on success and jumps to `catch` on failure. In real apps the delay often grows with each try (exponential backoff).',
  },
] satisfies Exercise[];
