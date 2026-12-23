import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-promise',
    kind: 'polyfill',
    title: 'A small Promise',
    level: 'hard',
    interview: true,
    prompt:
      'Write the class `MyPromise` with `constructor(executor)`, `then(onFulfilled, onRejected)` and `catch(onRejected)`. Follow the six rules from the lesson: one state change, callbacks as microtasks (`queueMicrotask`), `then` returns a new `MyPromise`, waits for returned promises, and turns thrown errors into rejections. Missing callbacks pass the value or error on.',
    starter: `class MyPromise {
  constructor(executor) {
    executor((value) => (this.value = value));
  }

  then(onFulfilled) {
    return onFulfilled(this.value);
  }
}
`,
    solution: `class MyPromise {
  #state = 'pending';
  #value;
  #waiting = [];

  constructor(executor) {
    try {
      executor(
        (value) => this.#resolve(value),
        (error) => this.#settle('rejected', error),
      );
    } catch (error) {
      this.#settle('rejected', error);
    }
  }

  #resolve(value) {
    if (typeof value?.then === 'function') {
      value.then(
        (result) => this.#resolve(result),
        (error) => this.#settle('rejected', error),
      );
    } else {
      this.#settle('fulfilled', value);
    }
  }

  #settle(state, value) {
    if (this.#state !== 'pending') return;
    this.#state = state;
    this.#value = value;
    this.#waiting.forEach((run) => queueMicrotask(run));
  }

  then(onFulfilled, onRejected) {
    return new MyPromise((resolve, reject) => {
      const run = () => {
        const good = this.#state === 'fulfilled';
        const callback = good ? onFulfilled : onRejected;
        if (typeof callback !== 'function') return good ? resolve(this.#value) : reject(this.#value);
        try {
          resolve(callback(this.#value));
        } catch (error) {
          reject(error);
        }
      };

      if (this.#state === 'pending') this.#waiting.push(run);
      else queueMicrotask(run);
    });
  }

  catch(onRejected) {
    return this.then(undefined, onRejected);
  }
}
`,
    tests: `const later = (ms, value) => new MyPromise((resolve) => setTimeout(resolve, ms, value));
const result = (promise) => new Promise((resolve) => promise.then((v) => resolve(['ok', v]), (e) => resolve(['error', e?.message ?? e])));
test('chains, now and later', async () => {
  expect(await result(new MyPromise((r) => r(1)).then((n) => n + 1).then((n) => n * 10))).toEqual(['ok', 20]);
  expect(await result(later(3, 'a').then((x) => x + 'b'))).toEqual(['ok', 'ab']);
});
test('only one state change', async () => {
  expect(await result(new MyPromise((resolve, reject) => { resolve(1); reject(new Error('no')); resolve(2); }))).toEqual(['ok', 1]);
});
test('callbacks run after the sync code', async () => {
  const log = [];
  const promise = new MyPromise((r) => r()).then(() => log.push('then'));
  log.push('sync');
  await result(promise);
  expect(log).toEqual(['sync', 'then']);
});
test('waits for returned promises', async () => {
  expect(await result(later(1, 1).then(() => later(3, 'inner')))).toEqual(['ok', 'inner']);
});
test('errors travel to the next catch', async () => {
  const promise = later(1).then(() => { throw new Error('boom'); }).then(() => 'skipped');
  expect(await result(promise)).toEqual(['error', 'boom']);
  expect(await result(promise.catch((e) => \`saved \${e.message}\`))).toEqual(['ok', 'saved boom']);
  expect(await result(new MyPromise(() => { throw new Error('early'); }))).toEqual(['error', 'early']);
});`,
    hints: [
      'Start with the state, the value and a list of waiting callbacks. A `#settle` function changes the state once.',
      '`then` returns `new MyPromise((resolve, reject) => …)`. Inside, call the callback in a `try`.',
      'If a value has a `then` function, call it instead of storing the value.',
    ],
    explanation:
      'About 50 lines, and nothing about promises is magic any more. In an interview, write the state and `then` first, and explain the rest in words if the time is short.',
  },
] satisfies Exercise[];
