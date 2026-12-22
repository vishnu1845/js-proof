import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'key-order-puzzle',
    kind: 'predict',
    title: 'Key order of {b, 2, a, 1}',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const ranks = { b: 'Genin', 2: 'two', a: 'Chunin', 1: 'one' };
console.log(Object.keys(ranks));

ranks['01'] = 'leading zero';
ranks[-5] = 'negative';
ranks[0] = 'zero';
delete ranks.b;
ranks.b = 'Genin again';

console.log(Object.keys(ranks));`,
    solution: `// Integer keys first, ascending: 1, 2. Then strings as added: b, a.
// '01' and '-5' aren't integer-like: they go with the strings, in insertion order.
// 0 joins the integers. b was deleted and re-added, so it moves to the end.`,
    output: ["['1', '2', 'b', 'a']", "['0', '1', '2', 'a', '01', '-5', 'b']"],
    hints: [
      'Integer-like keys are always listed first, sorted as numbers.',
      'Deleting and re-adding a key moves it to the end of its group.',
    ],
    explanation:
      'Only canonical non-negative integers count as integer keys, and they\u2019re sorted. Everything else keeps insertion order, so a key removed and added again lands at the end.',
  },
  {
    id: 'index-by-id',
    kind: 'write',
    title: 'Index by ID without losing order',
    level: 'medium',
    prompt:
      'Write `indexById(items)` that returns a `Map` from each item\u2019s `id` (a number) to the item, keeping the items\u2019 original order when iterated. (An object would re-sort numeric keys.)',
    starter: `function indexById(items) {
  const index = {};
  for (const item of items) index[item.id] = item;
  return index;
}
`,
    solution: `function indexById(items) {
  const index = new Map(); // keeps insertion order for any key type
  for (const item of items) index.set(item.id, item);
  return index;
}
`,
    tests: `const items = [
  { id: 30, name: 'Kakashi' },
  { id: 4, name: 'Naruto' },
  { id: 100, name: 'Hiruzen' },
];
test('keeps the original order', () => {
  expect([...indexById(items).keys()]).toEqual([30, 4, 100]);
});
test('looks items up by id', () => {
  const index = indexById(items);
  expect(index.get(4).name).toBe('Naruto');
  expect(index.size).toBe(3);
});
test('returns a Map with number keys', () => {
  const index = indexById(items);
  expect(index).toBeInstanceOf(Map);
  expect(index.has('4')).toBe(false);
});`,
    hints: [
      'An object would list the keys as 4, 30, 100.',
      'Use `new Map()` and `index.set(item.id, item)`.',
    ],
    explanation:
      'Object keys that look like integers are always sorted, so the original order is lost. A `Map` keeps keys in insertion order and keeps them as numbers, not strings.',
  },
] satisfies Exercise[];
