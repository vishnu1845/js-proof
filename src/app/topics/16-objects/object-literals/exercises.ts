import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'count-by',
    kind: 'write',
    title: 'countBy(items, keyFn)',
    level: 'medium',
    interview: true,
    prompt:
      "Write `countBy(items, keyFn)` that returns an object counting how many items give each key: `countBy(['Naruto', 'Neji', 'Sasuke'], (s) => s[0])` is `{ N: 2, S: 1 }`.",
    starter: `function countBy(items, keyFn) {
  const counts = {};
  for (const item of items) {
    counts.key = (counts.key || 0) + 1;
  }
  return counts;
}
`,
    solution: `function countBy(items, keyFn) {
  const counts = {};
  for (const item of items) {
    const key = keyFn(item);
    counts[key] = (counts[key] ?? 0) + 1; // a dynamic key needs brackets
  }
  return counts;
}
`,
    tests: `test('counts by first letter', () => {
  expect(countBy(['Naruto', 'Neji', 'Sasuke'], (s) => s[0])).toEqual({ N: 2, S: 1 });
});
test('counts by village', () => {
  const ninjas = [{ v: 'Leaf' }, { v: 'Sand' }, { v: 'Leaf' }, { v: 'Leaf' }];
  expect(countBy(ninjas, (n) => n.v)).toEqual({ Leaf: 3, Sand: 1 });
});
test('number keys become strings', () => {
  expect(Object.keys(countBy([1.5, 1.9, 2.2], Math.floor))).toEqual(['1', '2']);
});
test('empty list', () => {
  expect(countBy([], (x) => x)).toEqual({});
});`,
    hints: [
      '`counts.key` always uses the literal name "key". You need the value of the variable.',
      'Use bracket access with the computed key: `counts[key]`.',
    ],
    explanation:
      'Dot access always uses the written name, so every item was counted under `"key"`. Brackets evaluate the expression inside, so each group gets its own property.',
  },
  {
    id: 'literal-puzzle',
    kind: 'predict',
    title: 'Literal surprises',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const key = 'rank';
const other = { id: 1 };

const obj = {
  key: 'literal',
  [key]: 'computed',
  rank: 'overridden',
  [other]: 'object key',
  1: 'one',
  '1': 'string one',
};

console.log(Object.keys(obj));
console.log(obj.key, obj.rank, obj['[object Object]'], obj[1]);
console.log({} === {});`,
    solution: `// 'key' is a literal name. [key] is 'rank', then rank: 'overridden' replaces it (last wins).
// An object as a key becomes '[object Object]'. 1 and '1' are the same key: the last wins.
// Integer-like keys are listed first. Two literals are two different objects.`,
    output: [
      "['1', 'key', 'rank', '[object Object]']",
      'literal overridden object key string one',
      'false',
    ],
    hints: [
      'A computed key uses the value of the expression; a plain key uses the written text.',
      'Duplicate keys keep their first position but take the last value.',
    ],
    explanation:
      'Keys are strings: `[key]` becomes `"rank"`, `[other]` becomes `"[object Object]"` and `1` becomes `"1"`. Duplicates overwrite the value, and the integer-like key `"1"` is listed first.',
  },
] satisfies Exercise[];
