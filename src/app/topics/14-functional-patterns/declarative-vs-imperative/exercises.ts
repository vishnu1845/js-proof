import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'top-scorers',
    kind: 'write',
    title: 'Top scorers, declaratively',
    level: 'medium',
    interview: true,
    prompt:
      'Write `topScorers(players, n)` that returns the names of the `n` players with the highest `score`, highest first, ignoring players with `active: false`. Don\u2019t change the input array. Use array methods (`filter`, `toSorted`, `slice`, `map`) rather than manual loops.',
    starter: `function topScorers(players, n) {
  const result = [];
  players.sort((a, b) => b.score - a.score);
  for (let i = 0; i <= n; i++) {
    if (players[i].active) result.push(players[i].name);
  }
  return result;
}
`,
    solution: `function topScorers(players, n) {
  return players
    .filter((p) => p.active)
    .toSorted((a, b) => b.score - a.score)
    .slice(0, n)
    .map((p) => p.name);
}
`,
    tests: `const players = [
  { name: 'Naruto', score: 70, active: true },
  { name: 'Sasuke', score: 95, active: false },
  { name: 'Sakura', score: 88, active: true },
  { name: 'Lee', score: 91, active: true },
];
test('highest active scores first', () => {
  expect(topScorers(players, 2)).toEqual(['Lee', 'Sakura']);
});
test('n larger than the list', () => {
  expect(topScorers(players, 10)).toEqual(['Lee', 'Sakura', 'Naruto']);
});
test('does not change the input', () => {
  const copy = players.map((p) => ({ ...p }));
  topScorers(players, 2);
  expect(players).toEqual(copy);
});`,
    hints: [
      'Filter out inactive players first, so they can\u2019t take a top spot.',
      '`toSorted` sorts a copy; `slice(0, n)` takes the first n; `map` picks the names.',
    ],
    explanation:
      'Each step states one intention: keep active players, order by score, take n, extract names. The imperative version had an off-by-one (`<=`), counted inactive players towards n, and sorted the caller\u2019s array in place.',
  },
  {
    id: 'reduce-vs-groupby',
    kind: 'predict',
    title: 'reduce vs Object.groupBy',
    level: 'medium',
    prompt: 'What does this code log?',
    starter: `const scrolls = ['fire', 'water', 'wind', 'earth', 'wood'];

const byLength = scrolls.reduce((groups, s) => {
  (groups[s.length] ??= []).push(s);
  return groups;
}, {});

const grouped = Object.groupBy(scrolls, (s) => (s.length > 4 ? 'long' : 'short'));

console.log(Object.keys(byLength), byLength[4]);
console.log(grouped.long, grouped.short);
console.log(Object.getPrototypeOf(grouped));`,
    solution: `// reduce builds groups by length; integer-like keys come out in ascending order: 4, 5.
// groupBy does the same declaratively; its result has a null prototype.`,
    output: [
      "['4', '5'] ['fire', 'wind', 'wood']",
      "['water', 'earth'] ['fire', 'wind', 'wood']",
      'null',
    ],
    hints: [
      'Object keys are strings; integer-like keys are listed in ascending order.',
      '`Object.groupBy` returns an object with no prototype.',
    ],
    explanation:
      'Both group the same data; `Object.groupBy` (ES2024) states the intent directly. It returns a null-prototype object, so keys like `toString` can\u2019t clash with inherited properties.',
  },
] satisfies Exercise[];
