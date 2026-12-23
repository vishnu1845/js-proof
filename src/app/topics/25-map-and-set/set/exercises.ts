import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'set-puzzle',
    kind: 'predict',
    title: 'What stays in the Set?',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const set = new Set([1, '1', NaN, NaN, 1]);
console.log(set.size);

set.add({ a: 1 }).add({ a: 1 });
console.log(set.size);

console.log([...new Set('hello')].join(''));
console.log(set[0]);`,
    solution: `// 1 and '1' are different, NaN is stored once: 3 values.
// Each { a: 1 } is a new object: 5 values.
// 'hello' gives letters, with l only once. A Set has no indexes.`,
    output: ['3', '5', 'helo', 'undefined'],
    hints: [
      "Does a `Set` convert `1` to `'1'`?",
      'Two objects that look the same: one value or two?',
      'What do you get when you loop over a text?',
    ],
    explanation:
      'A `Set` doesn’t convert types, treats `NaN` as equal to itself, and compares objects by reference. And there is no `set[0]`: use `[...set][0]`.',
  },
  {
    id: 'unique-by',
    kind: 'write',
    title: 'Unique objects by id',
    level: 'medium',
    interview: true,
    prompt:
      'Write `uniqueBy(list, fn)`. `fn(item)` returns the value that must be unique, for example the id. Keep the **first** item for each value, in the old order.',
    starter: `function uniqueBy(list, fn) {
  return [...new Set(list)];
}
`,
    solution: `function uniqueBy(list, fn) {
  const seen = new Set();
  return list.filter((item) => {
    const key = fn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
`,
    tests: `const list = [
  { id: 1, name: 'Luffy' },
  { id: 2, name: 'Zoro' },
  { id: 1, name: 'Luffy again' },
];
test('keeps the first item for each id', () => {
  expect(uniqueBy(list, (x) => x.id)).toEqual([
    { id: 1, name: 'Luffy' },
    { id: 2, name: 'Zoro' },
  ]);
});
test('works with any key', () => {
  expect(uniqueBy(['Nami', 'Neji', 'Goku'], (name) => name[0])).toEqual(['Nami', 'Goku']);
});
test('keeps 1 and "1" apart', () => {
  expect(uniqueBy([1, '1', 1], (x) => x)).toEqual([1, '1']);
});
test('an empty list, and no change to the input', () => {
  expect(uniqueBy([], (x) => x)).toEqual([]);
  uniqueBy(list, (x) => x.id);
  expect(list.length).toBe(3);
});`,
    hints: [
      '`new Set(list)` compares objects by reference. Compare what `fn` returns.',
      'Keep a `Set` of the keys you have already seen.',
      'In `filter`: seen before → `false`. New → remember it and return `true`.',
    ],
    explanation:
      'The `Set` remembers the keys, not the items. Each check is fast, so the whole list needs only one loop: O(n).',
  },
] satisfies Exercise[];
