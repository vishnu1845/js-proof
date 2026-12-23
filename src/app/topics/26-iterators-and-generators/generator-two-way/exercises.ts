import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'async-runner',
    kind: 'polyfill',
    title: 'Build async/await from a generator',
    level: 'hard',
    prompt:
      'Write `spawn(generatorFn)`. It runs a generator that yields promises. The value of each promise is sent back in, a failed promise is thrown inside the generator. `spawn` returns a promise of the generator’s `return` value.',
    starter: `function spawn(generatorFn) {
  const it = generatorFn();
  return it.next().value;
}
`,
    solution: `function spawn(generatorFn) {
  const it = generatorFn();

  return new Promise((resolve, reject) => {
    function step(method, input) {
      let result;
      try {
        result = it[method](input);
      } catch (error) {
        return reject(error); // the generator didn't catch it
      }
      if (result.done) return resolve(result.value);
      Promise.resolve(result.value).then(
        (value) => step('next', value),
        (error) => step('throw', error),
      );
    }
    step('next');
  });
}
`,
    tests: `const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
test('sends the values back in', async () => {
  const sum = await spawn(function* () {
    const a = yield wait(2, 1);
    const b = yield wait(2, 2);
    return a + b;
  });
  expect(sum).toBe(3);
});
test('failed promises can be caught inside', async () => {
  const text = await spawn(function* () {
    try { yield Promise.reject(new Error('down')); } catch (e) { return 'saved from ' + e.message; }
  });
  expect(text).toBe('saved from down');
});
test('errors that nobody catches reject', async () => {
  expect(await spawn(function* () { throw new Error('boom'); }).catch((e) => e.message)).toBe('boom');
});
test('normal values work too', async () => {
  expect(await spawn(function* () { return (yield 5) * 2; })).toBe(10);
});`,
    hints: [
      'Write one function `step` that calls `next` or `throw`, and then waits for the promise.',
      'Done? Then `resolve`. Not done? `then(step with next, step with throw)`.',
      'Put the call of `it[method](input)` into `try/catch`.',
    ],
    explanation:
      "That's really how tools turned `async/await` into older JavaScript. `yield` plays `await`, and `step` is the engine that waits.",
  },
] satisfies Exercise[];
