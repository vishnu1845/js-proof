import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'with-cache-log',
    kind: 'write',
    title: 'Two decorators',
    level: 'medium',
    interview: true,
    prompt:
      "Write `withRetry(fn, times)` for async functions: try up to `times` times, then throw the last error. And `withLog(fn, log)`: also for async functions, it calls `log('start name')`, then `log('ok name')` or `log('error name')`, with the function’s name. Both return the result, pass on `this` and all arguments, and keep the `name` of the function.",
    starter: `function withRetry(fn, times) {
  return async (...args) => fn(...args);
}

function withLog(fn, log) {
  return (...args) => {
    log(\`start \${fn.name}\`);
    const result = fn(...args);
    log(\`ok \${fn.name}\`);
    return result;
  };
}
`,
    solution: `const keepName = (wrapper, fn) => Object.defineProperty(wrapper, 'name', { value: fn.name });

function withRetry(fn, times) {
  return keepName(async function (...args) {
    for (let i = 1; ; i++) {
      try {
        return await fn.apply(this, args);
      } catch (error) {
        if (i >= times) throw error;
      }
    }
  }, fn);
}

function withLog(fn, log) {
  return keepName(async function (...args) {
    log(\`start \${fn.name}\`);
    try {
      const result = await fn.apply(this, args);
      log(\`ok \${fn.name}\`);
      return result;
    } catch (error) {
      log(\`error \${fn.name}\`);
      throw error;
    }
  }, fn);
}
`,
    tests: `const shaky = (failures) => {
  let calls = 0;
  return async function load(x) { if (++calls <= failures) throw new Error(\`fail \${calls}\`); return x; };
};
const messageOf = (promise) => promise.then(() => 'no error', (e) => e.message);
test('withRetry', async () => {
  expect(await withRetry(shaky(2), 3)('data')).toBe('data');
  expect(await messageOf(withRetry(shaky(5), 3)('x'))).toBe('fail 3');
});
test('withLog waits for the end', async () => {
  const log = [];
  await withLog(shaky(0), (x) => log.push(x))('x');
  await withLog(shaky(1), (x) => log.push(x))('x').catch(() => {});
  expect(log).toEqual(['start load', 'ok load', 'start load', 'error load']);
});
test('layers together', async () => {
  const log = [];
  const load = withRetry(withLog(shaky(1), (x) => log.push(x)), 2);
  expect(await load('x')).toBe('x');
  expect(log).toEqual(['start load', 'error load', 'start load', 'ok load']);
  expect(load.name).toBe('load');
});
test('keeps this', async () => {
  const shop = { name: 'Ichiraku', getName: withRetry(async function () { return this.name; }, 1) };
  expect(await shop.getName()).toBe('Ichiraku');
});`,
    hints: [
      '`await fn.apply(this, args)` inside the `try`.',
      'The `name` of a function can be set with `Object.defineProperty`.',
    ],
    explanation:
      'Because each layer keeps the form, they fit into each other in any order. `withLog(withRetry(fn))` would log only once for all tries.',
  },
] satisfies Exercise[];
