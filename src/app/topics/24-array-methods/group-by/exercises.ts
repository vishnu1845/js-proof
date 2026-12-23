import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'my-group-by',
    kind: 'polyfill',
    title: 'Write your own groupBy',
    level: 'medium',
    interview: true,
    prompt:
      'Write `groupBy(list, fn)` without `Object.groupBy`. `fn(item, index)` returns the group name. Return an object with an array of items for each group. A group named `toString` must work too.',
    starter: `function groupBy(list, fn) {
  const groups = {};
  list.forEach((item, i) => {
    groups[fn(item, i)] = item;
  });
  return groups;
}
`,
    solution: `function groupBy(list, fn) {
  const groups = Object.create(null); // no inherited keys like toString
  list.forEach((item, i) => {
    const key = fn(item, i);
    groups[key] ??= [];
    groups[key].push(item);
  });
  return groups;
}
`,
    tests: `test('groups the items', () => {
  const groups = groupBy([6.1, 4.2, 6.3], Math.floor);
  expect(groups['6']).toEqual([6.1, 6.3]);
  expect(groups['4']).toEqual([4.2]);
  expect(Object.keys(groups)).toEqual(['4', '6']);
});
test('groups objects by a property', () => {
  const ninjas = [
    { name: 'Naruto', village: 'Leaf' },
    { name: 'Gaara', village: 'Sand' },
    { name: 'Sakura', village: 'Leaf' },
  ];
  expect(groupBy(ninjas, (n) => n.village).Leaf.map((n) => n.name)).toEqual(['Naruto', 'Sakura']);
});
test('passes the index', () => {
  const groups = groupBy(['a', 'b', 'c'], (_, i) => (i % 2 ? 'odd' : 'even'));
  expect(groups.even).toEqual(['a', 'c']);
});
test('an empty list gives no groups', () => {
  expect(Object.keys(groupBy([], (x) => x))).toEqual([]);
});
test('a group can be called toString', () => {
  expect(groupBy([1], () => 'toString').toString).toEqual([1]);
});`,
    hints: [
      'Each group is an array. Create it when you see the group for the first time.',
      '`groups[key] ??= []`, then `push`.',
      '`{}` already has a `toString`. `Object.create(null)` starts really empty.',
    ],
    explanation:
      '“Create the array if it is missing, then push” is the whole idea. Starting from `Object.create(null)` is what the built-in does too, so inherited names can’t get in the way.',
  },
  {
    id: 'group-keys-puzzle',
    kind: 'predict',
    title: 'What are the keys?',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const mixed = [1, '1', 2];

const asObject = Object.groupBy(mixed, (x) => x);
const asMap = Map.groupBy(mixed, (x) => x);

console.log(asObject['1'], asMap.get(1));
console.log(Object.keys(asObject).length, asMap.size);
console.log(asObject.missing);`,
    solution: `// Object keys are text, so 1 and '1' land in the same group.
// A Map keeps them apart: three groups. An unknown group is undefined, not [].`,
    output: ["[1, '1'] [1]", '2 3', 'undefined'],
    hints: ['Which types can the key of an object have?', 'A `Map` doesn’t convert its keys.'],
    explanation:
      "An object turns the key `1` into `'1'`, so two items share a group. `Map.groupBy` keeps the number and the text apart.",
  },
] satisfies Exercise[];
