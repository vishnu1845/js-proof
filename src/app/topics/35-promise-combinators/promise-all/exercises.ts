import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-promise-all',
    kind: 'polyfill',
    title: 'Write your own Promise.all',
    level: 'hard',
    interview: true,
    prompt:
      'Write `promiseAll(list)` without `Promise.all`. It returns a promise with all results in the order of the list, and rejects with the first error. Values that aren’t promises count as fulfilled. An empty list gives `[]`.',
    starter: `function promiseAll(list) {
  return new Promise((resolve, reject) => {
    const results = [];
    for (const item of list) {
      item.then((value) => {
        results.push(value);
        if (results.length === list.length) resolve(results);
      });
    }
  });
}
`,
    solution: `function promiseAll(list) {
  return new Promise((resolve, reject) => {
    const results = [];
    let left = list.length;
    if (left === 0) resolve(results);

    list.forEach((item, i) => {
      Promise.resolve(item).then((value) => {
        results[i] = value; // keep the order of the list
        left--;
        if (left === 0) resolve(results);
      }, reject);
    });
  });
}
`,
    tests: `const wait = (ms, value) => new Promise((resolve) => setTimeout(resolve, ms, value));
test('keeps the order of the list', async () => {
  expect(await promiseAll([wait(20, 'a'), wait(5, 'b')])).toEqual(['a', 'b']);
});
test('accepts values that are not promises', async () => {
  expect(await promiseAll([1, wait(5, 2), undefined])).toEqual([1, 2, undefined]);
});
test('rejects with the first error', async () => {
  let message = 'did not reject';
  await promiseAll([wait(5, 1), Promise.reject(new Error('down'))]).catch((e) => { message = e.message; });
  expect(message).toBe('down');
});
test('an empty list', async () => {
  expect(await promiseAll([])).toEqual([]);
});`,
    hints: [
      '`push` gives the order of finishing. Use the index: `results[i] = value`.',
      'Count how many are left, because `results.length` is wrong as soon as you set index 1 before index 0. And what if the list is empty?',
      '`Promise.resolve(item)` turns every value into a promise. Pass `reject` as the second argument of `then`.',
    ],
    explanation:
      'Three details decide this question: the index keeps the order, a counter knows when all are done, and the empty list must resolve too. Calling `reject` again later does nothing, because a promise settles only once.',
  },
  {
    id: 'all-puzzle',
    kind: 'predict',
    title: 'What does Promise.all give you?',
    level: 'easy',
    prompt: 'What does this code log?',
    starter: `const slow = new Promise((resolve) => setTimeout(resolve, 20, 'slow'));
const fast = new Promise((resolve) => setTimeout(resolve, 5, 'fast'));

Promise.all([slow, fast, 3]).then((results) => console.log(results));

Promise.all([slow, Promise.reject(new Error('oops'))])
  .then(() => console.log('all good'))
  .catch((error) => console.log(error.message));`,
    solution: `// The second one rejects at once, without waiting for slow.
// The first one waits for slow. Its results are in list order, and 3 is allowed.`,
    output: ['oops', "['slow', 'fast', 3]"],
    hints: [
      'Does `Promise.all` wait for the others when one has failed?',
      'The order of the results: list order, or who was first?',
    ],
    explanation:
      'A failure ends `Promise.all` immediately. Success needs all of them, and the results are always in the order of the list.',
  },
] satisfies Exercise[];
