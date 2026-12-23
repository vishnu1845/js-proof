import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-map',
    kind: 'polyfill',
    title: 'Write your own map',
    level: 'medium',
    interview: true,
    prompt:
      'Write `myMap(list, fn)` without using `map`. Call `fn(item, index, list)` for each item and return a new array with the results. Don’t change `list`.',
    starter: `function myMap(list, fn) {
  // …
}
`,
    solution: `function myMap(list, fn) {
  const result = [];
  for (let i = 0; i < list.length; i++) {
    result.push(fn(list[i], i, list));
  }
  return result;
}
`,
    tests: `test('changes every item', () => {
  expect(myMap([1, 2, 3], (n) => n * 2)).toEqual([2, 4, 6]);
});
test('passes item, index and list', () => {
  const list = ['a', 'b'];
  const calls = [];
  myMap(list, (...args) => calls.push(args));
  expect(calls).toEqual([['a', 0, list], ['b', 1, list]]);
});
test('keeps the same length, also for undefined results', () => {
  expect(myMap([1, 2], () => {})).toEqual([undefined, undefined]);
  expect(myMap([], (n) => n)).toEqual([]);
});
test('leaves the input alone', () => {
  const list = [1, 2];
  expect(myMap(list, (n) => n)).not.toBe(list);
  expect(list).toEqual([1, 2]);
});`,
    hints: [
      'Start with an empty array and a loop.',
      'In each round, call `fn` with the item, the index and the list, and `push` what it returns.',
    ],
    explanation:
      '`map` is a loop that collects what your function returns. The real one also skips holes; say that in the interview as an extra point.',
  },
  {
    id: 'braces-puzzle',
    kind: 'predict',
    title: 'Braces and map',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const ids = [1, 2];

console.log(ids.map((id) => { id }));
console.log(ids.map((id) => ({ id })));

const users = [{ name: 'Light' }];
const copy = users.map((user) => user);
copy[0].name = 'Kira';
console.log(users[0].name, copy === users);`,
    solution: `// 1. { id } is a function body here, with no return: undefined each time.
// 2. ({ id }) is an object.
// 3. The array is new, but the object inside is shared.`,
    output: ['[undefined, undefined]', '[{id: 1}, {id: 2}]', 'Kira false'],
    hints: [
      'Is `{ id }` after the arrow an object or a function body?',
      '`map` makes a new array. Does it copy the objects inside?',
    ],
    explanation:
      'After an arrow, `{` starts a function body, so nothing is returned. With `( )` around it, it is an object. And `map` returns a new array that holds the same objects.',
  },
] satisfies Exercise[];
