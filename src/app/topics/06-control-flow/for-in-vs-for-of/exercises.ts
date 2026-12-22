import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'for-in-surprises',
    kind: 'predict',
    title: 'for...in surprises',
    level: 'hard',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const crew = ['Luffy', 'Zoro'];
crew.captain = 'Luffy';

const inKeys = [];
for (const key in crew) inKeys.push(key);

const ofValues = [];
for (const value of crew) ofValues.push(value);

const ranks = { b: 2, 10: 'ten', a: 1, 2: 'two' };
const rankKeys = [];
for (const key in ranks) rankKeys.push(key);

console.log(inKeys);
console.log(ofValues);
console.log(rankKeys);`,
    solution: `// for...in on the array: the indexes AND the extra property, all strings.
// for...of: only the array values.
// Object key order: integer keys ascending (2, 10), then strings in insertion order (b, a).`,
    output: ["['0', '1', 'captain']", "['Luffy', 'Zoro']", "['2', '10', 'b', 'a']"],
    hints: [
      '`for...in` visits every enumerable property name, not only indexes.',
      'Integer-like keys come first, sorted as numbers.',
    ],
    explanation:
      '`for...in` lists property names, so the extra `captain` property shows up and indexes are strings. `for...of` uses the array\u2019s iterator, which yields only the elements. Object keys follow the spec order: integer keys ascending, then the rest as inserted.',
  },
  {
    id: 'total-of-object',
    kind: 'write',
    title: 'Total an object\u2019s values',
    level: 'easy',
    prompt:
      'Write `total(prices)` that adds up the values of an object like `{ ramen: 300, dango: 120 }`. Count only the object\u2019s **own** properties, not inherited ones. Use `for...of` with `Object.values` (or `Object.entries`).',
    starter: `function total(prices) {
  let sum = 0;
  for (const item of prices) {
    sum += item;
  }
  return sum;
}
`,
    solution: `function total(prices) {
  let sum = 0;
  for (const price of Object.values(prices)) {
    // own enumerable values only
    sum += price;
  }
  return sum;
}
`,
    tests: `test('adds up the values', () => {
  expect(total({ ramen: 300, dango: 120, tea: 80 })).toBe(500);
});
test('an empty object totals 0', () => {
  expect(total({})).toBe(0);
});
test('ignores inherited properties', () => {
  const base = { delivery: 50 };
  const order = Object.create(base);
  order.ramen = 300;
  expect(total(order)).toBe(300);
});`,
    hints: [
      'A plain object isn\u2019t iterable, so `for...of` on it throws.',
      '`Object.values(prices)` is an array of the own values.',
    ],
    explanation:
      '`Object.values` gives an array, which `for...of` can loop over, and it includes only own properties, unlike `for...in`, which would also add the inherited `delivery`.',
  },
] satisfies Exercise[];
