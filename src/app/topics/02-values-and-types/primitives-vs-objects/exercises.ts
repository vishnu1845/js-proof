import type { Exercise } from '@practice/exercise.model';

export default [
  {
    id: 'shared-reference',
    kind: 'predict',
    title: 'Two names, one object',
    level: 'easy',
    interview: true,
    prompt: 'What does this code log?',
    starter: `let score = 10;
let copy = score;
copy += 5;

const hero = { name: 'Luffy' };
const alias = hero;
alias.name = 'Zoro';

console.log(score);
console.log(hero.name);
console.log({ id: 1 } === { id: 1 });`,
    solution: `// score is a number: copy got its own value, so score stays 10.
// hero and alias point at the same object: renaming through alias renames hero.
// Two separate object literals are two different objects: false.`,
    output: ['10', 'Zoro', 'false'],
    hints: [
      'Numbers are copied; objects are shared.',
      '`===` on objects asks "same object?", not "same contents?".',
    ],
    explanation:
      'Assigning a number copies it, so `score` is untouched. `alias` is the same object as `hero`, so the change shows through both. Two object literals always create two different objects.',
  },
  {
    id: 'fix-add-item',
    kind: 'fix',
    title: 'Fix withItem()',
    level: 'medium',
    prompt:
      '`withItem(list, item)` should return a **new** array with `item` added at the end, and leave `list` unchanged. Right now it changes the array it was given. Fix it.',
    starter: `function withItem(list, item) {
  list.push(item);
  return list;
}
`,
    solution: `function withItem(list, item) {
  return [...list, item]; // a new array; list is untouched
}
`,
    tests: `test('adds the item at the end', () => {
  expect(withItem(['Naruto'], 'Sasuke')).toEqual(['Naruto', 'Sasuke']);
});
test('leaves the original array unchanged', () => {
  const team = ['Naruto'];
  withItem(team, 'Sasuke');
  expect(team).toEqual(['Naruto']);
});
test('returns a different array', () => {
  const team = ['Naruto'];
  expect(withItem(team, 'Sakura')).not.toBe(team);
});`,
    hints: [
      '`list` is the caller\u2019s array, not a copy. `push` changes it.',
      'Build a new array instead: `[...list, item]`.',
    ],
    explanation:
      'The function received the same array the caller has, so `push` changed it for them too. Spreading into a new array leaves the original alone.',
  },
] satisfies Exercise[];
