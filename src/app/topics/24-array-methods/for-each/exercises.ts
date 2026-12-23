import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'return-puzzle',
    kind: 'predict',
    title: 'return inside forEach',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `const powers = [5, 9, 7];

const result = powers.forEach((power) => {
  if (power > 8) return 'too strong';
  console.log(power);
});

console.log(result);`,
    solution: `// return ends the callback for 9 only, so 5 and 7 are logged.
// forEach ignores what the callback returns and gives back undefined.`,
    output: ['5', '7', 'undefined'],
    hints: [
      '`return` ends the current callback, not the loop.',
      'What does `forEach` itself return?',
    ],
    explanation:
      'Inside `forEach`, `return` works like `continue`. The returned text goes nowhere, and `forEach` always returns `undefined`.',
  },
  {
    id: 'fix-find-hero',
    kind: 'fix',
    title: 'The search that finds nothing',
    level: 'easy',
    prompt:
      '`findHero(heroes, name)` should return the first hero with that name, or `null`. It always returns `null`. Fix it.',
    starter: `function findHero(heroes, name) {
  heroes.forEach((hero) => {
    if (hero.name === name) return hero;
  });
  return null;
}
`,
    solution: `function findHero(heroes, name) {
  for (const hero of heroes) {
    if (hero.name === name) return hero; // leaves the function, not only the callback
  }
  return null;
}
`,
    tests: `const heroes = [
  { name: 'Naruto', id: 1 },
  { name: 'Gaara', id: 2 },
  { name: 'Naruto', id: 3 },
];
test('returns the hero', () => {
  expect(findHero(heroes, 'Gaara')).toEqual({ name: 'Gaara', id: 2 });
});
test('returns the first match', () => {
  expect(findHero(heroes, 'Naruto').id).toBe(1);
});
test('returns null when nobody matches', () => {
  expect(findHero(heroes, 'Itachi')).toBe(null);
  expect(findHero([], 'Naruto')).toBe(null);
});`,
    hints: [
      'Which function does the inner `return` belong to?',
      '`for...of` has no callback, so `return` leaves `findHero`. `find` with `?? null` works too.',
    ],
    explanation:
      'The `return` belonged to the callback, and `forEach` ignores it. In a `for...of` loop there is no extra function, so `return` ends the search and gives the hero back.',
  },
] satisfies Exercise[];
