import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'next-stage',
    kind: 'write',
    title: 'The next stage',
    level: 'easy',
    prompt:
      'Write `nextStage(stage)`. Given a TC39 stage as a string (`"0"`, `"1"`, `"2"`, `"2.7"`, `"3"` or `"4"`), it returns the next stage, or `null` after Stage 4 and for anything that is not a stage.',
    starter: `function nextStage(stage) {
  // the stages, in order: 0, 1, 2, 2.7, 3, 4
}
`,
    solution: `const STAGES = ['0', '1', '2', '2.7', '3', '4'];

function nextStage(stage) {
  const index = STAGES.indexOf(stage);
  if (index === -1 || index === STAGES.length - 1) return null;
  return STAGES[index + 1];
}
`,
    tests: `test('0 is followed by 1', () => {
  expect(nextStage('0')).toBe('1');
});
test('2 is followed by 2.7, not 3', () => {
  expect(nextStage('2')).toBe('2.7');
});
test('2.7 is followed by 3', () => {
  expect(nextStage('2.7')).toBe('3');
});
test('nothing comes after 4', () => {
  expect(nextStage('4')).toBeNull();
});
test('an unknown stage gives null', () => {
  expect(nextStage('5')).toBeNull();
  expect(nextStage('2.5')).toBeNull();
});`,
    hints: [
      'Put the six stages in an array, in order.',
      '`indexOf` finds the current stage; the next one is at `index + 1`.',
      'Return `null` when `indexOf` gives `-1` or when the stage is the last one.',
    ],
    explanation:
      'The stages are 0, 1, 2, 2.7, 3 and 4. Stage 2.7 sits between 2 and 3: the design is complete and is being tested before engines are asked to ship it.',
  },
  {
    id: 'grouped-heroes',
    kind: 'predict',
    title: 'Object.groupBy',
    level: 'easy',
    prompt:
      '`Object.groupBy` (ES2024) puts items into groups by a key you return. What does this log?',
    starter: `const heroes = [
  { name: 'Naruto', village: 'Leaf' },
  { name: 'Gaara', village: 'Sand' },
  { name: 'Sakura', village: 'Leaf' },
];

const byVillage = Object.groupBy(heroes, (hero) => hero.village);

console.log(byVillage.Leaf.length);
console.log(byVillage.Sand[0].name);`,
    solution: `// Two heroes return 'Leaf', one returns 'Sand'.
// byVillage.Leaf has 2 items; byVillage.Sand[0] is Gaara.`,
    output: ['2', 'Gaara'],
    hints: ['Each hero goes into the group named by `hero.village`.'],
    explanation:
      '`Object.groupBy` calls your function for every item and collects the items under the key it returns: `Leaf` gets Naruto and Sakura, `Sand` gets Gaara.',
  },
] satisfies Exercise[];
