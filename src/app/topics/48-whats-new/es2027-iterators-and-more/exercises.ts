import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'zip-and-chunk',
    kind: 'write',
    title: 'chunks and zipKeyed',
    level: 'medium',
    interview: true,
    prompt:
      'Write two generators for any iterable (not only arrays). `chunks(iterable, size)` yields packets of `size`; the last one can be shorter. `zipKeyed(lists)` takes an object like `{ name: [...], power: [...] }` and yields objects `{ name, power }` until the shortest list ends. Don’t read more values than needed.',
    starter: `function* chunks(iterable, size) {
  for (const value of iterable) yield [value];
}

function* zipKeyed(lists) {}
`,
    solution: `function* chunks(iterable, size) {
  let packet = [];
  for (const value of iterable) {
    packet.push(value);
    if (packet.length === size) {
      yield packet;
      packet = [];
    }
  }
  if (packet.length > 0) yield packet;
}

function* zipKeyed(lists) {
  const iterators = Object.entries(lists).map(([key, list]) => [key, list[Symbol.iterator]()]);

  while (true) {
    const result = {};
    for (const [key, iterator] of iterators) {
      const { value, done } = iterator.next();
      if (done) return;
      result[key] = value;
    }
    yield result;
  }
}
`,
    tests: `function* endless() { for (let n = 1; ; n++) yield n; }
test('chunks', () => {
  expect([...chunks([1, 2, 3, 4, 5], 2)]).toEqual([[1, 2], [3, 4], [5]]);
  expect([...chunks('abcd', 2)]).toEqual([['a', 'b'], ['c', 'd']]);
  expect([...chunks([], 3)]).toEqual([]);
});
test('chunks of an endless list', () => {
  expect(chunks(endless(), 3).next().value).toEqual([1, 2, 3]);
});
test('zipKeyed ends with the shortest', () => {
  const heroes = zipKeyed({ id: endless(), name: ['Goku', 'Vegeta'] });
  expect([...heroes]).toEqual([{ id: 1, name: 'Goku' }, { id: 2, name: 'Vegeta' }]);
});`,
    hints: [
      "`chunks`: collect in an array, `yield` it when it's full, start a new one.",
      '`zipKeyed`: get the iterators with `list[Symbol.iterator]()` and call `next()` on each.',
      'As soon as one is `done`, stop.',
    ],
    explanation:
      "Because generators are lazy, both work with endless sources. That's the difference to a version that first turns everything into arrays.",
  },
] satisfies Exercise[];
