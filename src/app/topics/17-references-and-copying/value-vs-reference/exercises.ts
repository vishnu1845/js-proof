import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'mutate-or-reassign',
    kind: 'predict',
    title: 'Mutate or reassign?',
    level: 'medium',
    interview: true,
    prompt: 'What does this code log?',
    starter: `function train(team, name) {
  team.push(name);
  team = ['Beerus'];
  team.push('Whis');
  name = 'Frieza';
}

const team = ['Goku'];
let rookie = 'Gohan';
train(team, rookie);
console.log(team, rookie);

const a = { power: 1 };
const b = a;
let c = b.power;
b.power = 2;
c = 3;
console.log(a.power, b.power, c);`,
    solution: `// push mutates the caller's array. Then team is rebound to a new local array:
// 'Beerus' and 'Whis' go there, not to the caller's array. Reassigning name changes nothing outside.
// a and b are the same object; c got a copy of the number 1, then became 3.`,
    output: ["['Goku', 'Gohan'] Gohan", '2 2 3'],
    hints: [
      'After `team = [...]` the parameter points to a new array; the caller still has the old one.',
      'Strings are primitives: reassigning a parameter never affects the caller.',
    ],
    explanation:
      'The function receives a copy of the reference, so mutating through it changes the shared array, but reassigning it only redirects the local variable. Primitives like the number in `c` are copied as values.',
  },
  {
    id: 'reset-in-place',
    kind: 'fix',
    title: 'Reset the caller’s array',
    level: 'easy',
    prompt:
      '`resetScores(scores)` should empty the array the caller passed in, so other code holding the same array sees it empty. Right now nothing happens outside the function. Fix it without returning anything.',
    starter: `function resetScores(scores) {
  scores = [];
}
`,
    solution: `function resetScores(scores) {
  scores.length = 0; // mutates the shared array (splice(0) works too)
}
`,
    tests: `test('empties the same array', () => {
  const scores = [10, 20, 30];
  const alias = scores;
  resetScores(scores);
  expect(scores).toEqual([]);
  expect(alias).toHaveLength(0);
});
test('keeps the same array object', () => {
  const scores = [1];
  const before = scores;
  resetScores(scores);
  expect(scores === before).toBe(true);
});`,
    hints: [
      '`scores = []` only changes the local parameter.',
      'Change the array itself: `scores.length = 0` or `scores.splice(0)`.',
    ],
    explanation:
      'Reassigning a parameter never reaches the caller. To affect the caller you must mutate the shared object, and setting `length` to `0` removes every item from that same array.',
  },
] satisfies Exercise[];
