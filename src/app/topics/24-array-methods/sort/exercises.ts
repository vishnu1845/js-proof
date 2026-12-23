import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'sort-puzzle',
    kind: 'predict',
    title: '[10, 1, 2].sort()',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const nums = [10, 1, 2];

const sorted = nums.sort();
console.log(sorted);
console.log(sorted === nums);
console.log([10, 1, 2].sort((a, b) => b - a));
console.log(['b', undefined, 'a'].sort());`,
    solution: `// Without a compare function, items are compared as text: '10' comes before '2'.
// sort returns the same array, not a copy. undefined always goes last.`,
    output: ['[1, 10, 2]', 'true', '[10, 2, 1]', "['a', 'b', undefined]"],
    hints: ['Compare `10` and `2` as text, letter by letter.', 'Does `sort` make a new array?'],
    explanation:
      'The default order is text order, so `10` lands before `2`. `sort` changes the array and returns that same array.',
  },
  {
    id: 'sort-by',
    kind: 'write',
    title: 'Sort by more than one key',
    level: 'medium',
    interview: true,
    prompt:
      "Write `sortBy(list, ...keys)` that returns a **new** sorted array. A key like `'name'` sorts small to big, `'-score'` with a minus sorts big to small. When the first key is equal, the next one decides. Values are numbers or text.",
    starter: `function sortBy(list, ...keys) {
  return list.sort((a, b) => a[keys[0]] - b[keys[0]]);
}
`,
    solution: `function sortBy(list, ...keys) {
  return list.toSorted((a, b) => {
    for (const key of keys) {
      const down = key.startsWith('-');
      const name = down ? key.slice(1) : key;
      if (a[name] === b[name]) continue; // equal: ask the next key
      const order = a[name] < b[name] ? -1 : 1;
      return down ? -order : order;
    }
    return 0;
  });
}
`,
    tests: `const players = [
  { name: 'Sasuke', score: 80 },
  { name: 'Naruto', score: 95 },
  { name: 'Lee', score: 80 },
];
const names = (list) => list.map((p) => p.name);
test('sorts numbers, not text', () => {
  expect(sortBy([{ n: 10 }, { n: 9 }, { n: 1 }], 'n')).toEqual([{ n: 1 }, { n: 9 }, { n: 10 }]);
});
test('sorts text', () => {
  expect(names(sortBy(players, 'name'))).toEqual(['Lee', 'Naruto', 'Sasuke']);
});
test('a minus sorts big to small', () => {
  expect(names(sortBy(players, '-name'))).toEqual(['Sasuke', 'Naruto', 'Lee']);
});
test('the next key decides when the first is equal', () => {
  expect(names(sortBy(players, '-score', 'name'))).toEqual(['Naruto', 'Lee', 'Sasuke']);
});
test('equal items keep their order', () => {
  expect(names(sortBy(players, '-score'))).toEqual(['Naruto', 'Sasuke', 'Lee']);
});
test('returns a new array', () => {
  const before = [...players];
  sortBy(players, 'name');
  expect(players).toEqual(before);
});`,
    hints: [
      '`<` works for numbers and for text; minus works only for numbers.',
      'Loop over the keys. If the two values are equal, go to the next key.',
      'Return `-1` or `1`, and flip the sign when the key starts with `-`.',
    ],
    explanation:
      'The compare function asks one key after the other and stops at the first difference. Returning `0` at the end keeps equal items in their old order, because sorting is stable.',
  },
  {
    id: 'fix-boolean-compare',
    kind: 'fix',
    title: 'The compare function that says true',
    level: 'easy',
    prompt:
      '`cheapestFirst(products)` should return a new array, sorted by `price` from low to high. The order is wrong, and the input changes. Fix both.',
    starter: `function cheapestFirst(products) {
  return products.sort((a, b) => a.price > b.price);
}
`,
    solution: `function cheapestFirst(products) {
  return products.toSorted((a, b) => a.price - b.price);
}
`,
    tests: `const make = () => [30, 10, 200, 20].map((price) => ({ price }));
test('sorts from low to high', () => {
  expect(cheapestFirst(make()).map((p) => p.price)).toEqual([10, 20, 30, 200]);
});
test('works for a sorted and for an empty list', () => {
  expect(cheapestFirst([{ price: 1 }, { price: 2 }])).toEqual([{ price: 1 }, { price: 2 }]);
  expect(cheapestFirst([])).toEqual([]);
});
test('does not change the input', () => {
  const products = make();
  cheapestFirst(products);
  expect(products).toEqual(make());
});`,
    hints: [
      'A compare function must return a number: negative, positive or `0`.',
      '`a.price - b.price` gives all three. For a new array, use `toSorted`.',
    ],
    explanation:
      '`true` and `false` become `1` and `0`, so the function never says “a comes first” with a negative number. Subtracting gives a correct answer for every pair.',
  },
] satisfies Exercise[];
